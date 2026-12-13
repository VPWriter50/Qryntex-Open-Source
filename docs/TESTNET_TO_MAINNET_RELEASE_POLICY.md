# Qryntex 2.0 — Testnet-to-Mainnet Release Policy

**Status:** Product and engineering policy  
**Applies to:** Qryntex web application, data services, wallet integrations, smart contracts, and supported blockchain workflows.

## 1. Product direction

Qryntex is being built as a DeFi-native Web3 intelligence and infrastructure project with a **multichain-native architecture, Base-first execution and a testnet-first validation path**. Base Sepolia is the only current write environment. Base Mainnet remains read-only; additional networks expand feature-by-feature after adapter and source validation. Testnet is a development and validation stage, not the product's permanent destination.

Qryntex is primarily an intelligence, research, analytics, evidence, and workflow product. The web application and its data services do not need to be deployed as smart contracts to a blockchain. A GitHub Pages or Cloudflare deployment is a web/infrastructure deployment; it is not a Base Mainnet deployment.

## 2. Network expansion and release stages\n\n- Base Sepolia (eip155:84532): current testnet execution network for explicitly supported workflows.\n- Base Mainnet (eip155:8453): read-only intelligence and selected inspection.\n- Ethereum, Arbitrum One, OP Mainnet and Polygon PoS: staged research/data expansion candidates, not blanket execution support.\n- Solana and other non-EVM networks: later-stage candidates requiring separate account, token and transaction adapters.\n\nA registry entry or wallet connection is not evidence that every feature is integrated. Each network-feature pair needs explicit validation.\n\n## 3. Release stages

### Stage A — Build and local validation
- Develop additive features without breaking existing Qryntex functionality.
- Use mocked data, local tests, and public read-only endpoints where practical.
- Keep credentials and private keys out of browser code, Git history, logs, and issues.
- Label simulated, stale, incomplete, and unverified data clearly.
- Keep blockchain writes, signing, swaps, approvals, and contract deployments disabled on mainnet. Testnet writes and deployments may be implemented when initiated and confirmed by the connected user wallet, with explicit testnet-only UI labels and chain-ID guards.

**Exit criteria:** CI passes; feature behavior and failure states are tested; data provenance and limitations are documented.

### Stage B — Testnet integration
- Use Base Sepolia (chain ID 84532) for supported wallet and contract interaction testing.
- Use faucet-funded test assets only; clearly label all balances, activity, and metrics as testnet.
- Test wallet connection, chain switching, contract deployment, native test transactions, ERC-20 transfers, approvals, DEX swaps, event indexing, and error handling in isolated testnet conditions where supported by available testnet contracts, faucet assets, and liquidity. Every write must be user-initiated and individually confirmed in the wallet.
- Provide a curated faucet directory linking to official network or ecosystem faucet pages. State clearly that faucet eligibility, quotas, waitlists, and token availability can change; never promise a successful claim.
- Use only free public RPCs, free developer tiers, open-source tooling, and faucet-funded test assets for this phase. Do not introduce paid APIs, hosting, databases, relayers, or wallet services.
- Never describe testnet balances, TVL, transactions, users, or activity as real economic adoption, revenue, liquidity, or production usage.
- Do not assume that a testnet contract or address is safe or production-ready.

**Exit criteria:** repeatable end-to-end testnet tests pass; chain IDs and addresses are validated; failure/recovery behavior is documented; no secrets are exposed; known limitations are visible.

### Stage C — Mainnet-readiness review
Review each feature independently. Mainnet readiness is not a blanket approval for every feature.

Required checks:
1. Correct chain IDs, RPC endpoints, contract addresses, and network configuration.
2. Security review of any contract, backend write path, authorization, and user-controlled input.
3. Data quality, source attribution, freshness, rate limits, and failure behavior.
4. Monitoring, abuse controls, operational recovery, and rollback/disable procedure.
5. Clear user disclosures, fees (if any), and irreversible-action warnings.
6. Legal/product review for any feature that could resemble brokerage, custody, exchange, investment advice, or regulated financial activity.
7. Explicit product-owner approval before enabling mainnet writes or deploying contracts.

**Exit criteria:** documented review completed for the specific feature; critical issues resolved; rollback and incident procedures available; explicit authorization recorded.

### Stage D — Controlled mainnet rollout
- Start with low-risk, read-only mainnet features where possible: public chain data, contract/event reads, wallet portfolio visibility, and verified network metadata.
- Release write-enabled features separately, behind explicit controls and feature flags.
- Use staged exposure and monitor errors, rate limits, and data correctness.
- Keep an immediate disable path for any failing integration.
- Do not migrate testnet state or imply testnet activity carries over to mainnet.

**Exit criteria:** production monitoring and support procedures are functioning; no unresolved critical issues; release owner approves broader availability.

## 3. Network and feature policy

| Area | Build / test stage | Mainnet policy |
|---|---|---|
| Web application | Local + GitHub Pages preview/production | Normal web deployment; not a chain deployment |
| Research, markets, dashboards, evidence graph | Public data + test fixtures | Can operate without a contract; publish source/freshness labels |
| Wallet connection | Base Sepolia first; read-only provider checks | Read-only mainnet visibility may be enabled after validation |
| Portfolio and balances | Testnet and public read endpoints | Read-only only by default; never request signing for display |
| Smart contracts | Local tests, then user-approved Base Sepolia deployments | Separate review and explicit approval before deployment |
| Transactions / approvals / swaps | User-initiated and wallet-confirmed on supported testnets only | Disabled unless separately reviewed and explicitly authorized |
| Indexing and cloud data | Testnet-labelled records and public sources | Separate network identifiers and provenance; never mix testnet with mainnet |
| Testnet incentives / campaigns | Clearly marked testnet activity | Never present as guaranteed rewards or real economic value |

## 4. Network separation and data integrity

- Store and query chain identity explicitly (at minimum, chain ID and network/environment).
- Never merge testnet and mainnet records into one unlabeled metric.
- Use canonical entity identifiers that include chain/network context where addresses may overlap.
- Preserve source URL, observed time, ingestion time, and verification status for material claims.
- Distinguish **source-reported**, **on-chain observed**, **derived**, **user-submitted**, and **unverified** information.
- A hash commitment proves only that a particular hash was committed; it does not prove that the underlying claim is true, complete, or authentic.
- Do not claim that a contract, protocol, project, or dataset is audited, safe, verified, or endorsed unless there is specific, attributable evidence supporting that exact claim.

## 5. Security defaults

Until the product owner explicitly changes this policy:
- No private keys, seed phrases, signing keys, or wallet secrets are collected or stored by Qryntex.
- No server-side wallet or transaction-signing capability.
- No automatic swaps, approvals, transfers, staking, bridging, or other asset movement. Testnet asset operations may only be initiated by the user and confirmed by their connected wallet.
- No mainnet transaction signing or asset movement in the testnet phase.
- No mainnet contract deployment.
- No production write endpoint exposed to unauthenticated clients.
- API credentials, if later required, remain server-side in platform secrets and are never embedded in frontend bundles.
- Testnet deployment does not grant permission for mainnet deployment.

## 6. Current implementation baseline

The existing Qryntex web application is published through GitHub Pages. That publication is separate from blockchain network deployment.

The Worker/D1 data infrastructure introduced in PR #10 is code in the repository; it is **not considered provisioned or production-running until a Cloudflare account owner creates the D1 database, applies migrations, deploys the Worker, configures the public API URL, and verifies live health and ingestion**.

The current wallet integration is read-only. The EvidenceAnchor contract source is not a deployed contract. These facts must remain accurately represented in product copy and release notes.

## 7. Release checklist

Before any testnet release:
- [ ] CI and build pass.
- [ ] Supported chain and environment are visible in the UI.
- [ ] Testnet-only data and balances are clearly labelled.
- [ ] No secrets are present in frontend assets or repository history.
- [ ] All enabled testnet writes are user-initiated, wallet-confirmed, chain-ID guarded, and visibly testnet-labelled.
- [ ] Mainnet write/signing paths remain disabled.
- [ ] Failure and unsupported-network states are tested.

Before any mainnet feature is enabled:
- [ ] Feature-specific readiness review is documented.
- [ ] Chain IDs, endpoints, addresses, and data provenance are checked.
- [ ] Security and operational risks are reviewed.
- [ ] User-facing disclosures and irreversible-action warnings are present where applicable.
- [ ] Monitoring, disable switch, and recovery procedure are tested.
- [ ] Product owner has explicitly approved that exact mainnet capability.

## 8. Guiding principle

**Build broadly. Validate safely on testnets. Launch read-only production intelligence first. Enable mainnet write capabilities only feature by feature, after review and explicit approval.**
