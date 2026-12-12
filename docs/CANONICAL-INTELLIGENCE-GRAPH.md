# Canonical Intelligence Graph

## Purpose
Qryntex links observations about networks, protocols, projects, contracts, tokens, stablecoins, real-world asset candidates, issuers, investors and capital events. The graph is an evidence-organizing layer, not a truth oracle.

The TypeScript primitives live in `src/domain/intelligenceGraph.ts`.

## Identity rules
- EVM contract/token identity is `(namespace, chain ID, normalized address)`; an address alone is never a global identifier.
- Base mainnet (EIP-155 chain ID 8453) and Base Sepolia (84532) are separate network identities.
- Non-EVM namespaces require their own adapters and canonical address rules; do not force them into EVM normalization.
- Wrapped and bridged assets retain distinct entity IDs. Link representations to an underlying entity; do not merge their balances or double-count supply.
- Off-chain entities use provider-scoped identifiers until stronger identity evidence is available.

## Evidence and claims
Every material claim should point to one or more evidence records containing provider identity, source URL, retrieval timestamp, provider observation timestamp when available, network scope, confidence and verification state.

- `unverified`: a source has been collected but not independently corroborated.
- `corroborated`: independent evidence supports the claim; record the sources.
- `conflicted`: material sources disagree; surface the disagreement.
- `rejected`: evidence is invalid or does not support the claim.
- AI analysis may propose or summarize claims, but generated text is not evidence.
- A successful API fetch proves retrieval, not the truth of every field returned.

## RWA and stablecoin safeguards
A discovered RWA protocol or token is a candidate, not proof of ownership, legal rights, custody, valuation, backing or redemption. Capture issuer, jurisdiction, underlying asset, custodian, legal wrapper, valuation method, attestation and redemption evidence as separate claims.

A stablecoin price near its target is not proof of reserves or redeemability. Keep reported circulating supply, observed market price, reserve attestations and redemption terms as separate evidence-backed claims.

## Environment boundaries
Testnet activity must never be promoted into mainnet adoption, TVL, market capitalization, trading volume, revenue or usage claims. Environment is part of network identity and every network-scoped observation.

## Current limitations
This is a typed foundation, not a deployed graph database or ingestion pipeline. Current browser feeds remain provider snapshots. No investor, issuer, funding, backing or audit records are fabricated or seeded. Before commercial redistribution, review each provider's terms, attribution and data rights.
