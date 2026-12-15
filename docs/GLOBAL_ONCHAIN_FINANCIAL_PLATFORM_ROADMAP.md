# Qryntex Global On-Chain Financial Platform — Master Roadmap

**Document status:** Integrated product and delivery plan  
**Parent architecture:** [Smart Account & Decentralized Financial Super-App](QRYNTEX_SMART_ACCOUNT_AND_FINANCIAL_SUPERAPP.md)  
**Customer-facing structure:** Payments · Business · Markets · Identity & Trust · Intelligence · Community  
**Execution baseline:** Existing React application, existing repository/CI, Base Sepolia testnet writes, Base Mainnet read-only  
**Cost posture:** $0 incremental spend. Reuse current code, public sources and existing CI. No new paid provider, hosted service, domain, project or infrastructure is assumed.

> **Product thesis:** A non-custodial, on-chain financial super-app where people and businesses can hold, send, earn, trade and get paid in stablecoins and crypto, with local currencies connected at the edges only through appropriately licensed partners. Qryntex is an option alongside existing banks and payment systems, not a claim to replace them.

## 1. Vision and positioning

**Positioning:** “Your money, your keys, any currency, anywhere. Works with your bank and UPI, but doesn't depend on them.”

Qryntex targets the customer jobs served by consumer payment apps, merchant gateways, cross-border money services, global contractor platforms, crypto exchanges, market-data services and modern money-management products. The objective is comparable breadth of customer jobs—not a claim that software or smart contracts replace regulated fiat rails, banks, employers, brokers or licensed providers.

### Operating principles

1. **Testnet first, no value, no sale.** Test assets and points have no monetary value. No token sale, return promise or implied future conversion.
2. **Non-custodial by default.** Users retain control of their wallets and approve every transaction. Non-custodial design does not by itself remove legal obligations.
3. **Compliance by design.** Product availability is jurisdiction- and activity-specific. Testnet access is not commercial authorization.
4. **Fiat-compatible, not fiat-hostile.** Fiat conversion, UPI, bank transfers, cards, acquiring and payouts remain partner-dependent.
5. **Stablecoins for payment use cases; native token dormant.** Volatile tokens are not positioned as money. No token launch or economic promise until legal and funding gates are met.
6. **Open and verifiable.** Preserve sources, timestamps, transaction references, test results and limitations.
7. **Depth over breadth.** Build shared foundations; validate a small number of hero journeys before marketing a broad catalogue.
8. **Security before speed.** Reuse established audited designs, test invariants and obtain independent review before any mainnet money functionality.
9. **Truthful status everywhere.** Use LIVE, TESTNET, READ ONLY, SIMULATION, LOCAL, RESEARCH, PLANNED and PARTNER DEPENDENCY precisely.
10. **No unfunded operational commitments.** The current build must work within the existing $0 budget; legal opinions, audits, providers and commercial launch require funding.

## 2. Users and go-to-market focus

Priority customer segments:

| Priority | Segment | Core job to solve first | Early product proof |
|---|---|---|---|
| 1 | Global freelancers and agencies | Agree work, invoice, protect milestones and receive supported digital-asset settlement | Work-to-invoice-to-testnet-escrow journey |
| 2 | Exporters and small businesses | Coordinate counterparties, orders, invoices and trade milestones | DealFlow records, evidence and simulated reconciliation |
| 3 | Remittance users | Understand fees, FX and delivery options for a corridor | Source-linked corridor comparison; no fiat execution |
| 4 | Global teams and DAOs | Coordinate contributor obligations and payment splits | Local payroll planning and testnet split simulation |
| 5 | Crypto-curious retail | Understand assets, risks, permissions and tax-relevant records | Read-only markets, portfolio context and export tools |
| 6 | Merchants and online sellers | Request and reconcile digital-asset payments | Payment intent, link/QR prototype and testnet receipt |

### Regional sequencing

The plan's regional waves are research and testnet learning priorities only:

- **Wave 1:** India-focused testnet and user research.
- **Wave 2:** UAE/Gulf, Singapore, Hong Kong, Japan, Malaysia, Australia and New Zealand.
- **Wave 3:** Other Southeast Asian, African and Latin American markets.
- **Wave 4:** US, UK and EU.

No wave confers permission to solicit, onboard commercial customers, execute fiat services or offer regulated products. Each commercial corridor needs a separate activity-by-activity legal assessment, provider contract, operational readiness and approval. Restricted jurisdictions must be excluded according to applicable sanctions and qualified legal advice.

## 3. Product suite and priority

The six divisions remain the app's customer-facing information architecture. The Smart Account is the shared account context—not a seventh division.

### Tier A — Hero products

**A1. Qryntex Smart Account / Qryntex Money**
- Wallet connection and account identity; passkey-assisted smart-account UX is a future capability, not currently claimed.
- Supported on-chain balances with chain, token, source and block/time context.
- Clearly isolated test USD/INR/AED representations only if implemented as valueless test assets.
- Send/receive supported tokens, payment requests, username and QR-ready flows.
- Account permissions, approval inspection and safe transaction preflight.
- Savings goals and treasury allocation as local planning/simulation until audited and cleared.
- Future cards, virtual account details and UPI top-ups only through authorized partners.

**A2. Freelancer and payroll workspace**
- Jobs, work agreements, invoices, milestones and delivery evidence.
- Existing testnet escrow where the deployed contract and token configuration are independently verified.
- Dispute and arbitration design, without implying regulated escrow or independent adjudication.
- Team payment planning, split calculations and stream schedules as local/simulated workflows.
- Exportable work and payment history; no real payroll or employer-of-record service without qualified partners.

**A3. Cross-border money discovery**
- Corridor information and source-linked fee/speed comparison.
- Currency reference rates with provider, timestamp and freshness.
- Transparent quote assumptions, fees and limitations.
- Actual fiat collection, FX execution, stablecoin redemption and local payout remain partner-dependent and disabled until cleared.

### Tier B — Platform products

- **DEX and swap routing:** reuse supported testnet swap paths; external liquidity routing only after adapter, security, licensing and provider checks. No fabricated liquidity or volume.
- **Merchant gateway:** payment intents, links, QR, invoices, checkout integration concepts, webhooks and reconciliation. Real acquiring, card, bank and refund rails require authorized partners.
- **Business treasury:** asset visibility, approvals, multi-signature planning and accounting exports. No pooled custody or yield promise.
- **Recurring billing:** local schedules and testnet demonstrations before any automated recurring transfer.
- **Market explorer:** provider-attributed asset, protocol, stablecoin and project data; read-only by default.
- **Tax and accounting support:** wallet-agnostic read-only records and exports. Tax calculations must be date-, jurisdiction- and source-aware and reviewed before being represented as tax advice.

### Tier C — Simulated or future

- Tokenized assets and paper trading.
- Supply-chain finance and receivable financing.
- Reputation and credit attestations.
- Savings circles.
- Lending and borrowing through audited external protocols only after legal, security and product review.
- Insurance/cover integrations and DAO treasury/governance.

These are not enabled financial services. A simulation must never be represented as a real asset, investment, credit facility, savings product or return.

## 4. Shared platform foundations

Build shared primitives once and compose the six-division journeys from them.

| # | Foundation | Main responsibilities | First safe implementation |
|---|---|---|---|
| 1 | Smart Account | Wallet ownership, account abstraction, session permissions, recovery design | Existing wallet/account centre; document smart-account target; no new signing flow until reviewed |
| 2 | Identity & attestations | Usernames, issuer-scoped credentials, expiry and revocation | Wallet-linked profile references; no sensitive personal data on-chain |
| 3 | Token and vault layer | Supported assets, test representations, savings/vault interfaces | Existing token reads and explicit test-token boundary |
| 4 | Escrow engine | Milestones, conditional release, dispute and refund states | Reuse existing Base Sepolia fixed-token escrow only |
| 5 | Payment router | Intents, links, QR payloads, splits, recurring obligations and streams | Local intents and existing testnet settlement references |
| 6 | Swap and conversion router | Token swap routes, FX references, quote and slippage disclosure | Existing Base Sepolia swap cockpit; read-only conversion estimates |
| 7 | Synthetic asset and simulation engine | Paper portfolios, scenario analysis, simulated orders | Isolated local simulation, clearly marked |
| 8 | Data and intelligence layer | Chain/market data, source lineage, freshness, export and analytics | Existing adapters and evidence graph |
| 9 | Policy and compliance engine | Capability registry, jurisdiction gates, transaction preflight, partner-check hooks | Fail-closed feature status and client-side preflight; not legal clearance |
| 10 | Event, ledger and reconciliation engine | Canonical IDs, idempotent events, status history, double-entry reporting model | Reconcile existing transaction receipts and local business records; no claim of bank ledger |

### Data and persistence boundaries

- On-chain: supported wallet ownership, contract state and public settlement events where appropriate.
- Off-chain: private documents, personal information, invoices, payroll files, KYC/KYB records and private business notes.
- Browser-local: existing DealFlow and other local-first records. They are not synchronized or backed up to a Qryntex server.
- Partner-controlled: fiat collection/redemption, bank and card rails, licensed compliance checks and regulated payouts.
- Public provider data: retain source, retrieval time, network scope, freshness and uncertainty. Provider data is not independent verification.

## 5. Delivery roadmap and release gates

The original master-plan roadmap section was a heading without delivery steps. This section fills that gap with a dependency-led sequence. Time estimates are intentionally omitted until the repository inventory, acceptance criteria and available capacity are measured.

### Stage 0 — Inventory, product truth and safety baseline

- Map every existing route and component to the six divisions and ten foundations.
- Identify duplicate wallet, payment, business-record and data models before adding alternatives.
- Maintain one capability registry with status, network, persistence, dependency, owner and evidence.
- Keep production, existing Cloudflare configuration and current main branch untouched during implementation.
- Preserve PR #70's experience/workspace changes and PR #71's Smart Account foundation as reviewable work; integrate them through a new additive branch, not by merging either PR.

**Exit gate:** route/module inventory complete; no conflicting account or ledger implementation introduced; CI green.

### Stage 1 — Smart Account foundation

- Consolidate account overview, wallet identity and supported balance sources.
- Keep Base Sepolia as the supported write environment and Base Mainnet read-only.
- Improve wrong-network, account-change, pending and failed-read states.
- Document account abstraction, passkeys, recovery, session keys and gas sponsorship as designs until independently implemented and tested.
- Never request seed phrases/private keys; no hidden signing, blanket approvals or autonomous transfers.

**Exit gate:** account and network states are accurate; wallet ownership and every transaction confirmation remain explicit; no new financial contract or provider required.

### Stage 2 — Payments and business workflows

- Reuse and harden the current escrow and Approval Guard paths.
- Normalize payment intents, invoices, purchase orders, recipients and transaction references.
- Add local/simulated payment links, QR payloads, splits and recurring schedules with visible status.
- Reconcile a confirmed testnet receipt to its business obligation; handle pending, reverted, duplicate and missing events.
- Keep fiat, UPI, card acquiring, bank transfers and payroll payout disabled.

**Exit gate:** deterministic testnet receipt reconciliation and clear local-vs-chain persistence labels; no real-money claim.

### Stage 3 — Markets, FX and conversion discovery

- Improve provenance and freshness for market, stablecoin and FX reference data.
- Provide read-only conversion calculators and corridor comparisons with transparent assumptions.
- Reuse supported testnet swaps; show route, fee, slippage and quote expiry.
- Keep paper trading separate from wallet portfolios and real positions.
- No external off-ramp or aggregator integration until provider, legal, security and cost review.

**Exit gate:** every quote identifies whether it is a reference, simulation or executable route; missing data is not replaced with fabricated values.

### Stage 4 — Trust, policy and financial operations

- Add issuer-scoped identity/credential metadata without putting sensitive records on-chain.
- Centralize feature, network and jurisdiction capability decisions.
- Extend transaction preflight and permission-risk disclosures.
- Add business roles and multi-approval only where supported by current wallet/contract architecture.
- Establish canonical events and reconciliation states with idempotency.

**Exit gate:** fail-closed behavior, traceable event lifecycle and no unsupported compliance claim.

### Stage 5 — External partners and commercial readiness

- Validate customer demand and corridor economics before choosing a provider.
- Obtain specialist legal review and a product-by-product jurisdiction map.
- Fund and complete security audits, privacy review, incident response, support and dispute operations.
- Contract with appropriately licensed ramps, banks, payment institutions and compliance providers as applicable.
- Approve each commercial capability and production release separately.

**Exit gate:** documented legal, partner, security, operational, funding and explicit founder release approvals.

## 6. Capability status contract

Every route and feature card must use one of these meanings consistently:

| Status | Meaning |
|---|---|
| LIVE | Operational integration with current evidence and defined scope |
| TESTNET | User-confirmed operation on an explicitly named test network; no monetary value |
| READ ONLY | Queries or displays information; cannot execute a financial action |
| SIMULATION | Hypothetical or mock calculation; no asset or settlement exists |
| LOCAL | Stored only in the current browser/device unless export is performed |
| RESEARCH | Information, analysis or design; not an operational service |
| PLANNED | Accepted future scope, not implemented |
| PARTNER DEPENDENCY | Requires a named, approved provider and any necessary authorization |

Do not use “live” to describe a page that merely renders. A testnet token is not fiat. A quote is not a transfer. A QR payload is not a payment rail. A wallet balance is not a bank deposit. A credential is not independent verification unless the issuer and validation process support that claim.

## 7. Compliance and operating boundaries

This plan is a product map, not legal advice or a regulatory conclusion.

- Qryntex is not represented as an incorporated entity, bank, payment processor, remittance provider, custodian, broker, exchange, lender, employer-of-record or licensed financial institution.
- Non-custodial architecture does not automatically eliminate duties for an interface operator, transaction facilitator, exchange router or fiat-facing service.
- India, UAE, Singapore, Hong Kong, Japan, Malaysia, Australia, New Zealand, US, UK and EU requirements must be assessed separately and against current official sources by qualified counsel.
- Fiat flows must not be handled directly by Qryntex without the required authorization. Use licensed partners only after due diligence and contracts.
- Do not claim KYC/KYB, AML, sanctions screening, Travel Rule compliance, tax correctness, proof-of-reserves or legal clearance without evidence of actual qualified implementation.
- No personal documents, KYC data, bank details, passwords, API keys, private keys or confidential contracts on public chains or in AI prompts.
- No deposits, stored value, UPI, cards, bank accounts, payroll payouts, real remittance, lending, yield, insurance or investment execution are currently promised.
- Testnet USD/INR/AED representations and points have no monetary value and are not redeemable.
- Native token remains dormant. No token sale, distribution, allocation promise, revenue share, guaranteed return or conversion promise is authorized by this plan.
- Tax and legal references in the source plan are planning prompts only; rates and laws must be verified for the relevant tax year and jurisdiction before implementation.

## 8. Security and operational controls

- Prefer established, audited libraries and account-abstraction implementations; do not invent custom money logic.
- Require unit, integration, fuzz, invariant and static-analysis checks appropriate to each contract.
- Test transaction simulation, wrong chain, changed account, recipient validation, approval scope, reverts, duplicate events and RPC failure.
- Require independent security review and audit funding before mainnet financial contracts.
- Use multisignature and least-privilege administration for any future treasury or privileged controls.
- Define monitoring, incident response, emergency pause, support and dispute ownership before commercial launch.
- Never create artificial liquidity, user activity, trading volume, adoption or revenue. Clearly label any team-operated test bot.
- Testnet bug bounties may use points only; no cash prize or paid bounty is implied.

## 9. Funding, team and validation

The $0 build constraint governs current repository work. It does not make regulated operations, independent audits or commercial infrastructure free.

### Current no-cost proof path
1. Finish a coherent, browser-testable product shell using existing components and services.
2. Complete customer discovery with freelancers, agencies, exporters, merchants and remittance users.
3. Demonstrate one end-to-end testnet work-to-payment journey and one read-only corridor comparison.
4. Record real test actions and failure rates; separate team activity and bots from independent users.
5. Prepare an evidence-based grant/hackathon/accelerator application and a concise data room.

### Funding gates
- Grants and hackathons: testnet demo, open-source work, ecosystem fit and credible activity methodology.
- Post-testnet grants: user evidence, security plan, partner interest and delivery milestones.
- Pre-seed: validated demand, team, legal map, security budget, partner pipeline and unit economics.
- Mainnet: sufficient funding for counsel, licences/partners, audits, monitoring, support and operational reserves.

### Team sequence after proof
Technical co-founder/engineer; product designer; active community contributors; compliance advisor; security engineer; partnerships/growth. Any equity, IP assignment or token rights require written agreements and qualified advice. Do not promise equity or paid roles without an agreed structure.

### Investor data room
- Testnet demo and reproducible build.
- Customer interviews and pilot evidence.
- Verified usage methodology and bot exclusions.
- Product capability registry and delivery roadmap.
- Security tests, threat models and audit plan.
- Legal and jurisdiction map with open questions clearly marked.
- Partner pipeline and letters of intent only when genuinely obtained.
- Financial model with explicit assumptions and sensitivity analysis.
- Explicit statement that the native token is dormant unless counsel advises otherwise.

## 10. Commercial model hypotheses

Potential future revenue lines include freelancer/escrow fees, merchant software, payroll/treasury SaaS, partner referral revenue, FX/ramp revenue share, swap routing, market-data/API subscriptions and tax/accounting tools.

All fee rates, volumes, take rates, TAM estimates and revenue scenarios in the originating plan are hypotheses—not validated forecasts, commitments or current revenue. Do not publish them as projections without competitor research, customer validation, partner economics and a defensible cost model. Lending, yield, token revenue-sharing and securities-like activity remain excluded until specialist review.

## 11. Product success measures

Measure completed user jobs and trust, not menu count:

- Time to understand and safely connect an account.
- Successful supported testnet journeys and failure reasons.
- Payment-intent-to-receipt reconciliation accuracy.
- Freshness and provenance coverage for balances, markets and FX references.
- Completion and repeat use of invoice, work and supplier workflows.
- User understanding of TESTNET, READ ONLY, LOCAL, SIMULATION and PARTNER DEPENDENCY.
- Permission-risk findings, recovery design findings and security regressions.
- Independent user retention, with bots and team accounts reported separately.
- Validated partner readiness and willingness to pay before commercial expansion.

## 12. Immediate implementation order in this repository

1. Preserve and extend the Smart Account work without replacing the six-division shell.
2. Add a single capability/roadmap surface that explains the ten foundations, three product tiers and staged gates.
3. Connect existing settlement, Business Infrastructure, Approval Guard, swap and intelligence workflows to the shared product model; do not create parallel contracts or ledgers.
4. Add receipt-to-obligation reconciliation only after inspecting the current event and local-storage models.
5. Add read-only FX/corridor discovery only with sourced data and clear timestamps.
6. Keep all partner-dependent and regulated functions visibly unavailable until their gates are satisfied.

**Release rule:** this branch and its pull request are review artifacts. They do not authorize merging, Cloudflare deployment, production configuration changes, contract deployment, transaction broadcasts or paid services. Each requires separate explicit approval.
