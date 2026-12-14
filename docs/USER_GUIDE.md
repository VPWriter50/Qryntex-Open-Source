# Qryntex Web3 — Complete User Guide

**Updated:** 13 December 2026  
**Stage:** Early build · Base Sepolia testnet-first · multichain-native architecture

> This guide explains current functionality and its boundaries. Roadmap coverage is not a promise that a feature, data source, network adapter, contract or backend is operational.

## 1. What Qryntex is

Qryntex Web3 is a DeFi-native intelligence and infrastructure platform. It connects market and protocol research, network context, wallet-permission visibility, testnet DeFi workflows, business operations, developer tools and evidence-linked research.

Its long-term purpose is to make on-chain finance and cross-border digital business more understandable and operable. It is not a bank, exchange, custodian, payment processor, lender, investment adviser or auditor.

Qryntex is an early-stage project/product brand. This guide does not represent that an incorporated legal entity exists or disclose a verified registered company identity.

## 2. Product operating model

The application has two connected product pillars and supporting operating areas:

- **Business Infrastructure:** Qryntex DealFlow (primary business product), Qryntex Business Passport and Qryntex GrantFlow. These products share counterparties, business records, evidence and a testnet pilot experience.
- **DeFi & Digital Assets:** markets, protocols, wallet context, approvals, supported Base Sepolia DeFi experiments, stablecoin and RWA intelligence.
- **Intelligence & Research:** networks, ecosystem data, projects, capital, opportunities, diligence, evidence graph, security research and data quality.
- **Build & Test:** Base Sepolia diagnostics, contract and token test tools, developer utilities and testnet scenario validation.
- **Account & Governance:** wallet/account context, QRYN disclosures, user guide, FAQs, privacy, terms and owner administration.

These are navigation and product groupings, not guarantees that every service, integration or transaction path is live.

### Qryntex infrastructure and release model

- **GitHub — master control:** source code, CI/CD, versioning, pull requests, reviews and release control.
- **GitHub Pages — temporary preview:** used while the application is built and reviewed; not the intended permanent Web3 frontend host.
- **IPFS — public frontend distribution:** the reviewed testnet application is intended to be published as immutable content identified by a CID. Each release is a new CID; retain the previous known-good CID for rollback.
- **Qryntex application:** the React frontend provides wallet integration, intelligence and supported product workflows.
- **Existing API:** the Cloudflare Worker and existing data infrastructure remain the conventional API/service layer. IPFS does not host the Worker or D1.
- **Selected testnet:** Base Sepolia (84532) hosts supported test contracts, non-redeemable test assets and user-confirmed transactions. Publishing the website does not deploy contracts.

The IPFS publisher is a separate, manually gated workflow for the reviewed `main` branch. It requires a verified Kubo-compatible provider, a stable HTTPS gateway, protected API credentials and explicit release confirmation. No provider account, CID or public IPFS deployment is claimed until a real publication is completed and verified. See [the IPFS publication runbook](IPFS-TESTNET-PUBLICATION.md).

## 3. Start safely

1. Browse Home, Markets, Networks, FAQ and the User Guide without connecting a wallet.
2. Open a feature and read its network and capability label.
3. Check provider source, timestamps, units and limitations.
4. Connect a self-custody wallet only when a workflow needs it.
5. Before signing, verify the domain, message, chain and purpose.
6. Before transacting, verify contract, token, spender, recipient, amount, slippage, minimum output and gas.
7. Use Base Sepolia test assets only for supported write workflows.
8. Inspect the receipt and contract state in the official explorer.

Never share seed phrases, private keys, wallet passwords or authentication tokens. Qryntex does not need them.

## 4. Network model: multichain-native, Base-first

### Base Sepolia — eip155:84532
The only network authorized for supported transaction writes in the current pilot. It is used for testnet swaps, lending experiments, test-token tooling and experimental milestone settlement where the required contracts are deployed and configured. Test assets have no intended monetary value.

### Base Mainnet — eip155:8453
Read-only intelligence and selected native balance, allowance and position inspection. Mainnet transaction writes are disabled.

### Expansion candidates
Ethereum, Arbitrum One, OP Mainnet and Polygon PoS are staged research/data candidates. Their presence in the architecture registry does not imply complete live adapters or execution support. Solana and other non-EVM ecosystems require dedicated adapters and are later-stage work.

A wallet's ability to connect to a chain does not mean Qryntex supports every feature there.

## 5. Wallet, portfolio and Approval Guard

The global wallet control requests account access. It does not automatically switch networks, sign messages or submit transactions.

Portfolio coverage is partial: supported Base native ETH balances and transaction-count/nonce context. It is not complete ERC-20/NFT aggregation, tax accounting or a comprehensive USD valuation.

Approval Guard is a manual ERC-20 token/spender allowance inspector on supported Base networks. It is not a complete wallet-wide scanner. Revocation is Base Sepolia-only and requires a wallet-confirmed transaction.

## 6. Swap and DeFi

### Uniswap V3 swap cockpit
The current exact-input swap cockpit is Base Sepolia-only. It depends on supported ERC-20 tokens, an existing pool, test liquidity, test ETH and RPC availability. The workflow requests a QuoterV2 estimate, checks relevant token/router/pool context, requests an exact approval and simulates before wallet confirmation. Quotes may change or fail. No Base Mainnet swap write path is enabled.

### Aave
Position inspection is read-only where supported. The Base Sepolia lab is experimental and depends on supported test assets and protocol liquidity. It is not a live lending provider. Mainnet lending/borrowing writes are disabled.

### Uniswap V3 position inspector
Read-only lookup by manually supplied position NFT ID on supported Base networks. It does not discover every wallet position or guarantee complete fee accounting or USD valuation.

### Settlement
The milestone escrow is a separate experimental Base Sepolia workflow for valueless test ERC-20 assets. Deployment/configuration and end-to-end validation must be verified before use. It does not verify delivery, arbitrate disputes or guarantee recovery.

## 7. Business products: DealFlow, Business Passport and GrantFlow

Qryntex groups its real-world business workflows under three connected products. DealFlow is the primary product; Business Passport supplies reusable trust/evidence records; GrantFlow manages grant and ecosystem accountability. See [the product family specification](DEALFLOW-BUSINESS-PASSPORT-GRANTFLOW.md) for the full use-case map and test plan.

### DealFlow
Use the existing Business Infrastructure workspace to explore counterparties, work items, RFQs, orders, invoices, expenses, returns, cash planning and evidence. A recommended sample journey is counterparty → RFQ → quotation → purchase order → delivery/acceptance → invoice → reconciliation/evidence. The current records are browser-local. Not every step is linked or automated yet; do not assume a live procurement or accounting integration.

### Business Passport
Use the Trust & Identity area to organise sample counterparty evidence and review notes. The product direction adds reusable business profiles, capabilities, credential metadata, issuer/expiry information and evidence fingerprints. Current operator-entered review labels are not independent identity, KYB, AML, accreditation or legal verification.

### GrantFlow
Use existing work, evidence and settlement prototypes to explore grant and contributor milestones. The planned product adds programme setup, application, budget, reviewer decisions, milestone evidence and disbursement tracking. Any escrow/release flow is Base Sepolia-only and must not be treated as real funding. Simulated grant awards have no monetary value.

### Testnet business pilot
The dashboard contains a local preview checklist for procurement, invoice, Business Passport, GrantFlow, delivery and settlement scenarios. Complete the sample workflow first, then mark the activity complete. Points are self-attested, browser-local and not server-verified. Read [the campaign rules](TESTNET-BUSINESS-PILOT-CAMPAIGN.md).


### Work
Local counterparties, obligations, project work items, document checklists and milestone notes. User-entered review labels are not identity/KYB/sanctions verification.

### Trade
RFQs, quotations, suppliers, purchase orders, origin/destination, shipment stages, returns and supporting documents. These are workflow records, not customs declarations, tax filings, carrier tracking or enforceable contracts.

### Payments
Invoice metadata and recurring-payment plans are local simulations. They do not create bank mandates, payment instructions, automatic transfers or on-chain streams. The separate escrow is testnet-only.

### Treasury
Read-only Base Sepolia native test ETH context. Not a bank balance or audited ledger.

### Trust & Identity
Evidence notes and document checklists organize review. They do not verify identity, beneficial ownership, sanctions status or legal authority.

### Credit Lab
Mathematical scenario calculator only. It does not score borrowers, offer loans, assess creditworthiness or arrange financing.

Business workspace records are stored in browser local storage. They are not server-encrypted, synchronized or independently verified. Use Export backup to download a portable JSON file. Import backup validates a Qryntex workspace JSON file and merges records by ID; existing browser records take precedence when IDs overlap. The importer supports earlier Qryntex exports and limits files to 5 MB and 500 records per collection. Review restored entries and export a fresh backup. Do not enter passports, bank credentials, private contracts or sensitive personal data.

## 8. Intelligence, research and data quality

Markets, TVL, yields, supply, holder counts, protocol listings and fundraising records are provider observations. They are not audited statements, executable quotes, proof of solvency, unique users, adoption or safety.

For important claims, inspect the source URL, provider, observation/retrieval timestamps, network scope, methodology, confidence and limitations. Preserve disagreements between sources rather than silently choosing one.

Stablecoin and RWA listings are research leads. Verify issuer disclosures, reserve details, legal rights, redemption terms, custody and underlying assets independently.

## 9. Evidence graph and security indicators

The evidence graph connects entities, claims, relationships and source evidence. A cryptographic hash can show data integrity against a commitment; it does not prove the underlying claim is true. Automated security checks and source verification are not independent audits or guarantees.

## 10. QRYN token status

QRYN is a Qryntex Test Token code profile for Base Sepolia: 18 decimals, 1,000,000 initial test supply and 10,000,000 maximum test supply in source. No deployed contract address or confirmed on-chain supply is established by this release.

No mainnet token, sale, presale, allocation, listing, liquidity, airdrop, staking APR, lending yield, dividend, revenue share, buyback, price floor, guaranteed discount or appreciation promise is approved. A future token may never launch. No allocation or vesting percentages are finalized.

Potential API/data usage credits, advanced research, evidence packaging, developer subscriptions or contributor recognition are hypotheses only. Product revenue, if earned, is separate from token economics. QRYN is not equity or a claim on company revenue.

## 11. Learning and testnet campaign points

The dashboard includes 17 learning/safety points and up to 80 local business-pilot preview points. These are self-attested, browser-local, non-transferable, non-redeemable and have no monetary value. They are not QRYN, token allocation, airdrop eligibility, governance or future rewards. There is no points-to-token conversion. A public server-verified campaign is not active.

## 12. Privacy and terms

Some preferences, watchlists, research notes, points and business records are stored in browser local storage. Public blockchain records may be indexed permanently. Third-party providers have independent terms and privacy practices. Do not submit secrets or sensitive personal information.

The Privacy Policy and Terms are operational early-build drafts requiring qualified legal review for the actual operator, jurisdictions, data flows and services before commercial launch.

## 13. Admin console

The owner-only console is designed for content lifecycle, submissions, project identity, per-feature availability, business workspace controls, infrastructure status and audit history. Owner login requires a deployed Worker/D1 backend, an origin-bound wallet signature and a server-side allowlist. The backend is coded but not provisioned/deployed; persistent administration is unavailable until activation.

Feature controls can govern public module visibility and status messaging. They do not unlock mainnet writes, custody, token issuance, bridging, lending, real-money settlement or paid infrastructure.

## 14. Contact

General contact: qryntexbusiness@gmail.com. Do not send private keys, recovery phrases, passwords or authentication tokens.
