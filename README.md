# Qryntex — Your Web3 Command Centre

Qryntex is a Base-first, multi-chain Web3 application bringing together discovery, wallet context, market and protocol intelligence, developer tools, research, evidence provenance and supported on-chain workflows.

**Vision:** One place to discover, manage, use, build, monitor and verify your on-chain world.

**Navigation:** Home plus five operating suites — Trade & Earn, Launchpad, Alpha & Data, Rewards & Quests, and Identity & DAO. The 30-module roadmap distinguishes existing foundations from planned and legally/security-gated capabilities.

## Start here
- [Complete User Guide](docs/USER_GUIDE.md)
- [Complete feature catalogue — every navigation section and its current status](docs/FEATURE_CATALOGUE.md)
- [30-module Web3 operating platform roadmap and token utility policy](docs/ECOSYSTEM_MODULES_ROADMAP.md)
- [Frequently Asked Questions](docs/FAQ.md)
- [Platform overview and architecture](docs/PLATFORM_OVERVIEW.md)
- [Privacy Policy](docs/PRIVACY_POLICY.md)
- [Terms, disclaimers and cautions](docs/TERMS_AND_CAUTIONS.md)
- [QRYN utility and tokenomics proposal](docs/QRYN_TOKENOMICS_PROPOSAL.md)
- [User points policy](docs/USER_POINTS_POLICY.md)
- [Testnet-to-mainnet release policy](docs/TESTNET_TO_MAINNET_RELEASE_POLICY.md)

## Current product
- Public market, DeFi, stablecoin, RWA, project, capital and Base ecosystem discovery using attributed public data.
- Base Sepolia read-only RPC tools and testnet wallet workflows.
- Browser wallet connection and supported read-only Base native balances.
- Token contract test studio, on-chain activity, token distribution inspection and test-contract verification.
- Native DeFi workflows: Aave V3 position inspection and Base Sepolia lending actions, Uniswap V3 liquidity position NFT inspection on Base/Base Sepolia, and a Base Sepolia-only Uniswap V3 exact-input swap cockpit.
- Research, diligence, evidence graph, opportunity directory and provider data-quality workspaces.
- Local user dashboard prototype with learning points; no server-synchronized public account system is active.

Feature availability depends on provider health, network support and integration status. Read the User Guide for per-feature limitations.

## Networks and safety
- Base Sepolia (84532) is the primary test environment for supported testnet actions.
- Base Mainnet is read-only by policy; mainnet writes and deployments are disabled.
- Other chains are supported only where specific data adapters are integrated and validated.
- Qryntex is not a bank, exchange, broker, custodian, issuer, payment processor, investment adviser or auditor.
- Testnet assets have no intended monetary value.
- Never share seed phrases, private keys, passwords or authentication tokens.

## QRYN
QRYN is a Base Sepolia test-token code profile only. No deployed contract address, confirmed on-chain supply or mainnet token is established. No sale, listing, allocation, yield or appreciation promise is made.

## Architecture status
The web application is a React + TypeScript frontend. Public APIs, RPC endpoints and explorers provide data. Cloudflare Worker + D1 schemas and protected ingestion are prepared in code, but public backend provisioning/activation is pending. Public cloud profiles, synchronized points and persistent user accounts are not active.

## Local development
```sh
npm install
npm run dev
```
Smart-contract tests (Foundry):
```sh
forge test -vvv
```

Contact: qryntexbusiness@gmail.com.
