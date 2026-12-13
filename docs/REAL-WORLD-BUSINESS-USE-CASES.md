# Qryntex Web3 — Real-World Business Use Cases

**Positioning:** Intelligence for the Onchain Economy  
**Business principle:** Business-first utility, Web3-enabled infrastructure.  
**Status:** Product direction and workflow map. Existing business tools are browser-local prototypes unless explicitly labelled otherwise.

Qryntex Web3 should help real operators coordinate everyday business work. Blockchain is an enabling rail for selected settlement, provenance and shared-verification needs—not a requirement for every workflow. The product should remain useful to a business that never connects a wallet.

## Priority customer journeys

| Operator | Real problem | Qryntex workflow | Current product coverage | Next meaningful upgrade |
|---|---|---|---|---|
| Freelancer / digital agency | Client agreements, deliverables, contractor obligations, invoices and late payments are scattered | Work register → milestone/deliverable → invoice → payment follow-up → evidence record | Local work items, counterparties, invoices and evidence notes | Client/project workspace, invoice line items, due/overdue states, reusable service templates and exportable client statement |
| Importer / exporter | Supplier quotes, purchase orders, shipping milestones and trade documents are disconnected | Supplier register → RFQ comparison → purchase order → shipment milestones → document pack → invoice/settlement | Local counterparties, RFQs, orders, stages and document checklist | Incoterms field, HS code reference, origin/destination, packing list/commercial invoice checklist, landed-cost worksheet and exception log; no automated customs determination |
| Online seller / distributor | Procurement, vendor costs, returns, refunds and cash commitments need coordination | Vendor → procurement order → expense → return/refund case → reconciliation | Orders, expenses and return records | Inventory/SKU references, partial fulfilment, returns reason codes, refund due dates and margin worksheet |
| Small-business procurement team | Hard to compare supplier offers and track approvals or delivery obligations | RFQ → quote comparison → approval record → purchase order → receipt/evidence | Manual RFQ records and local orders | Structured multi-quote comparison, approval trail, supplier scorecard based on operator-entered facts and goods-received checklist |
| Startup / project delivery team | Contracts, project milestones, invoices and contractor payments are hard to reconcile | Project → counterparty → obligation → milestone → invoice → settlement reference | Work items, invoices, proof notes and experimental escrow path | Project budget, milestone acceptance checklist, invoice-to-milestone reconciliation and downloadable project ledger |
| Remote-first / cross-border team | Contractor and vendor outflows span currencies and countries | Payee register → payable schedule → FX assumptions → treasury view → payment evidence | Local expense/invoice records and read-only Base Sepolia test-wallet balance | Multi-currency cash planning, payable calendar, FX-rate source/freshness labels and bank/export reconciliation; no bank connection assumed |
| Web3 protocol / ecosystem team | Grants, contributor work, bounties and milestone payouts need evidence | Contributor → grant/work agreement → deliverable evidence → approval → testnet escrow | Work, evidence notes and Base Sepolia escrow foundation | Grant/bounty templates, reviewer sign-off, public evidence hashes with privacy controls and team roles |

## Product modules

### 1. Work & client operations
- Client, supplier, contractor and partner directory.
- Project and service engagement records.
- Contract/renewal/IP/compliance reminder dates.
- Deliverables, milestones, acceptance notes and responsible person.
- Receivable and payable links.
- Keep confidential contract content and identity documents out of public chain records.

### 2. Trade & procurement operations
- RFQs and comparable supplier quotations.
- Purchase orders, order value, currency, origin and destination.
- Incoterms and shipping reference fields as user-supplied metadata.
- Shipment stages, partial deliveries and goods-received notes.
- Document checklist: commercial invoice, packing list, transport document, certificate of origin, insurance and permits where applicable.
- Returns, disputes, refunds and exception handling.
- Landed-cost worksheet with explicit user-entered assumptions; never present it as an official customs/tax calculation.

### 3. Invoicing, receivables & payables
- Invoice line items, tax fields as user-entered values, issue/due dates and payment terms.
- Receivable/payable status: draft, issued, partially paid, overdue, paid, disputed or cancelled.
- Payment references, remittance notes and reconciliation status.
- Credit notes, refunds and partial settlement records.
- PDF/exportable invoice and statement templates are a later build step; do not imply statutory invoice compliance before jurisdiction-specific review.

### 4. Treasury & cash planning
- Cash-in/cash-out forecast, upcoming commitments and runway scenarios.
- Multi-currency balances as manually entered or sourced data with source/time labels.
- FX assumptions and sensitivity analysis.
- Reconciliation export and transaction references.
- Read-only wallet balances remain a separate, network-labelled data source. No custody, bank integration or automated transfers are implied.

### 5. Trust, compliance & evidence
- Counterparty onboarding checklist with clear states: not started, information supplied, reviewed by operator, expired or rejected.
- Store non-sensitive document references and evidence hashes—not passport scans, bank credentials or private files.
- Contract, invoice, delivery and milestone evidence timeline.
- Explicitly distinguish user-entered assertions, provider-reported data, on-chain observations and independently verified facts.
- “Reviewed” must never be displayed as KYB/AML clearance, legal compliance or independent verification.

### 6. Settlement & programmable payments
- Link invoices or approved milestones to the existing Base Sepolia escrow experiment.
- Show chain, contract address, token, amount, parties and transaction state before signing.
- Buyer/seller confirmation and release/refund controls remain wallet-confirmed.
- Recurring-payment plans remain simulations until a separate contract and security review.
- Real-money payment processing, fiat rails and mainnet writes are not part of the current prototype.

### 7. Business credit & financing intelligence
- Cash-flow and repayment scenario modelling.
- Invoice ageing and working-capital gap analysis from user-supplied records.
- Financing-readiness checklist and evidence pack.
- No credit score, underwriting, lending, factoring, loan offer or financing guarantee without separate regulated-partner and legal review.

## Build order

1. **Make existing records more useful:** structured invoice lifecycle, project/milestone links, quote comparison, payable calendar, returns/disputes and robust export.
2. **Make workflows coherent:** link counterparties → work/orders → invoices → expenses → settlement/evidence; shared IDs and a unified activity timeline.
3. **Make the data portable:** CSV/JSON exports, print-friendly documents, schema versioning and backups; do not require a hosted backend for the first usable version.
4. **Add operator controls:** roles, approvals and audit trail only when secure server-side persistence exists. Browser-local data is not a multi-user system.
5. **Connect external systems selectively:** accounting, banking, tax, customs, logistics, identity and FX integrations only after provider choice, licensing, security, privacy and cost approval.
6. **Expand programmable rails carefully:** testnet demonstration first; separate audits, legal review and explicit approval before any mainnet or real-money capability.

## What Qryntex should not pretend to be

Qryntex is not currently an ERP, accounting system, tax filing platform, customs broker, freight forwarder, bank, payment processor, identity-verification provider, credit bureau or lender. The current Business Infrastructure workspace stores data in the user's browser. The milestone escrow is experimental and Base Sepolia-only. No live bank, accounting, tax, customs, carrier or KYB integration is active.

## Product success measures

Measure workflow completion and reliability: time to create and reconcile an order, invoice ageing visibility, missing-document resolution, milestone acceptance time, export/restore success, repeat use by an independent operator and willingness to pilot. Do not use testnet balances, transaction counts or simulated credit values as commercial traction.


## Product grouping

The use cases in this document are grouped into the flagship Qryntex business family: **DealFlow** (primary transaction workflow), **Business Passport** (shared trust and evidence layer) and **GrantFlow** (funding accountability). See [the complete product specification and 23-use-case mapping](DEALFLOW-BUSINESS-PASSPORT-GRANTFLOW.md) and [testnet pilot campaign rules](TESTNET-BUSINESS-PILOT-CAMPAIGN.md).
