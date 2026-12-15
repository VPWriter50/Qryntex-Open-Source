# OnChainOne → Qryntex Product Parity Plan

**Target branch:** `feat/onchainone-product-parity`  
**Reference:** `VPWriter50/qryntex-studio-version` (OnChainOne preview)  
**Implementation:** `VPWriter50/Qryntex-Open-Source` (Qryntex)  
**Status:** Planning baseline; no production deployment or backend changes.

## Product decision

**Controlling requirement (user clarification): exact A-to-Z parity with the OnChainOne preview.** Qryntex must look, navigate, behave and present features exactly like `VPWriter50/qryntex-studio-version`—not merely use it as inspiration. Treat the preview as the source of truth for the product surface: shell, navigation, every page, module order, component layout, copy, interactions, responsive behaviour, themes, settings and feature workflows. Keep the Qryntex name/identity where branding is concerned. Existing Qryntex-only features are NOT sacred: remove, replace or hide features that are not part of the preview if needed to achieve exact parity. Do not force-fit the old Qryntex information architecture into the preview. Only retain underlying infrastructure or integrations when they are invisible implementation details or can support the exact preview experience without changing it. If a Qryntex-only capability materially changes the preview's screens, navigation or behaviour, it does not belong in the parity release. The preview's own simulation/testnet boundaries must be represented faithfully and honestly; do not silently upgrade a simulated preview workflow into a different product experience.

## Non-negotiable preservation rules

1. Preserve Qryntex's existing wallet connection, Base Sepolia wallet-confirmed transaction paths, read-only market/network integrations, Uniswap V3 swap cockpit, Aave inspection/lab, approval guard, evidence graph, diligence/research, regulatory intelligence, Business Infrastructure, DealFlow, and developer/security utilities.
2. Do not copy the preview's simulated ledger adapter into Qryntex. The preview's README explicitly states that transfers, escrow, streams, swaps and receipts are simulated in Zustand/localStorage and do not connect to a blockchain.
3. Every module must display an honest capability state: live/provider-dependent, read-only, Base Sepolia testnet, local-only, simulated, preview/limited, or unavailable.
4. Do not present mock balances, generated transaction hashes, demo escrow, paper-trading values, mock sanctions checks, simulated remittance, or simulated yield as real money, executed transactions, regulated services, or verified compliance.
5. Keep Base Sepolia (84532) as the only current write environment. Base Mainnet stays read-only. Every transaction continues to require explicit wallet confirmation.
6. No new paid services, Worker, D1 database, API subscription, or hosting resource. Reuse existing Qryntex code and integrations.
7. No production Worker/D1 changes, contract deployments, secrets changes, destructive migrations, or production deployment as part of the UI parity work.
8. All implementation work remains on this feature branch until reviewed, built, and tested.

## Canonical navigation to implement

| Group | Preview modules |
|---|---|
| Core | Home Hub; Money Account; Send, QR & Pay; Daily Test Faucet; Identity & Passkey |
| Work | Freelancer Escrow; Payroll & Streams; Merchant Storefront; Remittance Corridors; Business Treasury; Supply Chain Demo |
| Markets | DEX & FX Pools; Markets Explorer; Paper Trading (Sim) |
| Finance | Reputation & Credit; Savings Circles (Sim); India VDA Tax Tool |
| Ecosystem | Testnet Campaign; Transparency Stats; QRYN Token (Test); Mock Block Explorer |
| System | Testnet Guides & FAQ; Privacy Policy & Vault; Settings & Developer; Admin Control Center |
| Legal | Terms of Use; Privacy; Risk Disclosure |

The shell must preserve the preview's collapsible desktop sidebar, mobile drawer, global Cmd/Ctrl+K command palette, region and display-currency selectors, privacy/balance masking, dark/light mode, contextual module guidance, toast/receipt patterns, and responsive layout.

## Module parity and integration map

| OnChainOne preview module | Qryntex implementation approach | Capability boundary |
|---|---|---|
| Onboarding & Identity / Passkey | Adapt Qryntex Smart Account and account onboarding; do not imply passkey account abstraction unless actually integrated. | Existing wallet connection; any passkey flow not integrated remains preview-only. |
| Daily Test Faucet | Map to Base Sepolia test-token/faucet tools only if an actual faucet contract and verified address exist; otherwise provide an explicitly labelled guide/availability state. | Never mint fake balances or imply a real faucet transaction. |
| Money Account Home | Rebuild the preview's account overview using Qryntex wallet context, native ETH/available token reads, activity and privacy controls. | Not a bank account; asset coverage depends on connected data sources. |
| Send / Receive / Pay | Reuse wallet and supported test-token transfer flows; add QR/payment-link UI only as request/reference workflows until a real settlement path exists. | Testnet-only writes; no fiat rails or merchant acquiring. |
| Freelancer Escrow | Map to Qryntex Settlement Infrastructure fixed-token Base Sepolia milestone escrow. | Experimental, contract/configuration dependent; not a public arbitration service. |
| Payroll & Live Salary Streams | Reuse Qryntex business workspace for payroll records, approvals and schedules. | Local-first records; no payroll processing or automated streams unless separately integrated. |
| Merchant Gateway / Chai Shop | Adapt merchant checkout and order workflows from Business Infrastructure. | Demo/local checkout; no acquiring, webhook delivery or real payment processing unless verified. |
| Remittance Corridors | Provide corridor comparison and workflow education. | Simulation/research only; no money transmission, FX execution or off-ramp. |
| DEX & FX Router | Use the existing Base Sepolia Uniswap V3 swap cockpit and liquidity/market data. | Testnet writes only; do not substitute preview's simulated router or imply aggregated live routing. |
| Markets Explorer | Reuse Qryntex market feeds, asset/protocol/network intelligence and watchlists. | Provider-dependent; not brokerage or executable order book. |
| Paper Trading | Add only as a clearly labelled simulation if retained after product review. | Simulated values only; not securities or investment performance. |
| Business Treasury | Adapt Business Infrastructure treasury and read-only wallet context. | Local records/read-only; no yield or custody claims. |
| Supply Chain Finance | Reuse Qryntex RFQ, purchase-order, invoice, shipment and evidence workflows. | Local-first lifecycle records; no financing, carrier or bank integration. |
| Reputation & Credit | Map to Business Passport, evidence and consent-oriented credit simulation. | No credit score, underwriting, lender decision or credit origination claim. |
| Savings Circles | Optional simulation only; retain legal warning and do not enable pooled funds. | Simulated; requires legal, operational and security review before any real launch. |
| India VDA Tax Tool | Reuse Qryntex regulatory/tax education and jurisdiction research where supported. | Educational only; assumptions/date/source must be shown; not tax advice or filing. |
| Points, Quests & Referrals | Map to Testnet Business Pilot and local activity dashboard. | Local/self-attested until a separately verified campaign backend is approved. |
| Transparency Dashboard | Use verified Qryntex telemetry only; otherwise show product/source health, not fabricated DAU/volume/cohorts. | No invented usage, transaction, TVL or revenue metrics. |
| QRYN Token & Governance | Do not carry over legacy token branding/token economics. Map to QRYN disclosures and governance research only where applicable. | QRYN is a Base Sepolia test-token profile; no sale, value or mainnet token claim. |
| Mock Block Explorer | Replace with Qryntex Base Sepolia block/transaction/contract inspection and real explorer links. | Label any sample records as fixtures; never invent on-chain hashes. |
| Learn & Help | Reuse Qryntex User Guide, FAQs, risk and safety documentation. | Docs must reflect actual Qryntex capability states. |
| Settings & Developer | Adapt region/currency, theme, privacy, export, network and developer tools from Qryntex. | Never expose secrets or private keys; export only user-owned local data. |
| Compliance Admin | Reuse Qryntex feature-control and admin architecture only after existing backend activation is verified. | No mock sanctions clearance or claim of legal/compliance approval. |
| Legal templates | Use Qryntex terms, privacy and risk documents, not preview legal templates. | Jurisdiction-specific review required before production claims. |

## Existing Qryntex capabilities that must remain discoverable

- Six-division Qryntex operating model: Payments, Business, Markets, Identity & Trust, Intelligence, Community.
- DealFlow, Business Passport, GrantFlow and local-first Business Infrastructure workflows.
- Wallet connection and Base Sepolia transaction-confirmed flows.
- Base Mainnet read-only context, Base Sepolia activity and contract inspection.
- Uniswap V3 swap cockpit, liquidity position inspector, Aave position inspector/lab, Approval Guard.
- Markets, protocols, chains, stablecoins, RWA, projects, capital, opportunities, directory and watchlists.
- Diligence, research, evidence graph, data quality, security and regulatory intelligence.
- Token Studio, contract lifecycle/verification and developer tools.
- QRYN disclosures, campaign, user dashboard, user guide, FAQs and legal center.

These Qryntex capabilities should be reorganized into the preview's six navigation groups and consistent page system; they must not be silently removed to achieve a superficial visual match.

## Implementation sequence

1. **Baseline and inventory:** capture current branch/commit, enumerate source files and route/component ownership, record existing build/test commands. No production actions.
2. **Design-system and shell parity:** port the preview's typography, light/dark tokens, responsive shell, six navigation groups, command palette, region/currency controls, privacy controls and common page primitives. Keep Qryntex branding.
3. **Home and module directory:** recreate the preview landing/dashboard and searchable module directory, backed by Qryntex's real capability registry and honest status labels.
4. **Module-by-module migration:** implement the mappings above, prioritizing Core, Work and Markets while retaining all Qryntex intelligence/developer capabilities.
5. **Verification:** TypeScript, production build, existing worker/unit tests where applicable, route smoke checks, responsive checks, wallet/network guards, and a source review confirming no simulated adapter or fake transaction data has been introduced.
6. **Review and release:** present a diff and test evidence. Production deployment requires a separate explicit go-ahead after review.

## Acceptance criteria

- The Qryntex experience follows the OnChainOne six-group navigation and page design closely on desktop and mobile.
- All 22 preview modules have a deliberate Qryntex destination: implemented, adapted, or explicitly unavailable with a clear explanation.
- Existing Qryntex capabilities remain available and are integrated into the new navigation.
- No preview-only simulated transaction or balance is represented as real.
- Network, data-source, persistence and execution states are visible and accurate.
- Existing tests/build pass; no new paid dependency or production infrastructure is introduced.
- No production deployment occurs without a separate approval.


## User clarification — exact parity overrides earlier preservation-first wording

The user's instruction is explicit: **make Qryntex exactly like the OnChainOne preview from A to Z.** The preview is the specification, not a loose inspiration or one of several competing product directions.

Therefore:
- Reproduce every preview page and feature, not just the shell or visual style.
- Match navigation, ordering, page structure, component design, labels/copy, states, interactions, responsive layouts, light/dark themes, region/currency settings, privacy controls, command palette and module guidance.
- Remove, replace or hide Qryntex-only features that are not present in the preview. Do not add legacy Qryntex modules to the preview's navigation merely to preserve them.
- Do not redesign OnChainOne modules to accommodate Qryntex's previous architecture. Adapt or replace the implementation underneath the UI.
- Reuse existing Qryntex services only where they can power the preview's corresponding feature without changing its user-facing design or workflow.
- Match the preview's demo/testnet behaviour and labelling. Where the preview simulates an operation, Qryntex should reproduce that preview experience and clearly preserve its simulation boundary; never claim that a simulated action is a real transaction.
- Product identity should read Qryntex, while the actual product experience follows OnChainOne.
- This clarification supersedes any earlier sentence in this document that could be read as requiring all existing Qryntex-only capabilities to remain discoverable or retained in the final product.

The implementation target is a faithful Qryntex-branded reproduction of the complete OnChainOne preview. Before editing source files, inventory the preview's full source tree and compare every relevant file/page with Qryntex. Then port the preview's UI and module implementations systematically, changing only product branding and the minimum environment/configuration needed for Qryntex. Do not make a partial redesign and call it parity.
