# Qryntex Smart Account & Decentralized Financial Super-App

**Status:** Product architecture and staged delivery specification  
**Product direction:** One self-custodied Smart Account at the centre of a connected financial and business platform  
**Customer-facing account name:** Qryntex Smart Account / Qryntex Money (not a claim to be a licensed bank)  
**Initial execution environment:** Existing Base Sepolia testnet; Base Mainnet remains read-only  
**Cost posture:** Reuse the current application, wallet adapters, contracts, data sources and CI. No paid infrastructure is assumed.

## Integrated master roadmap

The detailed product, market, funding, compliance, security and staged delivery plan is maintained in [Global On-Chain Financial Platform — Master Roadmap](GLOBAL_ONCHAIN_FINANCIAL_PLATFORM_ROADMAP.md). This document defines the shared technical architecture; the master roadmap defines the broader product and operating sequence. Both preserve the six-division information architecture and the same release boundaries.

## 1. Product thesis

Qryntex is evolving from a collection of Web3 intelligence and workflow tools into a unified, decentralized financial operating platform.

The product ambition is to bring together the breadth of capabilities users associate with Razorpay, PhonePe, Wise, Deel, crypto-to-fiat services and a modern neobank—through one interoperable Web3 experience.

The differentiation is not simply that Qryntex uses a blockchain. It is the combination of:
- User-controlled smart accounts and permissions.
- Programmable, transparent settlement where supported.
- Interoperable token and protocol infrastructure.
- Evidence-linked intelligence and transaction history.
- Business and work workflows connected to payment obligations.
- Clear separation between on-chain settlement, off-chain services and licensed financial partners.

**North-star experience:** One account. One financial ecosystem. Global access.

This is a long-term product direction, not a statement that all capabilities are currently implemented, licensed, funded or operational.

## 2. Product structure: six connected divisions

The six existing divisions remain the customer-facing information architecture. The Smart Account is the shared account and financial context across all six—not a disconnected seventh application.

### Payments
- Payment requests, payment links and QR-ready flows.
- Person-to-person and username-based transfer experiences.
- Merchant checkout and payment orchestration.
- Split payments and group contribution workflows.
- Subscriptions, recurring obligations and payment streams.
- Milestone escrow, conditional release, refund and dispute workflows.
- Settlement receipts, reconciliation and transaction history.

### Business
- Contractor and payroll coordination workflows.
- Global work, hiring and engagement records.
- Invoices, accounts payable/receivable and approvals.
- RFQ, quotations, purchase orders, suppliers and trade milestones.
- Business treasury and cash-flow visibility.
- Business profiles, credentials and evidence.
- Grant, project and milestone administration.

### Markets
- Crypto asset and stablecoin discovery.
- Wallet portfolio and supported position inspection.
- Token swaps and liquidity routing through supported external protocols.
- Multi-currency price discovery and conversion quotes.
- Crypto-to-fiat route comparison and partner availability.
- Market, protocol, liquidity and risk intelligence.
- Simulated assets and paper trading in isolated demo environments.

### Identity & Trust
- Smart-account authentication and recovery.
- Wallet identity, usernames and delegated permissions.
- Privacy-preserving credentials and attestations.
- Transaction policy, spending limits and allowlists.
- Compliance-provider integrations and jurisdictional controls.
- Evidence history, reputation signals and dispute workflow.

### Intelligence
- Market, network, protocol and stablecoin data.
- Transaction and wallet intelligence.
- FX and conversion-rate provenance.
- Financial analytics, tax-supporting exports and reporting.
- Risk observations and data-quality monitoring.
- Searchable, categorized, source-linked articles and research.

### Community
- Merchant, freelancer and business discovery.
- Counterparty networks and collaboration.
- Learning, testnet campaigns and developer participation.
- Grant and community programme workflows.
- Contribution records and reputation evidence.

## 3. Shared on-chain primitives

Build reusable foundations once, then compose product journeys from them. A product interface is not a separate financial backend.

### 1. Smart Account
Capabilities to evaluate and stage:
- Self-custodied account abstraction.
- Email/passkey-assisted onboarding paired with mandatory wallet connection and explicit wallet ownership proof.
- Optional gas sponsorship only after a secure, abuse-resistant relayer design exists.
- Recovery options that do not require Qryntex to take custody.
- Spending policies, session permissions, allowlists and account delegation.
- Personal and business account profiles, with role separation.

The initial wallet connection and authentication flow must never ask for seed phrases or private keys. Email authentication does not replace wallet ownership verification. Recovery must be threat-modelled; social recovery is not automatically safe merely because it is convenient.

### 2. Identity & Attestations
- Wallet-linked usernames and public profile references.
- Issuer-scoped credentials and revocation/expiry metadata.
- Optional reputation signals with clear provenance.
- Compliance status attestations from qualified providers where legally and technically appropriate.
- No identity documents, personal data, KYC payloads or confidential business records on public chains.

A credential or badge is only as trustworthy as its issuer, scope, freshness and revocation process. Qryntex must not present self-attested information as independent verification.

### 3. Token Vaults & Asset Accounts
- User-controlled token balances and token-specific vault interfaces.
- Test representations for USD, INR, AED and other currencies in isolated testnet environments.
- Treasury allocation and savings-goal interfaces.
- Token approvals and spending policy controls.
- Asset provenance, network, issuer and redemption disclosures.

A test token labelled USD, INR or AED is not fiat, a deposit, stored value, legal tender, a claim on an issuer or redeemable money. Do not create pooled custody or promise yield by default.

### 4. Escrow Engine
- Conditional deposits and releases.
- Milestone-based payments.
- Buyer-authorized release and refund paths.
- Dispute and arbitration workflow design.
- Event history and evidence references.

The current fixed-token Base Sepolia escrow remains the only specifically scoped settlement contract family until further contracts are independently reviewed, tested and approved. Testnet escrow is not regulated escrow or real-money protection.

### 5. Payment Router
- Payment intents and request records.
- Payment links and QR payload generation.
- Recipient and counterparty resolution.
- Split allocation and fee calculation.
- Recurring obligations and streaming-payment design.
- Transaction routing to supported on-chain methods.
- Reconciliation and idempotent event handling.

Fiat payment acceptance, UPI, card acquiring, bank transfers, payroll payouts and remittance require suitable licensed partners and jurisdiction-specific approvals. A QR code or payment link is not proof that a payment rail exists.

### 6. Swap & Conversion Router
- Supported token-to-token quote and swap routing.
- External DEX/protocol adapters.
- FX reference-rate and crypto/fiat quote comparison.
- Fee, spread, slippage, route and quote-expiry disclosure.
- Clear distinction between a price quote, a simulated conversion and an executed swap.

Do not invent seeded liquidity or show simulated pool depth as real. Do not imply a crypto-to-fiat conversion can settle unless a real, approved off-ramp partner is connected and the exact corridor is supported.

### 7. Synthetic Asset & Simulation Engine
- Paper portfolios and simulated order flows.
- Test-only synthetic asset representations.
- Scenario analysis and hypothetical P&L.
- Explicit data-source and oracle metadata for simulations.

This engine is not a securities issuance system, brokerage, investment product or claim to create ownership of real-world assets. No real stock or physical asset is created by representing it in software.

### 8. Read-only Data & Intelligence Layer
- Chain indexers and public RPC/explorer adapters.
- Market and FX data providers.
- Search, filtering, charts and entity pages.
- Source links, retrieval timestamps, freshness and confidence.
- APIs and export formats with provenance preserved.

Provider-reported information is not independent verification. Never turn missing values into zero or fabricate freshness.

### 9. Policy & Compliance Engine
- Network and feature capability registry.
- Spending limits, recipient allowlists and transaction policy checks.
- Jurisdiction and product availability controls.
- Provider-based KYC/KYB/AML/sanctions checks where required.
- Fail-closed defaults and human escalation paths.

Qryntex must not claim that it independently performs regulated identity checks, sanctions screening or legal clearance unless those services are actually implemented by qualified providers and reviewed.

### 10. Event, Ledger & Reconciliation Engine
- Canonical transaction and business-event identifiers.
- Idempotent event ingestion.
- Double-entry accounting model for internal reporting and reconciliation.
- On-chain event references and off-chain document references.
- Fees, status transitions, reversals and exception handling.
- Exportable, auditable histories with data lineage.

An internal ledger view is not a bank statement or proof of funds. Local browser records are not a cloud-synchronized accounting ledger.

## 4. Smart Account: flagship user experience

The Smart Account should become the central destination after onboarding and the shared context for Payments, Business and Markets.

### Account overview
- Wallet identity and connected network.
- Supported token balances with source and block/time context.
- Separate testnet and mainnet views.
- Fiat reference values clearly labelled as estimates.
- Recent activity and pending obligations.
- Account security and permission summary.

### Money movement
- Send and receive supported tokens.
- Username and QR-ready payment requests.
- Payment links and supported testnet settlement.
- Fee, route and recipient preview before signing.
- Individual wallet confirmation for every transaction.

### Account controls
- Spending limits and recipient allowlists when implemented.
- Token approval inspection and revocation where supported.
- Session/delegated permission management.
- Recovery configuration and security education.
- Personal/business profile separation.

### Savings and treasury
- Savings goals and allocation planning.
- Round-up and auto-sweep simulations.
- Treasury and cash-flow views.
- Yield and lending products only as research or simulation until risk, security, legal and partner gates are satisfied.

### Multi-currency
- Token balances by network and issuer.
- Currency reference rates with provider and timestamp.
- Conversion quote comparison.
- USD, EUR, GBP, INR and AED display support as a product target.
- Test representations remain visibly valueless and isolated.

### Business account experience
- Role-based access and approvals.
- Multi-signature workflows where supported.
- Business payment requests and supplier obligations.
- Payroll and contractor workflows.
- Treasury reporting and reconciliation.
- No claim of real payroll processing, bank connectivity or legal employer-of-record services without partners.

## 5. Web2 capability breadth and Web3 implementation model

Qryntex should target comparable breadth of user jobs, not claim that a centralized provider's licensed rails can simply be replaced by a smart contract.

| Reference capability family | Qryntex product response | Dependency boundary |
|---|---|---|
| Razorpay: checkout, links, invoices, subscriptions, refunds, merchant workflows | Payments and Settlement | Live acquiring/refunds need payment partners |
| PhonePe: P2P, QR, merchant and everyday payment journeys | Smart Account and Payments | UPI and bank rails require authorized providers |
| Wise: FX discovery, multi-currency and cross-border transfer experience | Markets and Smart Account | Fiat conversion, accounts and payouts need licensed partners |
| Deel: contractor, payroll, hiring and global work operations | Business | Employment, payroll, tax and EOR services need qualified partners |
| Crypto-to-fiat platforms: quote, swap, off-ramp and transaction tracking | Markets and Conversion Router | Actual fiat redemption/off-ramp requires approved providers and supported corridors |
| Neobanks: account overview, cards, controls, savings and money management | Qryntex Smart Account | Deposits, cards, protected balances and banking services require regulated partners |

## 6. On-chain, off-chain and partner responsibilities

### On-chain where appropriate
- Smart-account ownership and programmable permissions.
- Supported token transfers and escrow state.
- Settlement events and verifiable transaction references.
- Attestation hashes or privacy-preserving credential references.
- Contract-enforced policy that has been independently reviewed.

### Off-chain by design
- Personal information and identity documents.
- KYC/KYB source records and sensitive compliance data.
- Invoices, contracts, payroll documents and private business files.
- Market-data indexing, analytics and notifications.
- User experience, search, reporting and private notes.

### Licensed partner services
- Fiat deposits and withdrawals.
- UPI, bank transfer, cards and merchant acquiring.
- Actual foreign-exchange execution and remittance.
- Payroll disbursement, tax withholding and employment services.
- KYC/KYB, sanctions and regulated compliance checks.
- Fiat custody, safeguarded balances and redemption.

## 7. Build sequence and release gates

The sequence is dependency-led. The week ranges are planning estimates only and are not delivery promises.

### Stage 0 — Architecture and product truth
1. Inventory existing wallet, account, token, escrow, swap, business and data components.
2. Map each feature to a shared primitive and identify duplicate implementations.
3. Create a capability registry with exact status, network, persistence and partner dependency.
4. Keep the six-division navigation and current production version stable.

### Stage 1 — Smart Account foundation
1. Improve the existing email-plus-wallet onboarding without weakening wallet ownership proof.
2. Establish the account overview using only verified wallet reads and source-labelled market data.
3. Separate mainnet read-only context from Base Sepolia testnet balances and actions.
4. Define smart-account abstraction, recovery and permission architecture before selecting a provider or deploying contracts.
5. Do not claim passkey, gasless, recovery or smart-contract-account features until implemented and tested.

### Stage 2 — Payment and business workflows
1. Reuse and harden existing escrow.
2. Unify payment intents, invoices, orders, recipients and transaction references.
3. Add local/simulated payment links, QR, splits and recurring schedules with precise labels.
4. Add event reconciliation and failure handling.
5. Keep all fiat rails disabled until partner integration and approvals.

### Stage 3 — Markets and conversion
1. Improve market and FX data provenance.
2. Add conversion calculator and quote comparison as read-only/reference functionality.
3. Reuse supported testnet swap infrastructure.
4. Integrate a real off-ramp only after provider, jurisdiction, compliance and security review.
5. Keep synthetic assets and paper trading isolated from real portfolios.

### Stage 4 — Trust, policy and financial operations
1. Add privacy-aware credentials and issuer metadata.
2. Implement permission policy and transaction preflight.
3. Add accounting and reconciliation foundations.
4. Add business roles and multi-approval workflows.
5. Validate every feature independently before enabling it.

### Stage 5 — Partner integrations and production readiness
1. Select partners only where customer need and commercial viability are established.
2. Complete legal, privacy, security, operational and jurisdiction reviews.
3. Establish monitoring, incident response, dispute handling and customer support.
4. Complete independent security reviews and audits appropriate to the risk.
5. Obtain separate approval for each production capability.

## 8. Non-negotiable product and safety rules

- No seed phrase or private-key collection, storage or transmission.
- No hidden signing, blanket approvals or autonomous transfer of user funds.
- Every transaction must show chain, account, contract, token, recipient, amount, fee and relevant risk before user confirmation.
- Re-check wallet account and network immediately before signing.
- Base Sepolia is the current supported write environment; Base Mainnet remains read-only.
- No mainnet financial write, new contract deployment or transaction broadcast from this roadmap without separate explicit authorization.
- Do not mix testnet balances, synthetic assets or simulated rates with real financial balances.
- Do not market Qryntex as a bank, neobank, payment processor, remittance provider, custodian, broker, lender or regulated exchange unless the required legal structure, licences and partners are in place.
- In India, use customer-facing terms such as Smart Account or Qryntex Money pending qualified legal review; do not imply licensed banking status.
- No KYC documents, bank details, private contracts or personal data on public chains.
- No yield, savings return, credit score, asset backing or redemption promise without substantiated implementation and approvals.
- All feature cards and articles must state what works, what is simulated, source and last-updated context, and what remains unavailable.
- No new paid service, API, domain, hosted backend or recurring cost without explicit approval.

## 9. Product success measures

Measure actual task completion, not the number of menu items:
- Time to connect and understand an account safely.
- Successful supported testnet workflows and failure reasons.
- Payment-intent-to-receipt reconciliation accuracy.
- Source coverage and freshness for balances, market and FX references.
- Repeat use of Business and Smart Account workflows.
- Counterparty and invoice lifecycle completion.
- User comprehension of testnet, read-only, simulation and partner-dependent states.
- Security findings, recovery success and permission-risk reduction.
- Real partner readiness and validated user demand before commercial expansion.

## 10. Relationship to the existing Qryntex codebase

This specification is additive. It does not authorize a wholesale rewrite or replacement.

Reuse and audit existing:
- Six-division React application shell and product catalogue.
- Wallet connection and email/wallet authentication work.
- Base Sepolia chain configuration and read-only Base Mainnet adapter.
- Existing escrow, Approval Guard and swap cockpit.
- Business Infrastructure and local DealFlow workflows.
- Market, stablecoin, research and evidence data adapters.
- Existing CI, test scripts and IPFS build pipeline.

Before implementation, map existing modules to these primitives and retain working behavior. New capability labels must match actual code and integration status. Keep the current production deployment untouched until a separately reviewed release is approved.
