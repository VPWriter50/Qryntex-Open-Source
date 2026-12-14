# Qryntex Web3 — Frequently Asked Questions

**Updated:** 13 December 2026 · Early build · Base Sepolia-first

## Product and identity

### What is Qryntex?
Qryntex Web3 connects on-chain intelligence and DeFi with three business products: DealFlow for procurement-to-invoice workflows, Business Passport for business evidence and credential lifecycle, and GrantFlow for grant and milestone accountability.

### Is Qryntex an incorporated company?
This public project profile does not represent a verified incorporated legal entity. Do not infer company registration, registered office, corporate number or regulated status from the Qryntex brand. Verified legal details will be published only after documentation and legal review.

### What is the long-term vision?
Build a trusted intelligence and operating layer for on-chain finance and cross-border digital business: understand assets, protocols and networks; manage wallet permissions; coordinate work and trade; inspect settlement evidence; and progressively connect supported workflows to verifiable infrastructure.

### Is the product live?
The public preview is accessible, but Qryntex is an early build. Feature maturity varies: provider-dependent research, read-only inspection, Base Sepolia-only testnet writes, browser-local prototypes and roadmap candidates are clearly distinguished. CI passing does not mean production readiness.

## Networks and multichain

### Is Qryntex multichain?
The architecture is multichain-native. The current execution environment is Base Sepolia. Other networks are added feature-by-feature after adapter and source validation.

### Which network can execute transactions?
Only Base Sepolia (chain ID 84532) for specifically supported testnet workflows. Every transaction requires explicit wallet confirmation.

### What about Base Mainnet?
Base Mainnet is read-only by policy. Mainnet transaction writes are disabled.

### Are Ethereum, Arbitrum, Optimism and Polygon fully integrated?
They are staged research/data expansion candidates. Their registry entries do not prove that every RPC, wallet, protocol or contract adapter is live.

### Does Qryntex support Solana?
Solana is a later-stage expansion candidate requiring its own non-EVM account, token and transaction adapter. No current execution support is claimed.

### If my wallet connects to a chain, is that chain supported?
No. Wallet connection capability is not proof that a specific Qryntex feature supports that chain.

## Wallet and DeFi

### Can I browse without connecting a wallet?
Yes. Most discovery, research and help pages can be browsed without a wallet.

### Does Qryntex custody funds or keys?
No. Qryntex does not custody assets or request seed phrases/private keys. Wallet providers control signing and transaction confirmation.

### What does wallet connection do?
The global control requests account access and reads public context. It does not automatically switch networks, sign messages or submit transactions.

### Can I swap?
The current Uniswap V3 exact-input cockpit is Base Sepolia-only and depends on supported tokens, an existing pool, test liquidity and test ETH. There is no Base Mainnet swap write path.

### Can I lend or borrow?
Aave position inspection is read-only where supported. The Base Sepolia lab is experimental and uses test assets; it is not a live lending provider. Mainnet lending/borrowing writes are disabled.

### Can I inspect liquidity positions?
Yes, using a manually supplied Uniswap V3 position NFT ID on supported Base networks. The inspector is read-only and does not guarantee complete fee accounting or USD valuation.

### Can I revoke approvals?
Approval Guard is a manual token/spender inspector. Revocation is Base Sepolia-only and requires wallet confirmation. It is not a complete wallet-wide scanner.

### Can I bridge, stake or use mainnet settlement?
No Qryntex bridge execution, staking, mainnet transaction writes or real-money settlement is enabled.

## Business Infrastructure

### What are Qryntex DealFlow, Business Passport and GrantFlow?
DealFlow is the primary procurement, order, delivery and invoice workflow. Business Passport organises business profiles and evidence. GrantFlow manages grant applications, milestones and accountability. Their complete product specification and current implementation boundaries are documented in the product guide.

### Is there a testnet business pilot campaign?
The dashboard currently includes a local preview checklist for procurement, invoice, Business Passport, GrantFlow, delivery and settlement scenarios. Points are self-attested and browser-local. A public server-verified campaign is not active.

### What is the Business Infrastructure workspace?
A local-first prototype for Work, Trade, Payments, Treasury, Trust & Identity and Credit Lab, connecting operational context to Qryntex's DeFi and intelligence stack.

### Are purchase orders, RFQs and invoices legally verified?
No. They are local workflow records and do not constitute enforceable contracts, customs declarations, tax filings, accounting records or carrier tracking.

### Does Trust & Identity perform KYB/KYC or sanctions screening?
No. It stores user-entered evidence notes and checklists; it does not verify identity, beneficial ownership, sanctions status or credentials.

### Are recurring payments automated?
No. Recurring-payment schedules are local simulations and do not create bank mandates, automatic transfers or on-chain payment streams.

### Is the Credit Lab a lender?
No. It is a mathematical scenario calculator, not credit scoring, underwriting, loan origination or collateral valuation.

### Is treasury a bank account?
No. It shows read-only Base Sepolia native test ETH context where supported. It is not a bank balance or audited ledger.

### Where are business records stored?
In browser local storage. They are not encrypted by a Qryntex server or synchronized across devices. Export JSON and protect the file. Do not store sensitive identity or banking information.

### Is milestone escrow live?
It is an experimental Base Sepolia contract workflow, dependent on verified deployment/configuration and end-to-end testing. It is not regulated escrow, a payment processor or real-money settlement. No deployment is claimed unless a verified address and receipt are published.

## Intelligence and evidence

### Where does Qryntex data come from?
Public APIs, RPC endpoints, block explorers, protocol sources and curated primary sources. Coverage, freshness, terms and methodology vary.

### Does TVL prove adoption or solvency?
No. TVL, supply, holders, volume and protocol listings are provider observations, not proof of unique users, solvency, revenue, reserve quality or safety.

### Are security indicators audits?
No. Automated checks, bytecode presence, source verification and evidence hashes are preliminary signals, not independent audits or safety guarantees.

### Does a hash prove that information is true?
No. A hash can show integrity against a particular commitment, not factual truth or independent verification.

## QRYN and points

### What is QRYN?
A Base Sepolia test-token code profile with 18 decimals, 1,000,000 initial test supply and 10,000,000 maximum test supply in source. No deployed address or confirmed on-chain supply is established by this release.

### Can I buy QRYN or earn yield?
No. No sale, presale, allocation, listing, liquidity, staking APR, dividend, revenue share, buyback or investment opportunity is approved or promised.

### Are token allocations or vesting finalized?
No. No team, treasury, community, ecosystem or liquidity allocation percentages, vesting schedule or distribution plan is approved.

### Could QRYN launch on mainnet later?
It may never launch. Any future launch requires demonstrated product utility, security audit, legal/tax/regulatory review, final tokenomics and separate explicit approval.

### What are dashboard points?
A local self-attested learning and business-pilot checklist. Up to 17 learning/safety points and 80 business-pilot preview points are available in the current dashboard. They have no monetary value and are not QRYN, token allocation, airdrop eligibility, governance rights or future rewards. The public campaign is not server-verified.

### Do balances, transactions or referrals earn points?
No.

## Privacy and administration

### What data is stored locally?
Some watchlists, research snapshots, dashboard points and business workspace records. Clearing browser storage may remove them.

### Are public cloud accounts and sync active?
No. Public cloud accounts and cross-device sync are not active in this release.

### Why is the Admin Console unavailable?
The owner-only Worker/D1 backend is coded but not provisioned/deployed. Dedicated D1 provisioning, migrations 0001–0005, Worker deployment and the frontend API URL are required before login and persistent controls work.

### What can the Admin Console control?
After backend activation: content records, submission review, public project identity, feature availability and status modes, business workspace visibility, infrastructure notes and audit history. Feature controls do not grant transaction or mainnet permissions.

### Can admin turn on mainnet writes?
No. Mainnet writes, bridge execution, custody, token issuance and real-money settlement are protected by separate code, security, legal and release gates—not an admin toggle.

### How do I contact Qryntex?
Email qryntexbusiness@gmail.com. Never include passwords, private keys, seed phrases or authentication tokens.
