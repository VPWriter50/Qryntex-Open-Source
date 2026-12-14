# Qryntex Testnet Product & Activity Points Architecture

**Status:** design specification; not a claim that the backend, points ledger or token contracts are deployed.  
**Execution network:** Base Sepolia, chain ID 84532.  
**Cost constraint:** zero-cost-first; use existing public RPC, existing Cloudflare Worker/D1 and current hosting only after each is verified. No paid API, hosted indexer or new infrastructure is assumed.

## 1. Product-family architecture

Qryntex should be navigated as two product families supported by shared platform layers.

### Business Products
- **DealFlow:** counterparties, RFQs, supplier quotes, purchase orders, delivery/acceptance, invoices, reconciliation and evidence.
- **Business Passport:** declared business profile, capabilities, credential references, issuer metadata, expiry and evidence provenance.
- **GrantFlow:** programme configuration, applications, budgets, reviewer decisions, milestones, deliverables and evidence.
- **Work:** obligations, projects, tasks, milestones and document checklists.
- **Trade:** supplier sourcing, procurement, shipment milestones, returns and trade records.
- **Payments & Settlement:** invoice records and a separate Base Sepolia test-token milestone escrow where contracts are deployed and verified.
- **Treasury:** wallet-linked read-only testnet context; no bank or ERP integration.
- **Trust & Identity:** evidence records and future issuer-signed credentials; no KYC/KYB claim.
- **Credit Lab:** calculation and scenario analysis only; no lending or underwriting.

### Web3 Products
- **Markets & DeFi:** asset, protocol, stablecoin, RWA, liquidity and yield research; selected testnet swap/lending labs only where configured.
- **Wallet & Security:** account context, portfolio inspection, allowance review/revocation and contract risk research.
- **Token & Contracts:** test ERC-20 operations, token distribution observations, contract verification and developer tools.
- **On-chain Activity:** Base Sepolia transactions and contract events where an identified source supports the query.
- **Projects & Capital:** project, issuer, investor and opportunity research.

### Shared platform layers
1. **Identity:** wallet address + chain ID; wallet connection is not authentication for privileged actions.
2. **Intelligence:** source-attributed public data, canonical entities, freshness and confidence.
3. **Evidence:** provenance, user-controlled references, hashes and explicit verification status.
4. **Execution:** chain-specific adapters, allowlisted contract addresses, transaction simulation, wallet confirmation and receipt verification.
5. **Policy & operations:** feature controls, audit logs, data retention, campaign rules and legal/security gates.

The sidebar should expose these families as collapsible groups rather than showing every individual page at once. Product pages should retain their own sub-navigation and status indicators.

## 2. Testnet product truth model

Every feature must declare one operational state:
- **Connected data:** a named public API/RPC/explorer currently returns data.
- **Base Sepolia read:** a read-only chain query is implemented and succeeds.
- **Base Sepolia write:** a wallet-confirmed transaction is enabled only after contract address, bytecode, chain ID, token, spender/router, liquidity and transaction path are verified.
- **Local-first workflow:** records are saved in browser storage; they are not server-synced or connected to counterparties or production systems.
- **Under development / unavailable:** the feature must not be described as live.

A website deployment does not deploy a contract. A contract source file does not prove a contract is deployed. A successful unit test does not prove end-to-end operation or an independent audit.

## 3. QRYN test token: fit-for-purpose usage

The current QRYN ERC-20 is a Base Sepolia test-token code profile. No deployed address or confirmed on-chain supply is established in the current release.

Appropriate testnet use cases, only after deployment and verification:
- **Settlement Hub:** use QRYN as the test ERC-20 asset for escrow funding, buyer-controlled release and refund paths.
- **Wallet & token tools:** inspect test balances, transfer QRYN between test wallets, test approvals and allowance revocation, and inspect token events/holders.
- **Developer workflows:** test ERC-20 integration, event decoding and contract interaction.

Do not force QRYN into unrelated features:
- Base Sepolia gas remains paid in test ETH.
- EvidenceAnchor hashing does not need QRYN; the wallet pays test ETH gas.
- Public research, safety information and basic intelligence should not require token ownership.
- Local business records are not made real or legally binding by using a test token.
- QRYN Testnet Points are not the ERC-20 QRYN token and must never be represented as convertible.

No sale, price, liquidity, yield, redemption, governance right, allocation or mainnet token is implied.

## 4. QRYN Testnet Points: event-based model

### Product objective
Points should reflect eligible Qryntex product activity associated with a connected wallet, not mere wallet connection or arbitrary chain activity. Wallet connection is an address-linking step, not an earning event.

### Eligible event sources
1. **On-chain product events:** successful, confirmed Base Sepolia transactions interacting with an allowlisted Qryntex contract and an allowlisted event/function.
2. **Verified application workflow events:** a complete product workflow recorded by the existing service after wallet authentication, schema validation and server-side rule checks. Browser-local checklist clicks do not qualify.
3. **Explicitly excluded:** wallet connection, balances, holdings, arbitrary token transfers, transaction value, gas spent, trading volume, referrals, repeated/failed transactions and synthetic activity.

### Verification pipeline
1. Wallet connects through EIP-1193; the app reads the public address and chain ID.
2. The wallet signs a short-lived, origin-bound nonce only if account authentication is needed. The server verifies the signature and consumes the nonce once.
3. An event collector reads Base Sepolia receipts/logs for allowlisted contract addresses and event topics. Verify chain ID 84532, transaction receipt status 1, expected contract address, event signature, indexed wallet address and canonical block.
4. Deduplicate using a unique key such as chain ID + transaction hash + log index + wallet address + campaign ID.
5. Apply a versioned scoring policy with per-event caps, cooldowns, campaign windows and explicit exclusions.
6. Append a points-ledger entry with source transaction/event, rule version, points delta, timestamp and verification status.
7. Recompute or materialize the wallet's points balance from the append-only ledger. Never let the browser submit its own points amount.

### Anti-abuse and integrity
- Never reward connection, balances, volume, arbitrary transfers or referrals.
- Allowlist contracts and event signatures; do not infer product use from any Base Sepolia transaction.
- Require successful receipts and canonical event data; deduplicate retries and reorged observations.
- Apply per-wallet/per-event limits and campaign-wide caps.
- Keep a versioned scoring policy and an auditable correction/reversal process.
- Minimize personal data. A wallet address is public pseudonymous data, not proof of one human.
- Do not claim sybil resistance is complete; disclose residual multi-wallet and collusion risks.

### Storage model (existing Worker/D1 only, after verification)
Suggested logical tables:
- campaigns: campaign ID, status, start/end, rules version and disclosure version.
- eligible_contracts: chain ID, address, event topic/function, start block, end block, enabled flag.
- wallet_challenges: wallet, nonce hash, origin, issued/expiry/consumed timestamps.
- activity_events: wallet, chain ID, transaction hash, log index, contract, event type, block number/hash, receipt status, verification status, source payload hash.
- points_ledger: immutable ledger ID, wallet, campaign ID, activity event ID, points delta, scoring-rule version, created timestamp, reversal reference.
- points_balances: derived/cache table only; ledger remains source of truth.
- scoring_rules: versioned event allowlist, weights, caps, cooldowns and exclusions.

Do not create a second database or deploy migrations until the existing Worker and D1 binding, independent backup and migration history are verified. Do not replace the Worker or run migrations against an unverified production database.

## 5. Current activation gates

As of this specification:
- QRYN contract deployment: **not verified**.
- Settlement escrow deployment: **not verified**.
- EvidenceAnchor deployment: **not verified**.
- Worker health endpoint and D1 binding: **not verified**.
- Server-side wallet-event indexer and points ledger: **not active**.
- QRYN Testnet Points issuance: **not active**.

Therefore the current dashboard may show wallet connection, public Base ETH balances, account nonces and recent Base Sepolia transactions/token transfers read from Blockscout. This explorer feed is observed public activity, not a complete index of Qryntex product events. The dashboard must not show a fabricated activity score or claim points have been earned. Local checklist entries are only a personal testing log.

## 6. Campaign disclosure

QRYN Testnet Points, if activated, are an activity record and are not ERC-20 QRYN, money, transferable property, governance rights, token allocations, airdrop eligibility or a claim on future rewards. No airdrop or allocation is guaranteed. Any future token-related decision, if any, depends on successful testnet outcomes, product and security review, legal review and a separate public announcement. The campaign may change, pause or end.

## 7. Zero-cost implementation sequence

1. Verify the current Worker URL, Worker deployment, D1 binding and independent backup in Cloudflare.
2. Verify the existing Base Sepolia test contracts and addresses; deploy only through the wallet owner's local Foundry keystore after simulation and approval.
3. Add an event allowlist for the actual deployed Qryntex contracts.
4. Implement receipt/log verification and deduplication in the existing Worker, with tests before deployment.
5. Add the append-only points ledger and read-only balance endpoint to the existing D1 database only after backup/migration verification.
6. Connect the dashboard to the verified endpoint and show source transaction links, event type, scoring rule version and ledger status.
7. Publish the final campaign rules and disclosure before enabling any points issuance.

No paid indexer or additional infrastructure is required by this design. Public Base RPC endpoints are free, rate-limited and best-effort; if they cannot support reliable event history, keep points issuance disabled rather than silently switching to an unverified provider.
