# Qryntex 2.0 — The Intelligence Layer for Web3

Qryntex is being rebuilt as a research-grade, multi-layer crypto intelligence platform with a Base-first development experience.

The ambition is larger than a market dashboard: Qryntex will connect market structure, ecosystem intelligence, protocol and project research, capital activity, on-chain data, security evidence, and developer tooling through a shared data-quality and verification layer.

## Current application

- Premium dark, responsive multi-module workspace with light mode.
- Global market and asset data from CoinGecko public endpoints.
- Base mainnet protocol and TVL discovery through DefiLlama.
- Base DEX pair discovery through DEX Screener.
- Base yield-pool discovery through DefiLlama, with reported APY and TVL labelled as variable provider observations.
- Cross-chain stablecoin supply, chain footprint and reported market-price observations through DefiLlama.
- Cross-chain RWA protocol candidate discovery from provider categories and names; candidates are not verified asset-backed products.
- DeFi, stablecoin and RWA business-workflow discovery for treasury, payments, settlement, tokenized funds and due diligence.
- Read-only Base Sepolia RPC diagnostics: chain ID, latest block, gas estimate, block timestamp, and latency.
- Per-provider live/unavailable status, timestamps, latency, and errors.
- Explicit separation between Base Sepolia testnet diagnostics and Base mainnet ecosystem/market data.
- No invented fallback prices, funding rounds, or security verdicts.

## Base network

| Property | Value |
|---|---|
| Development network | Base Sepolia |
| Chain ID | 84532 (0x14a34) |
| Public RPC | https://sepolia.base.org |
| Explorer | https://sepolia-explorer.base.org |
| Native currency | Test ETH |

The public Base RPC is rate-limited and intended for development/light usage.

## Product divisions

Market Intelligence · Ecosystem Intelligence · Project Intelligence · Capital Intelligence · DeFi Intelligence · Stablecoin Intelligence · RWA Intelligence · Multi-chain Intelligence · On-Chain Intelligence · Research Intelligence · Security Intelligence · Developer Tools.

All divisions share a Data Quality & Verification Centre for provenance, freshness, confidence, coverage, duplicates, conflicts, and source health.

See `docs/DEFI-RWA-STABLECOIN-STRATEGY.md`, `docs/MULTICHAIN-ARCHITECTURE.md`, and `docs/FINANCIAL-USE-CASES.md` for the business and data architecture. RWA protocol matches are discovery candidates only; issuer, legal, custody, backing and redemption evidence must be independently verified.

## Local development

    npm install
    npm run dev
    npm run build

## Safety and operating principles

- Use free public sources only within their documented limits and terms.
- Do not present testnet activity as real adoption, TVL, token price, or market performance.
- Important claims must link to their source and retrieval time.
- Automated security signals are not audits.
- Never place private keys, seed phrases, API secrets, or production credentials in browser code or Git.
- No signing, transaction submission, token deployment, or mainnet actions in the initial milestone.
- Free infrastructure may not be suitable for production SLAs.
- This is a clean independent development repository. Existing private and live Qryntex projects are not modified.

Status: early development build, not a commercial release.
