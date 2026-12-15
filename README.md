# Qryntex Web3 — Intelligence for the Onchain Economy

Qryntex Web3 is a DeFi-native intelligence and infrastructure project with multichain-native architecture and Base-first execution. It connects on-chain research, wallet-permission visibility, testnet DeFi workflows, business operations, developer utilities and evidence-led data.

**Product promise:** One place to discover, manage, use, build, monitor and verify your on-chain world.

**Operating model:** DeFi-native intelligence and execution · Business Infrastructure · Trade & Settlement · Research & Capital · Wallet & Security · Developer and Evidence tools.

## Project identity and product strategy
- [Qryntex project identity, vision and operating profile](docs/COMPANY_PROJECT_PROFILE.md)
- Multichain-native architecture; Base Sepolia (eip155:84532) is the only current write environment. Base Mainnet is read-only; additional networks expand by validated adapter and feature.
- Qryntex is an early-stage project/product brand; this repository does not represent a verified incorporated legal entity.


## Smart Account and decentralized financial super-app
- [Qryntex Smart Account & Financial Super-App Architecture](docs/QRYNTEX_SMART_ACCOUNT_AND_FINANCIAL_SUPERAPP.md)
- [Global On-Chain Financial Platform Master Roadmap](docs/GLOBAL_ONCHAIN_FINANCIAL_PLATFORM_ROADMAP.md)
- Product direction: one self-custodied Smart Account across Payments, Business, Markets, Identity & Trust, Intelligence and Community. The long-term ambition covers payment, global work, FX, crypto-to-fiat and neobank-style workflows, with on-chain primitives and licensed partners where required.
- The current Smart Account overview is an account-centre experience showing only Base Sepolia and Base Mainnet native ETH reads. Multi-currency fiat balances, cards, bank rails, live off-ramp, passkeys, gas sponsorship and smart-account recovery are not claimed as implemented.

## Start here
- [Complete User Guide](docs/USER_GUIDE.md)
- [Six-Division Testnet Product](docs/INTEGRATED_20_PRODUCT_SUITE.md)
- [Feature Catalogue](docs/FEATURE_CATALOGUE.md)
- [Real-World Business Use Cases](docs/REAL-WORLD-BUSINESS-USE-CASES.md)
- [DealFlow, Business Passport & GrantFlow product specification](docs/DEALFLOW-BUSINESS-PASSPORT-GRANTFLOW.md)
- [Testnet Business Pilot campaign rules](docs/TESTNET-BUSINESS-PILOT-CAMPAIGN.md)
- [Public-facing testnet campaign guide](docs/TESTNET-CAMPAIGN-GUIDE.md)
- [On-chain Business & DeFi Infrastructure Roadmap](docs/ONCHAIN_BUSINESS_INFRASTRUCTURE_ROADMAP.md)
- [Complete Testnet Product Blueprint](docs/QRYNTEX_TESTNET_PRODUCT_BLUEPRINT.md)
- [Testnet Pilot Launch Runbook](docs/TESTNET-PILOT-LAUNCH-RUNBOOK.md)
- [IPFS Testnet Publication Runbook](docs/IPFS-TESTNET-PUBLICATION.md)
- [Decentralised Hosting Plan](docs/DECENTRALIZED-HOSTING.md)
- [Manually gated IPFS publication workflow](.github/workflows/ipfs-publish.yml)
- [Use Cases](docs/FINANCIAL-USE-CASES.md)
- [Business Model](docs/COMMERCIAL-ENGINE.md)
- [30-module roadmap](docs/ECOSYSTEM_MODULES_ROADMAP.md)
- [Platform Overview](docs/PLATFORM_OVERVIEW.md)
- [Admin Console Activation Runbook](docs/ADMIN_COMPANY_CONSOLE.md)
- [Admin Feature Control Matrix](docs/ADMIN_FEATURE_CONTROL_MATRIX.md)
- [Guarded Worker Deployment Workflow](.github/workflows/worker-deploy.yml)
- [FAQ](docs/FAQ.md)
- [Privacy Policy](docs/PRIVACY_POLICY.md)
- [Terms, disclaimers and cautions](docs/TERMS_AND_CAUTIONS.md)
- [QRYN utility and tokenomics proposal](docs/QRYN_TOKENOMICS_PROPOSAL.md)
- [QRYN Testnet Points policy](docs/USER_POINTS_POLICY.md)
- [Testnet product and activity-points architecture](docs/TESTNET-PRODUCT-ACTIVITY-POINTS-ARCHITECTURE.md)
- [Testnet-to-mainnet release policy](docs/TESTNET_TO_MAINNET_RELEASE_POLICY.md)

## Regulatory Intelligence (global testnet workspace)
- Feature-entry legal checkpoints use the same 14 jurisdiction profiles; users select a jurisdiction and see relevant activity areas, starting legal frameworks and authorities. These are issue-spotting prompts, not legal clearance.
- Integrated Regulatory Intelligence workspace for 14 jurisdictions: India, EU, UK, US, Singapore, UAE, Canada, Australia, Japan, Hong Kong, Switzerland, South Korea, Brazil and South Africa.
- Country profiles, public regulator/legislation starting portals, Qryntex activity-perimeter checklist, local counsel questions, local-only research notes and JSON export.
- Research seed dataset only: sources require manual verification; no legal clearance, automated legal feed, licence determination or production compliance certification is claimed.
- Zero-cost-first implementation: existing React app, browser storage and user-initiated export; no paid legal API or new hosted service.

## Current product
- Global wallet connection, partial read-only Base Mainnet/Base Sepolia native ETH and transaction-count snapshot, and automatic recent Base Sepolia transaction/ERC-20-transfer activity via Blockscout when a wallet is connected on chain ID 84532.
- Manual ERC-20 token/spender allowance inspection; revocation is Base Sepolia-only and wallet-confirmed.
- Uniswap V3 swap cockpit for Base Sepolia ERC-20 exact-input test swaps, with QuoterV2 quote, pool checks, exact allowance, simulation and wallet-confirmed execution.
- Settlement Infrastructure pilot: fixed-token Base Sepolia milestone escrow with exact approvals, buyer-authorized release/refund, on-chain state inspection and a Base Sepolia-only deploy script. Experimental and not for real funds; no deployment is claimed.
- Business Infrastructure workspace: local-first Work, Trade, RFQ/quotation, purchase-order, return/refund, invoice, expense, treasury, evidence and credit-simulation workflows. Workspace backup supports validated JSON export/import and merge. Only the separate milestone escrow has an on-chain code path; end-to-end use requires a deployed and verified contract; other business workflows are local-first browser records and are not connected to production counterparties or systems.
- Read-only Uniswap V3 liquidity position NFT inspection on Base Mainnet and Base Sepolia (manual position ID).
- Aave V3 position inspection and Base Sepolia lending lab.
- Markets, protocols, networks, stablecoin, RWA, projects, capital and opportunities intelligence.
- Token/contract test studio, on-chain activity, test-token distribution inspection, preliminary verification, research, diligence, evidence graph, data quality and developer utilities.
- Local dashboard checklist and watchlists. QRYN Testnet Points issuance is not active; no public cloud accounts or synchronized points are claimed.

Availability depends on provider health, network, contract support, test assets and liquidity. The User Guide and Feature Catalogue state the exact limitations. The Uniswap swap has not been independently end-to-end validated for every wallet/token/pool combination.

## Network and safety policy
- Base Sepolia (84532) is the primary test environment for supported writes. All writes require explicit wallet confirmation.
- Base Mainnet (8453) is read-only. Mainnet swaps, lending, borrowing, staking, bridges, token issuance and other writes are disabled.
- Other EVM networks are research/read-only only where a specific adapter is integrated and validated.
- Testnet assets have no intended monetary value and are not adoption, TVL, revenue or liquidity.
- Never share seed phrases, private keys, passwords or authentication tokens.
- Qryntex is not a bank, exchange, broker, custodian, issuer, payment processor, investment adviser or auditor.

## QRYN
QRYN is a Base Sepolia test-token code profile only: 18 decimals, 1,000,000 initial test supply and 10,000,000 maximum test supply. No deployed contract address or confirmed on-chain supply is established. No mainnet token, sale, allocation, listing, liquidity, yield, buyback, revenue-share or appreciation promise is approved.

## Admin and backend status
The existing Cloudflare Worker is live and its health endpoint has reported D1 connected. The deployed Worker does not yet expose the business product feature-control endpoint. The actual existing Worker-to-D1 binding and remote migration history still need verification; reuse the existing Qryntex database and do not create a duplicate. The guarded Worker workflow now verifies the configured D1 UUID against the existing `qryntex-intelligence` database, exports and encrypts a pre-migration backup, and requires explicit deployment/backup confirmations. The owner control plane remains unavailable until the Worker upgrade and required migrations are deployed. Follow [the activation runbook](docs/ADMIN_COMPANY_CONSOLE.md). Do not share secrets or private keys.

## Architecture and development
GitHub is the engineering control plane. The latest merged testnet build is verified on GitHub Pages at https://vpwriter50.github.io/Qryntex-Open-Source/. The existing Cloudflare Pages URL https://qryntex.pages.dev still served the previous UI after the latest merge and needs dashboard verification before it is used as the current pilot URL. The repository contains a Cloudflare Worker implementation, but the documented public endpoint returned a placeholder page during the 2026-12-14 check; the actual Worker and D1 deployment status remain unverified. Base Sepolia (84532) is the only supported write network. IPFS publication is optional and separately gated. See [Decentralised Hosting Plan](docs/DECENTRALIZED-HOSTING.md).

```sh
npm install
npm run dev
```

Foundry tests:
```sh
forge test -vvv
```

Contact: qryntexbusiness@gmail.com.

## Multichain vision and expansion
Qryntex is multichain-native by architecture and Base-first by initial execution. Base Sepolia (CAIP-2 `eip155:84532`) remains the only transaction-write environment for the current pilot. Base Mainnet is read-only; Ethereum, Arbitrum One, OP Mainnet and Polygon PoS are staged research/read-data expansion candidates, not claims of complete integration. Additional EVM networks and later non-EVM ecosystems such as Solana will be added through dedicated adapters after source, reliability, security and cost validation. See [Multichain Architecture](docs/MULTICHAIN-ARCHITECTURE.md).
