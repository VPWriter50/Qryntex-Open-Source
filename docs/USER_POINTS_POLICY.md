# Qryntex QRYN Testnet Points Policy

**Status:** Points issuance not active  
**Policy version:** Initial testnet activity design  
**Products:** Qryntex Business Products and Web3 Products

## 1. Purpose

QRYN Testnet Points are intended to record eligible, verifiable activity within Qryntex testnet product workflows. They are not ERC-20 QRYN tokens, money, transferable assets or a promise of future rewards.

The current dashboard checklist is a personal testing log stored in browser local storage. Checklist completion is self-attested and does not create QRYN Testnet Points. No points are currently issued.

## 2. Wallet connection and activity

Connecting a wallet identifies the public address for wallet-dependent features. Connection alone does not earn points.

The intended activity model associates eligible Qryntex product events with the connected wallet. Only a successful, confirmed interaction with an allowlisted Qryntex Base Sepolia contract or a verified application workflow event may qualify after the event indexer, server-side verification and points ledger are active.

The current dashboard reads native ETH balances and account transaction counts (nonces) from public Base RPC endpoints. A nonce is not a complete transaction history. Full wallet-event indexing and activity-based points attribution are not active.

## 3. Excluded activity

The following must not earn points:
- Wallet connection or account creation alone.
- Wallet balances, token holdings or portfolio value.
- Arbitrary token transfers or transactions unrelated to Qryntex product use.
- Transaction value, gas spent, trading volume or liquidity volume.
- Referrals, invite counts, social follows or unrelated third-party activity.
- Failed, reverted, duplicated or non-canonical transactions.
- Browser-local checklist clicks or user-entered claims that cannot be verified.

## 4. Verification and scoring requirements

Before points issuance can begin, Qryntex must:
- Publish the campaign period, eligibility rules, scoring policy, exclusions and version.
- Allowlist the exact Base Sepolia contract addresses and event signatures.
- Verify chain ID 84532, successful transaction receipt, expected contract, event signature, wallet address and canonical block.
- Deduplicate activity by chain ID, transaction hash, log index, wallet and campaign.
- Apply event-specific limits, cooldowns, campaign caps and a correction/reversal process.
- Store an append-only server-side ledger; the browser must never submit its own points amount.
- Provide a read-only balance/history endpoint with transaction/event provenance.
- Complete privacy, security, moderation, support and legal review before activating scoring.

## 5. Anti-abuse and privacy

Wallet connection, balance and transaction volume are excluded. Contract/event allowlists, receipt verification, deduplication, rate limits and per-event caps are required. A wallet address is public pseudonymous data and is not proof of one human. Qryntex must not claim complete sybil resistance; multi-wallet and collusion risks may remain.

Minimize personal data and avoid requiring identity documents for a testnet activity score unless a separate reviewed policy makes that necessary.

## 6. Points and future token decisions

QRYN Testnet Points are separate from the ERC-20 QRYN test token and may never convert to rewards. They do not constitute QRYN, token allocations, airdrop eligibility, governance rights, money or a claim on future rewards. No airdrop or allocation is guaranteed.

Any future token-related decision, if any, will depend on successful testnet outcomes, product and security review, legal review and a separate public announcement. The campaign may change, pause or end.

## 7. Current infrastructure gate

The Worker health endpoint, D1 binding, QRYN test-token deployment, settlement escrow deployment, EvidenceAnchor deployment, wallet-event indexer and points ledger are not verified as active in the current release. Therefore points issuance remains disabled. Do not infer live scoring from local checklist records or from a connected wallet.

## 8. Zero-cost implementation sequence

Use only the existing Worker and D1 after verifying the current deployment, database binding, independent backup and migration history. Do not create a second database, add paid APIs or deploy migrations against an unverified production environment. Public Base RPC endpoints are free, rate-limited and best-effort; if they cannot support reliable verification, keep points issuance disabled rather than fabricate a score.

## 9. Contact

Questions: qryntexbusiness@gmail.com
