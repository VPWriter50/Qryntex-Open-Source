# Qryntex 2.0 — Zero-Cost Testnet Product Scope

**Status:** Active product direction  
**Phase:** Testnet-first, Base Sepolia as the first supported execution network  
**Cost rule:** No paid services, subscriptions, API plans, RPC plans, hosting, relayers, databases, or tooling for this phase.

## Product intent

Qryntex is not limited to displaying testnet data. It should become a usable testnet Web3 workspace where a user can explore networks and contracts, connect a self-custodied wallet, obtain faucet-funded test assets, and perform supported on-chain actions directly from the application.

The initial network is Base Sepolia. Additional testnets may be added only when their RPC access, faucet access, wallet support, contract ecosystem, and test liquidity can be supported at zero cost.

## User-facing testnet capabilities

1. **Network and wallet**
   - Connect/disconnect an injected EIP-1193 wallet.
   - Display active account, network, chain ID, native test-token balance, and connection state.
   - Detect unsupported networks and offer a user-approved switch to a supported testnet.
   - Never request a seed phrase or private key.

2. **Faucet directory**
   - Maintain a curated directory of official faucet links for supported networks and supported test assets.
   - Show asset, network, faucet provider, eligibility notes, and last-checked date where known.
   - Open faucet websites in a new tab; users claim assets directly from the provider.
   - Faucet links and availability are not guarantees. Providers may impose caps, account requirements, cooldowns, geographic restrictions, or discontinue service.
   - Never promise that a faucet will fund a wallet or that a particular amount will be available.

3. **Native test transactions**
   - User-entered testnet native-token transfers, with recipient and amount review.
   - Display estimated gas where the RPC supports it, transaction confirmation, pending state, receipt, and explorer link.
   - Validate chain ID, address format, positive amount, and available balance before requesting wallet confirmation.

4. **Test token operations**
   - Read ERC-20 metadata and balances.
   - Transfer faucet-funded test tokens.
   - Approve a spender only after showing token, spender, allowance amount, and a clear warning.
   - Support allowance inspection and user-initiated revoke/reset where token behavior permits.
   - Default to exact-amount approvals; never use unlimited approval as the default.

5. **Testnet swaps**
   - Discover and quote swaps only through testnet DEX contracts with verified chain-specific addresses and available liquidity.
   - Show route, input/output token, minimum received or slippage protection, price impact when available, fees, and spender/router address before wallet confirmation.
   - Recheck quote freshness and chain ID before submission.
   - If no reliable testnet DEX, token pair, router, or liquidity exists, show “not available on this testnet”; do not simulate a successful on-chain swap.
   - No mainnet DEX routing or real asset swaps in this phase.

6. **Smart-contract laboratory**
   - Compile and test contracts locally with open-source tooling.
   - Deploy approved examples to Base Sepolia using a user-controlled test wallet.
   - Verify deployment chain, transaction receipt, bytecode presence, constructor inputs, and explorer link.
   - Include safe examples for ERC-20, ERC-721, simple escrow/state machines, and Qryntex evidence anchoring only after tests and review.
   - Deployment scripts must hard-revert on any chain other than the explicitly selected testnet.

7. **Qryntex token experiment (future testnet milestone)**
   - A Qryntex-branded test ERC-20 may be deployed to Base Sepolia after token parameters, supply, decimals, mint authority, and ownership controls are documented.
   - It is a test token only: no sale, fundraising, price promise, yield promise, or claim of monetary value.
   - Test minting, transfers, approvals, allowance changes, DEX pool creation, and swaps only where supported testnet liquidity exists.
   - Clearly mark contract addresses and every UI surface as testnet/test token. Never imply the test token is the future mainnet token or guarantee migration/airdrop/conversion.
   - Mainnet token issuance is out of scope for this phase and would require a separate product, security, legal, and explicit owner decision.

## Technical and security architecture

- The connected wallet signs transactions locally through its own confirmation UI. Qryntex must not receive, store, transmit, or log private keys or seed phrases.
- Every write action is user initiated, displays a transaction summary, and requires wallet confirmation.
- No background transactions, auto-approvals, server-side signing, relayers, custodial balances, or automatic asset movement.
- Mainnet chain IDs are blocked by default for all write operations. Use an allowlist of exact testnet chain IDs and contract addresses.
- Separate network context in all records: chain ID, network name, environment, contract address, transaction hash, block number, status, timestamp, and source.
- Distinguish wallet-reported state, RPC responses, confirmed receipts, indexed events, and locally simulated results.
- Never present a submitted transaction as confirmed until a successful receipt is obtained.
- Never label testnet balances, volume, liquidity, users, TVL, transactions, or token prices as real economic activity.
- Contract addresses and router/spender addresses must come from maintained chain-specific configuration, not user-supplied arbitrary defaults.
- Use transaction simulation or static validation where freely available, but disclose when unavailable; do not claim simulation is a security audit.

## Zero-cost operating rules

- Prefer public RPC endpoints, official faucets, open-source libraries, local development tools, GitHub Actions free allowances, and existing free hosting.
- No new paid account, paid API, paid RPC, paid database, paid indexer, paid wallet provider, or paid deployment platform.
- Free-tier limits and public endpoint rate limits must be respected. Add graceful backoff and clear unavailable states rather than silently switching to paid services.
- Faucet availability, testnet uptime, and DEX liquidity are external dependencies and cannot be guaranteed.
- Do not store API secrets in frontend source or GitHub Pages builds.

## Delivery sequence

### T0 — Testnet foundation
- Network registry and strict chain-ID guard.
- Wallet connection, account/network state, native balance.
- Faucet directory with official links and availability caveats.
- Transaction history for Qryntex-supported testnet actions.

### T1 — Safe transaction primitives
- Native test-token transfer.
- ERC-20 metadata, balances, transfer, allowance read, exact approval, and revoke/reset.
- Transaction lifecycle, receipt verification, explorer links, and error handling.

### T2 — Contract laboratory
- Local contract tests and deployment scripts.
- Base Sepolia deployment workflow with explicit wallet confirmation.
- Contract interaction panel and event log.

### T3 — DEX testnet integration
- Identify supported Base Sepolia DEX deployments and official router/factory/token addresses.
- Confirm available pairs and liquidity before enabling swaps.
- Quote, slippage/minimum-output controls, exact approvals, swap, receipt, and event verification.
- If no viable liquidity exists, defer swaps rather than fabricate a route.

### T4 — Qryntex test token
- Document token specification and permissions.
- Implement tests and deploy to Base Sepolia only.
- Test mint/transfer/approve/revoke and liquidity/swaps where viable.
- Publish clear test-only labels and explorer links.

### T5 — Testnet reliability and release review
- Test wrong-chain, rejected signature, insufficient gas, reverted transaction, stale quote, RPC outage, faucet unavailability, and duplicate submission cases.
- Review contract permissions and admin controls.
- Keep all mainnet write paths disabled.

## Acceptance criteria

- The user can connect a wallet without sharing secrets.
- Every write path is restricted to explicitly supported testnets.
- Every transaction requires a separate wallet confirmation.
- Receipts and explorer links are shown only after verifying the returned chain and transaction hash.
- Faucet links are official, clearly caveated, and maintained.
- Swap capability is enabled only where a real testnet route and liquidity are verified.
- Qryntex token experiment is visibly test-only and has documented supply/admin controls.
- Existing Qryntex intelligence, research, evidence, portfolio, and workflow features remain intact.
- CI and production build pass; no paid dependency is introduced.

## Explicit exclusions

No mainnet signing, swaps, approvals, transfers, staking, bridging, contract deployment, token issuance, custody, private-key collection, paid service, or claims of guaranteed faucet rewards or test-token value.
