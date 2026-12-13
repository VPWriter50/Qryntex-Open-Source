# Qryntex Platform Overview

**Product:** Qryntex — Your Web3 command centre  
**Vision:** One place to discover, understand, manage, build and verify across Web3.  
**Release stage:** Early build / Base Sepolia testnet-first preview  
**Last updated:** 13 December 2026

## Description
Qryntex is a Base-first, multi-chain Web3 application bringing together discovery, wallet context, market and protocol intelligence, developer tools, research, evidence provenance and supported on-chain workflows. Its long-term ambition is to become a unified operating platform for Web3 users, developers, researchers and businesses.

The product draws inspiration from the breadth of leading Web3 applications, but does not claim to be an exchange, bank, stablecoin issuer, lending protocol or high-performance trading venue. Those capabilities require distinct integrations, security controls, liquidity, operational capacity and regulatory review.

## Vision and mission
**Vision:** Make Web3 easier to discover, understand and use through one connected, transparent platform.  
**Mission:** Build accessible tools and trustworthy information workflows across networks, while preserving user control, source provenance and clear safety boundaries.

## Product divisions
1. Wallet and identity — connect self-custodied wallets and inspect supported public balances/activity.
2. Trade and markets — market discovery, pair and liquidity intelligence; future execution integrations.
3. DeFi — protocol, lending, staking and yield research; future user-approved integrations.
4. Stablecoins and payments — issuer, supply, distribution and payment infrastructure intelligence; future payment workflows.
5. Explore — networks, projects, tokens, campaigns, grants, airdrops and ecosystems.
6. Security and trust — preliminary contract, token and wallet research, verification and evidence provenance.
7. Portfolio — watchlists, activity and future multi-chain aggregation.
8. Developer tools — Base Sepolia diagnostics, contract inspection, event exploration and future APIs.
9. Research and diligence — project profiles, capital context, evidence graphs and source-backed workspaces.
10. Community and identity — future contribution profiles, governance and collaboration.
11. Data and infrastructure — future cross-chain data, webhooks, APIs and monitoring.
12. User education — guide, FAQs, product status and onboarding.

These are product divisions and roadmap scope, not a claim that every capability is implemented.

## Current capabilities and boundaries
The application includes public market and protocol feeds, Base ecosystem and multi-chain research, stablecoin and RWA intelligence, project/capital and opportunity views, evidence graph, data-quality views, diligence and editorial directory workspaces, browser wallet connection, supported read-only Base balances, Base Sepolia testnet workflows, token contract tooling, on-chain activity, token distribution inspection and test-contract verification.

Provider availability varies. Some workspaces use local storage. Cloudflare Worker + D1 schemas and protected ingestion are prepared in code, but public backend activation is pending. Public cloud accounts, synchronized user profiles and server-backed points are not active.

## Architecture
React + TypeScript frontend; public API/RPC/explorer adapters; browser wallet provider; chain-specific read/write guards; optional Cloudflare Worker + D1 backend (not activated for public accounts); Base Sepolia-only test contract workflows. The web app itself is not a smart contract and does not need to be deployed on-chain.

## Network policy
- Base Sepolia (84532): primary test environment; supported testnet actions require user confirmation.
- Base Mainnet (8453): read-only intelligence first; mainnet writes disabled.
- Other EVM chains: research/read-only where a specific adapter is integrated and validated.
- Solana/non-EVM: separate adapters and feature-level validation required.

## User points
The dashboard prototype records four self-attested learning activities in local browser storage: guide (5), FAQ (2), wallet safety (5), testnet safety (5). Points are non-transferable, non-redeemable and have no monetary value. They are not QRYN, airdrop eligibility, governance rights or future rewards. Balances, transactions, trading volume and referrals do not earn points. Verified contribution scoring is not active.

## QRYN status
QRYN is a Base Sepolia test-token code profile with 18 decimals, 1,000,000 initial test supply and 10,000,000 maximum test supply. No deployed contract address or on-chain supply is confirmed. No mainnet token, allocation, sale, listing, liquidity or yield programme is approved or promised. A future token may never launch.

## What Qryntex is not
Qryntex is not a bank, exchange, broker, custodian, issuer, payment processor, investment adviser or auditor. Provider metrics are not independently verified facts. Automated checks are not audits. An evidence hash does not prove the underlying claim.

## Documents
- [User Guide](USER_GUIDE.md)
- [FAQ](FAQ.md)
- [Privacy Policy](PRIVACY_POLICY.md)
- [Terms & Cautions](TERMS_AND_CAUTIONS.md)
- [QRYN proposal](QRYN_TOKENOMICS_PROPOSAL.md)
- [Points policy](USER_POINTS_POLICY.md)
- [Testnet-to-mainnet policy](TESTNET_TO_MAINNET_RELEASE_POLICY.md)

Contact: qryntexbusiness@gmail.com.
