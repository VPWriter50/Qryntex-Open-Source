# Qryntex — The Intelligence Layer for Web3

Qryntex is a Base-first, evidence-led Web3 intelligence and developer workspace. It combines public market and protocol feeds with a Base Sepolia developer lab and a canonical evidence graph.

## Current build

- Live market, DeFi, stablecoin, RWA discovery and Base ecosystem intelligence from attributed public feeds.
- Base Sepolia read-only RPC tools: network diagnostics, address and contract inspection, block and transaction lookups, event logs and `eth_call`.
- Canonical intelligence graph with source-linked evidence and browser-local snapshot history.
- Optional persistent intelligence backend: Cloudflare Worker + D1 schema, six-hour public-feed capture, provenance-linked graph storage, read-only API and protected server-side ingestion (see [worker setup](worker/README.md)).
- First smart contract: `EvidenceAnchor`, a minimal registry for tamper-evident commitments to off-chain research records.
- Foundry CI tests and a Base Sepolia-only deployment script.
- Base Sepolia wallet authentication with server-issued nonces, EIP-191 signature recovery, replay protection and revocable D1-backed sessions (requires Worker/D1 activation).
- Browser wallet connection and user-approved testnet evidence submission.
- Read-only QRYN Base Sepolia deployment verification script and encrypted Foundry-keystore deployment workflow.
- Editorial directory for projects, funding, VCs, research, airdrops, unlocks, grants, events and sources.
- Owner-only admin/company console with server-verified access, full content CRUD, moderated submissions, company/social settings and audit history (requires Worker/D1 activation).

## Base development policy

All on-chain development starts on Base Sepolia (chain ID 84532). The deployment script refuses any other chain. Base mainnet (8453) is not part of the current deployment workflow and requires a separate reviewed release and explicit approval.

See [Base Sepolia build, wallet authentication and deployment verification guide](docs/BASE-SEPOLIA-BUILD.md).

See [Admin & Company Console activation](docs/ADMIN_COMPANY_CONSOLE.md) before attempting to use persistent admin features.

## Run locally

```sh
npm install
npm run dev
```

Run smart contract tests with Foundry:

```sh
forge test -vvv
```

## Trust boundaries

Qryntex is an intelligence and workflow product, not an exchange, custodian, issuer, broker, investment adviser or auditor. Provider-reported metrics are not independently verified facts. An evidence hash proves only that a commitment was recorded; it does not prove truth, authenticity, backing, safety or legal validity.

Never commit secrets or publish sensitive source material on-chain.


## Product transparency and token status

- [Platform overview, features and intended use cases](docs/PLATFORM_OVERVIEW.md)
- [Privacy policy](docs/PRIVACY_POLICY.md)
- [Terms, disclaimers and cautions](docs/TERMS_AND_CAUTIONS.md)
- [QRYN token utility and tokenomics proposal](docs/QRYN_TOKENOMICS_PROPOSAL.md)
- [Testnet-to-mainnet release policy](docs/TESTNET_TO_MAINNET_RELEASE_POLICY.md)

The in-app Platform, privacy & cautions and QRYN token utility pages explain current capabilities and conditional roadmap items. QRYN remains a Base Sepolia test-token profile only; no mainnet token launch, allocation, sale or listing is approved or promised.
