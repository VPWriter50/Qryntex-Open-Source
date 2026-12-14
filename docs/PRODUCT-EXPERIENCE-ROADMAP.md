# Qryntex Product Strategy — Use-Case Platform

**Positioning:** Qryntex is a Base-first, multichain intelligence and onchain workflow workspace. It helps users discover opportunities, understand risks, verify evidence, and—only where integrations and controls are ready—execute onchain actions.

## Product principles

1. **Use-case first:** every feature must solve a named user job, not merely add another dashboard.
2. **Evidence before assertion:** retain provider, source URL, retrieval time, chain scope, confidence and limitations. Distinguish provider-reported observations from independently verified facts.
3. **Base-first, multichain by design:** Base is the first-class build and workflow environment. Other networks are added through explicit adapters and chain-specific capability checks.
4. **Actionable, not reckless:** show route, fees, slippage, allowance, contract, chain and simulation details before any wallet signature. Never sign for the user.
5. **Commercially honest:** no fabricated adoption, user, revenue, audit, backing, yield or coverage claims. Label unavailable, testnet and provider-reported data.
6. **Zero-cost build discipline:** prefer free/public endpoints and browser-only prototypes. Do not introduce paid APIs, hosting, domains or SDK services without an explicit later decision.

## Primary user journeys

### 1. Discover — Market & ecosystem intelligence
- Base market pulse: token/pair discovery, liquidity and volume context, price movement and source timestamps.
- Ecosystem map: protocols, categories, chain deployments, dependencies and evidence-backed relationships.
- New project radar: launches, funding announcements, integrations and ecosystem activity, with source links and confidence.
- Watchlists and alert rules: user-defined price, liquidity, TVL, contract and event thresholds. Local-only prototype until durable storage exists.

### 2. Decide — Research, diligence & risk
- Asset and protocol dossier: canonical identity, contract addresses by chain, token metadata, liquidity, holders when available, provider coverage and source history.
- Risk workbench: contract verification status, proxy/upgradeability indicators, owner/admin privileges, permissions, liquidity concentration and suspicious-change signals. These are screening indicators, never an audit or safety guarantee.
- Stablecoin & RWA diligence: issuer, legal claim, custodian, reserve/attestation, asset, valuation, redemption, jurisdiction and source evidence. Unknown means unknown—not verified.
- Compare and explain: side-by-side protocol, asset, yield and chain comparisons with methodology and caveats.

### 3. Execute — Onchain workspace
- Swap desk: quote comparison, route transparency, price impact, slippage, estimated network fee, allowance review, transaction simulation where supported, and explicit wallet confirmation. Begin with testnet/demo mode; enable mainnet only after provider terms, regional availability, security review and end-to-end testing.
- Bridge planner: compare supported routes, destination-chain readiness, fees, settlement estimates and bridge trust assumptions. Never imply instant or risk-free bridging.
- Transaction studio: decode transactions, simulate/read calls, explain approvals, inspect receipts and track status. The current Base Sepolia lab is a foundation, not a production transaction service.
- dApp / dWeb directory: curated app discovery by use case, chain, contract, permissions, source evidence and known risks. Deep links must identify third-party apps and never imply endorsement.
- Wallet portfolio: read-only assets and activity with user-controlled wallet connection. No custody and no seed phrase collection.

### 4. Build — Developer & data products
- Contract workbench: ABI read calls, event decoding, deployment metadata, verified source links and testnet deployment flows.
- EvidenceAnchor: hash commitments with reproducible local proof material. A hash anchor proves a commitment was submitted, not that the underlying claim is true.
- Data API/export: later, provide normalized entity, evidence and event datasets with documented schemas and rate limits. Do not promise an API until a reliable backend exists.
- Workflow builder: saved research templates, due-diligence checklists and repeatable monitoring pipelines.

## Visual and interaction direction

- Premium dark workspace with electric blue, cyan, violet and teal accents; optional accessible light theme.
- A high-signal overview: market pulse, Base network health, ecosystem flows, watchlist, alerts and evidence quality.
- Infographics should be real data visualizations: chain share, TVL distribution, liquidity depth, stablecoin supply, protocol categories, evidence coverage and event timelines. Always show source, timestamp, units and network scope.
- Use color to encode meaning consistently (positive, caution, risk, unavailable), not as decoration alone.
- Make key actions contextual: Discover → Dossier → Compare → Simulate → Wallet confirmation → Receipt.
- Keep dense data readable with progressive disclosure, responsive cards, drill-downs and keyboard accessibility.

## Monetization hypotheses (validate before building)

1. **Freemium intelligence:** free public dashboards and watchlists; paid advanced alerts, saved workspaces, export and deeper historical coverage only after reliable infrastructure exists.
2. **Research / diligence workspace:** paid team seats, collaborative dossiers, evidence trails, reports and reusable checklists for funds, builders and research teams.
3. **Developer data products:** API access, webhooks, entity/evidence feeds and workflow automation with transparent quotas and service levels.
4. **Business intelligence:** paid ecosystem monitoring, protocol due diligence and custom research for projects, investors and service providers.
5. **Execution referrals / integrations:** only if legally and contractually permitted; disclose partner relationships and never rank routes based on undisclosed commissions.

No revenue, customer demand or conversion assumptions are validated yet. Prioritize interviews and repeat-use evidence before paywalls.

## Delivery sequence and release gates

### Phase 1 — Product experience foundation
- Improve information hierarchy, colorful data surfaces and visual consistency.
- Add clear use-case navigation and honest feature states.
- Improve source/coverage labels and responsive infographics.
- Keep all existing wallet and read-only Base Sepolia capabilities intact.

### Phase 2 — High-value intelligence workflows
- Watchlists, saved dossiers, compare views, event timeline, evidence coverage and risk-screening explanations.
- Add only data sources that can be reliably fetched and attributed without paid dependencies.

### Phase 3 — Testnet action layer
- Build quote/route UI against a documented testnet-capable integration or clearly marked mock data.
- Add transaction simulation, allowance inspection, explicit confirmation, receipt reconciliation and failure recovery.
- Run security review and user testing before any mainnet transaction support.

### Phase 4 — Production integrations
- Mainnet swaps/bridges only after provider eligibility, terms, fee transparency, jurisdiction review, chain validation, security assessment, monitoring and rollback controls.
- Multichain execution only where each network and provider is explicitly supported and tested.

### Phase 5 — Commercial validation
- Interview traders, researchers, protocol teams and developers.
- Track activation, repeat use, saved workflows, alert engagement, successful read-only tasks and willingness to pay.
- Price only workflows that deliver measurable value.

## Existing pilot reuse and IP boundary

The private Qryntex pilot and the live pilot source repository are not to be modified or copied into this public repository as part of this phase. Before any feature is ported, perform a documented audit of source ownership, licenses, third-party dependencies, secrets, credentials, user data, API terms and deployment configuration. Rebuild from independently documented requirements where reuse rights or provenance are unclear.

## Current implementation boundary

The public app currently has live public-provider feeds, Base mainnet ecosystem observations, a Base Sepolia read-only developer lab, wallet connection and a testnet EvidenceAnchor transaction interface. The EvidenceAnchor contract is not assumed deployed. No production swap, bridge, trading, custody, backend indexer, historical database, AI agent execution or production alert service is claimed to exist.

**Release rule:** testnet first; no mainnet signing, deployment or transaction execution without explicit human approval after the gates above.
