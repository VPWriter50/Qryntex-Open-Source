# Qryntex Web3 — Intelligence for the Onchain Economy

Qryntex Web3 is a DeFi-native intelligence and infrastructure project with multichain-native architecture and Base-first execution. It connects on-chain research, wallet-permission visibility, testnet DeFi workflows, business operations, developer utilities and evidence-led data.

**TESTNET — NON-COMMERCIAL PLATFORM**

Qryntex is currently an experimental testnet platform provided for research, education, testing, user attraction and community evaluation. It is not a commercial product, does not represent a production or mainnet service, and its data, features, integrations, and outputs may be incomplete, delayed, or inaccurate. Use it at your own discretion. Commercial services and mainnet functionality, if introduced, will be announced.

**Product promise:** One place to discover, manage, use, build, monitor and verify your on-chain world.

**Operating model:** DeFi-native intelligence and execution · Business Infrastructure · Trade & Settlement · Research & Capital · Wallet & Security · Developer and Evidence tools.

## Project identity and product strategy
- [Qryntex project identity, vision and operating profile](docs/COMPANY_PROJECT_PROFILE.md)
- Multichain-native architecture; Base Sepolia (eip155:84532) is the only current write environment. Base Mainnet is read-only; additional networks expand by validated adapter and feature.
- Qryntex is an early-stage project/product brand; this repository does not represent a verified incorporated legal entity.

## Start here
- [Complete User Guide](docs/USER_GUIDE.md)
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
- [User points policy](docs/USER_POINTS_POLICY.md)
- [Testnet-to-mainnet release policy](docs/TESTNET_TO_MAINNET_RELEASE_POLICY.md)

## Regulatory Intelligence (global testnet workspace)
- Feature-entry legal checkpoints use the same 14 jurisdiction profiles; users select a jurisdiction and see relevant activity areas, starting legal frameworks and authorities. These are issue-spotting prompts, not legal clearance.
- Integrated Regulatory Intelligence workspace for 14 jurisdictions: India, EU, UK, US, Singapore, UAE, Canada, Australia, Japan, Hong Kong, Switzerland, South Korea, Brazil and South Africa.
- Country profiles, public regulator/legislation starting portals, Qryntex activity-perimeter checklist, local counsel questions, local-only research notes and JSON export.
- Research seed dataset only: sources require manual verification; no legal clearance, automated legal feed, licence determination or production compliance certification is claimed.
-

## Current product
- Global wallet connection and partial read-only Base Mainnet/Base Sepolia native ETH and transaction-count snapshot.
- Manual ERC-20 token/spender allowance inspection; revocation is Base Sepolia-only and wallet-confirmed.
- Uniswap V3 swap cockpit for Base Sepolia ERC-20 exact-input test swaps, with QuoterV2 quote, pool checks, exact allowance, simulation and wallet-confirmed execution.
- Settlement Infrastructure pilot: fixed-token Base Sepolia milestone escrow with exact approvals, buyer-authorized release/refund, on-chain state inspection and a Base Sepolia-only deploy script. Experimental and not for real funds; no deployment is claimed.
- Business Infrastructure workspace: local-first Work, Trade, RFQ/quotation, purchase-order, return/refund, invoice, expense, treasury, evidence and credit-simulation workflows. Workspace backup supports validated JSON export/import and merge. Only the separate milestone escrow is on-chain; the other business workflows are local prototypes or simulations.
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
QRYN is a Base Sepolia test-token code profile only: 18 decimals, 1,000,000 initial test supply and 10,000,000 maximum test supply. No deployed contract address or confirmed on-chain supply is established. Any mainnet token or distribution decision will be evaluated against testnet results and separate product, security, legal and operational reviews. Any decision will be announced through official Qryntex channels.

## Admin and backend status
The existing Cloudflare Worker is live and its health endpoint has reported D1 connected. The deployed Worker does not yet expose the business product feature-control endpoint. The actual existing Worker-to-D1 binding and remote migration history still need verification; reuse the existing Qryntex database and do not create a duplicate. The guarded Worker workflow now verifies the configured D1 UUID against the existing `qryntex-intelligence` database, exports and encrypts a pre-migration backup, and requires explicit deployment/backup confirmations. The owner control plane remains unavailable until the Worker upgrade and required migrations are deployed. Follow [the activation runbook](docs/ADMIN_COMPANY_CONSOLE.md). Do not share secrets or private keys.

## Architecture and development
GitHub is the master engineering control plane; GitHub Pages remains the current preview/fallback; React is the application layer; the existing Cloudflare Worker and data infrastructure provide the API; Base Sepolia is the selected testnet execution layer. An optional IPFS-hosted static frontend preview is being evaluated separately from the existing website and API. The existing Pinata publisher remains dormant and manually gated. No production hosting switch or IPFS publication has occurred. The API is not hosted on IPFS, and Base Sepolia does not host the website. See [Decentralised Hosting Plan](docs/DECENTRALIZED-HOSTING.md).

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
