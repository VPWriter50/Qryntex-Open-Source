# Qryntex — Six-Division Testnet Platform

**Status:** Testnet product portfolio and integration map  
**Operating model:** Six customer-facing divisions, 20 connected product lines  
**Build posture:** Zero-cost-first, testnet-first, regional activation by explicit allowlist  
**Current write environment:** Base Sepolia (84532) only; Base Mainnet remains read-only

## 1. Six customer-facing divisions

The launch surface is organised into six divisions:

1. **Payments:** QR/payment requests, P2P and merchant checkout concepts, transfers and simulated remittance.
2. **Business:** invoices, contractor/payroll workflows, supplier obligations, trade workflows and DealFlow.
3. **Markets:** Base Sepolia DEX experiments, asset research sandbox and portfolio tools.
4. **Identity & trust:** business credentials, evidence, verification, issuer claims and risk controls.
5. **Intelligence:** research, analytics, token/project intelligence, data provenance and business intelligence.
6. **Community:** test campaigns, rewards, creator workflows and community treasury records.

The division labels describe the product architecture, not a representation that every capability is live. Each product retains its own maturity status and activation boundary below.

## 2. Shared platform architecture

Qryntex is organised as a connected business and Web3 infrastructure platform, not 20 independent applications. Product experiences reuse six shared engines:

1. **Intelligence & data:** market, protocol, stablecoin, RWA and project observations; source provenance; evidence graph; freshness and data-quality signals.
2. **Identity & trust:** wallet context, business profiles, declared capabilities, credential metadata, reviewer history and privacy-preserving evidence references.
3. **Workflow & obligations:** counterparties, work engagements, RFQs, quotations, purchase orders, milestones, invoices, expenses, returns and approvals.
4. **Payments & settlement:** payment intent, transaction preview, exact approvals, testnet escrow, receipt inspection and reconciliation.
5. **Risk & policy:** feature controls, regional allowlists, product-specific restrictions, jurisdiction research and human review checkpoints.
6. **Developer & verification:** chain guards, contract inspection, event evidence, test reports and reproducible release checks.

A product should consume these shared capabilities rather than create its own identity store, wallet, token, payment contract, data pipeline or admin system.

## 3. The 20 products and integration map

| # | Product | Shared platform capabilities | Current repository connection | Activation boundary |
|---:|---|---|---|---|
| 1 | P2P payment links | Payment intent, counterparty, order reference, reconciliation | Settlement Hub | Planned; no transfer-link service |
| 2 | Merchant checkout | Checkout intent, order context, wallet preview, settlement status | Settlement Hub | Testnet prototype only; no merchant acquiring |
| 3 | Global remittance | Corridor policy, FX intelligence, provider routing, compliance review | Regulatory Intelligence + stablecoin research | Research/gated; no fiat/off-ramp rails |
| 4 | Multi-currency account | Wallet observations, stablecoin intelligence, ledger and FX references | Wallet + Stablecoin Intelligence | Prototype; not a bank or stored-value account |
| 5 | Subscriptions & recurring payments | Obligation schedules, approvals, renewal and reconciliation | Business Infrastructure recurring planner | Local simulation only; no recurring execution |
| 6 | Split bills & group wallets | Shared expenses, participant ledger, contribution status, settlement | Business Infrastructure + Settlement Hub | Planned; no pooled custody/group wallet |
| 7 | Global payroll & contractor pay | Work records, contractor milestones, invoice and payout records | Business Infrastructure Work + Payments | Prototype; no payroll, withholding or fiat payout |
| 8 | Freelancer marketplace & escrow | Engagements, deliverables, acceptance, exceptions and escrow | DealFlow foundations + Settlement Hub | Prototype; no marketplace or arbitration |
| 9 | Invoice financing & supplier payments | Receivables, payables, evidence and financing-readiness observations | Business Infrastructure + Credit Lab | Prototype; no underwriting, factoring or loans |
| 10 | Supply-chain & trade finance | RFQs, quotations, purchase orders, shipment milestones and evidence | Business Infrastructure Trade | Prototype; no customs/carrier/trade-finance integration |
| 11 | SME treasury dashboard | Wallet observations, expenses, invoices and cash-flow assumptions | Business Infrastructure Treasury | Read-only/local; no bank or ERP connection |
| 12 | Non-custodial DEX | Market data, wallet guard, swap preview and user-confirmed execution | Uniswap V3 swap cockpit | Limited configured Base Sepolia testnet support |
| 13 | Tokenized-asset sandbox | RWA intelligence, asset metadata, provenance and lifecycle records | RWA Intelligence + evidence graph | Research/gated; no security issuance or ownership claim |
| 14 | Copy trading | Strategy observation, paper portfolio, risk limits and attribution | Markets + future simulation layer | Planned; no copied live trades |
| 15 | Savings & yield vaults | DeFi intelligence, position inspection and protocol risk | DeFi + Aave research/lab | Research/gated; no Qryntex yield or savings product |
| 16 | P2P lending | Borrower/lender workflow, collateral assumptions and repayment model | Credit Lab | Simulation only; no loan or credit decision |
| 17 | Token & project intelligence | Diligence, attributed observations, evidence confidence and review | Diligence Desk + Intelligence Engine | Research prototype; not a rating agency, audit or advice |
| 18 | Credentials & proof-of-reserves registry | Issuer claims, reserve evidence, attestations and independent review | Evidence graph + issuer evidence registry | Research/gated; no solvency certification |
| 19 | Rewards & loyalty | Campaign rules, activity records, partner programme and policy | Campaign Center + User Dashboard | Testnet/local points only; not QRYN or redeemable value |
| 20 | Creator, donations & community treasury | Proposals, contribution records, grant milestones and reporting | GrantFlow foundations + Campaign Center | Planned; no donation processor or pooled custody |

The Product Suite page links each product to its current connected Qryntex module and labels the maturity/boundary explicitly. A link to an existing module does not imply the entire product is live.

## 4. Product status vocabulary

- **Available module:** a limited existing application module exists. This is not a claim of production readiness.
- **Prototype:** some local, read-only or testnet foundations exist; the complete product workflow is not live.
- **Research / gated:** discovery or research components exist, but activation requires additional controls, partners or review.
- **Planned:** a product line in the long-term portfolio without a complete implemented workflow.

Never describe a planned or simulated capability as a live service.

## 5. Build sequence

### Stage A — Connect the business operating system
- Make DealFlow the shared journey for counterparties, RFQs, quotes, orders, work milestones, delivery, invoices and reconciliation.
- Connect the existing local business records to a unified activity/timeline view without breaking the current browser backup format.
- Improve invoice lifecycle, quote comparison, delivery acceptance and exception tracking.
- Keep the existing testnet escrow separate and explicitly user-confirmed.

### Stage B — Trust and programme operations
- Build Business Passport profile and credential lifecycle on top of shared organisation and evidence records.
- Build GrantFlow programme, application, review, milestones, deliverables and release-tracking workflows.
- Add source and reviewer provenance; distinguish declared, issuer-provided, operator-reviewed and independently verified claims.

### Stage C — Payments and treasury coordination
- Connect payment intents to invoices, orders and milestones.
- Add transaction previews, recipient/token/amount checks, reconciliation and export.
- Add paper/simulation flows for subscriptions, split bills and multi-currency planning.
- Do not add live remittance, fiat, payroll, merchant acquiring or off-ramp rails without approved partners and product-specific legal/security readiness.

### Stage D — Markets and capital research
- Reuse the existing markets, DEX, DeFi, stablecoin, RWA and diligence modules.
- Add paper trading and simulated savings/lending workflows before any live execution.
- Treat tokenized securities, yield, lending and copy-trading as gated product areas.

### Stage E — Ecosystem and community
- Connect loyalty/rewards to transparent campaign rules and abuse controls.
- Connect creator/community funding records to GrantFlow and evidence exports.
- Do not imply that local points convert to tokens or have monetary value.

## 6. Regional availability control

A jurisdiction research profile is not a launch approval. A network's availability is not permission to provide a financial service in a country.

Before enabling any cross-border product:
1. Configure an explicit owner-approved country/corridor allowlist for that product.
2. Validate the relevant activity, customer type, provider and distribution model in each region.
3. Record required partners, legal review, operational controls and data/privacy requirements.
4. Deny by default outside the approved allowlist.
5. Keep regional product controls separate from general regulatory research coverage.

Until the owner-approved allowlist is explicitly recorded and product reviews are complete, cross-border financial services remain unavailable. Do not infer allowed regions from the user's location, language, network or the existing 14-jurisdiction research workspace.

## 6. Zero-cost and safety boundaries

- Reuse the existing React/Vite application, existing repository CI, current browser-local storage and already-configured Base Sepolia integration.
- No new paid API, paid subscription, Cloudflare Worker, D1 database, Pages resource, hosted service or recurring infrastructure cost is introduced by this portfolio page.
- No production Cloudflare deployment or D1 migration is implied or authorised by this document.
- Base Sepolia (84532) is the only supported write environment. Base Mainnet remains read-only.
- Test assets are valueless test assets. They are not payment value, rewards, investment, liquidity or revenue.
- Every transaction remains individually wallet-confirmed. This roadmap grants no blanket transaction authorisation.
- Do not put personal data, identity documents, bank details, confidential contracts, passwords, seed phrases or private keys on-chain.
- Evidence hashes prove correspondence to a committed digest, not truth, authorship, legal ownership, solvency or compliance.
- No product is described as a bank, exchange, broker, custodian, payment processor, remittance provider, lender, credit bureau, auditor or legal adviser.
- Automated tests and testnet activity are not an independent security audit or proof of production readiness.

## 7. Acceptance criteria for future integrations

Each product integration must document:
- target user and business problem;
- exact countries/corridors and supported customer types;
- data sources, provenance, freshness and failure behaviour;
- local, simulated, read-only, testnet and production boundaries;
- shared entities and backward-compatible data migration;
- user journey, permissions and transaction preview;
- happy-path, negative-path, abuse, recovery and privacy tests;
- operating cost and dependency inventory;
- legal, partner, security and incident-response gates;
- explicit release approval for the exact product and environment.

The objective is an integrated platform with clear product boundaries—not a catalogue that overstates how much is live.
