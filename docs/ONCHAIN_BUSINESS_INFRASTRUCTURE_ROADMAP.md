# Qryntex Web3 — DealFlow, Business Passport & GrantFlow Roadmap

**Product direction:** additive expansion of Qryntex Web3 as a DeFi, digital-asset intelligence and real-world business infrastructure platform.  
**Initial environment:** zero-cost development and Base Sepolia testnet validation.  
**Current implementation branch:** integrated testnet product suite (stacked on PR #53 and the pilot visualization foundation).  
**Mainnet status:** no new mainnet write capability is authorized or enabled by this roadmap.

## 1. Product architecture

Qryntex remains the overall product. Existing market intelligence, research, Base and multi-chain ecosystem coverage, DeFi, wallet, security, developer tools, evidence graph and pilot visualization upgrades remain intact.

The new infrastructure capabilities are integrated into that product:

- **Intelligence:** source-backed market, protocol, wallet, contract and risk context.
- **Execution:** user-initiated, wallet-confirmed testnet actions with transaction safety checks.
- **Settlement:** programmable payments, escrow and business workflow records.
- **Operations:** business orders, counterparties, treasury views and trade milestones.
- **Trust:** evidence, transaction history, reputation signals and verifiable credentials.

The initial chain is Base. Cross-chain functionality is a later adapter, not an initial requirement.

## 2. Integrated capability roadmap

| Capability | Product role | First zero-cost/testnet slice | Status |
|---|---|---|---|
| Programmable payments & milestone escrow | Settlement layer for business and protocol workflows | Fixed test ERC-20 escrow; exact approval; buyer release/refund; chain-read state | **Implementation in PR #53; no deployment yet** |
| Business operations | Connect counterparties and commercial workflows to settlement | Local-first counterparty register, work obligations, invoice records and evidence notes | Implemented as browser-only prototype in the testnet product suite; no backend sync |
| Trade & supply-chain settlement | Link purchase orders, suppliers and delivery milestones to programmable settlement | Local purchase orders, supplier/destination records, shipment stages and document checklist | Implemented as browser-only planning prototype; no customs, tax or carrier integration |
| Treasury & liquidity | Give organisations a risk-aware view of on-chain assets and protocol exposure | Read-only Base Sepolia native ETH balance and control-principle workflow | Limited prototype; no token portfolio, bank, ERP or treasury automation |
| Transaction protection & DeFi risk | Reuse Qryntex security, approval and evidence capabilities before execution | Transaction preflight, allowance checks, contract metadata and risk explanations | Existing Qryntex capabilities are the foundation; additive integrations planned |
| Recurring & streaming payments | Enable scheduled or continuous testnet payments | Local schedule planner with amount, frequency and duration | Simulation only; no recurring or streaming contract deployed |
| On-chain identity & reputation | Reusable business/developer trust signals | Local operator-entered milestone and invoice evidence events | Local notes only; no credential issuance or independent verification |
| DeFi credit & collateral | Lending/financing primitives and risk analytics | Editable collateral ratio and amortizing repayment calculator | Mathematical simulation only; no oracle, lending pool, underwriting or financing |

## 3. Shared technical principles

- Reuse the existing Qryntex wallet provider, Base Sepolia chain configuration, test-token profile, component system, evidence graph and current data adapters.
- Every on-chain record must be network-scoped and include chain ID; testnet and mainnet records must never be mixed.
- All writes are user initiated, individually wallet-confirmed and guarded against wrong chain/account state immediately before signing.
- Do not introduce a new token, wallet, custody layer, paid provider, hosted relayer or paid API for the initial pilot.
- Do not store private keys, recovery phrases, identity documents or confidential business data in the browser, GitHub or public chain.
- Keep commercial documents and personal information off-chain. Use hashes and explicit consent for public commitments.
- Keep read-only intelligence, simulated values, testnet transactions and production financial activity visibly distinct.
- No backend persistence is implied while the optional Worker/D1 services remain unprovisioned. Browser-local prototypes are not business ledgers.
- No contract is described as audited or production-ready solely because unit tests pass.

## 4. Build sequence

### Stage 1 — Settlement proof of concept
1. Review and test the escrow contract locally.
2. Validate buyer and seller journeys using separate test wallets.
3. Deploy only to Base Sepolia after explicit operator confirmation.
4. Test exact approval, escrow creation, state lookup, release and refund.
5. Record failures, gas estimates, RPC reliability and usability feedback.

### Stage 2 — Business workflow integration
1. Add local-first business/counterparty profiles with clear persistence labels.
2. Add orders, invoice metadata and multiple milestone references.
3. Attach source/evidence hashes to business milestones.
4. Add transaction-to-order reconciliation.
5. Test with independent developers and mock businesses.

### Stage 3 — Treasury and risk
1. Add read-only treasury views and network-aware asset records.
2. Reuse Approval Guard and security intelligence for transaction preflight.
3. Add policy simulation and explicit wallet approval flows.
4. Do not add automated strategy execution or yield routing until a separate risk review.

### Stage 4 — Trade, recurring and identity
1. Link supplier purchase orders and delivery events to milestone escrows.
2. Evaluate recurring/streaming payments as a separate contract family.
3. Add privacy-preserving credentials and reputation evidence.
4. Validate each module independently before integration.

### Stage 5 — Credit and broader infrastructure
1. Start with research, simulation and risk analytics.
2. Test collateral and repayment mechanics only with valueless test assets.
3. Require separate legal, risk, security and capital-partner reviews before any real-world financing feature.

## 5. Traction and funding evidence

Measure real external usage rather than vanity metrics:
- Independent test users and repeat users.
- Completed testnet workflows and success/failure rate.
- Independent developer integrations and time-to-integrate.
- Pilot businesses willing to test a real workflow after legal review.
- Settlement completion time, transaction costs and failure reasons.
- Evidence that the product solves a recurring operational problem.
- Security issues found and resolved during testing.

Testnet transactions, balances, users and token amounts are not revenue, liquidity, adoption or monetary value. Funding materials must label them as testnet validation.

## 6. Mainnet release gates

No mainnet payment, escrow, custody, stablecoin acceptance, lending, yield or cross-border settlement should be enabled by this roadmap. Each feature needs its own:
1. Independent contract/security review and appropriate audit.
2. Threat model, monitoring, incident response and disable/rollback plan.
3. Legal and regulatory review for the relevant jurisdictions and operating model.
4. Payment, banking, custody, redemption, sanctions, tax and reporting partnerships or controls where applicable.
5. Explicit product-owner authorization for that exact mainnet feature.

**Guiding principle:** build broadly as integrated Qryntex capabilities, prove one useful workflow on testnet, earn external traction, seek financial support, and move to real-world mainnet operations only after feature-specific readiness gates.


## Flagship product alignment

The business roadmap is now grouped under three connected products:

1. **Qryntex DealFlow (first major business product):** RFQ, supplier comparison, purchase order, project obligations, delivery/acceptance, invoices, reconciliation, treasury planning and settlement evidence.
2. **Qryntex Business Passport:** reusable business profiles, capability and credential metadata, issuer/expiry tracking and evidence references.
3. **Qryntex GrantFlow:** grant programmes, applications, budgets, reviews, milestones, deliverables and testnet release simulation.

The 23 real-world use cases are mapped in [the product family specification](DEALFLOW-BUSINESS-PASSPORT-GRANTFLOW.md). All scenarios are to be exercised in the testnet product using synthetic data. Base Sepolia transactions are used only where a deployed, verified and supported test contract exists. The user dashboard campaign is local/self-attested until server-side persistence, anti-sybil and privacy controls are separately approved and deployed.
