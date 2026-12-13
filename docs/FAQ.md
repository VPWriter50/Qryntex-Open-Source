# Qryntex FAQ

**Updated:** 13 December 2026

## What is Qryntex?
A Web3 operating platform that brings together wallet context, permissions, DeFi workflows, markets, project discovery, developer tools, stablecoin/RWA intelligence and source-backed research. Its five suites are Trade & Earn, Launchpad, Alpha & Data, Rewards & Quests, and Identity & DAO.

## Can I browse without connecting a wallet?
Yes. Most discovery, research, market and documentation pages are public. Connect a wallet only when a workflow requires it.

## What happens when I connect my wallet?
The global button requests account access and reads public wallet context. It does not automatically switch networks, sign a message or send a transaction. Individual workflows may request a signature or transaction only when explicitly initiated.

## Is Qryntex custodial?
No. Qryntex does not custody assets or request seed phrases/private keys. Your wallet controls signing and transaction confirmation.

## What can I do with swaps?
The Uniswap V3 swap cockpit is implemented for Base Sepolia only. It supports ERC-20 exact-input swaps using an existing pool and liquidity, QuoterV2 quotes, exact allowance and wallet-confirmed execution. It requires test tokens and test ETH. Base Mainnet swaps are disabled. Real-wallet end-to-end behavior has not been independently confirmed for every token/pool.

## Can I inspect liquidity positions?
Yes. The Uniswap V3 position inspector reads a manually supplied position NFT ID on Base Mainnet or Base Sepolia. It is read-only, does not discover all wallet positions, does not value positions in USD and stored owed-token amounts may not include all uncollected fees.

## Can I lend or borrow?
The Aave position inspector is read-only where supported. A Base Sepolia Aave lab supports testnet experimentation only, dependent on test assets and liquidity. Qryntex is not a live lending provider; mainnet lending/borrowing writes are disabled.

## Can I revoke token approvals?
Approval Guard manually inspects an ERC-20 token/spender allowance on supported Base networks. Revocation is Base Sepolia-only and requires wallet confirmation. It is not a complete wallet-wide scanner. Mainnet writes are disabled.

## Is the portfolio complete?
No. The current native wallet snapshot reads Base Mainnet and Base Sepolia ETH balances and transaction counts. It does not provide complete ERC-20/NFT aggregation, tax accounting or a comprehensive USD valuation.

## Which network is used for test transactions?
Base Sepolia, chain ID 84532. Obtain test assets from trusted faucets and verify every wallet prompt. Test assets have no intended monetary value.

## Is Qryntex live on mainnet?
The website preview is public. Base Mainnet is read-only by policy. Mainnet writes and deployments are disabled.

## What is QRYN?
A Qryntex Test Token code profile on Base Sepolia: 18 decimals, 1,000,000 initial test supply and 10,000,000 maximum test supply. No deployed address or confirmed on-chain supply is established in this release. No mainnet token, sale, allocation, listing, liquidity, yield, buyback or revenue-share promise exists.

## Can I buy QRYN or earn yield?
No. No sale, presale, listing, staking APR, dividend, revenue share, buyback or investment opportunity is offered or promised.

## What are dashboard points?
Local self-attested learning points, maximum 17. They are non-transferable, non-redeemable and have no monetary value. They are not QRYN, airdrop eligibility, governance or future rewards. Balances, transaction values, trading volume and referrals do not earn points.

## Why can't I access the Admin Console?
The owner wallet allowlist is present in the Worker source, but the dedicated Cloudflare Worker and D1 backend are not yet provisioned/deployed. The remote D1 migrations (including 0004 wallet authentication) and GitHub Pages `QRYNTEX_API_URL` variable must be configured. The console intentionally disables login when the API URL is absent. Follow [Admin Console Activation](ADMIN_COMPANY_CONSOLE.md). A wallet connection alone does not grant admin rights.

## Are public accounts and sync active?
No. Public cloud accounts, server-backed points and cross-device dashboard sync are not active. Some preferences and workspaces are stored locally in the browser.

## Are security checks audits?
No. Automated checks, bytecode presence, source verification and evidence hashes are preliminary indicators, not independent audits or safety guarantees.

## Where does data come from?
Public APIs, RPC endpoints, block explorers, protocol sources and curated primary links. Provider coverage, freshness, rate limits and methodology vary.

## Is Qryntex a bank, exchange or adviser?
No. It is an information, research and workflow application, not a bank, exchange, broker, custodian, issuer, payment processor, investment adviser or auditor.

## Contact
qryntexbusiness@gmail.com. Never include passwords, private keys, seed phrases or authentication tokens in support messages.
