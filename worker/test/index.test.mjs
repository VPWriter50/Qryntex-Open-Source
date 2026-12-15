import test from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import worker, { allowedOrigin, makeGraph, validateGraph } from "../src/index.mjs";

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
  assert.equal(allowedOrigin("https://qryntex.pages.dev", "https://qryntex.pages.dev,https://vpwriter50.github.io"), true);
  assert.equal(allowedOrigin("https://qryntex.pages.dev", "https://vpwriter50.github.io"), false);
  assert.equal(allowedOrigin("https://ipfs.io", "https://vpwriter50.github.io,https://ipfs.io"), true);
  assert.equal(allowedOrigin("https://cid.ipfs.dweb.link", "https://vpwriter50.github.io,https://ipfs.io"), false);
  assert.equal(allowedOrigin("https://attacker.example"), false);
  assert.equal(allowedOrigin("https://attacker.example", "*"), false);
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

test("rejects unsupported evidence network scopes", () => {
  const graph = validGraph();
  graph.evidence[0].networkScope = "testnet-ish";
  assert.throws(() => validateGraph(graph), /unsupported network scope/);
});

test("keeps global, multi-chain mainnet and Base mainnet scopes distinct", () => {
  const timestamp = "2026-12-12T00:00:00.000Z";
  const feed = (source, networkScope, data) => ({ source, sourceUrl: "https://example.com/" + source, status: "live", fetchedAt: timestamp, networkScope, data });
  const graph = makeGraph({
    protocols: feed("Protocols", "multi-chain-mainnet", [{ id: "sample", name: "Sample", tvl: 100, chains: ["Base", "Ethereum"] }]),
    assets: feed("Markets", "global", [{ id: "eth", name: "Ethereum", current_price: 2000, market_cap: 1 }]),
    stablecoins: feed("Stablecoins", "multi-chain-mainnet", [])
  });
  assert.equal(graph.evidence.find(x => x.providerId === "coingecko-markets").networkScope, "global");
  assert.equal(graph.evidence.find(x => x.providerId === "defillama-protocols").networkScope, "multi-chain-mainnet");
  const base = graph.entities.find(x => x.canonicalId === "network:eip155:8453");
  const ethereum = graph.entities.find(x => x.displayName === "Ethereum" && x.kind === "network");
  assert.equal(base.network.environment, "mainnet");
  assert.equal(ethereum.network.environment, "mainnet");
  assert.equal(ethereum.network.namespace, "provider");
});

test("protected identity endpoint refuses unconfigured identity projects", async () => {
  const response = await worker.fetch(new Request("https://api.example/v1/me"), {});
  assert.equal(response.status, 503);
});

test("protected identity endpoint requires a bearer token", async () => {
  const response = await worker.fetch(new Request("https://api.example/v1/me"), { FIREBASE_PROJECT_ID: "qryntex-test-project" });
  assert.equal(response.status, 401);
});

test("admin API stays closed until the server-side UID allowlist is configured", async () => {
  const response = await worker.fetch(new Request("https://api.example/v1/admin/records", { headers: { origin: "https://vpwriter50.github.io" } }), {
    ALLOWED_ORIGINS: "https://vpwriter50.github.io",
    FIREBASE_PROJECT_ID: "qryntex-test-project",
    DB: { prepare: () => { throw new Error("Database must not be reached before admin authorization."); } }
  });
  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /not configured/);
});

test("public content submissions reject unsupported categories before writing", async () => {
  const response = await worker.fetch(new Request("https://api.example/v1/submissions", {
    method: "POST",
    headers: { origin: "https://vpwriter50.github.io", "content-type": "application/json" },
    body: JSON.stringify({ category: "arbitrary-table", title: "Unexpected write", payload: {} })
  }), {
    ALLOWED_ORIGINS: "https://vpwriter50.github.io",
    DB: { prepare: () => { throw new Error("Invalid submissions must not reach D1."); } }
  });
  assert.equal(response.status, 400);
});

test("wallet profile API requires a verified wallet session", async () => {
  const response = await worker.fetch(new Request("https://api.example/v1/profile", {
    method: "GET",
    headers: { origin: "https://vpwriter50.github.io" }
  }), {
    ALLOWED_ORIGINS: "https://vpwriter50.github.io",
    DB: { prepare: () => { throw new Error("Unauthenticated profile requests must not query profile data."); } }
  });
  assert.equal(response.status, 401);
});

test("owner-managed admin wallet API stays closed until server authorization is configured", async () => {
  const response = await worker.fetch(new Request("https://api.example/v1/admin/wallets", {
    method: "GET",
    headers: { origin: "https://vpwriter50.github.io" }
  }), {
    ALLOWED_ORIGINS: "https://vpwriter50.github.io",
    DB: { prepare: () => { throw new Error("Unconfigured admin requests must not query D1."); } }
  });
  assert.equal(response.status, 503);
});

test("wallet profile and delegated admin migration creates server-side tables", async () => {
  const migration = await readFile(new URL("../migrations/0006_wallet_profiles_and_admin_allowlist.sql", import.meta.url), "utf8");
  assert.match(migration, /CREATE TABLE IF NOT EXISTS wallet_profiles/);
  assert.match(migration, /wallet_address TEXT PRIMARY KEY/);
  assert.match(migration, /username TEXT NOT NULL UNIQUE/);
  assert.match(migration, /CREATE TABLE IF NOT EXISTS admin_wallet_allowlist/);
  assert.match(migration, /revoked_at TEXT/);
});

test("admin mutation preflight permits the required CRUD methods", async () => {
  const response = await worker.fetch(new Request("https://api.example/v1/admin/records", {
    method: "OPTIONS",
    headers: { origin: "https://vpwriter50.github.io", "access-control-request-method": "DELETE" }
  }), { ALLOWED_ORIGINS: "https://vpwriter50.github.io" });
  assert.equal(response.status, 204);
  assert.match(response.headers.get("access-control-allow-methods"), /DELETE/);
});

test("admin session endpoint does not reveal an admin session without the UID allowlist", async () => {
  const response = await worker.fetch(new Request("https://api.example/v1/admin/me", { headers: { origin: "https://vpwriter50.github.io" } }), {
    ALLOWED_ORIGINS: "https://vpwriter50.github.io",
    FIREBASE_PROJECT_ID: "qryntex-test-project"
  });
  assert.equal(response.status, 503);
});


test("public feature-control endpoint returns runtime module states without exposing admin mutations", async () => {
  const rows = [{ key: "business", enabled: 1, mode: "limited", message: "Local-first preview." }, { key: "business.work", enabled: 0, mode: "hidden", message: "Temporarily disabled." }];
  const response = await worker.fetch(new Request("https://api.example/v1/site/feature-controls", { headers: { origin: "https://vpwriter50.github.io" } }), {
    ALLOWED_ORIGINS: "https://vpwriter50.github.io",
    DB: { prepare: (sql) => ({ all: async () => ({ results: rows }) }) }
  });
  assert.equal(response.status, 200);
  const data = await response.json();
  assert.equal(data.controls[0].enabled, true);
  assert.equal(data.controls[1].enabled, false);
  assert.match(response.headers.get("cache-control"), /max-age=30/);
});

test("feature-control admin route remains closed without owner authentication", async () => {
  const response = await worker.fetch(new Request("https://api.example/v1/admin/feature-controls", { headers: { origin: "https://vpwriter50.github.io" } }), {
    ALLOWED_ORIGINS: "https://vpwriter50.github.io",
    FIREBASE_PROJECT_ID: "qryntex-test-project",
    DB: { prepare: () => { throw new Error("Database must not be reached before admin authorization."); } }
  });
  assert.equal(response.status, 503);
  assert.match((await response.json()).error, /not configured/);
});

test("Qryntex frontend is wired to the OnChainOne-parity application shell and modules", async () => {
  const [app, shell, config] = await Promise.all([
    readFile(new URL("../../src/App.tsx", import.meta.url), "utf8"),
    readFile(new URL("../../src/components/layout/AppShell.tsx", import.meta.url), "utf8"),
    readFile(new URL("../../src/lib/config.ts", import.meta.url), "utf8")
  ]);
  assert.match(config, /APP_NAME = 'Qryntex'/);
  assert.match(app, /from '\.\/components\/layout\/AppShell'/);
  for (const module of [
    "OnboardingFaucetModule", "HomeLandingModule", "HomeMoneyModule",
    "SendPayModule", "FreelancerEscrowModule", "PayrollTreasuryModule",
    "MerchantGatewayModule", "RemittanceModule", "DexMarketsModule",
    "PaperAndSupplyModule", "CreditCirclesTaxModule",
    "EcosystemExplorerModule", "SupportAdminLegalModule"
  ]) assert.ok(app.includes(module), `missing preview module: ${module}`);
  for (const group of ["core", "work", "markets", "finance", "ecosystem", "system"]) {
    assert.ok(shell.includes(`group: '${group}'`), `missing navigation group: ${group}`);
  }
});

test("Business child workspaces cannot be enabled when the parent is disabled or hidden", async () => {
  const source = await readFile(new URL("../src/index.mjs", import.meta.url), "utf8");
  assert.match(source, /item\.key\.startsWith\("business\."\)&&item\.enabled&&!input\.controls\.some\(x=>x&&x\.key==="business"&&x\.enabled&&x\.mode!=="hidden"\)/);
});

test("server refuses attempts to disable or hide the Home workspace", async () => {
  const source = await readFile(new URL("../src/index.mjs", import.meta.url), "utf8");
  assert.match(source, /item\.key==="home"&&\(!item\.enabled\|\|item\.mode==="hidden"\)/);
});

test("manual Worker deployment requires both explicit deploy and verified-backup confirmations", async () => {
  const workflow = await readFile(new URL("../../.github/workflows/worker-deploy.yml", import.meta.url), "utf8");
  assert.match(workflow, /inputs\.confirm_deploy == 'yes' && inputs\.backup_confirmed == 'yes'/);
  assert.match(workflow, /backup_confirmed:/);
  assert.match(workflow, /d1 list --json/);
  assert.match(workflow, /d1 migrations list qryntex-intelligence --remote/);
  assert.match(workflow, /d1 export qryntex-intelligence --remote/);
  assert.match(workflow, /openssl enc -aes-256-cbc -pbkdf2/);
  assert.match(workflow, /upload-artifact@v4/);
  assert.match(workflow, /ALLOWED_ORIGINS/);
  assert.match(workflow, /d1 migrations apply qryntex-intelligence --remote/);
  assert.match(workflow, /wrangler@latest deploy/);
});
