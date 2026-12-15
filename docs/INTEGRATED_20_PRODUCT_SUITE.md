# Qryntex — Six-Division Testnet Product

**Status:** Curated testnet product portfolio  
**Customer-facing structure:** Payments · Business · Markets · Identity & trust · Intelligence · Community  
**Network:** Base Sepolia (84532) is the supported write environment; Base Mainnet remains read-only  
**Cost posture:** Reuse the existing repository, application, integrations and CI; no new paid infrastructure is part of this scope.

## Smart Account-led product model

The Smart Account is the shared account context across all six divisions, not a separate seventh division. Payment, business, market and neobank-style experiences should compose reusable primitives rather than create disconnected ledgers and wallet systems. The long-term capability ambition includes the breadth of payment gateway, consumer payments, global FX, contractor/payroll operations, crypto-to-fiat routing and neobank account management. These are roadmap targets; local simulations, testnet writes, read-only data and partner-dependent fiat services must remain visibly distinct.

## Product structure

Qryntex is presented as six connected divisions, not a collection of unrelated apps. The product catalogue is a curated set of testnet, local-first, read-only and research workflows. A catalogue entry is not a claim that the complete product is live.

### 1. Payments
- QR and P2P payment requests (request records and QR-ready references only).
- Merchant checkout preview (test workflow only).
- Transfers and remittance simulator (sample amounts, fee assumptions and corridor checkpoints; no rails).
- Subscriptions and recurring obligations (local schedules; no automated execution).
- Split bills and group contribution records (no pooled custody).

### 2. Business
- Contractor and payroll workflow records (no payroll processing or tax withholding).
- Freelancer engagement, deliverable and milestone workflow with testnet escrow kept separately gated.
- Invoices, supplier obligations, approvals and payment-ready evidence.
- RFQ, quotation, purchase order, shipment milestone, delivery and evidence workflow.
- SME treasury and cash-flow dashboard using read-only wallet context and local business records.

### 3. Markets
- Non-custodial DEX experiment through configured Base Sepolia Uniswap V3 pools and user-confirmed wallet transactions.
- Multi-currency portfolio view based on wallet and market observations; not an account.
- Tokenized-asset sandbox using sample metadata and lifecycle records; no security issuance or ownership claim.
- Liquidity-position inspection and DeFi protocol research.
- Portfolio tracking and local watchlists.

### 4. Identity & trust
- Business identity and credential records.
- Evidence references, review steps, verification status and reviewer history.
- Wallet-permission visibility, transaction previews and risk controls.
- Regulatory intelligence as issue-spotting research, not legal clearance.
- Evidence hashes are integrity references only; they do not establish truth, authorship, ownership, solvency or compliance.

### 5. Intelligence
- Token and project diligence.
- Market, protocol, network and stablecoin observations.
- Source provenance, retrieval time, confidence and data-quality checks.
- Business intelligence and DealFlow operating metrics.
- Developer, contract and Base Sepolia inspection utilities.

### 6. Community
- Test campaigns, activity records and local points.
- Creator, grant and community proposal records.
- Contribution and milestone reporting.
- Local test points are not QRYN, money, redeemable rewards or an airdrop promise.

## Curated scope: removed or deferred

The following concepts are intentionally excluded from this launch catalogue because they add disproportionate risk or imply unsupported financial capabilities:
- Copy trading and automated strategy execution.
- Qryntex savings/yield vaults and yield promises.
- P2P lending, credit origination and underwriting.
- Proof-of-reserves certification or claims of independent solvency verification.
- Live fiat remittance, off-ramp, payroll payout, merchant acquiring and regulated payment rails.
- Public freelancer marketplace arbitration and pooled community custody.

These may be reconsidered only with a defined user need, partner and jurisdiction review, security architecture, operational controls and a separately approved release.

## Shared platform engines

1. **Intelligence & data:** source attribution, retrieval time, schema, freshness, confidence and error state.
2. **Identity & trust:** wallet context, business profiles, credentials, evidence and review history.
3. **Workflow & obligations:** counterparties, RFQs, quotations, purchase orders, work, milestones, invoices and approvals.
4. **Payments & settlement:** payment intent, transaction preview, user confirmation, testnet escrow and reconciliation.
5. **Risk & policy:** feature controls, regional allowlists, product-specific restrictions and human review.
6. **Developer & verification:** chain guards, contract inspection, event evidence, test reports and reproducible release checks.

## Current operating boundaries

- Base Sepolia (84532) is the supported write environment. Base Mainnet is read-only.
- Every on-chain transaction requires an individual wallet confirmation. No blanket signing or autonomous execution.
- Test assets have no intended monetary value and are not revenue, liquidity, investment or payment value.
- Business workflows other than the explicitly integrated testnet escrow are local-first browser records unless a specific integration is documented.
- No new paid API, Worker, D1 database, Cloudflare Pages resource, hosted service or recurring infrastructure cost is introduced by this portfolio work.
- No bank account, fiat rail, off-ramp, remittance, production lending, custody, credit decision, regulated payment service or investment product is activated.
- Cross-border financial activity remains disabled by default. Research coverage is not a country or corridor approval.
- Do not put personal data, identity documents, bank details, confidential contracts, passwords, seed phrases or private keys on-chain.
- Tests are not an independent security audit or proof of production readiness.

## Release criteria

Before a product moves beyond local, read-only, simulated or testnet scope, document the exact user journey, data sources, supported networks, jurisdictions and customer types, permissions, transaction previews, abuse and recovery tests, privacy controls, operating costs, partner dependencies, security review and explicit release approval.

The objective is a coherent, useful testnet product—not an unsupported claim that every financial product is operational.
