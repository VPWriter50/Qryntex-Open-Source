const MAX_PROMPT_CHARS = 6_000;
const MAX_OUTPUT_CHARS = 8_000;
const DAILY_REQUEST_LIMIT = 20;
const MIN_REQUEST_INTERVAL_MS = 60_000;

export function validateAiPrompt(input) {
  if (!input || typeof input !== "object" || Array.isArray(input)) throw new Error("A JSON request body is required.");
  if (typeof input.prompt !== "string") throw new Error("Prompt must be text.");
  const prompt = input.prompt.trim();
  if (!prompt || prompt.length > MAX_PROMPT_CHARS) throw new Error("Prompt must contain between 1 and 6,000 characters.");
  return prompt;
}

async function readLimitedBody(request, maxBytes) {
  if (!request.body) return "";
  const reader = request.body.getReader();
  const decoder = new TextDecoder();
  let bytes = 0;
  let output = "";
  try {
    while (true) {
      const { value, done } = await reader.read();
      if (done) break;
      bytes += value.byteLength;
      if (bytes > maxBytes) {
        await reader.cancel("Request body exceeds configured limit.");
        throw new RangeError("Request exceeds 8 KB.");
      }
      output += decoder.decode(value, { stream: true });
    }
    output += decoder.decode();
    return output;
  } finally {
    reader.releaseLock();
  }
}

async function consumeQuota(db, walletAddress, now = new Date()) {
  const day = now.toISOString().slice(0, 10);
  const timestamp = now.toISOString();
  const result = await db.prepare(`
    INSERT INTO ai_usage_limits (wallet_address, quota_date, request_count, last_request_at)
    VALUES (?, ?, 1, ?)
    ON CONFLICT(wallet_address, quota_date) DO UPDATE SET
      request_count = request_count + 1,
      last_request_at = excluded.last_request_at
    WHERE ai_usage_limits.request_count < ?
      AND (julianday(excluded.last_request_at) - julianday(ai_usage_limits.last_request_at)) * 86400000 >= ?
    RETURNING request_count
  `).bind(walletAddress.toLowerCase(), day, timestamp, DAILY_REQUEST_LIMIT, MIN_REQUEST_INTERVAL_MS).first();
  if (result) return { allowed: true, remaining: Math.max(0, DAILY_REQUEST_LIMIT - result.request_count) };
  const current = await db.prepare("SELECT request_count, last_request_at FROM ai_usage_limits WHERE wallet_address = ? AND quota_date = ? LIMIT 1")
    .bind(walletAddress.toLowerCase(), day).first();
  if (!current) throw new Error("AI usage quota could not be checked.");
  const elapsed = now.getTime() - Date.parse(current.last_request_at);
  return {
    allowed: false,
    reason: Number(current.request_count) >= DAILY_REQUEST_LIMIT ? "daily_limit" : "cooldown",
    retryAfterSeconds: Number(current.request_count) >= DAILY_REQUEST_LIMIT ? null : Math.max(1, Math.ceil((MIN_REQUEST_INTERVAL_MS - elapsed) / 1000))
  };
}

export async function handleAiAssistRequest(request, env, cors, walletAddress, fetchImpl = fetch) {
  if (!env.DB) return new Response(JSON.stringify({ error: "AI usage controls are unavailable." }), { status: 503, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...cors } });
  if (!env.AI_PROVIDER_API_KEY || !env.AI_MODEL) return new Response(JSON.stringify({ error: "Optional AI inference is not configured. Local QRYNTEX analysis remains available." }), { status: 503, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...cors } });
  const declaredLength = Number(request.headers.get("content-length") || 0);
  if (declaredLength > 8_000) return new Response(JSON.stringify({ error: "Request exceeds 8 KB." }), { status: 413, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...cors } });
  const model = String(env.AI_MODEL);
  if (!/^[A-Za-z0-9._-]{1,100}$/.test(model)) return new Response(JSON.stringify({ error: "Configured AI model identifier is invalid." }), { status: 503, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...cors } });
  let raw;
  try {
    const text = await readLimitedBody(request, 8_000);
    raw = JSON.parse(text);
  } catch (error) {
    const tooLarge = error instanceof RangeError;
    return new Response(JSON.stringify({ error: tooLarge ? error.message : "A valid JSON request is required." }), { status: tooLarge ? 413 : 400, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...cors } });
  }
  let prompt;
  try { prompt = validateAiPrompt(raw); } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 400, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...cors } });
  }

  let quota;
  try { quota = await consumeQuota(env.DB, walletAddress); } catch {
    return new Response(JSON.stringify({ error: "AI usage controls are temporarily unavailable. No model request was sent." }), { status: 503, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...cors } });
  }
  if (!quota.allowed) {
    const headers = { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...cors };
    if (quota.retryAfterSeconds) headers["retry-after"] = String(quota.retryAfterSeconds);
    return new Response(JSON.stringify({ error: quota.reason === "daily_limit" ? "Daily AI request limit reached." : "Please wait before making another AI request.", reason: quota.reason, retryAfterSeconds: quota.retryAfterSeconds }), { status: 429, headers });
  }

  let providerResponse;
  try {
    providerResponse = await fetchImpl(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
      method: "POST",
      headers: { "content-type": "application/json", "x-goog-api-key": env.AI_PROVIDER_API_KEY },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: "You are QRYNTEX's optional business and research assistant. Provide cautious, evidence-aware analysis. Distinguish user-provided facts from assumptions. Do not claim to execute transactions, access wallets, browse live data, provide regulated financial/legal/tax advice, or take external actions. Never request private keys, seed phrases, passwords, or authentication codes. If the prompt asks for an action with financial, legal, security, or external consequences, provide an explanation or draft only and state that the user must independently review and approve any action." }] },
        contents: [{ role: "user", parts: [{ text: prompt }] }],
        generationConfig: { temperature: 0.2, maxOutputTokens: 1_200 }
      }),
      signal: AbortSignal.timeout(20_000)
    });
  } catch {
    return new Response(JSON.stringify({ error: "AI provider is temporarily unreachable. No action was taken.", remaining: quota.remaining }), { status: 502, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...cors } });
  }
  if (!providerResponse.ok) {
    const status = providerResponse.status === 429 ? 503 : 502;
    return new Response(JSON.stringify({ error: status === 503 ? "AI provider quota or rate limit is unavailable." : "AI provider request failed. No action was taken.", remaining: quota.remaining }), { status, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...cors } });
  }
  let payload;
  try { payload = await providerResponse.json(); } catch {
    return new Response(JSON.stringify({ error: "AI provider returned an invalid response.", remaining: quota.remaining }), { status: 502, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...cors } });
  }
  const answer = Array.isArray(payload?.candidates?.[0]?.content?.parts)
    ? payload.candidates[0].content.parts.map(part => typeof part.text === "string" ? part.text : "").join("\n").trim().slice(0, MAX_OUTPUT_CHARS)
    : "";
  if (!answer) return new Response(JSON.stringify({ error: "AI provider returned no usable text.", remaining: quota.remaining }), { status: 502, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...cors } });
  return new Response(JSON.stringify({
    answer,
    provider: "Google Gemini API",
    model,
    remaining: quota.remaining,
    dataHandling: "Prompt sent to the configured provider for inference; QRYNTEX does not persist prompt or response in this endpoint. Provider data handling and retention terms apply.",
    limitations: ["AI output may be inaccurate and requires human review.", "No live data retrieval, wallet signing, payments, trading, or external actions are performed."]
  }), { status: 200, headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...cors } });
}

export const AI_GATEWAY_LIMITS = Object.freeze({ dailyRequests: DAILY_REQUEST_LIMIT, minimumIntervalMs: MIN_REQUEST_INTERVAL_MS, maxPromptChars: MAX_PROMPT_CHARS });
