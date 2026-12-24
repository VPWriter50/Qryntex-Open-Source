# QRYNTEX Hybrid Intelligence Platform — Architecture and Delivery Plan

**Status:** Proposed implementation plan; not a claim that the listed capabilities are already deployed.
**Repository:** `VPWriter50/Qryntex-Open-Source`
**Delivery posture:** Open development, zero incremental budget, existing product first.
**Protected project:** The separate Google AI Studio pilot remains unchanged and is not a source of automatic code overwrites.

## 1. Product direction

QRYNTEX is evolving from its current Web3 and financial-intelligence foundations toward a **hybrid intelligence platform for the autonomous economy**. It will connect:

- AI assistants and controlled agent workflows;
- machine learning and statistical intelligence;
- classical and quantum-inspired optimization;
- quantum simulation and optional real quantum-computing integrations;
- financial, business and commerce workflows;
- blockchain networks, digital assets and verifiable evidence.

The product should be described as **AI-native, quantum-enabled and blockchain-connected** only to the extent supported by working, tested features. Quantum hardware access is optional, not a dependency. No quantum advantage, production-grade autonomous finance, bank capability or regulated financial service may be claimed without evidence and authorization.

## 2. Product architecture: one platform, shared core

Keep one application and one shared data/security layer. Do not split the codebase into six unrelated products.

### Shared QRYNTEX Core

1. **Identity and access:** user sessions, roles, least-privilege permissions and explicit action approval.
2. **Data and evidence:** typed records, source URLs, provider identity, retrieval time, freshness, network scope, confidence and known gaps.
3. **Agent runtime:** bounded workflows, tool allowlists, human checkpoints, rate limits, audit events and safe failure handling.
4. **Intelligence services:** deterministic rules, statistics, ML models and optimization adapters behind documented interfaces.
5. **Workflow engine:** reusable tasks, approvals, status transitions, exports and notifications where infrastructure permits.
6. **Security and audit:** secret isolation, input validation, dependency checks, permission boundaries and reproducible tests.
7. **Integration adapters:** provider-neutral interfaces for AI models, data feeds, optimization libraries, quantum simulators and blockchain networks.

### Product areas

- **QRYNTEX AI:** agent workspace, research assistant, document and data analysis, repeatable workflows.
- **QRYNTEX QUANTUM:** quantum-inspired optimization, circuit/simulation lab, benchmark comparisons and optional QPU connectors.
- **QRYNTEX FINANCE:** business finance intelligence, treasury planning, cash-flow and obligation analysis, digital-asset context.
- **QRYNTEX COMMERCE:** DealFlow, Business Passport, GrantFlow, procurement, supplier and invoice workflows.
- **QRYNTEX SECURITY:** permission analysis, evidence review, cryptographic-readiness research and security posture guidance.
- **QRYNTEX NETWORK:** Base-first blockchain intelligence, supported testnet tools, multichain read adapters and verifiable records.

These are product areas, not separate applications. Existing Qryntex modules should be reused where they fit and relabelled only after their actual maturity is checked.

## 3. First useful customer workflow

The first implementation should deliver a working **Business Intelligence and Operations workspace**, not a collection of empty AI/quantum dashboards.

Initial demonstrator:

1. A user imports a sample invoice/obligations CSV or enters sample records.
2. QRYNTEX validates the data and explains missing or inconsistent fields.
3. The system summarizes cash, upcoming obligations, due dates and supplier concentration.
4. A deterministic baseline recommends a transparent payment-priority plan under user-defined constraints.
5. An optional quantum-inspired solver can produce a second candidate plan for comparison.
6. The interface explains assumptions, trade-offs and differences between the plans.
7. The user exports the result or saves a local workspace record.

This is planning and decision support. It does not move money, provide credit, custody assets, or replace accounting or professional advice. Use clearly marked sample data until secure persistence and privacy controls are verified.

## 4. AI and agent safety

- AI inference is provider-adapted and optional. The product must remain useful when no AI API key or free quota is available.
- Never promise unlimited free model inference. Show provider, model, quota/availability and failure state when relevant.
- Keep credentials and API keys on a trusted server-side boundary; never commit secrets or expose private keys in browser code.
- Agents begin as user-triggered, bounded workflows with read-only tools.
- Any consequential action requires a preview, explicit user approval, scoped permissions and an audit record.
- No autonomous wallet signing, custody, transfers, trading, lending or external account changes.
- Do not train on private customer data without a clear lawful basis, consent and documented controls.

## 5. Quantum capability policy

Build useful capability in this order:

1. **Classical baseline first:** deterministic algorithms and reproducible benchmarks.
2. **Quantum-inspired optimization:** test suitable QUBO/heuristic methods against the classical baseline on small, documented business problems.
3. **Quantum simulation:** small circuits and algorithms in local/browser-compatible demonstrations or a separately deployed research service.
4. **Optional QPU adapters:** integrate real quantum hardware only when an accessible provider, quota, terms and budget are confirmed.

Every result must identify the solver, dataset size, constraints, runtime, quality metric and reproducibility details. A quantum-inspired heuristic is not a quantum computer. A simulated circuit is not a QPU execution. Do not claim quantum advantage unless independently repeatable benchmarks establish it.

## 6. Blockchain and financial boundaries

- Preserve the existing Base-first and Base Sepolia testnet foundations.
- Keep Base Mainnet read-only unless a specific feature has passed separate security, legal, provider and operational gates.
- Treat other chains as research/read-only until dedicated adapters are tested.
- Test tokens and points have no monetary value and carry no promise of future allocation.
- No fiat rails, bank accounts, payment aggregation, remittance execution, custody, investment advice, lending or yield service is activated by this roadmap.
- Wallet transactions remain user-controlled and require explicit wallet confirmation.
- Any production financial or commerce integration requires jurisdiction-specific legal review, authorized partners, security review and funded operations.

## 7. Zero-budget engineering rules

- Reuse the current React/TypeScript application, existing CI and existing free/public data sources where practical.
- Prefer open-source libraries and local reproducible experiments.
- Do not add a paid API, hosted model, QPU service, database, RPC, hosting plan, domain or other subscription as a required dependency.
- Design provider adapters so optional services can be disabled without breaking the core app.
- Respect provider rate limits, attribution and terms; cache conservatively and expose stale/unavailable states.
- Do not add a new cloud resource or trigger a production deployment as part of a code change.

A zero-budget plan is a constraint, not a guarantee that every third-party service will remain free or available.

## 8. Delivery sequence

### Phase 0 — Reconcile and protect the baseline
- Compare the public GitHub `main` branch with the latest local Phase 2.5 staging-hardening work.
- Preserve the local backup and all existing security/test changes.
- Establish one canonical source branch only after the differences are understood.
- Record the existing build, test and deployment gates before changing application code.

### Phase 1 — Product shell and trustworthy status
- Introduce the hybrid-intelligence positioning without removing working Web3/financial modules.
- Add clear product-area navigation and maturity states: LIVE, TESTNET, READ ONLY, LOCAL, SIMULATION, RESEARCH or PLANNED.
- Keep the AI Studio pilot separate and unchanged.
- Add source, timestamp, freshness and limitation labels to intelligence views.

### Phase 2 — Business intelligence demonstrator
- Implement the sample invoice/obligation workflow.
- Add deterministic cash-flow and priority analysis with explanations.
- Add export and regression tests.
- Keep all records local/sample until persistence and privacy controls are verified.

### Phase 3 — Agent workspace
- Add a bounded workflow catalogue and run history.
- Start with read-only research, CSV analysis and report generation.
- Add model-provider adapters only where configuration and quotas are available.
- Require user approval for every external or consequential action.

### Phase 4 — Quantum Lab
- Add a small, educational circuit/simulation workspace.
- Add a quantum-inspired optimization experiment for the business workflow.
- Compare it against the classical baseline and publish reproducible benchmark methodology.
- Keep QPU integration optional.

### Phase 5 — Security and network intelligence
- Add cryptographic-readiness and permission analysis as advisory tools.
- Expand chain/provider coverage only through tested adapters.
- Preserve Base Sepolia testnet boundaries and existing wallet safety controls.

### Phase 6 — Validation and release
- Run build, type-check, unit, security and relevant integration tests.
- Produce a preview build and review the actual deployed experience.
- Open a pull request with a change summary and known limitations.
- Merge to `main` and deploy the public Pages site only after owner review and approval.

## 9. Acceptance criteria

A phase is not complete because a screen exists. It is complete only when:

- the feature performs its stated task with real, reproducible inputs;
- unavailable providers and failed requests are handled honestly;
- no secret is exposed in the client or repository;
- permission and approval boundaries are tested;
- data provenance and limitations are visible;
- existing product journeys have regression coverage;
- the build and applicable tests pass;
- the documentation matches the shipped behavior.

## 10. Repository and pilot separation

This public repository is the development home for the open-source QRYNTEX version. The separate Google AI Studio pilot is preserved at its current level as a reference/fallback and must not be overwritten, unpublished or automatically synchronized by this plan.

Before porting any pilot-only code or assets, verify ownership, third-party licenses, dependency licenses, secret removal, data provenance and API terms. Do not copy credentials, private user data or material whose reuse rights are unclear.

The repository's open-source license is a separate owner decision. Until a license is selected and added, do not imply that the repository has a permissive reuse license merely because it is public.


## 8. Decentralization and network-token policy

QRYNTEX is decentralization-first and progressively decentralized, but the product must not require token ownership for ordinary use. Core intelligence, business workflows, data export, and public research remain accessible without a wallet.

- Self-custody by default; never request seed phrases or private keys.
- Provider-neutral AI, data, storage, indexing, and optimization adapters.
- Chain-portable interfaces; Base Sepolia remains the current testnet target, not a permanent single-chain lock-in.
- Keep private business records off-chain; anchor only minimal salted hashes, signed attestations, or public transaction references when appropriate.
- Make user data portable and avoid putting personal or confidential information on public networks.
- Use a transparent, progressively decentralized governance model. Do not claim full decentralization while a single operator retains unilateral control.

QRYN remains a testnet/design concept in this branch. Its balances, staking tiers, and governance controls are local simulations, not live on-chain functions. A future token may coordinate narrowly scoped governance or network participation, but it must not be a stablecoin, investment promise, mandatory access key, or source of guaranteed yield. Do not launch, sell, distribute, or enable token-based financial services until canonical contract identity, legal/tax obligations, security review, and operating controls are verified.

Any existing separately deployed token must be reconciled explicitly; similarly named assets must not be silently renamed, merged, or treated as canonical. See [QRYN Token and Decentralization Policy](./QRYN_TOKEN_DECENTRALIZATION_POLICY.md).

## 9. Current implementation increment

The development branch now includes:
- a browser-local Business Cash & Obligations Planner with validated CSV import/export (maximum 500 rows and 1 MB), data-quality checks, and due-date/priority analysis;
- a bounded Business Intelligence Agent preview using deterministic local rules, with explicit workflow trace and no external model claim;
- a quantum-inspired optimization experiment comparing a greedy baseline with a deterministic simulated-annealing heuristic on the same imported/sample obligation set;
- a wallet-session-authenticated optional AI gateway with server-side credentials, request limits, no prompt/response persistence in this endpoint, and a visible UI that clearly discloses external provider processing;
- unit tests for CSV validation/export, optimization, forecasting, quantum simulation, Worker route authentication, and streamed request-size enforcement.

Business CSV records are parsed in the browser and remain in memory for the current page session; they are not uploaded to QRYNTEX servers or persisted. Users should use anonymized data. The optional external AI assistant remains disabled until the owner verifies the existing Worker/D1 deployment, applies migration 0008, configures the model and server-side key, and reviews provider cost/quota/privacy terms. It is not an unconditional zero-cost capability.

These are local/testnet demonstrations, not connected business accounts, production financial services, hosted autonomous agents, or QPU calls. The circuit simulator and optimization heuristic execute on a classical CPU; no actual quantum hardware is connected. A real QPU connector remains an optional future adapter and must only be enabled after provider access, quota, pricing, security, and data-handling terms are verified.
