# Qryntex Use Cases

**Product:** Qryntex — Your Web3 command centre  
**Updated:** 13 December 2026  
**Status:** Product use cases and workflow boundaries; not financial advice.

Qryntex serves users who need one connected place to discover, inspect, research and operate selected Web3 workflows. The current product is Base-first, multi-chain for research, and Base Sepolia-first for supported writes.

## 1. Self-custody wallet users
**Need:** Understand public wallet context and reduce unnecessary token permissions.  
**Current workflows:** Global wallet connection; Base Mainnet/Base Sepolia native ETH snapshot and nonce; manual ERC-20 token/spender allowance inspection; Base Sepolia-only allowance revocation.  
**Boundary:** Not a complete ERC-20/NFT portfolio, tax tool or wallet-wide approval scanner. Users retain custody and confirm all transactions.

## 2. DeFi users and liquidity providers
**Need:** Inspect positions and experiment with supported DeFi flows.  
**Current workflows:** Uniswap V3 position NFT inspector on Base and Base Sepolia; Base Sepolia-only Uniswap V3 exact-input swap cockpit; Aave position inspector; Base Sepolia Aave lab.  
**Boundary:** Swap requires an existing pool, supported ERC-20 tokens, test liquidity and test ETH. Position inspector is read-only and requires manual NFT ID. Aave lab is testnet experimentation, not a live lending service. No mainnet DeFi writes, staking APY or yield promise.

## 3. Traders and market researchers
**Need:** Compare asset, market, protocol and network observations.  
**Current workflows:** Provider-fed markets, DEX pair discovery, protocol/yield observations, watchlists and network/ecosystem intelligence.  
**Boundary:** Data can be stale, incomplete or rate-limited; discovery observations are not executable quotes or investment recommendations.

## 4. Stablecoin, payments and RWA researchers
**Need:** Understand issuers, supply, distribution, reserve disclosures and value capture.  
**Current workflows:** Stablecoin intelligence, issuer/reserve primary-source registry, RWA discovery and source-linked research.  
**Boundary:** Issuer disclosures are not independent assurance; supply does not prove payment use, liquidity, reserve quality or solvency. Qryntex does not issue, redeem, custody or process payments.

## 5. Web3 founders and ecosystem teams
**Need:** Research project positioning, funding context, unlocks, grants and ecosystem opportunities.  
**Current workflows:** Project, capital, opportunity and directory discovery; diligence workspace; evidence graph; source-linked content.  
**Boundary:** Listing is not endorsement, due diligence certification, investment solicitation or guaranteed eligibility. Admin publishing backend remains unavailable until Worker/D1 activation.

## 6. Developers and protocol teams
**Need:** Inspect contracts, test workflows and understand chain events.  
**Current workflows:** Base Sepolia testnet studio, ERC-20 test contract tooling, contract calls, block/transaction/log inspection, token distribution views and preliminary deployment verification.  
**Boundary:** Not a production RPC, complete indexer, audited deployment service or general-purpose SDK. Mainnet writes remain disabled.

## 7. Research and institutional teams
**Need:** Build repeatable, source-backed monitoring and diligence.  
**Current workflows:** Research directory, evidence graph, diligence, stablecoin issuer registry, data-quality views and provider-backed intelligence.  
**Potential future commercial services:** Team workspaces, scheduled monitoring, alerts, exports, APIs, normalized datasets, custom research and institutional reporting.  
**Boundary:** These commercial services are proposals, not currently paid plans or revenue-generating contracts.

## 8. Learners and new Web3 users
**Need:** Understand wallets, networks, testnets, permissions and basic safety.  
**Current workflows:** User guide, FAQ, dashboard checklist and Base Sepolia learning/testnet paths.  
**Boundary:** Maximum 17 local self-attested learning points; non-transferable, non-redeemable and not QRYN, airdrop eligibility or future rewards.

## 9. Platform operators and content editors
**Need:** Maintain the public research catalogue, review submissions and company details.  
**Designed console:** Owner-only Admin Console with content records, review queue, company profile, infrastructure and audit tabs.  
**Boundary:** Cloudflare Worker/D1 backend has not been provisioned/deployed. Admin login and persistence are not currently operational.

## Five-suite map

- Trade & Earn: wallet, portfolio snapshot, Approval Guard, swap cockpit, liquidity-position inspector, Aave and stablecoin intelligence.
- Launchpad: project/capital/opportunity discovery, Token Studio, contract verification and developer tools.
- Alpha & Data: markets, networks, RWA, activity, token analytics, watchlists, diligence, research and evidence.
- Rewards & Quests: dashboard, learning points and Base Sepolia learning workflows.
- Identity & DAO: wallet/account, QRYN, use cases, platform information, admin, guide, FAQ and policies.

## What is deliberately not offered

No QRYN sale or airdrop promise; no staking APR, lending yield guarantee, revenue share, buyback or dividend; no mainnet swaps or DeFi writes; no bridge execution, OTC marketplace, prediction market, token-sale launchpad, custodial service or investment advice. See the 30-module roadmap for future capabilities and risk gates.
