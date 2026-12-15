# Qryntex Product Experience & Architecture Upgrade

**Status:** Product-wide redesign specification  
**Scope:** Existing Qryntex application and six-division testnet release  
**Release principle:** Improve the product without silently expanding custody, financial, legal, privacy, infrastructure or network capabilities.

## 1. Why this upgrade is necessary

Qryntex has accumulated substantial functionality, but the experience exposes too much of its implementation history. A user can encounter a six-division product promise, older page names, separate workspaces, different local data models, repeated caution text and a large knowledge-base document. The result can feel like a collection of tools rather than one product.

This is an information-architecture and workflow problem, not simply a styling problem. The redesign must unify the experience while preserving honest capability boundaries.

## 2. Product promise and positioning

**Qryntex is a connected intelligence and workflow environment for onchain markets and digital business operations.**

The product should help a user:
1. Understand a market, counterparty, project or business activity.
2. Organise the relevant people, assets, obligations, evidence and records.
3. Run a clearly labelled research, simulation, local workflow or supported testnet action.
4. Understand the result, its source and what remains unverified.
5. Continue the workflow in another relevant Qryntex workspace without losing context.

Qryntex must not imply that a connected interface means every underlying service is integrated, automated, regulated, independently verified or production-ready.

## 3. Six-division information architecture

The six divisions are the primary product taxonomy. Legacy routes may remain during migration, but should become capabilities inside a division—not competing top-level product identities.

### Payments
**Purpose:** Explore payment and settlement workflow patterns safely.
- Payment request and QR demonstrations.
- Checkout and transfer workflow previews.
- Recurring obligation and group contribution records.
- Experimental milestone settlement where the separate Base Sepolia contract is deployed and verified.

**User journey:** Choose a scenario → enter sample details → review parties, amount and network → inspect simulation or transaction preview → explicitly confirm any supported wallet action → inspect result and receipt.

**Boundary:** Local simulations are not payment rails. Testnet escrow is not regulated escrow, remittance, banking, acquiring or real-money settlement.

### Business
**Purpose:** Organise business relationships and operational workflows.
- DealFlow: counterparty → RFQ → quotation → purchase order → delivery/acceptance → invoice → reconciliation/evidence.
- Work and contractor/project records.
- Trade and supplier/procurement workflows.
- Treasury context and expense records.
- Business Passport evidence organisation.
- GrantFlow programme and milestone records where available.

**User journey:** Create or select a counterparty → create a work item or RFQ → capture a quotation → create an order → record delivery and evidence → link invoice → review the lifecycle.

**Boundary:** Current browser-local records are not accounting, ERP, customs, tax filing, banking or verified counterparty systems. User-entered reviews are not KYB, AML, credit or identity verification.

### Markets
**Purpose:** Inspect digital assets, protocols and market context.
- Market and token intelligence.
- Protocol, DeFi and stablecoin research.
- RWA research.
- Portfolio and supported position inspection.
- Supported Base Sepolia swap experiments.

**User journey:** Select an asset or protocol → check source and timestamp → inspect network and contract context → review feature availability → use read-only tools or a clearly marked testnet experiment → inspect the source/receipt.

**Boundary:** Provider observations are not proof of solvency, safety, reserves, adoption, unique users or investment merit. Mainnet writes remain disabled.

### Identity & Trust
**Purpose:** Organise account, privacy, safety and evidence context.
- Wallet/account context.
- Approval Guard and permission inspection.
- Evidence and credential records.
- Regulatory issue-spotting.
- Privacy, terms and product safety centre.
- Owner controls only when the backend is deployed and verified.

**User journey:** Understand the record or permission → identify its source and issuer → check its status and expiry → distinguish user-entered from independently verified information → decide what to do next.

**Boundary:** Qryntex does not claim to be a KYC/KYB provider, auditor, regulator, certification authority or legal adviser.

### Intelligence
**Purpose:** Discover, research, compare and monitor onchain ecosystems.
- Networks and ecosystem discovery.
- Projects, capital and opportunities.
- Research and diligence.
- Evidence graph and data quality.
- Onchain activity and developer/testnet diagnostics.

**User journey:** Search or select an entity → inspect attributed observations → open original sources → compare evidence and freshness → record a conclusion with confidence and limitations → save/export where supported.

**Boundary:** Provider data and AI-generated summaries can be incomplete or wrong. A hash proves payload integrity, not truth.

### Community
**Purpose:** Help users learn, participate and coordinate test activities.
- Home and product discovery.
- Testnet campaign and learning checklist.
- Personal dashboard and local activity acknowledgements.
- Community, creator and grant programme prototypes.

**User journey:** Learn the purpose → read the relevant guide → complete an optional test scenario → review what is stored and where → export or inspect the result.

**Boundary:** Browser-local, self-attested points are not tokens, money, airdrop eligibility, rewards or governance rights. No public synchronized leaderboard is claimed.

## 4. Shared experience layer

Every division must use the same shared interaction model:

1. **Global shell:** consistent brand, navigation, search, network context, wallet state, notifications and account access.
2. **Workspace header:** plain-language purpose, who it serves, current capability state, network/data scope and primary action.
3. **Contextual guide:** a visible “How to use this” entry on every page and a feature-level guide beside complex controls.
4. **Workflow spine:** shared references for counterparties, projects, assets, work items, obligations, evidence and activity.
5. **Activity timeline:** distinguish local edits, provider reads, wallet signatures, submitted transactions and confirmed receipts.
6. **Evidence/provenance:** show provider/issuer, source link, retrieval time, confidence, status and limitation wherever a factual claim is presented.
7. **Consistent empty/error/loading states:** explain what is missing, why it matters and the next safe step.
8. **Trust centre:** one canonical source for legal terms, privacy, network policy, data policy and feature limitations.

## 5. Target application architecture

The target architecture is layered. It is an architectural direction, not a claim that every service already exists.

### Presentation layer
- React application shell and six-division navigation.
- Shared design tokens and accessible component library.
- Page/workspace templates.
- Contextual help, onboarding and progressive disclosure.
- Responsive desktop, tablet and mobile layouts.

### Product/domain layer
- Payments and settlement domain.
- Business operations and DealFlow domain.
- Markets and portfolio domain.
- Identity, trust and permissions domain.
- Intelligence, research and evidence domain.
- Community and learning domain.

### Shared domain primitives
- Entity and counterparty identity.
- Project, asset and network references.
- Work item, obligation and transaction intent.
- Evidence item, source and verification state.
- Activity event and audit metadata.
- User preferences and local workspace state.

Each primitive needs a stable identifier, owner/source, lifecycle state, timestamps, provenance and explicit persistence scope. Do not imply that local browser records are cloud synchronized.

### Application services
- Feature capability registry: network, read/write mode, maturity, dependency, availability and risk.
- Workflow orchestration: explicit state transitions, validation and handoffs.
- Data provenance: provider, endpoint, retrieved time, schema, freshness and error history.
- Wallet adapter: chain/account context and user-confirmed signing only.
- Storage adapter: local browser storage today; a server adapter only after deployment and privacy/security review.
- Notification/event adapter: local feedback today; cross-device or remote notifications only after a verified backend exists.

### Integration adapters
- Public market data providers.
- RPC and block explorers.
- Wallet providers.
- Base Sepolia contracts, each with chain ID, address, ABI/version, deployment record and verification status.
- Existing Cloudflare Worker/D1 services only after remote bindings, migrations, authentication and deployment are verified.

### Governance and controls
- Capability flags must be fail-closed.
- A feature is not “live” solely because a route or component exists.
- Mainnet writes, custody, bridges, lending, real-money payment and token issuance remain outside this testnet scope.
- Secrets never belong in browser code, Git history or user-facing guide examples.

## 6. Feature maturity and availability language

Use a consistent set of labels across navigation, cards, guides and actions:

- **Available — read-only:** supported data inspection; no write action.
- **Available — testnet:** supported Base Sepolia action requiring explicit user wallet confirmation.
- **Local prototype:** records or calculations remain in this browser/device.
- **Simulation:** illustrative scenario; no external instruction or settlement occurs.
- **Limited:** only the named subset, network, provider or asset is supported.
- **Research:** explanatory content or a future direction; no usable execution path.
- **Unavailable:** currently disabled or dependency is not configured.

Do not use “LIVE”, “verified”, “secure”, “audited”, “automated” or “connected” as decorative marketing labels. Each must describe a defined, testable state.

## 7. Contextual guide standard — mandatory for every page and feature

Every page, division, feature card, form and high-risk action must have help content at the point of use. A generic FAQ link is not sufficient.

Each guide must contain:

1. **What this is:** one plain-language sentence.
2. **Why it matters:** the user problem or decision it supports.
3. **Who should use it:** intended user and prerequisite knowledge.
4. **When to use it:** concrete scenarios and when not to use it.
5. **Before you start:** prerequisites, accounts, network, data and sample inputs.
6. **Step-by-step walkthrough:** numbered actions with field-by-field explanations.
7. **What each field means:** examples, format, units, required/optional status and validation rules.
8. **What happens when you submit:** local save, provider read, wallet signature, simulation or transaction—state exactly which.
9. **How to interpret the result:** status, outputs, units, source and common outcomes.
10. **What can go wrong:** common errors, causes, recovery and when to stop.
11. **Data and privacy:** where the information is stored, whether it leaves the browser and how to export/delete it where supported.
12. **Limitations and risks:** network, asset, provider, legal and operational boundaries.
13. **Next steps:** relevant connected Qryntex workspace, not a dead-end link.
14. **Last reviewed:** guide owner/review date and the feature version or capability state.

### Guidance interaction pattern
- Short explanation beside the feature title.
- “How to use this” opens a full contextual guide without losing form state.
- Field-level help explains each input in plain language.
- First-use walkthrough offers sample data and a reversible preview where safe.
- High-risk actions show a preflight checklist immediately before wallet confirmation.
- Completion screen explains the result and next step.
- Guides must be searchable and available on mobile.

Never prefill a real recipient, amount, contract address or transaction intent as if it were safe. Sample values must be clearly marked as examples.

## 8. Visual and interaction design direction

### Brand expression
Premium, calm, precise financial-infrastructure software. Avoid generic crypto neon overload, crowded cards, excessive tiny uppercase labels and decorative status indicators.

### Design tokens
- Deep ink/navy foundation with restrained blue as primary action.
- Violet/teal reserved for secondary accents and meaningful data categories.
- Neutral surfaces with clear elevation and border hierarchy.
- High-contrast text and readable body sizes.
- Consistent spacing scale, radii, icon sizes and typography.
- One semantic colour mapping for success, warning, danger, informational and disabled states.

### Layout principles
- Clear page hierarchy: purpose → status/context → primary task → supporting information → activity/evidence.
- Use whitespace to group related tasks, not leave unexplained gaps.
- Avoid multiple unrelated metric cards above the primary task.
- Tables need responsive alternatives and meaningful empty states.
- Keep forms focused; group fields into understandable steps.
- Use progressive disclosure for advanced parameters.
- Use plain language for user-facing copy; technical terms may appear with explanations.

### Accessibility and usability
- Keyboard-accessible navigation and dialogs.
- Visible focus states and semantic labels.
- Contrast meeting WCAG 2.2 AA targets.
- No status communicated by colour alone.
- Responsive at 320px and above.
- Respect reduced-motion settings.
- Error messages identify the field and how to fix it.
- Confirm destructive actions; provide undo for reversible local edits where feasible.

## 9. Trust and disclosure experience

The current terms contain important and necessary limitations. The redesign must not weaken or hide them. Instead, present them as layered, readable information:

- **Persistent environment strip:** Testnet product · Base Sepolia supported writes · Base Mainnet read-only.
- **First-use safety introduction:** what Qryntex is, what it is not, and what wallet connection means.
- **Contextual capability notices:** local prototype, simulation, read-only, testnet or unavailable.
- **Pre-transaction preflight:** chain, contract, token, spender, recipient, amount, slippage, gas and user confirmation.
- **Trust centre:** full terms, privacy, data provenance, security model, operator identity/status and contact.
- **Plain-language summary:** prominent and readable, with full legal text below.
- **Versioning:** effective date, reviewed date and previous version history.

A visual redesign is not a legal review. Before commercial or regulated use, obtain qualified counsel review for relevant jurisdictions, entity/operator disclosures, consumer rights, privacy and financial-services perimeter.

## 10. Delivery sequence

### Phase 0 — Inventory and product truth
- Map every route, card, feature, input, external provider, contract and storage location.
- Mark each capability using the maturity labels above.
- Identify duplicate routes, dead ends, disconnected workflows and unsupported claims.
- Keep a source-of-truth feature registry.

### Phase 1 — Experience foundation
- Establish design tokens and shared components.
- Rework the application shell and six-division navigation.
- Create standard workspace headers, status badges, empty/error states and activity/evidence patterns.
- Add contextual guide framework and first-use onboarding.

### Phase 2 — Product journeys
- Connect DealFlow lifecycle and evidence.
- Connect Payments previews to relevant business obligations without claiming real rails.
- Connect Markets research to Intelligence evidence.
- Connect Identity & Trust records to the objects they describe.
- Connect Community learning to safe test scenarios.

### Phase 3 — Trust centre
- Redesign disclaimer summary and detailed disclosure navigation.
- Add feature-level risk notices and transaction preflight.
- Verify privacy and persistence descriptions against actual code.

### Phase 4 — Validation
- Unit and component tests for shared primitives.
- Route-by-route guide coverage checklist.
- Keyboard, screen-reader and mobile checks.
- Feature capability and network-matrix checks.
- Regression tests for wallet, storage, local workflows and supported testnet writes.
- Build and preview validation before any production deployment.

## 11. Non-negotiable release gates

- Do not change Base Mainnet read-only policy.
- Do not introduce a paid service, paid API, new database or new hosting project as part of this redesign.
- Do not migrate local data or change storage semantics without an explicit migration and export/restore test.
- Do not publish a claim of audit, legal compliance, verification, payment settlement or cloud sync without evidence.
- Do not remove substantive warnings to improve conversion.
- Do not deploy the redesign to the live Cloudflare Pages site until the actual target is confirmed and the release is reviewed.
- Keep changes in a reviewable branch/PR and preserve the previous known-good release.

## 12. Acceptance criteria

The redesign is not complete until:
- Every one of the six divisions has a coherent landing/workspace.
- Every visible page and complex feature has contextual, step-by-step guidance.
- Every capability visibly states its maturity and network scope.
- Every displayed data claim has provenance and freshness where available.
- Every wallet action has a preflight explanation and explicit confirmation.
- Every local prototype clearly states its persistence scope.
- The disclaimer is visually clear without hiding full terms.
- A first-time user can complete a safe sample journey without needing outside assistance.
- Desktop and mobile layouts pass accessibility and regression checks.


## 10. Implemented in the current experience-upgrade branch

The following additions are implemented in this branch. They remain subject to the pull request's CI and owner review; they are not a production deployment.

### 10.1 Shared reference register

A browser-local Shared Reference Register is available in the Business, Payments/Settlement, Markets, Identity & Trust/Approval Guard, Intelligence and Community workspaces.

It supports:
- A title and stable reference (for example, an internal PO number, transaction hash or provider asset ID).
- A manually selected related division and record type.
- A source label and optional HTTP(S) evidence URL.
- An explicit scope: browser-local operator entry, public source or Base Sepolia reference.
- An operator review label: unreviewed, operator-reviewed or conflict noted.
- Context and limitation notes, plus JSON export and removal.

**Storage and synchronization:** Records are stored in `localStorage` under `qryntex.workspace.references.v1`. The same browser profile can display a reference in both the source and related divisions. A browser storage event refreshes open tabs. The Business purchase-order action writes a browser-local reference to Payments; confirmed Base Sepolia token approvals, escrow creation, release and refund transactions write receipt references across Payments, Business and Identity & Trust. These records are created only after the corresponding local action or confirmed receipt. They are not a backend, multi-user collaboration, full automatic integration with every Business/Payments record, or cross-device synchronization.

**Evidence boundary:** The register is an index of user-entered references. It does not fetch, validate, reconcile or independently corroborate source records. “Operator reviewed” is not a verification badge. Only HTTP and HTTPS URLs are accepted. Do not store secrets, identity documents or confidential business information.

### 10.2 Transaction preflight

Settlement now presents a state-derived preflight for wallet connection, Base Sepolia network, verified escrow/token configuration, seller-address format, amount parsing, test-token balance and current allowance. The transaction handler continues to re-read allowance before creating escrow; the checklist is not a replacement for contract checks.

Approval Guard now presents a state-derived preflight for wallet, supported Base network, token/spender address format, fresh allowance read and revocation eligibility. Revocation remains available on Base Sepolia only; Base Mainnet remains read-only. A zero allowance applies to the inspected token/spender pair only.

### 10.3 Workspace loading and navigation

Settlement, Business, Intelligence Engine, Approval Guard and the majority of secondary workspace modules are lazy-loaded behind an accessible loading status. This defers those workspace bundles until needed. The production build should be checked for chunk-size changes; inline market, DeFi and other page implementations may still contribute to the initial bundle.

### 10.4 Legal disclosure navigation

Privacy and Terms now provide an in-document jump list with stable section anchors. Both documents disclose the manual, browser-local Shared Reference Register and its storage, export and verification limitations.

### 10.5 Automated safety regression checks

The build workflow runs `npm run test:workspace-register`. This static contract check verifies six-division route coverage, browser-local storage and event wiring, HTTP(S)-only evidence links, bounded storage, export disclosures, legal navigation, and the Base Sepolia-only transaction preflight boundaries. It complements TypeScript/build/contract tests; it is not a substitute for interactive browser, screen-reader or security testing.

## 11. Manual acceptance checklist

Complete these checks in a local preview or a reviewed PR build before any production release:

1. Create a Business purchase order and confirm its browser-local reference appears in Payments; add a manual reference linked to Intelligence and confirm it appears in both workspaces.
2. Open Payments/Settlement, create a Base Sepolia reference linked to Business, then confirm it appears in Business.
3. Repeat from Markets, Identity & Trust and Community to verify all six division labels and route placements.
4. Open two tabs on the same origin, add a reference in one, and confirm the other tab refreshes after the storage event.
5. Export JSON and confirm the export clearly identifies browser-local scope and the non-verification limitation.
6. Attempt a malformed URL and confirm it is rejected; confirm HTTP(S) links open in a new tab with `rel=noreferrer`.
7. Remove a reference and confirm it disappears from all division views after refresh.
8. In Settlement, verify the preflight changes as wallet/network/contracts/seller/amount/balance/allowance change. Confirm the create handler still performs its own fresh allowance read.
9. In Approval Guard, confirm Base Mainnet stays read-only and the revoke preflight becomes eligible only for a fresh non-zero Base Sepolia allowance.
10. Use the Legal Centre jump links with keyboard and screen reader; confirm each anchor lands at the matching section.
11. Test all added panels at mobile widths and in light/dark themes.
12. Confirm the PR build passes. Do not merge or deploy until reviewed and explicitly approved.

## 12. Known remaining release gates

- The shared register is deliberately browser-local. Durable multi-user cross-device continuity requires a separately designed, provisioned and security-reviewed backend; it is not included in this $0 scope.
- No automatic reconciliation is claimed between the new reference register and the existing Business, settlement or graph domain records. That requires explicit canonical IDs, provenance mapping and migration tests.
- Full route-by-route screen-reader and keyboard testing still requires a human review of the rendered application.
- The build's existing static App module and other statically imported tools may continue to produce a large entry chunk. Use the CI bundle report to guide further safe code splitting.
- Independent security review, legal review and production deployment approval remain separate release gates.
