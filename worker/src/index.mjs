import { verifyFirebaseIdToken } from "./firebaseAuth.mjs";
const MAX_BODY_BYTES = 1_000_000;
const LIMITS = { entities: 1_000, evidence: 250, claims: 2_500, relationships: 3_000 };

const json = (data, status = 200, headers = {}) => new Response(JSON.stringify(data), {
  status,
  headers: { "content-type": "application/json; charset=utf-8", "cache-control": "no-store", ...headers }
});
const asArray = value => Array.isArray(value) ? value : [];
const safeJson = value => JSON.stringify(value ?? null);

export function allowedOrigin(origin, configured = "") {
  if (!origin) return true;
  const allowed = (configured || "https://vpwriter50.github.io,http://localhost:5173")
    .split(",").map(value => value.trim()).filter(Boolean);
  return allowed.includes(origin);
}

export function validateGraph(graph) {
  if (!graph || typeof graph !== "object" || Array.isArray(graph)) throw new Error("Graph must be a JSON object.");
  const entities = asArray(graph.entities);
  const evidence = asArray(graph.evidence);
  const claims = asArray(graph.claims);
  const relationships = asArray(graph.relationships);
  for (const [key, value] of Object.entries({ entities, evidence, claims, relationships })) {
    if (value.length > LIMITS[key]) throw new Error("Graph exceeds the " + key + " ingestion limit.");
  }
  if (entities.length + evidence.length + claims.length + relationships.length === 0) throw new Error("An empty graph cannot be ingested.");
  if (1 + entities.length + evidence.length + claims.length + relationships.length > 1_900) throw new Error("Graph exceeds the atomic D1 batch limit.");
  const entityIds = new Set();
  for (const item of entities) {
    if (!item || typeof item.canonicalId !== "string" || !item.canonicalId.trim() || typeof item.displayName !== "string" || !item.displayName.trim() || typeof item.kind !== "string") throw new Error("Every entity needs kind, canonicalId and displayName.");
    if (entityIds.has(item.canonicalId)) throw new Error("Duplicate canonical entity ID: " + item.canonicalId);
    entityIds.add(item.canonicalId);
  }
  const evidenceIds = new Set();
  for (const item of evidence) {
    if (!item || typeof item.id !== "string" || !item.id.trim() || typeof item.providerId !== "string" || typeof item.providerName !== "string" || typeof item.sourceUrl !== "string" || !/^https:\/\/[^ ]+/i.test(item.sourceUrl) || !Number.isFinite(Date.parse(item.retrievedAt))) throw new Error("Evidence requires an ID, provider, HTTPS source URL and valid retrieval timestamp.");
    if (item.networkScope != null && !["global","multi-chain-mainnet","base-mainnet","base-sepolia"].includes(item.networkScope)) throw new Error("Evidence has an unsupported network scope.");
    if (evidenceIds.has(item.id)) throw new Error("Duplicate evidence ID: " + item.id);
    evidenceIds.add(item.id);
  }
  for (const item of claims) {
    if (!item || typeof item.id !== "string" || !entityIds.has(item.subjectEntityId) || !Array.isArray(item.evidenceIds) || item.evidenceIds.length === 0 || item.evidenceIds.some(id => !evidenceIds.has(id)) || !Number.isFinite(Date.parse(item.asOf))) throw new Error("Claim has an invalid subject, evidence link or timestamp.");
  }
  for (const item of relationships) {
    if (!item || typeof item.id !== "string" || !entityIds.has(item.fromEntityId) || !entityIds.has(item.toEntityId) || !Array.isArray(item.evidenceIds) || item.evidenceIds.some(id => !evidenceIds.has(id))) throw new Error("Relationship has an invalid entity or evidence reference.");
  }
  return { entities, evidence, claims, relationships, generatedAt: Number.isFinite(Date.parse(graph.generatedAt)) ? graph.generatedAt : new Date().toISOString() };
}

async function authorized(request, env) {
  const expected = env.INGEST_TOKEN;
  if (!expected) return false;
  const supplied = request.headers.get("authorization") || "";
  if (!supplied.startsWith("Bearer ")) return false;
  const encoder = new TextEncoder();
  const [a, b] = await Promise.all([
    crypto.subtle.digest("SHA-256", encoder.encode(expected)),
    crypto.subtle.digest("SHA-256", encoder.encode(supplied.slice(7)))
  ]);
  const left = new Uint8Array(a), right = new Uint8Array(b);
  let difference = 0;
  for (let i = 0; i < left.length; i++) difference |= left[i] ^ right[i];
  return difference === 0;
}

async function storeGraph(db, rawGraph, sourceStatus = {}) {
  const graph = validateGraph(rawGraph);
  const id = crypto.randomUUID();
  const capturedAt = graph.generatedAt;
  const statements = [db.prepare(
    "INSERT INTO snapshots (id, captured_at, created_at, entity_count, evidence_count, claim_count, relationship_count, source_status_json) VALUES (?, ?, ?, ?, ?, ?, ?, ?)"
  ).bind(id, capturedAt, new Date().toISOString(), graph.entities.length, graph.evidence.length, graph.claims.length, graph.relationships.length, safeJson(sourceStatus))];

  for (const item of graph.entities) statements.push(db.prepare(
    "INSERT INTO entities (snapshot_id, canonical_id, kind, display_name, network_json, address, underlying_entity_id) VALUES (?, ?, ?, ?, ?, ?, ?)"
  ).bind(id, item.canonicalId, item.kind, item.displayName, safeJson(item.network), item.address ?? null, item.underlyingEntityId ?? null));

  for (const item of graph.evidence) statements.push(db.prepare(
    "INSERT INTO evidence (snapshot_id, id, provider_id, provider_name, source_url, retrieved_at, provider_observed_at, network_json, network_scope, status, confidence, methodology, limitations_json) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
  ).bind(id, item.id, item.providerId, item.providerName, item.sourceUrl, item.retrievedAt, item.providerObservedAt ?? null, safeJson(item.network), item.networkScope ?? "unknown", item.status || "unverified", item.confidence || "low", item.methodology ?? null, safeJson(item.limitations ?? [])));

  for (const item of graph.claims) statements.push(db.prepare(
    "INSERT INTO claims (snapshot_id, id, subject_entity_id, predicate, object_value_json, unit, currency, as_of, evidence_ids_json, analysis_only) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)"
  ).bind(id, item.id, item.subjectEntityId, item.predicate, safeJson(item.objectValue), item.unit ?? null, item.currency ?? null, item.asOf, safeJson(item.evidenceIds), item.analysisOnly ? 1 : 0));

  for (const item of graph.relationships) statements.push(db.prepare(
    "INSERT INTO relationships (snapshot_id, id, from_entity_id, relation, to_entity_id, evidence_ids_json) VALUES (?, ?, ?, ?, ?, ?)"
  ).bind(id, item.id, item.fromEntityId, item.relation, item.toEntityId, safeJson(item.evidenceIds)));

  await db.batch(statements);
  await db.prepare("DELETE FROM snapshots WHERE id NOT IN (SELECT id FROM snapshots ORDER BY created_at DESC LIMIT 120)").run();
  return { id, capturedAt, entityCount: graph.entities.length, evidenceCount: graph.evidence.length, claimCount: graph.claims.length, relationshipCount: graph.relationships.length };
}

async function latestGraph(db) {
  const snapshot = await db.prepare("SELECT * FROM snapshots ORDER BY created_at DESC LIMIT 1").first();
  if (!snapshot) return null;
  const [entityRows, evidenceRows, claimRows, relationshipRows] = await Promise.all([
    db.prepare("SELECT * FROM entities WHERE snapshot_id = ? ORDER BY display_name").bind(snapshot.id).all(),
    db.prepare("SELECT * FROM evidence WHERE snapshot_id = ? ORDER BY provider_name").bind(snapshot.id).all(),
    db.prepare("SELECT * FROM claims WHERE snapshot_id = ? ORDER BY as_of DESC LIMIT 2500").bind(snapshot.id).all(),
    db.prepare("SELECT * FROM relationships WHERE snapshot_id = ? ORDER BY relation LIMIT 3000").bind(snapshot.id).all()
  ]);
  const parse = (value, fallback = null) => { try { return value == null ? fallback : JSON.parse(value); } catch { return fallback; } };
  return {
    snapshot: { id: snapshot.id, capturedAt: snapshot.captured_at, createdAt: snapshot.created_at, sourceStatus: parse(snapshot.source_status_json, {}) },
    graph: {
      generatedAt: snapshot.captured_at,
      entities: (entityRows.results || []).map(x => ({ kind: x.kind, canonicalId: x.canonical_id, displayName: x.display_name, ...(parse(x.network_json) ? { network: parse(x.network_json) } : {}), ...(x.address ? { address: x.address } : {}), ...(x.underlying_entity_id ? { underlyingEntityId: x.underlying_entity_id } : {}) })),
      evidence: (evidenceRows.results || []).map(x => ({ id: x.id, providerId: x.provider_id, providerName: x.provider_name, sourceUrl: x.source_url, retrievedAt: x.retrieved_at, ...(x.provider_observed_at ? { providerObservedAt: x.provider_observed_at } : {}), ...(parse(x.network_json) ? { network: parse(x.network_json) } : {}), ...(x.network_scope && x.network_scope !== "unknown" ? { networkScope: x.network_scope } : {}), status: x.status, confidence: x.confidence, ...(x.methodology ? { methodology: x.methodology } : {}), limitations: parse(x.limitations_json, []) })),
      claims: (claimRows.results || []).map(x => ({ id: x.id, subjectEntityId: x.subject_entity_id, predicate: x.predicate, objectValue: parse(x.object_value_json), ...(x.unit ? { unit: x.unit } : {}), ...(x.currency ? { currency: x.currency } : {}), asOf: x.as_of, evidenceIds: parse(x.evidence_ids_json, []), ...(x.analysis_only ? { analysisOnly: true } : {}) })),
      relationships: (relationshipRows.results || []).map(x => ({ id: x.id, fromEntityId: x.from_entity_id, relation: x.relation, toEntityId: x.to_entity_id, evidenceIds: parse(x.evidence_ids_json, []) }))
    }
  };
}

async function fetchSource(name, url, map, networkScope) {
  const started = Date.now();
  try {
    const response = await fetch(url, { headers: { accept: "application/json", "user-agent": "Qryntex-Intelligence/2.0" }, signal: AbortSignal.timeout(12_000) });
    if (!response.ok) throw new Error("HTTP " + response.status);
    const raw = await response.json();
    return { data: map(raw), status: "live", source: name, sourceUrl: url, networkScope, fetchedAt: new Date().toISOString(), latencyMs: Date.now() - started, error: null };
  } catch (error) {
    return { data: [], status: "unavailable", source: name, sourceUrl: url, networkScope, fetchedAt: null, latencyMs: Date.now() - started, error: error instanceof Error ? error.message : "Source unavailable" };
  }
}

function makeGraph(feeds) {
  const entities = [], evidence = [], claims = [], relationships = [];
  const addEvidence = (feed, providerId) => {
    if (feed.status !== "live" || !feed.fetchedAt) return null;
    const id = "evidence:" + providerId + ":" + feed.fetchedAt;
    evidence.push({ id, providerId, providerName: feed.source, sourceUrl: feed.sourceUrl, retrievedAt: feed.fetchedAt, networkScope: feed.networkScope, status: "unverified", confidence: "medium", methodology: "Scheduled public-provider capture by Qryntex; no independent corroboration performed.", limitations: ["Provider-reported data; field-level accuracy is not independently verified.", "Historical record reflects the provider response at retrieval time."] });
    return id;
  };
  const protocolEvidence = addEvidence(feeds.protocols, "defillama-protocols");
  const assetEvidence = addEvidence(feeds.assets, "coingecko-markets");
  const stableEvidence = addEvidence(feeds.stablecoins, "defillama-stablecoins");
  const addNetwork = name => {
    const label = String(name || "Unknown").trim();
    if (label.toLowerCase() === "base") {
      const id = "network:eip155:8453";
      entities.push({ kind: "network", canonicalId: id, displayName: "Base", network: { namespace: "eip155", chainId: "8453", name: "Base", environment: "mainnet" } });
      return id;
    }
    const id = "network:provider:" + encodeURIComponent(("defillama-chain:" + label).toLowerCase());
    entities.push({ kind: "network", canonicalId: id, displayName: label, network: { namespace: "provider", chainId: "defillama:" + label.toLowerCase(), name: label, environment: "mainnet" } });
    return id;
  };
  if (protocolEvidence) for (const p of feeds.protocols.data) {
    const id = "protocol:offchain:" + encodeURIComponent(("defillama:" + p.id).toLowerCase());
    entities.push({ kind: "protocol", canonicalId: id, displayName: p.name });
    for (const chain of (p.chains || []).slice(0, 8)) { const networkId = addNetwork(chain); relationships.push({ id: "rel:" + id + ":" + networkId, fromEntityId: id, relation: "deployed-on", toEntityId: networkId, evidenceIds: [protocolEvidence] }); }
    claims.push({ id: "claim:" + id + ":tvl:" + feeds.protocols.fetchedAt, subjectEntityId: id, predicate: "provider-reported-tvl", objectValue: p.tvl, unit: "USD", currency: "USD", asOf: feeds.protocols.fetchedAt, evidenceIds: [protocolEvidence] });
  }
  if (assetEvidence) for (const a of feeds.assets.data) {
    const id = "token:offchain:" + encodeURIComponent(("coingecko:" + a.id).toLowerCase());
    entities.push({ kind: "token", canonicalId: id, displayName: a.name });
    claims.push({ id: "claim:" + id + ":price:" + feeds.assets.fetchedAt, subjectEntityId: id, predicate: "provider-reported-market-price", objectValue: a.current_price, unit: "USD per token", currency: "USD", asOf: feeds.assets.fetchedAt, evidenceIds: [assetEvidence] });
    claims.push({ id: "claim:" + id + ":market-cap:" + feeds.assets.fetchedAt, subjectEntityId: id, predicate: "provider-reported-market-cap", objectValue: a.market_cap, unit: "USD", currency: "USD", asOf: feeds.assets.fetchedAt, evidenceIds: [assetEvidence] });
  }
  if (stableEvidence) for (const s of feeds.stablecoins.data) {
    const id = "stablecoin:offchain:" + encodeURIComponent(("defillama:" + s.id).toLowerCase());
    entities.push({ kind: "stablecoin", canonicalId: id, displayName: s.name });
    for (const chain of (s.chains || []).slice(0, 8)) { const networkId = addNetwork(chain); relationships.push({ id: "rel:" + id + ":" + networkId, fromEntityId: id, relation: "deployed-on", toEntityId: networkId, evidenceIds: [stableEvidence] }); }
    if (typeof s.circulating?.peggedUSD === "number") claims.push({ id: "claim:" + id + ":circulating:" + feeds.stablecoins.fetchedAt, subjectEntityId: id, predicate: "provider-reported-circulating-value", objectValue: s.circulating.peggedUSD, unit: "USD-equivalent", currency: "USD", asOf: feeds.stablecoins.fetchedAt, evidenceIds: [stableEvidence] });
  }
  const seen = new Set();
  const uniqueEntities = entities.filter(item => { if (seen.has(item.canonicalId)) return false; seen.add(item.canonicalId); return true; });
  return { generatedAt: new Date().toISOString(), entities: uniqueEntities, evidence, claims, relationships };
}

async function captureAndStore(env) {
  const [protocols, assets, stablecoins] = await Promise.all([
    fetchSource("DefiLlama · Multi-chain protocols", "https://api.llama.fi/protocols", raw => Array.isArray(raw) ? raw.filter(p => p && typeof p.id === "string" && typeof p.name === "string" && Number.isFinite(p.tvl) && Array.isArray(p.chains)).sort((a,b) => b.tvl - a.tvl).slice(0, 80) : [], "multi-chain-mainnet"),
    fetchSource("CoinGecko · Markets", "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=20&page=1&sparkline=false", raw => Array.isArray(raw) ? raw.filter(x => x && typeof x.id === "string" && Number.isFinite(x.current_price)).slice(0,20) : [], "global"),
    fetchSource("DefiLlama · Stablecoins", "https://stablecoins.llama.fi/stablecoins?includePrices=true", raw => { const list = Array.isArray(raw?.peggedAssets) ? raw.peggedAssets : []; return list.filter(x => x && typeof x.id === "string" && typeof x.name === "string").sort((a,b) => (b.circulating?.peggedUSD || 0) - (a.circulating?.peggedUSD || 0)).slice(0,40); }, "multi-chain-mainnet")
  ]);
  const feeds = { protocols, assets, stablecoins };
  const liveSources = Object.values(feeds).filter(x => x.status === "live").length;
  if (!liveSources) throw new Error("All scheduled data sources are unavailable; no empty snapshot was written.");
  const graph = makeGraph(feeds);
  const sourceStatus = Object.fromEntries(Object.entries(feeds).map(([key, value]) => [key, { source: value.source, sourceUrl: value.sourceUrl, networkScope: value.networkScope, status: value.status, fetchedAt: value.fetchedAt, latencyMs: value.latencyMs, error: value.error }]));
  return storeGraph(env.DB, graph, sourceStatus);
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("origin");
    if (!allowedOrigin(origin, env.ALLOWED_ORIGINS)) return json({ error: "Origin is not allowed." }, 403);
    const cors = origin ? { "access-control-allow-origin": origin, "access-control-allow-methods": "GET,POST,OPTIONS", "access-control-allow-headers": "Content-Type,Authorization", "access-control-max-age": "86400", "vary": "Origin" } : {};
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    const url = new URL(request.url);
    try {
      if (request.method === "GET" && url.pathname === "/v1/me") {
        if (!env.FIREBASE_PROJECT_ID || env.FIREBASE_PROJECT_ID.startsWith("REPLACE_")) return json({ error: "Email identity verification is not configured." }, 503, cors);
        const authorization = request.headers.get("authorization") || "";
        if (!authorization.startsWith("Bearer ")) return json({ error: "Authentication required." }, 401, cors);
        try {
          const identity = await verifyFirebaseIdToken(authorization.slice(7), { projectId: env.FIREBASE_PROJECT_ID, requireVerifiedEmail: true });
          return json({ authenticated: true, user: { uid: identity.uid, email: identity.email, emailVerified: identity.emailVerified } }, 200, { ...cors, "cache-control": "no-store" });
        } catch (error) {
          const message = error instanceof Error ? error.message : "";
          const unavailable = message.includes("signing-key service") || message.includes("signing-key response");
          return json({ error: unavailable ? "Identity verification is temporarily unavailable." : "A valid, email-verified Qryntex account is required." }, unavailable ? 503 : 401, { ...cors, "cache-control": "no-store" });
        }
      }
      if (request.method === "GET" && url.pathname === "/health") {
        await env.DB.prepare("SELECT 1 AS ok").first();
        return json({ status: "ok", service: "qryntex-intelligence-api", database: "connected", timestamp: new Date().toISOString() }, 200, cors);
      }
      if (request.method === "GET" && url.pathname === "/v1/snapshots") {
        const result = await env.DB.prepare("SELECT id, captured_at AS capturedAt, created_at AS createdAt, entity_count AS entityCount, evidence_count AS evidenceCount, claim_count AS claimCount, relationship_count AS relationshipCount, source_status_json AS sourceStatusJson FROM snapshots ORDER BY created_at DESC LIMIT 30").all();
        return json({ snapshots: (result.results || []).map(row => ({ ...row, sourceStatus: (() => { try { return JSON.parse(row.sourceStatusJson || "{}"); } catch { return {}; } })(), sourceStatusJson: undefined })) }, 200, { ...cors, "cache-control": "public, max-age=60, stale-while-revalidate=300" });
      }
      if (request.method === "GET" && url.pathname === "/v1/graph/latest") {
        const result = await latestGraph(env.DB);
        return json(result || { snapshot: null, graph: null }, 200, { ...cors, "cache-control": "public, max-age=60, stale-while-revalidate=300" });
      }
      if (request.method === "POST" && url.pathname === "/v1/ingest") {
        if (!await authorized(request, env)) return json({ error: env.INGEST_TOKEN ? "Unauthorized." : "Ingestion is not configured." }, env.INGEST_TOKEN ? 401 : 503, cors);
        const length = Number(request.headers.get("content-length") || 0);
        if (length > MAX_BODY_BYTES) return json({ error: "Payload exceeds 1 MB." }, 413, cors);
        const raw = await request.text();
        if (new TextEncoder().encode(raw).byteLength > MAX_BODY_BYTES) return json({ error: "Payload exceeds 1 MB." }, 413, cors);
        let payload;
        try { payload = JSON.parse(raw); } catch { return json({ error: "Invalid JSON." }, 400, cors); }
        try { validateGraph(payload.graph); } catch (error) { return json({ error: error instanceof Error ? error.message : "Invalid graph payload." }, 400, cors); }
        const summary = await storeGraph(env.DB, payload.graph, payload.sourceStatus || {});
        return json({ accepted: true, snapshot: summary }, 201, cors);
      }
      return json({ error: "Not found." }, 404, cors);
    } catch (error) {
      return json({ error: error instanceof Error ? error.message : "Internal service error." }, 500, cors);
    }
  },
  async scheduled(_event, env, ctx) {
    ctx.waitUntil(captureAndStore(env).catch(error => console.error("Qryntex scheduled capture failed:", error)));
  }
};

export { captureAndStore, makeGraph, storeGraph };
