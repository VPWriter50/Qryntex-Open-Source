import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = path => readFile(new URL(path, import.meta.url), "utf8");
const [domain, register, app, settlement, approvals, business, intelligence, legal, docs] = await Promise.all([
  read("../src/domain/workspaceEvidence.ts"),
  read("../src/components/SharedWorkspaceRegister.tsx"),
  read("../src/App.tsx"),
  read("../src/components/SettlementHub.tsx"),
  read("../src/components/ApprovalGuard.tsx"),
  read("../src/components/BusinessInfrastructure.tsx"),
  read("../src/components/IntelligenceEngine.tsx"),
  read("../src/components/LegalCenter.tsx"),
  read("../docs/PRODUCT_EXPERIENCE_ARCHITECTURE_UPGRADE.md"),
]);

const divisions = ["payments", "business", "markets", "identity", "intelligence", "community"];
for (const division of divisions) assert.ok(domain.includes(`id: "${division}"`), `Missing division: ${division}`);
assert.ok(domain.includes('qryntex.workspace.references.v1'), "Versioned local storage key is required");
assert.ok(domain.includes('qryntex:workspace-references-changed'), "Same-tab change event is required");
assert.match(domain, /url\.protocol === "https:" \|\| url\.protocol === "http:"/, "Evidence links must be HTTP(S) only");
assert.ok(domain.includes(".slice(0, 500)"), "Reference storage must be bounded");
assert.ok(domain.includes("appendWorkspaceReference"), "A shared activity writer is required");

assert.ok(register.includes("localStorage.setItem(WORKSPACE_REFERENCE_KEY"), "Register must persist locally");
assert.ok(register.includes('window.addEventListener("storage", onStorage)'), "Cross-tab storage changes must refresh");
assert.ok(register.includes("window.dispatchEvent(new Event(WORKSPACE_REFERENCE_EVENT))"), "Same-tab views must refresh");
assert.ok(register.includes('storage: "browser-local"'), "Export must disclose local storage scope");
assert.ok(register.includes("not independently verified"), "Export must disclose verification limits");
assert.ok(register.includes('rel="noreferrer"'), "External evidence links must use noreferrer");
assert.ok(register.includes("window.confirm("), "Destructive removal must require confirmation");

const routeSources = { payments: settlement, business, markets: app, identity: approvals, intelligence, community: app };
for (const division of divisions) {
  assert.ok(routeSources[division].includes(`sourceDivision="${division}"`), `No visible route integration for ${division}`);
}

assert.ok(app.includes('lazy(() => import("./components/SettlementHub"))'), "Settlement should be lazy-loaded");
assert.ok(app.includes('lazy(() => import("./components/BusinessInfrastructure"))'), "Business should be lazy-loaded");
assert.ok(app.includes("<Suspense fallback="), "Lazy workspaces need an accessible loading fallback");

assert.ok(settlement.includes("preflightChecks"), "Settlement preflight checklist is required");
assert.ok(settlement.includes('functionName:"allowance"'), "Settlement must re-read allowance");
assert.ok(settlement.includes("if(current<value)"), "Escrow creation must enforce exact allowance");
assert.ok(approvals.includes("preflightChecks"), "Approval Guard preflight checklist is required");
assert.ok(approvals.includes("appendWorkspaceReference"), "Confirmed approval revocations must create shared activity references");
assert.ok(business.includes("appendWorkspaceReference") && business.includes('recordType:"Purchase order"'), "Local purchase orders must be linked into Payments references");
assert.ok(settlement.includes("appendWorkspaceReference"), "Confirmed settlement transactions must create shared activity references");
assert.ok(approvals.includes("snapshot.chainId!==84532") && approvals.includes("current.chainId!==84532"), "Approval revocation must remain Base Sepolia-only");

assert.ok(legal.includes("Shared reference register"), "Privacy/terms must disclose shared reference register");
assert.ok(legal.includes('aria-label="Jump to a disclosure section"'), "Legal sections need accessible navigation");
assert.ok(docs.includes("browser-local") && docs.includes("Known remaining release gates"), "Documentation must state storage limits and remaining gates");

process.stdout.write("Workspace reference safety checks passed: six divisions, local-only persistence, cross-tab refresh, HTTP(S) evidence links, destructive confirmation, legal disclosure and Base Sepolia preflight boundaries.\n");
