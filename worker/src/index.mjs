import { verifyFirebaseIdToken } from "./firebaseAuth.mjs";
import { handleX402Request } from "./x402.mjs";
import { buildWalletLoginMessage, isWalletAddress, randomHex, recoverWalletSigner, sha256Hex, WALLET_LOGIN_CHAIN_ID, WALLET_NONCE_TTL_MS, WALLET_SESSION_TTL_MS } from "./walletAuth.mjs";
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


const ADMIN_CATEGORIES = new Set(["projects","fundraising","vcs","articles","airdrops","unlocks","grants","events","sources"]);

const walletOrigin = request => request.headers.get("origin") || "";
function walletBearer(request) {
  const value = request.headers.get("authorization") || "";
  return value.startsWith("Bearer ") ? value.slice(7).trim() : "";
}
async function walletSession(request, env) {
  if (!env.DB) return { error:"Wallet authentication storage is unavailable.", status:503 };
  const origin=walletOrigin(request),token=walletBearer(request);
  if (!origin || !allowedOrigin(origin,env.ALLOWED_ORIGINS)) return { error:"The request origin is not allowed.", status:403 };
  if (!/^[a-f0-9]{64}$/i.test(token)) return { error:"A valid wallet session is required.", status:401 };
  const tokenHash=await sha256Hex(token),now=new Date().toISOString();
  const session=await env.DB.prepare("SELECT id,wallet_address,origin,chain_id,expires_at FROM wallet_auth_sessions WHERE token_hash=? AND revoked_at IS NULL AND expires_at>? LIMIT 1").bind(tokenHash,now).first();
  if (!session || session.origin!==origin || session.chain_id!==WALLET_LOGIN_CHAIN_ID) return { error:"Wallet session is invalid, expired or bound to another origin.", status:401 };
  await env.DB.prepare("UPDATE wallet_auth_sessions SET last_seen_at=? WHERE id=? AND revoked_at IS NULL").bind(now,session.id).run();
  return { session };
}
async function createWalletNonce(request, env, cors) {
  if (!env.DB) return json({error:"Wallet authentication storage is not provisioned. Apply D1 migration 0004 first."},503,cors);
  const origin=walletOrigin(request);
  if (!origin || !allowedOrigin(origin,env.ALLOWED_ORIGINS)) return json({error:"A configured browser origin is required."},403,cors);
  let input; try { input=await readJsonBody(request,4_000); } catch(error) { return json({error:error.message},400,cors); }
  const address=String(input?.address||"");
  if (!isWalletAddress(address)) return json({error:"Enter a valid EVM wallet address."},400,cors);
  if (Number(input?.chainId)!==WALLET_LOGIN_CHAIN_ID) return json({error:"Wallet login is currently restricted to Base Sepolia (84532)."},400,cors);
  const normalized=address.toLowerCase(),now=new Date(),issuedAt=now.toISOString(),expiresAt=new Date(now.getTime()+WALLET_NONCE_TTL_MS).toISOString();
  const cutoff=new Date(now.getTime()-15*60*1000).toISOString();
  const recent=await env.DB.prepare("SELECT COUNT(*) AS total FROM wallet_auth_nonces WHERE wallet_address=? AND created_at>?").bind(normalized,cutoff).first();
  if (Number(recent?.total||0)>=8) return json({error:"Too many sign-in challenges for this wallet. Wait 15 minutes and try again."},429,cors);
  const nonce=randomHex(32),nonceHash=await sha256Hex(nonce),id=crypto.randomUUID();
  const message=buildWalletLoginMessage({address,origin,nonce,issuedAt,expiresAt});
  await env.DB.prepare("INSERT INTO wallet_auth_nonces (id,wallet_address,nonce_hash,message_text,origin,chain_id,issued_at,expires_at,created_at) VALUES (?,?,?,?,?,?,?,?,?)")
    .bind(id,normalized,nonceHash,message,origin,WALLET_LOGIN_CHAIN_ID,issuedAt,expiresAt,issuedAt).run();
  await env.DB.prepare("DELETE FROM wallet_auth_nonces WHERE expires_at<? OR created_at<?").bind(issuedAt,cutoff).run();
  await env.DB.prepare("DELETE FROM wallet_auth_sessions WHERE expires_at<? OR revoked_at IS NOT NULL").bind(issuedAt).run();
  return json({challengeId:id,message,expiresAt,chainId:WALLET_LOGIN_CHAIN_ID},200,{...cors,"cache-control":"no-store"});
}
async function verifyWalletNonce(request, env, cors) {
  if (!env.DB) return json({error:"Wallet authentication storage is not provisioned. Apply D1 migration 0004 first."},503,cors);
  const origin=walletOrigin(request);
  if (!origin || !allowedOrigin(origin,env.ALLOWED_ORIGINS)) return json({error:"A configured browser origin is required."},403,cors);
  let input; try { input=await readJsonBody(request,6_000); } catch(error) { return json({error:error.message},400,cors); }
  const challengeId=String(input?.challengeId||""),address=String(input?.address||""),signature=String(input?.signature||"");
  if (!/^[a-f0-9-]{36}$/i.test(challengeId) || !isWalletAddress(address)) return json({error:"The wallet challenge or address is invalid."},400,cors);
  const now=new Date().toISOString(),normalized=address.toLowerCase();
  const challenge=await env.DB.prepare("SELECT * FROM wallet_auth_nonces WHERE id=? AND wallet_address=? AND origin=? AND chain_id=? AND consumed_at IS NULL AND expires_at>? LIMIT 1")
    .bind(challengeId,normalized,origin,WALLET_LOGIN_CHAIN_ID,now).first();
  if (!challenge) return json({error:"This sign-in challenge is invalid, expired, already used or bound to another wallet/origin."},401,cors);
  const nonceMatch=challenge.message_text.match(/(?:^|\n)Nonce: ([a-f0-9]{64})(?:\n|$)/i);
  if (!nonceMatch || await sha256Hex(nonceMatch[1])!==challenge.nonce_hash) return json({error:"The stored sign-in challenge failed its integrity check."},401,cors);
  const attempt=await env.DB.prepare("UPDATE wallet_auth_nonces SET attempts=attempts+1 WHERE id=? AND consumed_at IS NULL AND expires_at>? AND attempts<5 RETURNING attempts").bind(challengeId,now).first();
  if (!attempt) return json({error:"This sign-in challenge has reached its verification limit or expired. Request a new challenge."},429,cors);
  let recovered;
  try { recovered=await recoverWalletSigner(challenge.message_text,signature); }
  catch { return json({error:"Wallet signature verification failed. Sign the exact Qryntex login message."},401,cors); }
  if (recovered!==normalized) return json({error:"The signature does not match the challenged wallet address."},401,cors);
  const consumed=await env.DB.prepare("UPDATE wallet_auth_nonces SET consumed_at=? WHERE id=? AND consumed_at IS NULL AND expires_at>? RETURNING id")
    .bind(now,challengeId,now).first();
  if (!consumed) return json({error:"This sign-in challenge was already consumed or expired. Request a new one."},409,cors);
  const accessToken=randomHex(32),tokenHash=await sha256Hex(accessToken),sessionId=crypto.randomUUID();
  const expiresAt=new Date(Date.now()+WALLET_SESSION_TTL_MS).toISOString();
  await env.DB.prepare("INSERT INTO wallet_auth_sessions (id,wallet_address,token_hash,origin,chain_id,created_at,expires_at,last_seen_at) VALUES (?,?,?,?,?,?,?,?)")
    .bind(sessionId,normalized,tokenHash,origin,WALLET_LOGIN_CHAIN_ID,now,expiresAt,now).run();
  return json({authenticated:true,accessToken,tokenType:"Bearer",expiresAt,user:{address:normalized,chainId:WALLET_LOGIN_CHAIN_ID}},200,{...cors,"cache-control":"no-store"});
}

const DEFAULT_SITE_SETTINGS = { companyName:"Qryntex", tagline:"DeFi-native intelligence and on-chain infrastructure · Multichain by architecture, Base-first by execution", description:"Qryntex is an early-stage DeFi-native Web3 intelligence and infrastructure project connecting on-chain research, wallet safety, testnet DeFi workflows, business operations and evidence-led data.", operatorStatus:"Independent early-stage project. No incorporated legal entity is represented by this profile.", email:"qryntexbusiness@gmail.com", x:"https://x.com/QryntexHQ", linkedin:"https://www.linkedin.com/company/qryntex", telegram:"https://t.me/qryntex", website:"https://vpwriter50.github.io/Qryntex-Open-Source/" };
function parseJson(value, fallback = {}) { try { return value == null ? fallback : JSON.parse(value); } catch { return fallback; } }
function slugValue(value) { return String(value || "").toLowerCase().trim().replace(/[^a-z0-9]+/g,"-").replace(/^-|-$/g,"").slice(0,80); }
async function adminIdentity(request, env) {
  if (!env.ADMIN_WALLET_ADDRESSES && (!env.FIREBASE_PROJECT_ID || !env.ADMIN_UIDS)) return { error:"Admin access is not configured on the server.", status:503 };
  const authorization = request.headers.get("authorization") || "";
  if (!authorization.startsWith("Bearer ")) return { error:"Administrator authentication required.", status:401 };
  const bearer=authorization.slice(7).trim();
  // Wallet sessions are opaque 256-bit tokens, not JWTs. Verify them against
  // D1, the browser origin and the configured owner-wallet allowlist.
  if (/^[a-f0-9]{64}$/i.test(bearer)) {
    if (!env.ADMIN_WALLET_ADDRESSES) return { error:"Owner wallet administration is not configured on the server.", status:503 };
    const auth=await walletSession(request,env);
    if (auth.error) return auth;
    const ownerAddresses=env.ADMIN_WALLET_ADDRESSES.split(",").map(value=>value.trim().toLowerCase()).filter(Boolean);
    const address=String(auth.session.wallet_address||"").toLowerCase();
    const isOwner=ownerAddresses.includes(address);
    let isDelegated=false;
    if (!isOwner) {
      const delegated=await env.DB.prepare("SELECT wallet_address FROM admin_wallet_allowlist WHERE wallet_address=? AND revoked_at IS NULL LIMIT 1").bind(address).first();
      isDelegated=Boolean(delegated);
    }
    if (!isOwner && !isDelegated) return { error:"This connected wallet is not on the Qryntex administrator allowlist.", status:403 };
    return { identity:{uid:"wallet:"+address,walletAddress:address,chainId:auth.session.chain_id,authType:"wallet",isOwner} };
  }
  if (!env.FIREBASE_PROJECT_ID || !env.ADMIN_UIDS) return { error:"Admin access is not configured on the server.", status:503 };
  try {
    const identity = await verifyFirebaseIdToken(bearer, { projectId:env.FIREBASE_PROJECT_ID, requireVerifiedEmail:true });
    const allowlist = env.ADMIN_UIDS.split(",").map(value=>value.trim()).filter(Boolean);
    if (!allowlist.includes(identity.uid)) return { error:"This verified account is not on the Qryntex administrator allowlist.", status:403 };
    return { identity };
  } catch {
    return { error:"A valid, email-verified Qryntex identity is required.", status:401 };
  }
}
async function auditAdmin(db, actor, action, resourceType, resourceId, details = {}) {
  await db.prepare("INSERT INTO admin_audit_log (id,actor_uid,action,resource_type,resource_id,details_json,created_at) VALUES (?,?,?,?,?,?,?)")
    .bind(crypto.randomUUID(),actor,action,resourceType,resourceId || null,safeJson(details),new Date().toISOString()).run();
}
function recordShape(row) {
  return { id:row.id, category:row.category, title:row.title, slug:row.slug, summary:row.summary, body:parseJson(row.body_json), sourceUrl:row.source_url, status:row.status, createdAt:row.created_at, updatedAt:row.updated_at };
}
async function readJsonBody(request, limit = 100_000) {
  const length=Number(request.headers.get("content-length")||0);
  if(length>limit) throw new Error("Payload is too large.");
  const raw=await request.text();
  if(new TextEncoder().encode(raw).byteLength>limit) throw new Error("Payload is too large.");
  try { return JSON.parse(raw); } catch { throw new Error("Invalid JSON."); }
}
function validateRecord(input) {
  if(!input || typeof input!=="object" || !ADMIN_CATEGORIES.has(input.category)) throw new Error("Choose a supported content category.");
  const title=String(input.title||"").trim(), summary=String(input.summary||"").trim(), slug=slugValue(input.slug||title);
  if(!title || title.length>160 || !slug) throw new Error("A title between 1 and 160 characters is required.");
  if(summary.length>1200) throw new Error("Summary exceeds 1,200 characters.");
  if(input.sourceUrl && (typeof input.sourceUrl!=="string" || !/^https:\/\/[^ ]+/i.test(input.sourceUrl))) throw new Error("Source URL must use HTTPS.");
  if(!["draft","published","archived"].includes(input.status)) throw new Error("Invalid publication status.");
  const body=input.body??{};
  if(!body || typeof body!=="object" || Array.isArray(body) || JSON.stringify(body).length>30_000) throw new Error("Additional fields must be a JSON object under 30 KB.");
  return { category:input.category,title,slug,summary,sourceUrl:input.sourceUrl||null,status:input.status,body };
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("origin");
    if (!allowedOrigin(origin, env.ALLOWED_ORIGINS)) return json({ error: "Origin is not allowed." }, 403);
    const cors = origin ? { "access-control-allow-origin": origin, "access-control-allow-methods": "GET,POST,PUT,PATCH,DELETE,OPTIONS", "access-control-allow-headers": "Content-Type,Authorization,PAYMENT-SIGNATURE,X-PAYMENT", "access-control-expose-headers": "PAYMENT-REQUIRED,PAYMENT-RESPONSE,X-PAYMENT-RESPONSE", "access-control-max-age": "86400", "vary": "Origin" } : {};
    if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors });
    const url = new URL(request.url);
    try {
      if (url.pathname.startsWith("/v1/x402/")) {
        const response = await handleX402Request(request, env);
        const headers = new Headers(response.headers);
        for (const [key, value] of Object.entries(cors)) headers.set(key, value);
        if (origin) headers.set("access-control-expose-headers", "PAYMENT-REQUIRED,PAYMENT-RESPONSE,X-PAYMENT-RESPONSE");
        return new Response(response.body, { status: response.status, statusText: response.statusText, headers });
      }
      if (url.pathname==="/v1/auth/nonce" && request.method==="POST") return await createWalletNonce(request,env,cors);
      if (url.pathname==="/v1/auth/verify" && request.method==="POST") return await verifyWalletNonce(request,env,cors);
      if (url.pathname==="/v1/auth/me" && request.method==="GET") {
        const auth=await walletSession(request,env);
        if(auth.error) return json({error:auth.error},auth.status,{...cors,"cache-control":"no-store"});
        return json({authenticated:true,user:{address:auth.session.wallet_address,chainId:auth.session.chain_id},expiresAt:auth.session.expires_at},200,{...cors,"cache-control":"no-store"});
      }
      if (url.pathname==="/v1/auth/logout" && request.method==="POST") {
        const auth=await walletSession(request,env);
        if(auth.error) return json({error:auth.error},auth.status,{...cors,"cache-control":"no-store"});
        const now=new Date().toISOString();
        await env.DB.prepare("UPDATE wallet_auth_sessions SET revoked_at=? WHERE id=? AND revoked_at IS NULL").bind(now,auth.session.id).run();
        return json({loggedOut:true},200,{...cors,"cache-control":"no-store"});
      }
      if (url.pathname==="/v1/profile" && (request.method==="GET" || request.method==="PUT")) {
        const auth=await walletSession(request,env);
        if(auth.error) return json({error:auth.error},auth.status,{...cors,"cache-control":"no-store"});
        const wallet=String(auth.session.wallet_address).toLowerCase();
        if(request.method==="GET") {
          const profile=await env.DB.prepare("SELECT wallet_address,username,region,created_at,updated_at FROM wallet_profiles WHERE wallet_address=? LIMIT 1").bind(wallet).first();
          return json({profile:profile?{walletAddress:profile.wallet_address,username:profile.username,region:profile.region,createdAt:profile.created_at,updatedAt:profile.updated_at}:null},200,{...cors,"cache-control":"no-store"});
        }
        let input; try { input=await readJsonBody(request,4_000); } catch(error) { return json({error:error.message},400,cors); }
        const username=String(input?.username||"").trim().replace(/^@/,"");
        const region=String(input?.region||"IND").toUpperCase();
        const validRegions=new Set(["IND","EU","UAE","UK","MALAY","JAP","SKOREA","HK","AUS","NZ","SINGAPORE","USA","CANADA","LATAM"]);
        if(!/^[a-zA-Z0-9._-]{3,24}$/.test(username)) return json({error:"Username must be 3–24 characters using letters, numbers, dots, underscores or hyphens."},400,cors);
        if(!validRegions.has(region)) return json({error:"Choose a supported Qryntex region."},400,cors);
        const now=new Date().toISOString();
        try {
          await env.DB.prepare("INSERT INTO wallet_profiles (wallet_address,username,region,created_at,updated_at) VALUES (?,?,?,?,?) ON CONFLICT(wallet_address) DO UPDATE SET region=excluded.region,updated_at=excluded.updated_at")
            .bind(wallet,username,region,now,now).run();
        } catch(error) {
          if(String(error).includes("UNIQUE")) return json({error:"That Qryntex username is already taken. Choose another."},409,cors);
          throw error;
        }
        const profile=await env.DB.prepare("SELECT wallet_address,username,region,created_at,updated_at FROM wallet_profiles WHERE wallet_address=? LIMIT 1").bind(wallet).first();
        return json({profile:{walletAddress:profile.wallet_address,username:profile.username,region:profile.region,createdAt:profile.created_at,updatedAt:profile.updated_at}},200,{...cors,"cache-control":"no-store"});
      }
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

      if (url.pathname.startsWith("/v1/admin/")) {
        const auth = await adminIdentity(request, env);
        if (auth.error) return json({ error:auth.error },auth.status,cors);
        const actor=auth.identity.uid;
        if(request.method==="GET" && url.pathname==="/v1/admin/me") return json({authenticated:true,admin:true,owner:auth.identity.isOwner===true,user:{uid:actor,email:auth.identity.email??null,emailVerified:auth.identity.emailVerified??false,walletAddress:auth.identity.walletAddress??null,authType:auth.identity.authType??"firebase",chainId:auth.identity.chainId??null}},200,{...cors,"cache-control":"no-store"});
        if(url.pathname==="/v1/admin/wallets" && auth.identity.isOwner!==true) return json({error:"Only the Qryntex owner wallet can grant or revoke administrator access."},403,cors);
        if(request.method==="GET" && url.pathname==="/v1/admin/wallets") {
          const ownerAddresses=(env.ADMIN_WALLET_ADDRESSES||"").split(",").map(value=>value.trim().toLowerCase()).filter(Boolean);
          const result=await env.DB.prepare("SELECT wallet_address,label,granted_by,created_at FROM admin_wallet_allowlist WHERE revoked_at IS NULL ORDER BY created_at DESC").all();
          return json({wallets:[...ownerAddresses.map(walletAddress=>({walletAddress, label:"Owner", owner:true})),...(result.results||[]).map(row=>({walletAddress:row.wallet_address,label:row.label,owner:false,grantedBy:row.granted_by,createdAt:row.created_at}))]},200,{...cors,"cache-control":"no-store"});
        }
        if(request.method==="POST" && url.pathname==="/v1/admin/wallets") {
          let input; try { input=await readJsonBody(request,4_000); } catch(e) { return json({error:e.message},400,cors); }
          const wallet=String(input?.walletAddress||"").toLowerCase(),label=String(input?.label||"").trim().slice(0,80);
          if(!isWalletAddress(wallet)) return json({error:"Enter a valid EVM wallet address."},400,cors);
          if((env.ADMIN_WALLET_ADDRESSES||"").split(",").map(value=>value.trim().toLowerCase()).includes(wallet)) return json({error:"The owner wallet is already permanently authorized."},409,cors);
          const now=new Date().toISOString();
          await env.DB.prepare("INSERT INTO admin_wallet_allowlist (wallet_address,label,granted_by,created_at,revoked_at) VALUES (?,?,?,?,NULL) ON CONFLICT(wallet_address) DO UPDATE SET label=excluded.label,granted_by=excluded.granted_by,created_at=excluded.created_at,revoked_at=NULL")
            .bind(wallet,label,auth.identity.walletAddress,now).run();
          await auditAdmin(env.DB,actor,"grant_admin_wallet","admin_wallet",wallet,{label});
          return json({granted:true,walletAddress:wallet,label},201,cors);
        }
        const adminWalletMatch=url.pathname.match(/^\/v1\/admin\/wallets\/(0x[0-9a-fA-F]{40})$/);
        if(adminWalletMatch && request.method==="DELETE") {
          const wallet=adminWalletMatch[1].toLowerCase();
          if((env.ADMIN_WALLET_ADDRESSES||"").split(",").map(value=>value.trim().toLowerCase()).includes(wallet)) return json({error:"The owner wallet cannot be revoked."},403,cors);
          const now=new Date().toISOString();
          const result=await env.DB.prepare("UPDATE admin_wallet_allowlist SET revoked_at=? WHERE wallet_address=? AND revoked_at IS NULL").bind(now,wallet).run();
          if(!result.meta?.changes) return json({error:"No active delegated administrator was found."},404,cors);
          await auditAdmin(env.DB,actor,"revoke_admin_wallet","admin_wallet",wallet,{});
          return json({revoked:true,walletAddress:wallet},200,cors);
        }
        if (request.method==="GET" && url.pathname==="/v1/admin/records") {
          const category=url.searchParams.get("category");
          const result=category && ADMIN_CATEGORIES.has(category)
            ? await env.DB.prepare("SELECT * FROM content_records WHERE category=? ORDER BY updated_at DESC LIMIT 500").bind(category).all()
            : await env.DB.prepare("SELECT * FROM content_records ORDER BY updated_at DESC LIMIT 500").all();
          return json({records:(result.results||[]).map(recordShape)},200,{...cors,"cache-control":"no-store"});
        }
        if (request.method==="POST" && url.pathname==="/v1/admin/records") {
          let input; try { input=validateRecord(await readJsonBody(request)); } catch(e) { return json({error:e.message},400,cors); }
          const id=crypto.randomUUID(),now=new Date().toISOString();
          try {
            await env.DB.prepare("INSERT INTO content_records (id,category,title,slug,summary,body_json,source_url,status,created_at,updated_at,updated_by) VALUES (?,?,?,?,?,?,?,?,?,?,?)")
              .bind(id,input.category,input.title,input.slug,input.summary,safeJson(input.body),input.sourceUrl,input.status,now,now,actor).run();
          } catch(e) { if(String(e).includes("UNIQUE")) return json({error:"That slug is already in use. Change the title."},409,cors); throw e; }
          await auditAdmin(env.DB,actor,"create","content_record",id,{category:input.category,title:input.title,status:input.status});
          return json({record:{id,...input,createdAt:now,updatedAt:now}},201,cors);
        }
        const recordMatch=url.pathname.match(/^\/v1\/admin\/records\/([a-f0-9-]{36})$/i);
        if(recordMatch && request.method==="PUT") {
          let input; try { input=validateRecord(await readJsonBody(request)); } catch(e) { return json({error:e.message},400,cors); }
          const id=recordMatch[1],now=new Date().toISOString();
          try {
            const result=await env.DB.prepare("UPDATE content_records SET category=?,title=?,slug=?,summary=?,body_json=?,source_url=?,status=?,updated_at=?,updated_by=? WHERE id=?")
              .bind(input.category,input.title,input.slug,input.summary,safeJson(input.body),input.sourceUrl,input.status,now,actor,id).run();
            if(!result.meta?.changes) return json({error:"Record not found."},404,cors);
          } catch(e) { if(String(e).includes("UNIQUE")) return json({error:"That slug is already in use."},409,cors); throw e; }
          await auditAdmin(env.DB,actor,"update","content_record",id,{category:input.category,title:input.title,status:input.status});
          return json({updated:true,id,updatedAt:now},200,cors);
        }
        if(recordMatch && request.method==="DELETE") {
          const id=recordMatch[1];
          const existing=await env.DB.prepare("SELECT title,category FROM content_records WHERE id=?").bind(id).first();
          if(!existing) return json({error:"Record not found."},404,cors);
          await env.DB.prepare("DELETE FROM content_records WHERE id=?").bind(id).run();
          await auditAdmin(env.DB,actor,"delete","content_record",id,{category:existing.category,title:existing.title});
          return json({deleted:true,id},200,cors);
        }
        if(request.method==="GET" && url.pathname==="/v1/admin/submissions") {
          const result=await env.DB.prepare("SELECT * FROM public_submissions ORDER BY CASE status WHEN 'pending' THEN 0 ELSE 1 END,created_at DESC LIMIT 300").all();
          return json({submissions:(result.results||[]).map(row=>({id:row.id,category:row.category,title:row.title,payload:parseJson(row.payload_json),submitterEmail:row.submitter_email,status:row.status,createdAt:row.created_at,reviewedAt:row.reviewed_at,reviewNote:row.review_note}))},200,{...cors,"cache-control":"no-store"});
        }
        const submissionMatch=url.pathname.match(/^\/v1\/admin\/submissions\/([a-f0-9-]{36})$/i);
        if(submissionMatch && request.method==="PATCH") {
          let input; try { input=await readJsonBody(request,10_000); } catch(e) { return json({error:e.message},400,cors); }
          if(!["approved","rejected"].includes(input.status)) return json({error:"Choose approved or rejected."},400,cors);
          const id=submissionMatch[1],row=await env.DB.prepare("SELECT * FROM public_submissions WHERE id=?").bind(id).first();
          if(!row) return json({error:"Submission not found."},404,cors);
          if(row.status!=="pending") return json({error:"This submission has already been reviewed."},409,cors);
          const now=new Date().toISOString();
          await env.DB.prepare("UPDATE public_submissions SET status=?,reviewed_at=?,reviewed_by=? WHERE id=?").bind(input.status,now,actor,id).run();
          if(input.status==="approved") {
            const payload=parseJson(row.payload_json,{});
            const title=String(payload.title||row.title).trim().slice(0,160);
            const slug=slugValue(title)+"-"+id.slice(0,8);
            await env.DB.prepare("INSERT INTO content_records (id,category,title,slug,summary,body_json,source_url,status,created_at,updated_at,updated_by) VALUES (?,?,?,?,?,?,?,?,?,?,?)")
              .bind(crypto.randomUUID(),row.category,title,slug,String(payload.summary||"").slice(0,1200),safeJson(payload),typeof payload.sourceUrl==="string" && /^https:\/\//i.test(payload.sourceUrl)?payload.sourceUrl:null,"draft",now,now,actor).run();
          }
          await auditAdmin(env.DB,actor,"review_"+input.status,"submission",id,{title:row.title});
          return json({reviewed:true,status:input.status},200,cors);
        }
        if(request.method==="GET" && url.pathname==="/v1/admin/settings") {
          const result=await env.DB.prepare("SELECT setting_key,value_json FROM site_settings").all();
          const settings={...DEFAULT_SITE_SETTINGS};
          for(const row of result.results||[]) settings[row.setting_key]=parseJson(row.value_json);
          return json({settings},200,{...cors,"cache-control":"no-store"});
        }
        if(request.method==="PUT" && url.pathname==="/v1/admin/settings") {
          let input; try { input=await readJsonBody(request,20_000); } catch(e) { return json({error:e.message},400,cors); }
          const allowed=["companyName","tagline","description","operatorStatus","email","x","linkedin","telegram","website"];
          const settings={};
          for(const key of allowed) {
            const value=String(input[key]??DEFAULT_SITE_SETTINGS[key]).trim();
            if(value.length>1200) return json({error:"A project identity setting is too long."},400,cors);
            if(["x","linkedin","telegram","website"].includes(key) && value && !/^https:\/\/[^ ]+/i.test(value)) return json({error:key+" must be an HTTPS URL."},400,cors);
            if(key==="email" && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) return json({error:"Enter a valid contact email."},400,cors);
            settings[key]=value;
          }
          const now=new Date().toISOString();
          for(const [key,value] of Object.entries(settings)) await env.DB.prepare("INSERT INTO site_settings (setting_key,value_json,updated_at,updated_by) VALUES (?,?,?,?) ON CONFLICT(setting_key) DO UPDATE SET value_json=excluded.value_json,updated_at=excluded.updated_at,updated_by=excluded.updated_by")
            .bind(key,safeJson(value),now,actor).run();
          await auditAdmin(env.DB,actor,"update","site_settings","company_profile",{keys:allowed});
          return json({saved:true,settings},200,cors);
        }
        if(request.method==="GET" && url.pathname==="/v1/admin/feature-controls") {
          const result=await env.DB.prepare("SELECT feature_key AS key,enabled,mode,message,updated_at AS updatedAt,updated_by AS updatedBy FROM feature_controls ORDER BY feature_key").all();
          return json({controls:(result.results||[]).map(item=>({...item,enabled:Boolean(item.enabled)}))},200,{...cors,"cache-control":"no-store"});
        }
        if(request.method==="PUT" && url.pathname==="/v1/admin/feature-controls") {
          let input; try { input=await readJsonBody(request,30_000); } catch(e) { return json({error:e.message},400,cors); }
          const allowed=new Set(["home","markets","trade","settlement","business","ecosystem","multichain","defi","stablecoins","rwa","projects","capital","opportunities","directory","testnet","tokenstudio","approvals","onchain","tokenanalytics","qrynlifecycle","developer","wallet","watchlist","diligence","research","engine","security","quality","account","tokenutility","usecases","about","userguide","faq","privacy","terms","userdashboard","regulatory","business.work","business.trade","business.payments","business.treasury","business.trust","business.credit"]);
          if(!Array.isArray(input.controls)||input.controls.length>60) return json({error:"Controls must be an array with at most 60 entries."},400,cors);
          const seen=new Set(),now=new Date().toISOString(),saved=[];
          for(const item of input.controls) {
            if(!item||!allowed.has(item.key)||seen.has(item.key)||typeof item.enabled!=="boolean"||!["normal","limited","maintenance","hidden"].includes(item.mode)||typeof (item.message??"")!=="string"||(item.message??"").length>300) return json({error:"A feature control contains an unsupported key or invalid value."},400,cors);
            if(item.key==="home"&&(!item.enabled||item.mode==="hidden")) return json({error:"The Home workspace cannot be disabled or hidden."},400,cors);
            if(item.key.startsWith("business.")&&item.enabled&&!input.controls.some(x=>x&&x.key==="business"&&x.enabled&&x.mode!=="hidden")) return json({error:"Enable the Business Infrastructure parent before enabling its child workspaces."},400,cors);
            seen.add(item.key);
            const message=String(item.message??"").trim();
            await env.DB.prepare("INSERT INTO feature_controls (feature_key,enabled,mode,message,updated_at,updated_by) VALUES (?,?,?,?,?,?) ON CONFLICT(feature_key) DO UPDATE SET enabled=excluded.enabled,mode=excluded.mode,message=excluded.message,updated_at=excluded.updated_at,updated_by=excluded.updated_by")
              .bind(item.key,item.enabled?1:0,item.mode,message,now,actor).run();
            saved.push({key:item.key,enabled:item.enabled,mode:item.mode,message,updatedAt:now,updatedBy:actor});
          }
          await auditAdmin(env.DB,actor,"update","feature_controls","feature_matrix",{keys:saved.map(x=>x.key),count:saved.length});
          return json({saved:true,controls:saved},200,{...cors,"cache-control":"no-store"});
        }
        if(request.method==="GET" && url.pathname==="/v1/admin/audit") {
          const result=await env.DB.prepare("SELECT id,actor_uid AS actor,action,resource_type AS resourceType,resource_id AS resourceId,details_json AS detailsJson,created_at AS createdAt FROM admin_audit_log ORDER BY created_at DESC LIMIT 200").all();
          return json({events:(result.results||[]).map(row=>({...row,details:parseJson(row.detailsJson),detailsJson:undefined}))},200,{...cors,"cache-control":"no-store"});
        }
        return json({error:"Admin route not found."},404,cors);
      }
      if(request.method==="POST" && url.pathname==="/v1/submissions") {
        let input; try { input=await readJsonBody(request,10_000); } catch(e) { return json({error:e.message},400,cors); }
        const category=input?.category,title=String(input?.title||"").trim(),payload=input?.payload??input;
        if(!ADMIN_CATEGORIES.has(category) || !title || title.length>160 || !payload || typeof payload!=="object" || Array.isArray(payload)) return json({error:"A supported category, title and structured submission are required."},400,cors);
        const email=typeof input.submitterEmail==="string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.submitterEmail)?input.submitterEmail.slice(0,254):null;
        const id=crypto.randomUUID(),now=new Date().toISOString();
        await env.DB.prepare("INSERT INTO public_submissions (id,category,title,payload_json,submitter_email,status,created_at) VALUES (?,?,?,?,?,'pending',?)")
          .bind(id,category,title,safeJson(payload),email,now).run();
        return json({accepted:true,id,status:"pending",message:"Submission received for administrator review."},201,cors);
      }
      if(request.method==="GET" && url.pathname==="/v1/content") {
        const category=url.searchParams.get("category");
        const result=category && ADMIN_CATEGORIES.has(category)
          ? await env.DB.prepare("SELECT * FROM content_records WHERE status='published' AND category=? ORDER BY updated_at DESC LIMIT 300").bind(category).all()
          : await env.DB.prepare("SELECT * FROM content_records WHERE status='published' ORDER BY updated_at DESC LIMIT 300").all();
        return json({records:(result.results||[]).map(recordShape)},200,{...cors,"cache-control":"public, max-age=60, stale-while-revalidate=300"});
      }
      if(request.method==="GET" && url.pathname==="/v1/site/settings") {
        const result=await env.DB.prepare("SELECT setting_key,value_json FROM site_settings").all();
        const settings={...DEFAULT_SITE_SETTINGS};
        for(const row of result.results||[]) settings[row.setting_key]=parseJson(row.value_json);
        return json({settings},200,{...cors,"cache-control":"public, max-age=60, stale-while-revalidate=300"});
      }
      if(request.method==="GET" && url.pathname==="/v1/site/feature-controls") {
        const result=await env.DB.prepare("SELECT feature_key AS key,enabled,mode,message,updated_at AS updatedAt FROM feature_controls ORDER BY feature_key").all();
        return json({controls:(result.results||[]).map(item=>({...item,enabled:Boolean(item.enabled)}))},200,{...cors,"cache-control":"public, max-age=30, stale-while-revalidate=60"});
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
