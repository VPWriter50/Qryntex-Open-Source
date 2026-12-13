# Qryntex User Guide

**Product:** Qryntex — Your Web3 command centre  
**Release:** Early build / Base Sepolia testnet-first preview  
**Updated:** 13 December 2026

## What is Qryntex?
Qryntex is a Base-first, multi-chain Web3 application bringing together discovery, wallet context, market and protocol intelligence, developer tools, research, evidence provenance and supported on-chain workflows. Its vision is one place to discover, understand, manage, build and verify across Web3.

## Who is it for?
- New Web3 users learning networks, wallets and safety.
- Wallet users inspecting public balances, activity and token permissions.
- Traders and DeFi researchers discovering markets, pairs and protocols.
- Stablecoin and RWA researchers studying issuers, supply and disclosures.
- Developers testing contracts and inspecting Base Sepolia data.
- Research and diligence teams organizing projects and source-backed evidence.

## How to start
1. Browse public sections without connecting a wallet.
2. Choose a workflow from Home, Explore, Onchain or Intelligence.
3. Check provider, timestamp, source link and data-quality context.
4. Connect a compatible self-custody wallet only when needed.
5. For supported testnet actions use Base Sepolia (chain ID 84532), faucet test ETH and inspect every wallet confirmation.
6. Read the FAQ, Terms, Privacy and QRYN disclosures.

Never share recovery phrases, private keys, passwords or authentication tokens.

## Feature guide
| Section | Purpose and use | Current boundary |
|---|---|---|
| Home | Navigate and choose a workflow | Early dApp home |
| Markets | Compare provider-reported asset observations | Not executable quotes |
| Swap & liquidity | Discover pairs, venues and liquidity context | Native swap execution not enabled |
| Networks / Base ecosystem | Explore network and ecosystem coverage | Coverage varies by adapter |
| DeFi | Research protocols, lending, DEX and yield observations | No lending, borrowing or staking execution |
| Stablecoins | Research issuers, supply, distribution and payment infrastructure | No issuance or redemption |
| RWA / Projects / Capital | Research projects, tokenized assets and fundraising context | Inclusion is not endorsement |
| Opportunities / Directory | Find campaigns, grants, testnets and research | Eligibility not guaranteed |
| Wallet / Portfolio | Inspect public wallet identity and supported balances | Non-custodial; cloud sync inactive |
| Watchlist | Save assets and revisit supported thresholds | Browser-local storage |
| Base Sepolia Studio | Test supported wallet workflows | Testnet only; user confirms writes |
| Token & Contract Studio | Inspect and operate supported test ERC-20 workflow | Base Sepolia test tooling only |
| On-chain Activity | Inspect transactions, transfers and logs | Read-only Base Sepolia indexer |
| Token Distribution | Inspect test-token holder and transfer context | No testnet valuation |
| Security / Verification | Review preliminary indicators | Not an audit |
| Developer / Evidence Graph | Inspect chain data and source-linked claims | Backend persistence pending activation |
| Research / Diligence / Data Quality | Organize sources and monitor data quality | Some history is browser-local |
| Account / Dashboard | Wallet access preview and learning points | Public cloud account sync inactive |
| QRYN | Read test-token profile and exclusions | No confirmed deployment or mainnet token |

## Architecture
- React + TypeScript browser application.
- Feature modules for markets, discovery, wallet context, research, security and developer tools.
- Public API, RPC, explorer and protocol-data adapters.
- Browser wallet provider; users control keys and confirm supported transactions.
- Base Sepolia testnet write boundary; Base Mainnet read-only by policy.
- Cloudflare Worker + D1 schema and protected ingestion prepared in code, but public backend activation is pending.
- Smart-contract test tooling; the website itself is not a smart contract.

## Networks
Base Sepolia (84532) is the primary test environment. Base Mainnet is read-only by policy. Other EVM networks are research/read-only only where an adapter is integrated and validated. Solana and other non-EVM networks need separate adapters and tests.

## QRYN
QRYN is a test-token code profile: 18 decimals, 1,000,000 initial test supply and 10,000,000 maximum test supply on Base Sepolia. No deployed contract address or on-chain supply is confirmed. No mainnet token, allocation, sale, listing, liquidity, staking APR, dividend, revenue share, buyback or appreciation promise is approved. QRYN is not equity or a claim on revenue; a future token may never launch.

## User dashboard points
The local prototype awards guide reading (5), FAQ review (2), wallet safety learning (5) and testnet safety learning (5), each once per browser profile. Maximum 17. Points are self-attested, non-transferable, non-redeemable and have no monetary value. They are not QRYN, airdrop eligibility, governance rights or future rewards. Wallet balances, holdings, transaction values, trading volume and referrals do not earn points. Community and on-chain contribution scoring are not active. Clearing browser data may remove points.

## Transparency
Public APIs and indexers can be stale, incomplete or unavailable. TVL, supply, holders and fundraising records do not prove adoption, solvency, safety or revenue. Automated checks are not audits. Evidence hashes do not prove underlying claims. Qryntex is not a bank, exchange, broker, custodian, issuer, payment processor, investment adviser or auditor.

See [FAQ](FAQ.md), [Privacy](PRIVACY_POLICY.md), [Terms](TERMS_AND_CAUTIONS.md), [QRYN proposal](QRYN_TOKENOMICS_PROPOSAL.md), and [points policy](USER_POINTS_POLICY.md). Contact qryntexbusiness@gmail.com.