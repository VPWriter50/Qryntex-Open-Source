# Qryntex 2.0 — Testnet Product Blueprint

**Release:** integrated testnet product preview  
**Primary execution network:** Base Sepolia (chain ID 84532)  
**Mainnet policy:** read-only where already supported; no new mainnet write paths in this build  
**Commercial status:** early build; no revenue or customer adoption is claimed  
**Token status:** QRYN code-level test profile; no mainnet tokenomics or offering is finalized

## 1. Product description

Qryntex is a Base-first DeFi and on-chain infrastructure platform with multi-chain intelligence coverage. It connects evidence-led discovery, wallet and transaction protection, DeFi workflows, business operations, trade coordination, programmable settlement and developer tooling in one operating workspace.

Qryntex is not a bank, exchange, broker, custodian, issuer, payment processor, investment adviser, credit provider, customs broker or smart-contract auditor. It does not take custody of wallet keys or request seed phrases.

## 2. Vision, mission and principles

### Vision
Make trusted, programmable financial infrastructure more accessible to people, builders and businesses operating across networks and borders.

### Mission
Connect evidence-led intelligence, secure wallet interactions, DeFi primitives and practical business workflows—starting with low-cost testnet validation and measurable user feedback.

### Product principles
- Utility before speculation.
- Non-custodial by default.
- Evidence and provenance before automated conclusions.
- Human review for identity, compliance, delivery and risk decisions.
- Visible separation between live provider observations, local records, simulations and on-chain testnet state.
- Testnet-first development; mainnet release only after feature-specific readiness gates.

## 3. Integrated product areas

Qryntex remains one platform. Business Infrastructure is an additive capability alongside existing markets, DeFi, wallet, Base ecosystem, security, research, evidence graph and developer tools.

| Product area | Intended capability | Current testnet preview status |
|---|---|---|
| Market & protocol intelligence | Markets, assets, protocols, chains, stablecoins, RWA and source quality | Existing read-oriented data modules; provider availability varies |
| Wallet & transaction safety | Wallet context, token allowance inspection, approval controls | Existing wallet and Approval Guard modules; network-specific write boundaries apply |
| DeFi execution & positions | Uniswap V3 swap cockpit, position inspection, Aave inspection/lab | Swap and Aave lab are Base Sepolia testnet workflows; position inspection is read-only |
| Work operations | Counterparties, client/contractor engagements, IP obligations, renewal reminders and invoice context | Local browser prototype |
| Trade operations | Suppliers, purchase orders, shipment stages and document checklists | Local browser prototype; no carrier, customs or tax integrations |
| Programmable settlement | Order-linked milestone escrow, buyer release/refund and explorer-linked receipts | Separate fixed-token Base Sepolia contract/UI; deployment is not claimed |
| Treasury | Read-only test wallet context and reconciliation design | Base Sepolia native test ETH read-only; no bank/ERP integration |
| Recurring payments | Payment schedule design and streaming-payment research | Local simulation only; no stream contract deployed |
| Trust & reputation | Evidence events, milestone history and future verifiable credentials | Local notes only; no independent identity or reputation verification |
| Credit & collateral | Collateral-ratio and repayment modelling | Mathematical simulation only; no lending pool, oracle, underwriting or credit offer |
| QRYN token profile | Test-token contract and lifecycle inspection | Code-level test profile; no deployed address or mainnet tokenomics confirmed |
| Product governance | Product description, vision, mission, use cases, terms and privacy notices | Included as early-build disclosures; legal review required before commercial use |

## 4. Business Infrastructure workspace

The new Business Infrastructure page groups seven workspaces:

### Overview
A product map showing the flow from Work to Trade to Settlement to Verification. Metrics count local browser records only.

### Work
- Counterparty directory for clients, contractors, suppliers, service providers, protocols and investors.
- User-entered review state; this is not KYC, KYB, sanctions screening or verification.
- Work obligations for service agreements, IP/licensing references, work-permit reminders, tax/compliance renewal reminders, invoices and disputes.
- Due dates, status and non-sensitive internal references.

### Trade
- Local request-for-quote and supplier quotation records, purchase orders with supplier, origin, destination, amount, currency and expected delivery.
- Return/refund request tracking and manually updated resolution states.
- Shipment stage planning from draft through delivery.
- Import/export document checklist: commercial invoice, packing list, purchase order, origin certificate, HS classification, customs declaration, transport/insurance documents, permits and tax/duty review.
- No customs submission, tariff/VAT/GST calculation, carrier integration or trade-finance execution.

### Payments
- Local receivable/payable invoice register, operating expense log and manual reconciliation labels.
- A direct handoff to the existing Settlement Hub using a matching order reference.
- Recurring-payment schedule planner; plans are local simulations and do not create automatic or on-chain transfers.
- The Settlement Hub is the only currently implemented on-chain business payment slice.

### Treasury
- Read-only Base Sepolia native ETH balance for a connected wallet.
- No fiat balances, bank accounts, accounting ledger, exchange rates, ERP sync or automated treasury actions.
- Design sequence: observe → simulate → explicit wallet approval → reconcile.

### Trust & identity
- Local operator-entered milestone and invoice evidence events.
- No identity verification, proof-of-performance certification, credential issuance or on-chain reputation attestations.
- Personal and confidential information must remain off-chain.

### Credit lab
- Editable principal, illustrative APR, term and loan-to-value assumptions.
- Standard amortizing-payment calculation and collateral requirement arithmetic.
- No credit underwriting, oracle pricing, lending pool, liquidation engine, borrower assessment, loan offer or financing arrangement.

## 5. On-chain settlement proof of concept

The separate Settlement Hub and fixed-token escrow contract demonstrate a narrow workflow:
1. Connect a self-custodied wallet on Base Sepolia.
2. Configure and verify the deployed escrow and its immutable test ERC-20 token address.
3. Approve the exact milestone amount.
4. Create a buyer-funded escrow keyed by a hashed order reference and terms hash.
5. Read the escrow record from Base Sepolia.
6. The recorded buyer may release to the seller or refund an open escrow.
7. Inspect transaction receipts and explorer links.

This contract is experimental and unaudited. It does not verify delivery, adjudicate disputes, provide timeout refunds, support partial settlement, hold real funds, or offer legal escrow services. No contract deployment is claimed in this branch.

## 6. Product economics and tokenomics

### Product business model
The long-term business model should be built around delivered services, not token price:
- Team and institutional research workspaces.
- Normalized data and developer API access.
- Evidence monitoring, alerts and exports.
- Custom research, data curation and integration services.
- Business workflow and settlement infrastructure services, subject to legal and operational readiness.

These are possible future revenue lines. No paid plan, customer contract or revenue is claimed in the testnet preview.

### QRYN test profile
The current code-level test profile describes:
- Name: Qryntex Test Token.
- Symbol: QRYN.
- Decimals: 18.
- Initial test supply: 1,000,000 QRYN.
- Maximum test supply: 10,000,000 QRYN.
- Intended test environment: Base Sepolia.

No deployed token address, confirmed deployment transaction, circulating supply, holders, market, price or liquidity is confirmed. The 9,000,000 difference between initial test supply and maximum test cap is unissued headroom in the test profile, not an allocation, distribution promise or reserved pool.

### Mainnet token design — deliberately undecided
No mainnet supply, allocation percentages, vesting schedule, treasury split, liquidity allocation, sale, listing, staking APR, buyback, dividend, revenue share, equity, governance rights or appreciation promise has been finalized or offered.

If a mainnet token is ever justified, possible utility should be optional and tied to demonstrable product consumption, such as high-volume API usage, historical datasets, evidence packaging, institutional workspace usage or developer event subscriptions. Public core intelligence and essential safety information should remain accessible without holding a token. Any final design requires legal, tax, regulatory, governance, economic and security review and a separate explicit launch decision.

## 7. Privacy, terms and user cautions

- Business records are stored in browser localStorage in this preview. They are not synchronized to a Qryntex backend and are not encrypted by a Qryntex server.
- Do not enter identity documents, passport or visa details, bank credentials, private contracts, confidential commercial terms or sensitive personal data.
- Exported JSON workspace files are the user's responsibility to protect.
- Test ETH and test tokens have no intended monetary value, redemption rights, liquidity or investment status.
- Local counterparty review states are not KYB, identity verification or sanctions clearance.
- Local invoice, PO, shipment and evidence records are not accounting, legal, customs or carrier records.
- Recurring payments and credit calculations are simulations only.
- Automated risk indicators are not audits; evidence hashes do not prove truth.
- Wallet transactions require the user to review the chain, recipient, token, amount and calldata in their wallet.
- No real-money, mainnet payment, lending, custody, off-ramp or cross-border remittance feature is enabled by this preview.

The in-app Terms and Privacy pages are practical early-build disclosures, not jurisdiction-specific legal advice. Qualified legal review is required before commercial use or handling regulated activities.

## 8. Zero-cost testnet and validation plan

The development target is to use existing free/open-source code, public RPCs, public explorers and faucet-funded test assets. Public faucets may have rate limits, eligibility requirements or downtime; zero-cost operation is a goal, not an uptime guarantee.

Validation sequence:
1. Build and type-check the frontend.
2. Run Worker API tests and contract unit tests.
3. Validate all local business workspace forms, persistence, deletion and JSON export.
4. Validate the Settlement Hub with separately deployed Base Sepolia test contracts and two independent test wallets.
5. Exercise create, inspect, release, refund, wrong-wallet and wrong-chain cases.
6. Gather external developer feedback and structured pilot feedback.
7. Measure repeat use, completed workflows, transaction success/failure, integration time, usability and security issues.
8. Prepare grant/funding materials with testnet activity clearly labelled as test validation—not revenue, TVL, liquidity or commercial traction.

## 9. Mainnet release gates

No mainnet writes are enabled by this expansion. Each future feature needs:
- Independent contract review and appropriate audit.
- Threat model, key/role controls, monitoring and incident response.
- Legal and regulatory review in each operating jurisdiction.
- Clear operating entity, consumer disclosures, payment/custody model and banking/provider partnerships where required.
- Privacy, tax, AML/sanctions and data protection controls where applicable.
- Tested reliability, reconciliation and dispute procedures.
- Explicit product-owner approval for that specific release.

**Guiding sequence:** build the complete product experience on a zero-cost basis, validate the first real testnet workflows, earn external traction, pursue grants and financial support, then consider a feature-by-feature mainnet version only after readiness gates are met.
