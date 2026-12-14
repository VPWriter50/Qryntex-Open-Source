# Qryntex Data Governance Standard

## Required provenance
Every external data point should carry provider ID/name, original source URL or endpoint, retrieved-at timestamp (UTC), provider-reported timestamp, network/chain ID and contract address where applicable, unit/currency/calculation method, adapter/schema version, freshness state, confidence and verification status.

## Data states
- Live: successfully retrieved in the current refresh.
- Cached: retained from a prior successful retrieval with timestamp visible.
- Stale: older than the domain freshness threshold.
- Estimated: calculated or inferred; method and inputs shown.
- Unverified: not independently corroborated.
- Conflicted: sources disagree materially.
- Unavailable: no usable record retrieved.

## Rules
1. Never turn provider errors into plausible-looking fake numbers.
2. Never label a project, investor, funding round, contract or security property verified without evidence.
3. Preserve source references before normalization.
4. Use explicit decimals, token units, currencies and chain IDs.
5. Keep testnet and mainnet entities separate.
6. Distinguish provider-reported TVL from Qryntex-calculated TVL.
7. Treat automated analysis as analysis, not source evidence.
8. Require human review for high-impact research and risk claims.
9. Respect API terms, attribution, rate limits and redistribution restrictions.
10. Never store or display private keys, seed phrases or unnecessary personal information.

## Initial integrations
- CoinGecko public API: global market and market-cap-ranked assets.
- DefiLlama public API: chain TVL, protocol directory and stablecoin footprint.
- DEX Screener public API: Base DEX pair discovery.
- Base public Sepolia JSON-RPC: read-only testnet diagnostics.

These are first-stage integrations. Availability, limits, terms, coverage and commercial redistribution permissions must be reviewed before institutional or commercial use.
