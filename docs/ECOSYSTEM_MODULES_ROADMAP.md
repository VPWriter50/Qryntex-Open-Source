# Qryntex Web3 Operating Platform — 30-Module Ecosystem Roadmap

**Product promise:** Qryntex is a Web3 operating platform — one place where users discover, manage, use, build, monitor and verify their on-chain world.

This roadmap turns the 30-module research list into a staged product architecture. The five suites are navigation and information architecture, not a claim that all 30 modules are already implemented.


## Current implementation snapshot — 13 December 2026

The five-suite navigation is live in the application. Implemented workflows include global wallet connection; partial Base Mainnet/Base Sepolia native ETH and nonce snapshot; manual ERC-20 allowance inspection with Base Sepolia-only revoke; Base Sepolia Uniswap V3 ERC-20 swap cockpit; read-only Uniswap V3 liquidity-position NFT inspection on Base and Base Sepolia; Aave position inspection and Base Sepolia lending lab; project/market/stablecoin/RWA intelligence; test-token/contract tooling; activity and token distribution inspection; evidence, diligence and developer workspaces.

**Do not overstate readiness:** the portfolio is not a full ERC-20/NFT aggregation product; the Uniswap swap requires an existing pool, liquidity and test assets and is not independently end-to-end validated for every token/pool; Aave lab writes are testnet-only; no mainnet DeFi writes are enabled. Worker/D1-backed public accounts, content persistence and admin authentication remain unavailable until cloud activation. No QRYN deployment, sale or mainnet token is confirmed.

## Five operating suites

| Suite | User job | Modules |
|---|---|---|
| **Trade & Earn** | Move assets, manage positions and permissions, interact with DeFi | 2, 4, 13, 14, 15 |
| **Launchpad** | Create, launch, distribute and manage on-chain projects | 3, 11, 12, 20, 23, 25, 29 |
| **Alpha & Data** | Discover, research, monitor and evaluate markets and communities | 6, 10, 21, 22, 30 |
| **Rewards & Quests** | Learn, contribute, complete tasks and receive transparent compensation | 8, 16, 24, 26, 28 |
| **Identity & DAO** | Establish identity, access, governance and collective control | 1, 5, 7, 17, 18, 19, 27 |

Home remains a pinned entry point. The five suites are the primary navigation; individual tools appear inside their relevant suite rather than creating 30 top-level menu items.

## The 30 modules

Readiness labels:
- **Foundation** — related Qryntex capabilities already exist, but the exact module below may still be partial.
- **Planned** — not represented as a live product capability.
- **Deferred / gated** — do not build or market until legal, economic, security and operational gates are satisfied.

| # | Module | Suite | Product outcome | Readiness and key gate |
|---:|---|---|---|---|
| 1 | Native ecosystem token | Identity & DAO | A protocol utility asset for clearly defined access, governance or fees | **Deferred / gated.** QRYN is currently a test-token code profile, not a deployed or sale-ready token. No token utility, supply, allocation, price or reward promise is active. |
| 2 | Decentralized token swap | Trade & Earn | Quote, compare, simulate and execute swaps through supported DEX liquidity | **Implemented in code · testnet-only.** A Uniswap V3 Base Sepolia cockpit quotes with QuoterV2, checks the official router/pool, requests exact ERC-20 approval, simulates and submits wallet-confirmed swaps. Live liquidity and real-wallet end-to-end validation remain pending; no mainnet swap path. |
| 3 | IDO launchpad | Launchpad | Project application, due diligence, allocation, sale and claim lifecycle | **Deferred / gated.** Token-sale, issuer, consumer-protection, KYC/AML, sanctions and jurisdictional requirements must be assessed before handling sales or allocations. |
| 4 | Single-sided yield staking | Trade & Earn | Stake/unstake positions with transparent reward accounting | **Deferred / gated.** No promised APY or daily yield. Treasury-funded rewards require sustainable funding, audited contracts, risk disclosure and legal review. |
| 5 | Tiered VIP membership passes | Identity & DAO | Bronze/Silver/Gold access credentials with clear, enforceable benefits | **Planned.** Prefer transparent non-financial access rights. No implied investment value, guaranteed discounts or token burn until token policy is approved. |
| 6 | Token-gated research hub | Alpha & Data | Wallet-gated research, analyst notes and member workspaces | **Foundation / planned extension.** Public research exists; gated access is not active. Access control must be server-verified, not just hidden in the browser. |
| 7 | On-chain community governance | Identity & DAO | Proposal creation, transparent voting, quorum and execution records | **Planned.** Start with non-binding signalling and transparent rules; binding treasury or launch approvals require legal and security controls. |
| 8 | Testnet quests and learning | Rewards & Quests | Guided tasks, testnet proofs, learning progress and anti-sybil controls | **Foundation / planned extension.** Local learning points are self-attested and non-transferable. They are not QRYN, an airdrop promise or convertible rewards. |
| 9 | Automated revenue and fee splitter | Identity & DAO | Transparent, rules-based distribution of legitimate platform revenue | **Deferred / gated.** No buybacks or founder/staking allocations until revenue ownership, tax, governance, treasury and regulatory treatment are reviewed. |
| 10 | Live market and multi-chain dashboard | Alpha & Data | Market, protocol, network and token views with provenance and freshness | **Foundation.** Existing provider-fed intelligence is partial and rate-limited; it is not a complete exchange or chain indexer. |
| 11 | Liquidity and team-token locker | Launchpad | Time-locked LP/team assets with verifiable unlock schedules | **Planned.** Use independently verified lock contracts, clear beneficiary and unlock data, and no false “safe project” implication. |
| 12 | Automated token vesting portal | Launchpad | Vesting schedules, cliff/linear unlocks and claimable balances | **Planned.** Use established audited primitives and exact schedule disclosure; testnet first. |
| 13 | Cross-chain token bridge | Trade & Earn | Route discovery, fee/time comparison and eventually bridge execution | **Deferred / gated.** Bridge risk is material. Begin with read-only route comparison and risk disclosures; execution only after provider and contract reviews. |
| 14 | NFT staking and yield boosters | Trade & Earn | Stake membership NFTs or collectibles for defined access/utility | **Deferred / gated.** No APY multiplier or yield promise until rewards, contract security and legal posture are approved. |
| 15 | Decentralized OTC and P2P marketplace | Trade & Earn | Peer-to-peer listings, escrow and settlement for permitted digital goods | **Deferred / gated.** Secondary sales of allocations/securities and escrow create significant regulatory, fraud and dispute exposure. |
| 16 | On-chain referral and affiliate engine | Rewards & Quests | Verifiable referral attribution and transparent rewards | **Planned.** No rewards for wash activity, fake traders or volume. Anti-sybil, abuse, privacy and financial-promotion controls required. |
| 17 | Gasless onboarding and smart wallets | Identity & DAO | Smart accounts, session permissions and sponsored testnet transactions | **Foundation / planned extension.** Injected-wallet connection and wallet authentication code exist; account abstraction/paymaster sponsorship is not active. |
| 18 | On-chain reputation and soulbound badges | Identity & DAO | Attestations for verifiable contributions, skills and participation | **Planned.** EAS is a candidate. Badges must disclose issuer, evidence and revocation rules; never imply regulated identity verification without it. |
| 19 | Multi-signature community treasury | Identity & DAO | Multi-party treasury custody and transparent proposal/execution trail | **Planned.** Safe is a candidate. No treasury or buyback funds should be accepted before governance, signers, recovery and legal controls are established. |
| 20 | No-code token minter for creators | Launchpad | Guarded token creation with templates, previews and verified metadata | **Planned.** Permissionless minting has scam and impersonation risks. Show owner, supply controls, verified source and risk warnings; testnet first. |
| 21 | Web3 social feed and token-gated chat | Alpha & Data | Project updates, analyst/community discussions and gated spaces | **Planned.** Moderation, reporting, anti-spam, privacy and content provenance are prerequisites. No paid alpha or investment signals implied. |
| 22 | On-chain prediction and polling markets | Alpha & Data | Community forecasting and transparent poll outcomes | **Deferred / gated.** Real-money or token-staked prediction markets may trigger gambling/derivatives rules. Start with free, non-financial polls only after policy review. |
| 23 | Automated airdrop and mass-payout dispenser | Launchpad | Merkle claims, recipient validation and auditable batch distributions | **Planned.** No QRYN airdrop commitment. Require proof review, recipient limits, anti-sybil, sanctions screening and wallet confirmation. |
| 24 | Web3 bounty and freelance task board | Rewards & Quests | Task briefs, milestones, proof review and direct contributor payouts | **Planned.** Clear scope, dispute handling, tax and payment responsibilities. No fake XP or token-denominated earnings. |
| 25 | Decentralized crowdfunding and grants vault | Launchpad | Project funding rounds, milestone evidence and transparent fund release | **Deferred / gated.** Crowdfunding, custody, fundraising and investor-protection requirements must be reviewed before accepting funds. |
| 26 | On-chain subscriptions and recurring billing | Rewards & Quests | Permissioned recurring payments and stream-based subscriptions | **Planned.** User-controlled cancellation, allowance limits, refund terms and payment compliance are required. |
| 27 | Custom Web3 domain and username service | Identity & DAO | Wallet-linked human-readable identity and profile handles | **Planned.** Namespace availability, trademark conflicts, squatting, renewal and recovery policy must be solved first. |
| 28 | Crypto payroll and contributor streaming | Rewards & Quests | Contributor invoices, scheduled payments and streaming | **Deferred / gated.** Payroll, employment classification, tax, sanctions and payment-services obligations require jurisdictional review. |
| 29 | No-code NFT collection launchpad | Launchpad | Creator collection minting, metadata review and distribution | **Planned.** Creator rights, metadata permanence, royalties and scam/impersonation prevention required. |
| 30 | On-chain analytics and holder leaderboard | Alpha & Data | Transparent holder, treasury, staking and protocol activity analytics | **Foundation / planned extension.** Current analytics are partial; holder ranking must use explicit chain, token and block scope and avoid misleading concentration claims. |

## Build order

### Phase 0 — Operating foundation
- Wallet connect visible across the app; wallet state and network always visible.
- Owner-only admin authentication through a server-verified wallet signature and allowlist.
- Clear account/session, permissions and network boundaries.
- Five-suite navigation, consistent action patterns, empty states and evidence/source labels.
- Keep Worker/D1 deployment and wallet-auth activation as explicit infrastructure prerequisites.

### Phase 1 — Core on-chain utility
- DEX quote and route comparison; slippage, price impact, gas and route simulation.
- Testnet swap execution with explicit transaction review and receipt tracking.
- Broader wallet asset and transaction coverage with source completeness labels.
- Approval discovery and permission revocation with exact contract and chain context.
- Aave and other verified DeFi position views; no fabricated portfolio totals.

### Phase 2 — Liquidity and builder operations
- Liquidity pool discovery and position tracking.
- Testnet vesting, token locker and creator token tools.
- Project profiles, evidence-backed diligence and launch readiness workflows.
- Contract verification and risk disclosure.

### Phase 3 — Community and contribution
- Non-binding governance, proposal discussion and reputation attestations.
- Testnet learning quests with verifiable, non-monetary completion records.
- Bounties and contributor workflows before token rewards.
- Research workspaces with server-enforced membership.

### Phase 4 — Token and regulated financial modules
Only after product-market validation, legal review in target jurisdictions, independent contract audits, operational controls and transparent token economics:
- Native token and any token-gated memberships.
- Staking, IDO/sales, crowdfunding, fee sharing, buybacks and token rewards.
- OTC, prediction markets, payroll and recurring financial flows.
- Cross-chain bridge execution and treasury integrations.

## Native-token policy

The supplied table is a research hypothesis, not an approved token design. The platform must not claim that QRYN powers any module until the token is deployed, verified, legally reviewed and the relevant utility is actually live.

1. **No premature token launch.** QRYN has no confirmed deployed contract address or live mainnet supply.
2. **No promised airdrop.** Existing local learning points remain non-transferable and non-redeemable; they cannot be described as convertible into QRYN.
3. **No guaranteed yield.** APY, daily rewards, staking multipliers or treasury-funded returns must not be promised.
4. **No automatic buyback or revenue split.** Any fee allocation requires documented revenue, governance, tax and legal review.
5. **No token as a prerequisite for basic safety.** Wallet security, transaction simulation and core self-custody controls must remain accessible.
6. **No fake economics.** Never fabricate supply, liquidity, market price, holder count, staking TVL, revenue or token utility.
7. **No hidden permissions.** Membership, voting and token-gating rules must be transparent and server- or contract-enforced.
8. **No mainnet writes by default.** Testnet first; each mainnet action needs an explicit, separately reviewed authorization and security release.

## Vendor and contract selection policy

Thirdweb, Uniswap, Snapshot, Galxe, Zealy, Guild, Safe, EAS, Sablier, Superfluid, LayerZero, Dune and the other named products are research candidates—not automatically selected dependencies. Before adoption, verify current chain deployments, contract addresses, audits, free-tier limits, API quotas, terms, data portability and exit options. A no-code builder is not a substitute for a security review. Prefer open standards and free public infrastructure where operationally viable; never introduce paid dependencies without explicit budget approval.

## Release labels

Every feature must be labelled accurately as one of:
- **Designed** — specified but not implemented.
- **Implemented** — code exists and builds; not proof of live integration.
- **Testnet validated** — tested against the named test network and contracts.
- **Security reviewed** — scoped review completed; not automatically an audit.
- **Mainnet enabled** — explicitly approved release with operational controls.

A feature is not “live” merely because a navigation item or dashboard card exists.
