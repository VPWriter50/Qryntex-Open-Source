import test from "node:test";
import assert from "node:assert/strict";
import { AI_GATEWAY_LIMITS, handleAiAssistRequest, validateAiPrompt } from "../src/aiGateway.mjs";

const response = (status, body) => new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

test("validates bounded text-only prompts", () => {
  assert.equal(validateAiPrompt({ prompt: "  Summarize this invoice.  " }), "Summarize this invoice.");
  assert.throws(() => validateAiPrompt({ prompt: "" }), /between 1 and 6,000/);
  assert.throws(() => validateAiPrompt({ prompt: "x".repeat(6001) }), /between 1 and 6,000/);
  assert.throws(() => validateAiPrompt({ prompt: ["not", "text"] }), /must be text/);
  assert.deepEqual(AI_GATEWAY_LIMITS, { dailyRequests: 20, minimumIntervalMs: 60_000, maxPromptChars: 6_000 });
});

test("does not send prompts when optional provider configuration is absent", async () => {
  let sent = false;
  const result = await handleAiAssistRequest(new Request("https://api.example/v1/ai/assist", { method: "POST", body: JSON.stringify({ prompt: "hello" }) }), {}, {}, "0xabc", async () => { sent = true; });
  assert.equal(result.status, 503);
  assert.equal(sent, false);
});

test("rejects invalid payloads before quota or provider access", async () => {
  let called = false;
  const db = { prepare: () => { called = true; throw new Error("should not access quota"); } };
  const result = await handleAiAssistRequest(new Request("https://api.example/v1/ai/assist", { method: "POST", body: JSON.stringify({ prompt: "" }) }), { DB: db, AI_PROVIDER_API_KEY: "secret", AI_MODEL: "gemini-2.0-flash" }, {}, "0xabc", async () => { called = true; });
  assert.equal(result.status, 400);
  assert.equal(called, false);
});

test("fails closed if quota enforcement is unavailable", async () => {
  const db = { prepare: () => ({ bind: () => ({ first: async () => { throw new Error("D1 unavailable"); } }) }) };
  let sent = false;
  const result = await handleAiAssistRequest(new Request("https://api.example/v1/ai/assist", { method: "POST", body: JSON.stringify({ prompt: "Review this workflow." }) }), { DB: db, AI_PROVIDER_API_KEY: "secret", AI_MODEL: "gemini-2.0-flash" }, {}, "0xabc", async () => { sent = true; });
  assert.equal(result.status, 503);
  assert.equal(sent, false);
});

test("sends model requests only after quota approval and returns bounded provider text", async () => {
  let requestOptions;
  const db = { prepare: sql => ({ bind: (...args) => ({ first: async () => {
    assert.match(sql, /INSERT INTO ai_usage_limits/);
    assert.equal(args[0], "0xabc");
    return { request_count: 1 };
  } }) }) };
  const result = await handleAiAssistRequest(new Request("https://api.example/v1/ai/assist", { method: "POST", body: JSON.stringify({ prompt: "Explain this invoice summary." }) }), { DB: db, AI_PROVIDER_API_KEY: "server-only-secret", AI_MODEL: "gemini-2.0-flash" }, {}, "0xABC", async (_url, options) => {
    requestOptions = options;
    return response(200, { candidates: [{ content: { parts: [{ text: "Review due dates and verify the source records." }] } }] });
  });
  assert.equal(result.status, 200);
  const data = await result.json();
  assert.equal(data.answer, "Review due dates and verify the source records.");
  assert.equal(data.remaining, 19);
  assert.equal(data.provider, "Google Gemini API");
  assert.equal(requestOptions.headers["x-goog-api-key"], "server-only-secret");
  assert.equal(requestOptions.body.includes("Explain this invoice summary."), true);
  assert.equal(result.headers.get("cache-control"), "no-store");
});

test("provider failures do not expose provider response bodies or credentials", async () => {
  const db = { prepare: () => ({ bind: () => ({ first: async () => ({ request_count: 1 }) }) }) };
  const result = await handleAiAssistRequest(new Request("https://api.example/v1/ai/assist", { method: "POST", body: JSON.stringify({ prompt: "hello" }) }), { DB: db, AI_PROVIDER_API_KEY: "secret", AI_MODEL: "gemini-2.0-flash" }, {}, "0xabc", async () => response(429, { error: "sensitive provider detail" }));
  assert.equal(result.status, 503);
  const body = await result.text();
  assert.equal(body.includes("sensitive provider detail"), false);
  assert.equal(body.includes("secret"), false);
});

test("rejects oversized request bodies", async () => {
  const result = await handleAiAssistRequest(new Request("https://api.example/v1/ai/assist", { method: "POST", body: JSON.stringify({ prompt: "x".repeat(9000) }) }), { DB: {}, AI_PROVIDER_API_KEY: "secret", AI_MODEL: "gemini-2.0-flash" }, {}, "0xabc");
  assert.equal(result.status, 413);
});

test("rejects oversized streamed bodies before reading quota or contacting the provider", async () => {
  let quotaTouched = false;
  let providerCalled = false;
  const body = new ReadableStream({
    start(controller) {
      controller.enqueue(new Uint8Array(9_000));
      controller.close();
    }
  });
  const request = new Request("https://api.example/v1/ai/assist", { method: "POST", body, duplex: "half" });
  const db = { prepare: () => { quotaTouched = true; throw new Error("quota must not be reached"); } };
  const result = await handleAiAssistRequest(request, { DB: db, AI_PROVIDER_API_KEY: "secret", AI_MODEL: "gemini-2.0-flash" }, {}, "0xabc", async () => { providerCalled = true; });
  assert.equal(result.status, 413);
  assert.equal(quotaTouched, false);
  assert.equal(providerCalled, false);
});

