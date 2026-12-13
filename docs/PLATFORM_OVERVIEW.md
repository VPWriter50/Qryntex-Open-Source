# Qryntex Web3 Platform Overview

**Product:** Qryntex Web3 — Intelligence for the Onchain Economy  
**Positioning:** DeFi-native Web3 intelligence and infrastructure · multichain-native architecture · Base-first execution.  
**Release stage:** Early build · Base Sepolia testnet-first · Base Mainnet read-only  
**Updated:** 13 December 2026 · Qryntex Web3 · DealFlow / Business Passport / GrantFlow

## Business and product description

Qryntex Web3 is an early-stage project/product brand building a unified operating layer for Web3 users, developers, researchers and businesses. Its business product family is led by Qryntex DealFlow, supported by Qryntex Business Passport and Qryntex GrantFlow. This profile does not represent a verified incorporated legal entity. It brings wallet context, asset and protocol discovery, DeFi position inspection, permission controls, testnet transaction workflows, project intelligence, evidence-led research and developer utilities into one application.

The product is organized around the business product family and supporting operating areas:

1. **Business Infrastructure:** Qryntex DealFlow (primary business product), Qryntex Business Passport and Qryntex GrantFlow. Current local-first foundations connect counterparties, work, RFQs, orders, invoices, evidence and testnet settlement demonstrations.
2. **DeFi & Digital Assets:** wallet and portfolio context, Approval Guard, supported Base Sepolia swap/lending experiments, read-only position inspection, stablecoin and RWA intelligence.
3. **Intelligence & Research:** markets, networks, Base ecosystem, projects, capital, opportunities, directory, diligence, research, evidence graph, security research and data quality.
4. **Build & Test:** Base Sepolia diagnostics, token/contract tools, developer utilities and business workflow test scenarios.
5. **Account & Governance:** wallet/account context, QRYN disclosures, user dashboard, user guide, FAQ, privacy, terms and owner administration.

The three business products share counterparties, linked records, evidence history and a testnet pilot path. Product names describe the intended grouping; they do not imply that every workflow is fully implemented, synchronized or independently verified. See [the product family specification](DEALFLOW-BUSINESS-PASSPORT-GRANTFLOW.md).

## Multichain strategy

Qryntex is multichain-native by architecture and Base-first by execution. Base Sepolia (eip155:84532) is the only current write environment. Base Mainnet is read-only. Ethereum, Arbitrum One, OP Mainnet and Polygon PoS are staged research/data candidates; Solana and other non-EVM ecosystems require dedicated adapters. Registry entries do not imply full feature support.

## Current capability register

### Wallet, portfolio and permissions
- Global wallet connection requests account access only; it does not automatically switch networks or sign a message/transaction.
- Read-only Base wallet snapshot currently covers native ETH balances on Base Mainnet and Base Sepolia plus transaction counts (nonce), with manual refresh. It is not a complete ERC-20/NFT portfolio or USD valuation.
- Watchlists are browser-local and may be lost when site data is cleared.
- Approval Guard manually inspects a selected ERC-20 token/spender allowance on Base Mainnet and Base Sepolia. Revocation is Base Sepolia-only and requires explicit wallet confirmation; it is not a complete wallet-wide scanner.

### Trade and DeFi
- Uniswap V3 swap cockpit: Base Sepolia only; ERC-20 exact-input flow; WETH default input; user-supplied output token; pool/router/quoter/token checks; QuoterV2 quote; fee-tier and slippage selection; exact allowance; transaction simulation and user-confirmed wallet submission. It requires an existing pool, liquidity, test tokens and test ETH. Real-wallet end-to-end operation has not been independently confirmed for every token/pool.
- Uniswap V3 position inspector: read-only inspection of a user-supplied position NFT ID on Base Mainnet or Base Sepolia. Shows token pair, fee tier, tick range, current tick/range state, raw liquidity and stored owed-token amounts. Stored owed amounts may not include fees accrued since the last position update; no USD valuation or wallet-wide NFT discovery.
- Aave V3 position inspector: read-only position view where supported.
- Aave Base Sepolia lending lab: testnet experimentation only; wallet-confirmed testnet actions, dependent on supported contracts, assets and liquidity.
- No mainnet swap, lending, borrowing, staking, bridge or other DeFi write service is enabled.

### Intelligence, research and builders
- Provider-fed market, protocol, network, stablecoin, RWA, project, capital and opportunity discovery.
- Stablecoin value-chain research and issuer/reserve primary-source registry; issuer disclosures are not independent reserve verification.
- Base Sepolia contract/token tools, on-chain activity, token distribution inspection and preliminary deployment checks.
- Evidence graph, diligence, research directory, data-quality views and curated source links.
- Provider coverage, timestamps, rate limits and completeness vary. No data feed is a guarantee of truth.

## Network and execution policy

| Network | Current policy |
|---|---|
| Base Sepolia · 84532 | Primary engineering environment. Supported testnet writes require user wallet confirmation and test assets. |
| Base Mainnet · 8453 | Read-only intelligence and position/allowance inspection. Mainnet writes are disabled. |
| Other EVM networks | Research/read-only only where a specific adapter is integrated and validated. |
| Solana and other non-EVM networks | Not execution-supported; separate adapters and feature-level validation required. |

No transaction is signed or submitted by Qryntex on a user's behalf. The connected wallet is the signing authority. Never share a seed phrase, private key, password or authentication token.

## Business model and commercial strategy

Qryntex is not currently claiming paid plans, paying customers, revenue, enterprise contracts or active commercial services. The current build prioritizes free/public data sources and free-tier infrastructure; paid APIs and paid infrastructure are not required for the current preview.

Potential business lines, subject to demand validation and operating capability:
- **Research workspaces:** team diligence rooms, saved research, collaboration, source review, monitoring, alerts and exports.
- **Data and developer services:** normalized entity/evidence datasets, APIs, event feeds, webhooks, contract intelligence and integration support.
- **Institutional intelligence:** issuer and stablecoin monitoring, custom coverage, data-quality workflows and research reporting.
- **Research and data services:** commissioned research, evidence packaging and curated datasets, with no implied audit or assurance.
- **Workflow software:** advanced portfolio/permission monitoring and supported DeFi workflow tooling, only after security and operational readiness.

A future commercial model should charge for demonstrable software, data and research value—not speculative token demand. Any subscription, API or institutional service must have clear scope, pricing, availability, privacy and support terms before being offered.

## QRYN status

QRYN is a test-token code profile only: Qryntex Test Token, 18 decimals, 1,000,000 initial test supply and 10,000,000 maximum test supply on Base Sepolia. No deployed contract address or confirmed on-chain supply is established in this release. No mainnet token, allocation, sale, presale, listing, liquidity, APR, dividend, revenue share, buyback or appreciation promise is approved. A future token may never launch.

## Backend and admin status

The React + TypeScript application is publicly hosted through GitHub Pages. Cloudflare Worker + D1 code, migrations and wallet-auth routes are prepared in the repository, but the dedicated Cloudflare resources have not been provisioned/deployed and the Pages API URL is not configured. Consequently:
- server-backed wallet sessions and admin login are not operational;
- public submissions, content management, company settings and server audit persistence are not live;
- public cloud accounts, cross-device sync and server-backed points are not active.

The owner wallet address is configured in the Worker source allowlist, but that configuration alone cannot authenticate anyone while the Worker/D1 backend is offline.

## User points

The dashboard prototype records four self-attested learning actions in browser storage: guide (5), FAQ (2), wallet safety (5) and testnet safety (5), maximum 17. Points are non-transferable, non-redeemable, non-financial and not QRYN, airdrop eligibility, governance or future rewards. No points are earned for holdings, balances, transaction value, trading volume or referrals.

## What Qryntex is not

Qryntex is not a bank, exchange, broker, custodian, issuer, payment processor, investment adviser or auditor. Automated indicators are not audits. An evidence hash proves a commitment, not the truth of a claim. Testnet activity is not real adoption, TVL, liquidity, revenue or commercial traction.

## Documents

- [User Guide](USER_GUIDE.md) · [Feature Catalogue](FEATURE_CATALOGUE.md) · [FAQ](FAQ.md)
- [Use Cases](FINANCIAL-USE-CASES.md) · [Business Model](COMMERCIAL-ENGINE.md)
- [Privacy](PRIVACY_POLICY.md) · [Terms](TERMS_AND_CAUTIONS.md)
- [QRYN Tokenomics](QRYN_TOKENOMICS_PROPOSAL.md) · [Points Policy](USER_POINTS_POLICY.md)
- [30-module Roadmap](ECOSYSTEM_MODULES_ROADMAP.md) · [Admin Console Activation](ADMIN_COMPANY_CONSOLE.md)

Contact: qryntexbusiness@gmail.com.


## Flagship business product family

- **Qryntex DealFlow:** primary business product for procurement, RFQ/quote comparison, orders, delivery, invoices, receivables/payables and settlement evidence.
- **Qryntex Business Passport:** reusable business profile, capability and credential metadata, issuer/expiry lifecycle and evidence records.
- **Qryntex GrantFlow:** grant programme, application, budget, reviewer, milestone, deliverable and accountability workflow.

The current Business Infrastructure workspace is the first local-first foundation. The three product names describe the target grouping and roadmap; they do not imply every workflow is fully implemented or server-synchronized. See [the product specification](DEALFLOW-BUSINESS-PASSPORT-GRANTFLOW.md) and [testnet campaign rules](TESTNET-BUSINESS-PILOT-CAMPAIGN.md).
