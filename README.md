# Qryntex — Your Web3 Command Centre

Qryntex 2.0 is a DeFi-native Web3 intelligence and infrastructure project with multichain-native architecture and Base-first execution. It connects on-chain research, wallet-permission visibility, testnet DeFi workflows, business operations, developer utilities and evidence-led data.

**Product promise:** One place to discover, manage, use, build, monitor and verify your on-chain world.

**Five operating suites:** Trade & Earn · Launchpad · Alpha & Data · Rewards & Quests · Identity & DAO.

## Project identity and product strategy
- [Qryntex project identity, vision and operating profile](docs/COMPANY_PROJECT_PROFILE.md)
- Multichain-native architecture; Base Sepolia (eip155:84532) is the only current write environment. Base Mainnet is read-only; additional networks expand by validated adapter and feature.
- Qryntex is an early-stage project/product brand; this repository does not represent a verified incorporated legal entity.

## Start here
- [Complete User Guide](docs/USER_GUIDE.md)
- [Feature Catalogue](docs/FEATURE_CATALOGUE.md)
- [On-chain Business & DeFi Infrastructure Roadmap](docs/ONCHAIN_BUSINESS_INFRASTRUCTURE_ROADMAP.md)
- [Complete Testnet Product Blueprint](docs/QRYNTEX_TESTNET_PRODUCT_BLUEPRINT.md)
- [Testnet Pilot Launch Runbook](docs/TESTNET-PILOT-LAUNCH-RUNBOOK.md)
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
- [User points policy](docs/USER_POINTS_POLICY.md)
- [Testnet-to-mainnet release policy](docs/TESTNET_TO_MAINNET_RELEASE_POLICY.md)

## Regulatory Intelligence (global testnet workspace)
- Integrated Regulatory Intelligence workspace for 14 jurisdictions: India, EU, UK, US, Singapore, UAE, Canada, Australia, Japan, Hong Kong, Switzerland, South Korea, Brazil and South Africa.
- Country profiles, public regulator/legislation starting portals, Qryntex activity-perimeter checklist, local counsel questions, local-only research notes and JSON export.
- Research seed dataset only: sources require manual verification; no legal clearance, automated legal feed, licence determination or production compliance certification is claimed.
- Zero-cost-first implementation: existing React app, browser storage and user-initiated export; no paid legal API or new hosted service.

## Current product
- Global wallet connection and partial read-only Base Mainnet/Base Sepolia native ETH and transaction-count snapshot.
- Manual ERC-20 token/spender allowance inspection; revocation is Base Sepolia-only and wallet-confirmed.
- Uniswap V3 swap cockpit for Base Sepolia ERC-20 exact-input test swaps, with QuoterV2 quote, pool checks, exact allowance, simulation and wallet-confirmed execution.
- Settlement Infrastructure pilot: fixed-token Base Sepolia milestone escrow with exact approvals, buyer-authorized release/refund, on-chain state inspection and a Base Sepolia-only deploy script. Experimental and not for real funds; no deployment is claimed.
- Business Infrastructure workspace: local-first Work, Trade, RFQ/quotation, purchase-order, return/refund, invoice, expense, treasury, evidence and credit-simulation workflows. Only the separate milestone escrow is on-chain; the other business workflows are local prototypes or simulations.
- Read-only Uniswap V3 liquidity position NFT inspection on Base Mainnet and Base Sepolia (manual position ID).
- Aave V3 position inspection and Base Sepolia lending lab.
- Markets, protocols, networks, stablecoin, RWA, projects, capital and opportunities intelligence.
- Token/contract test studio, on-chain activity, test-token distribution inspection, preliminary verification, research, diligence, evidence graph, data quality and developer utilities.
- Local dashboard/watchlists/learning points. No public cloud accounts or synchronized points.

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
The owner-only Admin Console UI and Worker authentication/content routes are implemented in code. The dedicated Cloudflare Worker/D1 resources are not provisioned/deployed, migrations 0001–0004 are not applied remotely and the GitHub Actions variable `QRYNTEX_API_URL` is not configured. Admin login and persistence are therefore unavailable. Follow [the activation runbook](docs/ADMIN_COMPANY_CONSOLE.md). Do not share secrets or private keys.

## Architecture and development
React + TypeScript frontend; public API/RPC/explorer adapters; browser wallet provider; Base Sepolia-only write guards; optional Cloudflare Worker + D1 backend (not activated). The current build prioritizes free public data endpoints and free-tier infrastructure.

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
