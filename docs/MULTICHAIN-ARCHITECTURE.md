# Qryntex 2.0 — Multi-chain Architecture

## Strategy
Build and validate the product on Base, but design the canonical data model to support multiple chains without hard-coding Base assumptions into every feature.

## Chain registry
Each chain record includes canonical slug, display name, namespace, chain ID where applicable, native asset, explorer, RPC providers, finality model, supported standards, status and environment. Chain IDs are not globally unique across every ecosystem namespace; pair chain namespace with identifier.

## Adapter boundary
- Chain adapter: RPC, blocks, transactions, logs, finality and reorg handling.
- Token adapter: native and token standards, decimals, metadata and transfer semantics.
- Protocol adapter: deployments, contracts, markets and protocol-specific events.
- Market adapter: asset IDs, venues, quote currencies and provider timestamps.
- Bridge adapter: source/destination networks, canonical asset lineage, messages and settlement status.
- Off-chain evidence adapter: issuer disclosures, legal documents, audits, attestations and provider datasets.

Adapters normalize into canonical records but preserve original raw payload references and source-specific fields.

## Identity and lineage
- Contract identity is the tuple (chain namespace, chain ID, normalized address), not address alone.
- Asset identity is not symbol alone; link provider IDs, contract addresses, issuer identifiers and aliases.
- Distinguish native assets, canonical tokens, wrapped tokens, bridged representations and synthetic claims.
- Keep project identity separate from protocol identity and each network deployment.
- Maintain merge/split history for duplicate entities.
- Preserve source IDs and transformation versions.

## Environment boundaries
- Base Sepolia is a development/test environment and never contributes to production market/adoption metrics.
- Base mainnet provides actual Base activity and production contract context.
- Other mainnets are added through independently configured adapters and source registries.
- Environment, network namespace and chain ID are mandatory fields on chain-scoped records.
- Production writes remain disabled unless separately approved through release gates.

## Data ingestion
1. Fetch source payload.
2. Validate schema and network identity.
3. Store immutable raw reference/hash.
4. Normalize into versioned canonical schema.
5. Deduplicate using chain-scoped identifiers and aliases.
6. Reconcile provider conflicts and block finality.
7. Calculate derived metrics with versioned methodology.
8. Publish only with freshness and provenance metadata.

## Reliability
Public RPC endpoints are bootstrap/test sources, not production SLAs. Add retry/backoff, rate limits, circuit breakers, provider health, reorg-aware indexing, checkpointing and backfill before claiming reliable historical coverage.
