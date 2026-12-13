# Qryntex User Guide

**Product:** Qryntex — Your Web3 command centre  
**Release stage:** Early build / Base Sepolia testnet-first preview  
**Last updated:** 13 December 2026

## 1. What is Qryntex?

Qryntex is a Base-first, multi-chain Web3 application intended to bring discovery, wallet context, market and protocol intelligence, developer tools, research and supported on-chain workflows into one place. The goal is to help users discover what is happening in Web3, understand the data and risks, manage their public on-chain context, and use supported tools without navigating disconnected dashboards.

Qryntex is an evolving product. The long-term vision includes trading integrations, DeFi, stablecoin payments, cross-chain intelligence, developer infrastructure and community participation. A roadmap description is not a claim that a feature is currently operational.

## 2. Who should use it?

- New Web3 users learning networks, wallets and on-chain safety.
- Wallet users inspecting public balances, activity and token permissions.
- Traders and DeFi researchers discovering markets, liquidity and protocols.
- Stablecoin and RWA researchers examining issuers, supply, distribution and disclosures.
- Developers testing contracts and inspecting Base Sepolia data.
- Research and diligence teams organizing projects, source links and evidence.

## 3. How to start

1. Browse public sections without connecting a wallet.
2. Choose a task from Home, Explore, Onchain or Intelligence.
3. Review provider names, timestamps, source links and data limitations.
4. Connect a compatible self-custody wallet only when a feature requires it.
5. For supported testnet transactions, use Base Sepolia (chain ID 84532), obtain faucet test ETH, inspect the transaction and confirm it in your wallet.
6. Read the Terms, Privacy Policy, FAQ and QRYN disclosures before using relevant features.

Never share a recovery phrase, private key, wallet password, exchange password or authentication token.

## 4. Section-by-section guide

| Section | Purpose | How to use it | Current boundary |
|---|---|---|---|
| Home | Start and navigate | Choose a workflow and review status | Early dApp home |
| Markets | Public market observations | Compare assets and open sources | Provider data; not executable quotes |
| Swap & liquidity | Venue and pair discovery | Research pairs and liquidity | Swap execution not enabled |
| Networks / Base ecosystem | Network and ecosystem context | Check chain IDs and capability labels | Research coverage varies |
| DeFi | Protocol, lending, DEX and yield research | Compare source-backed observations | No lending/borrowing/staking execution |
| Stablecoins | Issuer, supply and payment infrastructure research | Read issuer disclosures and distinguish supply from usage | No issuance or redemption |
| RWA / Projects / Capital | Asset and project diligence | Follow primary sources and review caveats | Directory inclusion is not endorsement |
| Opportunities / Directory | Grants, campaigns, airdrops and research | Verify every item at its official source | Eligibility is not guaranteed |
| Wallet / Portfolio | Public wallet identity and supported balances | Connect, check address and chain | Non-custodial; cloud account sync not active |
| Watchlist | Personal asset tracking | Save assets and review timestamps | Browser-local storage |
| Base Sepolia Studio | Testnet wallet workflows | Switch to chain 84532 and use faucet assets | Testnet only; user confirms writes |
| Token & Contract Studio | Test ERC-20 workflows | Inspect contract, recipient, amount and permission | Base Sepolia test tooling only |
| On-chain Activity | Transaction, transfer and log inspection | Search address and open explorer records | Read-only Base Sepolia indexer |
| Token Distribution | Test-token holder and transfer context | Inspect indexed records and source | No testnet valuation |
| Security / Verification | Preliminary contract and wallet research | Check indicators and verify independently | Not an audit or guarantee |
| Developer / Evidence Graph | RPC diagnostics, logs and evidence provenance | Query public data and trace claims to sources | Backend persistence pending activation |
| Research / Diligence / Data Quality | Evidence-led research and provider monitoring | Record source, timestamp, confidence and gaps | Local history; provider limitations |
| Account / User Dashboard | Wallet access preview and learning points | Connect wallet where needed; complete learning checklist | Public cloud account sync not active |
| QRYN | Test-token profile and conditional proposal | Read test parameters and exclusions | No confirmed deployment or mainnet token |

## 5. Product architecture

- **Presentation:** React + TypeScript browser application hosted as a web preview.
- **Feature workspaces:** markets, discovery, wallet context, research, security, developer tools and local workspaces.
- **Data adapters:** public market APIs, public RPC endpoints, block explorers, protocol sources and curated primary links.
- **Wallet boundary:** browser wallet provider; the user controls keys and confirms each supported transaction.
- **Chain boundary:** Base Sepolia is the primary test environment. Base Mainnet is read-only by policy; mainnet writes are disabled.
- **Optional backend:** Cloudflare Worker + D1 schema and protected ingestion are prepared in code, but public backend activation is pending. Do not assume synchronized profiles, cloud points or persistent public accounts are active.
- **Smart contracts:** testnet-only contract workflows. The website itself is not a smart contract and does not need to be deployed on-chain.

## 6. QRYN token status

QRYN currently refers to a Qryntex Test Token code profile: 18 decimals, 1,000,000 initial test supply and 10,000,000 maximum test supply on Base Sepolia (chain ID 84532). No deployed contract address or on-chain supply is confirmed in the recorded project state.

These are test parameters, not mainnet tokenomics. No mainnet token, allocation, sale, presale, listing, liquidity, staking APR, dividends, revenue share, buyback or guaranteed appreciation is approved or promised. QRYN is not equity, debt, ownership or a claim on company revenue. Any future token utility is exploratory and subject to demonstrated product need, security review and legal/tax/regulatory review. A token may never launch.

## 7. User Dashboard and points

The early dashboard awards local learning points for four self-attested tasks:

| Activity | Points | Limit |
|---|---:|---|
| Read the user guide | 5 | Once per browser profile |
| Review FAQs | 2 | Once per browser profile |
| Complete wallet safety checklist | 5 | Once per browser profile |
| Understand testnet safety | 5 | Once per browser profile |

Points are non-transferable, non-redeemable, have no monetary value and cannot be exchanged for QRYN. They do not create airdrop eligibility, token allocation, governance rights or future rewards. Wallet balances, token holdings, transaction values, trading volume and referrals do not earn points. Research, community and on-chain contribution scoring are not active.

The current points ledger is stored in local browser storage. Clearing site data or changing devices can remove it. It is not a verified account-wide reputation system.

## 8. Data, risk and transparency

Public APIs, RPC endpoints and indexers can be stale, incomplete, delayed, rate-limited or unavailable. Provider observations are not automatically independently verified. TVL, supply, holder counts, market capitalization and fundraising records do not by themselves prove adoption, solvency, safety, revenue or beneficial ownership.

Automated security checks and source verification are not audits. An evidence hash proves only that a commitment was recorded; it does not prove the truth or authenticity of the underlying claim.

## 9. What Qryntex is not

Qryntex is not a bank, exchange, broker, custodian, issuer, payment processor, investment adviser or auditor. It does not custody private keys or promise financial outcomes. No mainnet writes, swaps, lending, borrowing, staking, bridging or token issuance are enabled by this guide.

## 10. Privacy and support

Wallet addresses and blockchain activity are public. Browser-local workspace data may be stored on your device. Public cloud accounts and synchronized points are not active while Worker/D1 activation is pending. See [Privacy Policy](PRIVACY_POLICY.md) and [Terms & Cautions](TERMS_AND_CAUTIONS.md).

Contact: qryntexbusiness@gmail.com. Never send passwords, private keys, seed phrases or authentication tokens.
