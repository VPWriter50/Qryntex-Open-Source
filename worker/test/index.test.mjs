import test from "node:test";
import assert from "node:assert/strict";
import worker, { allowedOrigin, validateGraph } from "../src/index.mjs";

const validGraph = () => ({
  generatedAt: "2026-12-12T00:00:00.000Z",
  entities: [{ kind: "protocol", canonicalId: "protocol:offchain:sample", displayName: "Sample" }],
  evidence: [{ id: "e1", providerId: "sample-api", providerName: "Sample API", sourceUrl: "https://example.com/data", retrievedAt: "2026-12-12T00:00:00.000Z", networkScope: "global", status: "unverified", confidence: "medium" }],
  claims: [{ id: "c1", subjectEntityId: "protocol:offchain:sample", predicate: "reported-tvl", objectValue: 10, asOf: "2026-12-12T00:00:00.000Z", evidenceIds: ["e1"] }],
  relationships: []
});

test("accepts a provenance-linked graph", () => {
  const graph = validateGraph(validGraph());
  assert.equal(graph.entities.length, 1);
  assert.equal(graph.claims[0].evidenceIds[0], "e1");
});

test("rejects claims without a canonical subject or evidence", () => {
  const graph = validGraph();
  graph.claims[0].subjectEntityId = "missing";
  assert.throws(() => validateGraph(graph), /invalid subject/);
});

test("rejects non-HTTPS evidence URLs", () => {
  const graph = validGraph();
  graph.evidence[0].sourceUrl = "http://example.com/data";
  assert.throws(() => validateGraph(graph), /HTTPS source URL/);
});

test("rejects oversized graph payloads", () => {
  const graph = validGraph();
  graph.entities = Array.from({ length: 1001 }, (_, i) => ({ kind: "protocol", canonicalId: "p" + i, displayName: "P" + i }));
  assert.throws(() => validateGraph(graph), /entities ingestion limit/);
});

test("allows only configured browser origins", () => {
  assert.equal(allowedOrigin("https://vpwriter50.github.io"), true);
  assert.equal(allowedOrigin("https://attacker.example"), false);
  assert.equal(allowedOrigin(null), true);
});

test("health endpoint responds only after the D1 binding is reachable", async () => {
  const env = { ALLOWED_ORIGINS: "https://vpwriter50.github.io", DB: { prepare: sql => ({ first: async () => sql.includes("SELECT 1") ? { ok: 1 } : null }) } };
  const response = await worker.fetch(new Request("https://api.example/health", { headers: { origin: "https://vpwriter50.github.io" } }), env);
  assert.equal(response.status, 200);
  assert.equal((await response.json()).database, "connected");
});

test("rejects cross-origin browser requests", async () => {
  const response = await worker.fetch(new Request("https://api.example/health", { headers: { origin: "https://attacker.example" } }), { ALLOWED_ORIGINS: "https://vpwriter50.github.io" });
  assert.equal(response.status, 403);
});

test("does not expose ingestion without a server-side secret", async () => {
  const response = await worker.fetch(new Request("https://api.example/v1/ingest", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ graph: validGraph() }) }), {});
  assert.equal(response.status, 503);
});
