# QRYN Utility & Tokenomics — Working Design (13 December 2026)

## Status

**QRYN is a Base Sepolia test-token code profile, not a launched token or investment product.**

- Name: Qryntex Test Token
- Symbol: QRYN
- Decimals: 18
- Initial test supply in contract source: 1,000,000
- Maximum test supply in contract source: 10,000,000
- Intended development network: Base Sepolia (chain ID 84532)
- Mainnet token: not deployed, not authorized and not specified
- Confirmed contract address / circulating supply / holders / market / liquidity / price: none recorded in this release

The ERC-20 test contract, Base Sepolia-only deployment guard, encrypted-keystore deployment scripts and read-only verification script are present in the repository. This is code-level readiness only; it is not evidence of a deployed contract. No contract deployment transaction has been sent by this release. Deployment, source verification, role testing and receipt reconciliation must be completed before Qryntex describes QRYN as live on Base Sepolia.

## Product and business model

Qryntex is building the intelligence and workflow layer for Web3, with Base-first execution and multi-chain research coverage. Current product capabilities include:

- Global market, asset, protocol and chain intelligence from public data providers.
- Base ecosystem and DeFi discovery, with mainnet metrics kept distinct from testnet engineering activity.
- Stablecoin value-chain research covering reserves, issuer, distribution, applications, users and network value capture.
- A primary-source issuer/reserve evidence registry for Circle, Tether, Paxos and Ethena, with issuer disclosures clearly distinguished from independent verification.
- Project, fundraising, RWA and opportunity discovery.
- Canonical entity, evidence and provenance graph foundations.
- Base Sepolia wallet connection, faucet directory, user-confirmed test ETH transfers, ERC-20 test-token operations, read-only contract calls, event/block/transaction inspection and execution receipt UI.
- Wallet-first sign-in implementation using Base Sepolia EIP-191 message verification, one-time nonces and revocable D1-backed sessions (Worker/D1 activation still pending).
- A read-only QRYN contract verification script for Base Sepolia bytecode, metadata, cap, supply and owner checks; deployment scripts use a local encrypted Foundry keystore rather than raw private-key environment variables.

Potential business revenue lines, none currently claimed as active or generating revenue:

1. Research workspaces: team collaboration, saved diligence, monitoring, alerts and exports.
2. Data and API services: normalized entities, evidence records, historical datasets and event pipelines.
3. Institutional intelligence: issuer monitoring, custom coverage, data-quality controls and research reporting.
4. Developer services: integration support, contract intelligence and workflow automation.
5. Commissioned research and data curation with explicit scope and no implied audit assurance.

The current build remains zero-cost and uses public/free data endpoints where available. No paid API dependency, paid subscription or customer revenue is claimed.

## Value-capture principles

- Product revenue, if earned, belongs to the operating business under its eventual legal and commercial structure; QRYN does not represent equity, ownership or a claim on company revenue.
- A future token, if legally and technically justified, may be considered for optional prepaid usage or access credits for selected high-volume product features.
- Public core intelligence, essential safety information and basic user controls should not require token ownership.
- Token utility must follow a working product, measurable recurring demand, transparent cost basis, user research and legal review.
- Any token-based pricing must disclose alternatives, redemption scope, expiration, transferability, fees, operational dependencies and consumer risks before activation.

## Potential future utility (not active)

- Optional metering for higher-volume API calls, data exports and historical datasets.
- Evidence packaging, timestamped snapshots and hash-commitment workflows. A hash proves a commitment, not the truth of a claim.
- Team workspace usage, scheduled monitoring, alert rules and collaborative diligence.
- Developer APIs, event subscriptions and contract-intelligence automation.
- Contributor recognition only after anti-spam, eligibility, tax and legal controls are designed.

These are hypotheses, not enabled functions or commitments.

## Explicit exclusions

No allocation percentages, team/treasury/community split, vesting, sale, presale, listing, liquidity arrangement, staking APR, lending yield, dividends, revenue share, buyback, guaranteed discount, passive income, redemption right or price-appreciation promise is defined. No QRYN fundraising or distribution is authorized. No mainnet token contract is authorized.

## Base testnet release gates

1. Deploy only to Base Sepolia with a confirmed transaction and chain ID.
2. Verify deployed bytecode and published source; record the address, deployment transaction, compiler settings and contract permissions.
3. Test initial supply, cap enforcement, mint/burn controls, transfer/approve behavior, ownership and event emission.
4. Test wallet changes, wrong-chain handling, rejected prompts, reverted transactions and receipt reconciliation.
5. Complete independent smart-contract security review before any mainnet consideration.
6. Complete jurisdiction-specific legal, tax, regulatory, privacy and consumer review.
7. Publish final token design and receive separate explicit owner approval before any mainnet deployment or distribution.

Testnet activity has no intended monetary value and must never be presented as real adoption, TVL, liquidity, revenue or commercial traction.
