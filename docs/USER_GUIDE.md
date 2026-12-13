# Qryntex User Guide

**Product:** Qryntex — Your Web3 command centre  
**Release:** Early build · Base Sepolia testnet-first  
**Updated:** 13 December 2026

## 1. What is Qryntex?

Qryntex is a Web3 operating platform for discovering, managing, using, building, monitoring and verifying an on-chain world. It brings together wallet context, markets, DeFi tools, token permissions, project discovery, stablecoin/RWA intelligence, developer utilities and evidence-led research.

The application is organized into five suites: Trade & Earn, Launchpad, Alpha & Data, Rewards & Quests, and Identity & DAO. A suite is a navigation group, not a promise that every roadmap module is live.

## 2. Start safely

1. Open Home and browse without connecting a wallet.
2. Choose a suite and open the relevant workflow.
3. Check source, timestamp, network, provider status and limitations.
4. Connect a self-custody wallet only when a feature requires it.
5. For supported writes, use Base Sepolia (chain ID 84532), obtain test ETH and test tokens from trusted project faucets, and inspect every wallet prompt.
6. Verify transaction details and receipts independently in the relevant block explorer.

Never share a recovery phrase, private key, wallet password or authentication token. Qryntex does not need them.

## 3. Five operating suites

| Suite | What you can do now | Important boundary |
|---|---|---|
| Trade & Earn | Connect wallet, inspect supported Base native balances, manually inspect ERC-20 allowances, inspect Uniswap V3 positions, inspect Aave positions, use the Base Sepolia Uniswap V3 swap cockpit and Aave testnet lab. | Portfolio coverage is partial. Swaps/lending lab are testnet-only. Mainnet writes, staking and bridge execution are disabled. |
| Launchpad | Research projects, capital, grants and opportunities; inspect/test supported token contracts; review preliminary contract checks. | No IDO, token sale, fundraising custody, vesting portal or permissionless production launch service. |
| Alpha & Data | Explore markets, protocols, networks, Base ecosystem, stablecoins, RWA, projects, capital, activity, token-holder data, watchlists, diligence, research and evidence. | Provider-fed, incomplete and rate-limited. Not a complete chain indexer or investment recommendation. |
| Rewards & Quests | Use the dashboard, learning checklist and Base Sepolia learning/testnet workflows. | Learning points are local and self-attested; no QRYN airdrop or reward commitment. |
| Identity & DAO | Read QRYN disclosures, account/wallet information, use cases, guide, FAQ, privacy/terms and admin status. | Public cloud accounts and admin backend are not active until Worker/D1 activation. Governance, smart accounts and domains are roadmap items. |

## 4. Wallet, portfolio and permissions

### Global wallet connection
The global Connect Wallet control requests account access from the wallet provider. It does not sign a message, send a transaction or automatically switch networks. Review the selected account and chain before using a feature.

### Portfolio snapshot
The current dashboard can read native ETH balances on Base Mainnet and Base Sepolia, plus the wallet transaction count/nonce. Refresh manually. This is not a complete ERC-20 or NFT portfolio, accounting statement, tax report or USD valuation. No missing asset should be assumed to have a zero balance.

### Approval Guard
Enter or select a token and spender to inspect the ERC-20 allowance for the connected address on supported Base networks. Check the token contract, spender, chain and exact allowance. The tool is a manual inspector, not a wallet-wide approval scanner. Revocation is available only on Base Sepolia and requires a wallet-confirmed transaction. Mainnet revocation/writes are disabled.

### Watchlist
Watchlist entries are stored in the current browser. They are not synchronized to a cloud account and can be lost if browser storage is cleared or you change devices.

## 5. Trade & DeFi workflows

### Uniswap V3 swap cockpit — Base Sepolia only
1. Connect a wallet and switch to Base Sepolia (84532) yourself if needed.
2. Select the supported WETH input and enter the output ERC-20 contract address.
3. Review token metadata, balances, pool existence, fee tier and quote.
4. Compare the available fee tiers and select a slippage tolerance.
5. Review the minimum output, exact approval amount, spender/router and transaction simulation.
6. Approve only the exact amount requested; if a non-zero allowance must be reset, the interface may require a separate reset-to-zero transaction.
7. Re-quote and review the swap, recipient, deadline and minimum output before confirming in your wallet.
8. Wait for the receipt and verify the transaction in the Base Sepolia explorer.

This requires an existing pool, liquidity, supported ERC-20 tokens and testnet gas. Qryntex does not supply faucet assets or guarantee that a route/quote will remain available. Public RPCs may rate-limit. The cockpit does not enable Base Mainnet swaps or native ETH input swaps. Real-wallet end-to-end behavior is not independently verified for every token/pool; start with small test amounts only.

### Uniswap V3 liquidity position inspector
Enter a position NFT ID manually on Base Mainnet or Base Sepolia. The inspector reads ownership, position parameters, token pair, fee tier, pool state, current tick and stored owed-token values. It does not discover every NFT in the wallet or calculate USD value. Stored owed amounts may not include all fees accrued since the position was last updated. The inspector is read-only.

### Aave
The Aave position inspector reads supported position information. The Aave Base Sepolia lab is for testnet experimentation and requires supported assets/contracts, available test liquidity and wallet confirmation. It is not a live lending service or a promise of yield. No Base Mainnet supply/borrow/repay/withdraw transaction is enabled by this release.

## 6. Launchpad, intelligence and builder tools

- **Projects, capital and opportunities:** discovery and research only; verify all eligibility, deadlines and claims at original sources.
- **Token & Contract Studio:** supported ERC-20 test-contract workflows; Base Sepolia only for writes.
- **Contract verification:** preliminary chain, bytecode and metadata checks; not an audit or safety certification.
- **On-chain activity and token distribution:** read-only indexed Base Sepolia records; indexers can lag or omit events.
- **Stablecoin intelligence:** issuer, supply, chain distribution, payment use and value-chain research. Issuer disclosures are not independent reserve verification.
- **Evidence graph and diligence:** organize source-linked entities, claims and evidence. A link, hash or graph edge does not prove truth.
- **Developer tools:** supported diagnostics and contract/event inspection; not a general production RPC or complete SDK.

## 7. Networks and execution

- Base Sepolia (84532): primary test environment; supported testnet writes require wallet confirmation.
- Base Mainnet (8453): read-only intelligence and selected inspection only; mainnet writes disabled.
- Other EVM networks: research/read-only where an adapter is integrated and validated.
- Solana and other non-EVM chains: no execution support without separate adapters and validation.

Testnet assets have no intended monetary value and must never be described as real adoption, TVL, revenue, liquidity or user traction.

## 8. Admin Console and account status

The Admin Console is an owner-only editorial/company management interface. It is designed for content records, submission review, company profile, infrastructure status and audit history. It is not a public account dashboard.

**Why owner login may currently fail:** the owner wallet allowlist is configured in the Worker source, but the dedicated Cloudflare Worker and D1 database have not been provisioned/deployed, migration 0004 has not been applied remotely, and the GitHub Pages variable `QRYNTEX_API_URL` is not configured. Until those steps are complete, the API is unavailable and the console correctly blocks sign-in.

Activation instructions: [Admin & Company Console](ADMIN_COMPANY_CONSOLE.md) and [Worker README](../worker/README.md). The owner signs an authentication message on Base Sepolia; this is not a transaction. Never share a private key or seed phrase. Do not attempt to bypass the server allowlist.

## 9. QRYN and dashboard points

QRYN is a test-token code profile only: 18 decimals, 1,000,000 initial test supply and 10,000,000 maximum test supply on Base Sepolia. No deployed contract address or confirmed on-chain supply is established. No mainnet token, allocation, sale, listing, liquidity, yield, revenue share, buyback or appreciation promise is approved.

Dashboard points: guide 5, FAQ 2, wallet safety 5 and testnet safety 5, maximum 17. These are local, self-attested learning acknowledgements, not QRYN, transferable assets, airdrop eligibility, governance or future rewards.

## 10. Data, privacy and legal boundaries

Public APIs, RPCs, explorers and indexers may be stale, incomplete, rate-limited or unavailable. Provider observations do not prove adoption, solvency, reserve quality, safety or revenue. Wallet addresses and on-chain activity are public data; browser-local workspaces may be visible to other users of the same device/profile. Cloud-synced public accounts and admin persistence are not active.

Qryntex is not a bank, exchange, broker, custodian, issuer, payment processor, investment adviser or auditor. Nothing is financial, legal, tax or investment advice. Review [Privacy](PRIVACY_POLICY.md), [Terms](TERMS_AND_CAUTIONS.md), [FAQ](FAQ.md), [QRYN Tokenomics](QRYN_TOKENOMICS_PROPOSAL.md) and [Feature Catalogue](FEATURE_CATALOGUE.md). Contact qryntexbusiness@gmail.com.
