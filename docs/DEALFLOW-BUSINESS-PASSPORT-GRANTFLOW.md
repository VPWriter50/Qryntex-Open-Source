# Qryntex Web3 — DealFlow, Business Passport & GrantFlow

**Brand:** Qryntex Web3  
**Tagline:** Intelligence for the Onchain Economy.  
**Product strategy:** Make Qryntex DealFlow the first major business product, supported by Qryntex Business Passport and Qryntex GrantFlow.  
**Operating principle:** Business-first utility, Web3-enabled infrastructure.  
**Build posture:** Zero-cost-first, testnet-first, Base Sepolia (84532) for supported writes only.  
**Status:** Product specification and implementation plan. This document does not claim that every described workflow or smart contract is already implemented.

## 1. Product family

Qryntex is one platform with three connected business products. They share a common record model, evidence timeline, user dashboard and testnet verification centre.

### Qryntex DealFlow — the primary product

**Description:** A business transaction workspace that connects supplier discovery and procurement, project obligations, purchase orders, delivery, invoices, receivables/payables and settlement evidence.

**Target operators:** SMEs, freelancers, digital agencies, importers, exporters, distributors, online sellers, contractors, procurement teams and Web3 service businesses.

**Core lifecycle:**

1. Create a counterparty and business workspace.
2. Create a request for quotation (RFQ).
3. Record and compare supplier quotations.
4. Select a quote and record approval.
5. Create a purchase order or service engagement.
6. Track fulfilment, delivery milestones and supporting evidence.
7. Record acceptance, exceptions, returns or disputes.
8. Create or link an invoice.
9. Record full/partial payment references or a simulated testnet settlement.
10. Review the unified activity timeline and export the record pack.

**Initial modules:** Supplier directory, RFQ/quote comparison, purchase orders, project milestones, delivery/acceptance, invoice lifecycle, receivables/payables, returns/disputes, expenses, cash-flow planning and evidence history.

**Commercial hypothesis:** Team workspaces, procurement and invoice-volume tiers, advanced reconciliation, document/evidence packs and reporting. These are proposed business models, not active paid services or confirmed revenue.

### Qryntex Business Passport — the shared trust layer

**Description:** A reusable business profile and evidence workspace for capabilities, business credentials, service history, references, document fingerprints and review status.

**Target operators:** Suppliers, agencies, contractors, service providers, exporters, startups, ecosystem contributors and organisations participating in procurement or grant programmes.

**Core lifecycle:**

1. Create a business profile with declared capabilities and operating regions.
2. Add non-sensitive credential metadata and supporting evidence references.
3. Record issuer, issue date, expiry and status where known.
4. Request or record an authorised reviewer assessment.
5. Anchor a document fingerprint or attestation reference on Base Sepolia where appropriate.
6. Track expiry, correction, revocation and superseded versions.
7. Share a deliberately limited profile/evidence pack with a counterparty.

**Commercial hypothesis:** Supplier profile workspaces, evidence-pack generation, credential lifecycle management and organisation-level collaboration.

**Trust boundary:** A profile is self-declared unless an identifiable issuer or reviewer has independently confirmed a specific claim. “Reviewed by operator” is not KYB/AML clearance, legal compliance, accreditation, identity verification or a guarantee of performance. A hash proves correspondence to a committed file, not truth, authorship or legal ownership.

### Qryntex GrantFlow — funding and accountability

**Description:** A grant, bounty and ecosystem funding operations workspace connecting applications, budgets, milestones, deliverables, reviewers, evidence and disbursement records.

**Target operators:** Web3 foundations, DAOs, protocols, accelerators, hackathons, ecosystem teams, grant applicants and contributors.

**Core lifecycle:**

1. Publish or configure a grant programme and eligibility checklist.
2. Submit a structured application and budget.
3. Record reviewer questions, scoring criteria and decision.
4. Create a grant award record and milestone schedule.
5. Submit deliverables and evidence.
6. Record reviewer acceptance, revision request or rejection.
7. Track approved, pending and released amounts.
8. Demonstrate milestone escrow and release/refund on Base Sepolia using test assets only when a verified contract is configured.
9. Export programme and grantee accountability reports.

**Commercial hypothesis:** Programme administration subscriptions, reviewer workspaces, grant reporting and evidence/audit exports.

**Trust boundary:** Grant awards, funding availability and eligibility are programme-owner decisions. Qryntex does not promise grants, investment, disbursement or custody. Testnet release events are not real funding.

## 2. How the 23 real-world use cases fit

| Use case | Primary product | Shared capability |
|---|---|---|
| Supplier quotation and procurement | DealFlow | Passport supplier evidence |
| Cross-border trade deal room | DealFlow | Passport and document provenance |
| Inventory and batch provenance | DealFlow | Passport product/batch evidence |
| Freelancer and agency work assurance | DealFlow | Passport service credentials |
| Invoice and receivables intelligence | DealFlow | Evidence and settlement references |
| Proof-of-delivery and service completion | DealFlow | Passport counterparty profile |
| SME cash-flow command centre | DealFlow | Treasury analytics |
| Stablecoin payment request and reconciliation | DealFlow | Testnet settlement references |
| Marketplace transaction coordination | DealFlow | Passport seller profile |
| Recurring business commitments | DealFlow | Obligation and schedule records |
| Business asset and collateral registry | DealFlow | Passport asset evidence |
| Customer loyalty and partner rewards | DealFlow | Optional testnet reward prototype |
| Business credential and capability verification | Business Passport | Issuer and reviewer attestations |
| IP, content and licensing evidence | Business Passport | DealFlow contract/work references |
| Business due-diligence data room | Business Passport | DealFlow transaction evidence |
| B2B API and SLA monitor | DealFlow | Passport provider credentials |
| Digital product passport | Business Passport | DealFlow batch/order history |
| Partner and consortium governance | GrantFlow | Business Passport organisation profiles |
| Web3 business treasury intelligence | DealFlow | Testnet wallet context |
| DeFi position and counterparty risk workspace | DealFlow / Intelligence | Evidence-linked protocol research |
| Token allocation and vesting operations | GrantFlow | Testnet token and claim demonstrations |
| Grant and ecosystem funding accountability | GrantFlow | Passport contributor profiles |
| RWA readiness and asset-data workspace | Business Passport | DealFlow cash-flow and servicing records |

## 3. Shared record and evidence model

The shared logical entities should include:

- Organisation / counterparty and role.
- Business profile and capability.
- Credential metadata, issuer, reviewer, expiry and revocation.
- Project / engagement / grant programme.
- RFQ, quote, approval and purchase order.
- Milestone, deliverable, delivery and acceptance.
- Invoice, credit note, receivable, payable and reconciliation reference.
- Expense, cash-flow assumption and treasury observation.
- Evidence reference, content hash, source, timestamp and verification status.
- Testnet transaction, chain ID, contract, event and explorer URL.
- Campaign activity and points ledger.

Use stable record IDs to connect workflows. Keep the existing browser business data compatible. Any future schema changes require a versioned migration, backup/export test and non-destructive import test.

## 4. Testnet product requirement

Every flagship product and every business scenario must have an end-to-end testnet test plan. The testnet must validate the business lifecycle as well as the blockchain interaction.

### Business workflow tests

- Valid creation, update, review, approval and completion.
- Multiple simulated roles and counterparty states.
- Missing, malformed and conflicting data.
- Duplicate submission and repeated approval.
- Expired deadlines, overdue invoices and partial fulfilment.
- Rejected evidence, correction, revocation and disputes.
- Export/import, browser refresh and recovery.
- Linked record consistency across RFQ, order, delivery, invoice and settlement.

### Blockchain tests

- Correct chain ID (Base Sepolia 84532) and network switching safeguards.
- Contract address, bytecode and expected source verification.
- Wallet signature and transaction preview.
- Exact token, spender, recipient and amount.
- Preflight simulation, gas estimate and failure handling.
- Event/receipt verification and independent explorer inspection.
- Duplicate/replay protection, role checks, pause/expiry and boundary conditions.
- No accidental Base Mainnet write path.

### Integration simulation

Banking, accounting, customs, tax, logistics, identity and payment-provider responses may be represented by clearly labelled mock adapters and synthetic fixtures. A simulated response must never be presented as a live integration.

### Testnet acceptance rule

A module is not “testnet-ready” because its screen renders. It must pass documented happy-path, negative-path, security, data recovery and transaction verification tests. Publish test status, test environment, contract reference (if deployed), known limitations and date.

## 5. Zero-cost implementation boundaries

Use the existing React/Vite app, current browser-local persistence, existing GitHub CI and existing Base Sepolia integration. Reuse the existing Cloudflare Worker/D1 only after verifying its current deployment, binding and migration history; do not create a duplicate database.

Zero-cost prototype scope:
- Synthetic business records and sample workflows.
- Browser-local forms, calculators, comparison tools and reports.
- JSON/CSV export and validated import.
- Local evidence hashes and testnet transaction references.
- Testnet contracts and public test assets only where existing verified configuration is available.
- Mock adapters for third-party services.

Do not introduce paid APIs, new hosted infrastructure, paid storage, real-money rails or new recurring service costs without explicit approval. No confidential or personal documents should be published on-chain or on public storage.

## 6. User experience and visual direction

Use a premium fintech SaaS / Web3 DApp visual system:
- Dark navy foundation with restrained electric-blue, violet and teal accents.
- Strong editorial typography, clear hierarchy and generous spacing.
- Data-dense but readable metric cards, activity timelines, comparison tables and workflow progress.
- Product-specific visual motifs: DealFlow (transaction route / connected steps), Business Passport (credential / evidence layers), GrantFlow (funding milestones / programme progress).
- Use real product data where available; otherwise label sample/synthetic data.
- Show network, environment, data source, last-updated time and verification state near relevant information.
- Design responsive layouts for desktop, tablet and mobile.
- Use CSS/SVG/icon-based product illustrations until approved original brand assets are recovered. Do not invent customer logos, partner badges, ratings, revenue, users, grants or transaction volumes.

## 7. User guide structure

Each product section should provide:
1. What the product does and who it is for.
2. What is implemented now versus planned.
3. Step-by-step first workflow.
4. How to use the testnet version.
5. Which data is local, synthetic, provider-reported or on-chain observed.
6. What wallet actions may be requested and how to verify them.
7. Export, backup and recovery instructions.
8. Limitations, cautions and support contact.

## 8. Campaign and points policy

The first campaign is a **Qryntex Testnet Business Pilot**, designed to recruit testers and measure workflow usability.

- Campaign scenarios: DealFlow procurement, invoice lifecycle, delivery acceptance, Business Passport evidence pack, GrantFlow milestone plan and Base Sepolia settlement exploration.
- The current dashboard can record local preview points for self-attested completion.
- Local points are not server-verified, transferable, redeemable or monetary.
- Points are not QRYN, token allocation, airdrop eligibility, governance rights or a promise of future rewards.
- Do not award points for wallet balance, transaction value, trading volume, token holdings or referrals.
- Do not encourage meaningless transactions, repeated wallet creation or sybil behaviour.
- A public campaign with cross-device identity, anti-sybil controls, moderation, abuse handling and reliable persistence is a separate release gate. It is not active until backend and privacy controls are deployed and tested.
- Publish campaign dates, eligibility, scoring, caps, dispute process and closure notice before any public server-verified campaign.

## 9. Tokenomics and commercial caution

QRYN remains a test-token code profile / exploratory proposal only. Campaign points are deliberately separate from QRYN. Do not publish conversion rates, allocations, token promises, airdrop multipliers or implied future value.

Commercial validation should measure:
- Number of independent testers completing workflows.
- Time to complete an RFQ-to-order and invoice-to-reconciliation journey.
- Percentage of workflows completed without assistance.
- Error and abandonment rates.
- Repeat usage and export/restore success.
- Quality of evidence and transaction verification.
- Willingness to pilot or pay, recorded as research—not revenue until a real transaction occurs.

Testnet wallet activity, synthetic volume, points and simulated grant amounts are not users, adoption, revenue, TVL or demand.

## 10. Policies and cautions

- **Privacy:** Use synthetic data. Do not store passports, bank credentials, private keys, passwords, confidential contracts or sensitive personal data in the local prototype.
- **Evidence:** Distinguish user-declared, issuer-provided, operator-reviewed, provider-reported and independently verified information.
- **Legal:** Qryntex is not an ERP, accounting system, tax adviser, customs broker, bank, payment processor, identity-verification provider, lender, auditor or legal adviser.
- **Trade:** Incoterms, HS codes, duties and landed-cost outputs are references or user-entered assumptions, not official customs/tax determinations.
- **Payments:** Testnet settlement is not real payment processing, custody or escrow for value.
- **Credit:** Calculators are illustrative, not underwriting, credit scoring or lending.
- **Credentials:** A record or hash is not proof of legal identity, accreditation, title or compliance.
- **Grants:** Simulated awards and releases are not actual funding.
- **Security:** Automated tests and testnet execution are not independent audits or guarantees.
- **Network:** Base Mainnet remains read-only; supported writes remain Base Sepolia-only and require explicit wallet confirmation.
- **Issuer:** No incorporated company or regulated status is represented without documentary verification.

## 11. Build sequence

1. Establish DealFlow as the primary entry product and connect existing Work, Trade, invoice, expense and settlement records.
2. Add quote comparison, invoice lifecycle, delivery acceptance and unified transaction timeline.
3. Add Business Passport profile, capability, credential lifecycle and evidence pack.
4. Add GrantFlow programme, application, milestone, review and release simulation.
5. Add central testnet scenario runner, transaction verification and reproducible test reports.
6. Expand the user dashboard into the pilot campaign hub; keep local points distinct from any future server-verified programme.
7. Conduct independent user testing and prioritise based on workflow completion and willingness to pilot.

No mainnet deployment, Worker/D1 migration, public IPFS publication, paid service activation or real-money integration is authorised by this product specification.
