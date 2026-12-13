# Qryntex 2.0 — Multichain-Native Architecture

## Product decision

Qryntex is multichain-native by architecture and Base-first by initial execution.

We will continue building and validating the current product on **Base Sepolia (CAIP-2: `eip155:84532`)**. The architecture, canonical identifiers, data model and adapter boundaries must support expansion to other networks without rewriting product modules. Base Sepolia remains the only network authorized for transaction writes in the current pilot.

Multichain is a product vision and staged expansion commitment—not a claim that every listed chain, protocol, wallet flow or feature is already integrated.

## Network expansion sequence

| Stage | Network scope | Intended role | Current write policy |
|---|---|---|---|
| Initial | Base Sepolia | Primary testnet execution, contract QA and product validation | Testnet writes only, explicit wallet confirmation |
| Existing Base context | Base Mainnet | Base ecosystem, market/protocol intelligence and read-only inspection | Disabled |
| Expansion wave 1 | Ethereum, Arbitrum One, OP Mainnet, Polygon PoS | Research, market/protocol comparisons, then separately validated read adapters | Disabled |
| Expansion wave 2 | Additional EVM networks selected by user demand and reliable free data coverage | Adapter-led research and read support | Disabled until separately approved |
| Expansion wave 3 | Solana and other non-EVM ecosystems | Dedicated namespace, account, token and transaction adapters | Disabled; separate engineering and security review |

Order is a roadmap, not a promise of delivery dates or complete feature parity. Add a network only when its identity, source coverage, terms, reliability and feature boundaries can be described accurately.

## Canonical chain registry

Every network-scoped record must carry a canonical CAIP-2 identifier (for EVM networks, `eip155:<chainId>`) alongside the human-readable slug. Do not use a bare chain ID as a globally unique identifier across ecosystems.

Registry fields:
- CAIP-2 namespace and reference, EVM chain ID where applicable, canonical slug and display name.
- Mainnet/testnet environment, native currency and explorer.
- RPC configuration reference (never a secret embedded in frontend code).
- Role and independently declared capabilities: market data, protocol discovery, chain metrics, wallet reads, contract reads and testnet writes.
- Explicit write-enabled state. Default deny; only Base Sepolia is enabled for the current pilot.
- Provider/source health, last successful observation and data freshness belong to adapter/runtime status, not static chain identity.

The first code registry is intentionally limited to EVM networks. Non-EVM networks must use their own namespace and adapter model; do not force them into EVM assumptions.

## Adapter boundaries

- **Chain adapter:** RPC, blocks, transactions, logs, finality and reorg handling.
- **Token adapter:** native and token standards, decimals, metadata and transfer semantics.
- **Protocol adapter:** deployments, contracts, markets and protocol-specific events.
- **Market adapter:** asset IDs, venues, quote currencies and provider timestamps.
- **Bridge adapter:** source/destination networks, canonical asset lineage, messages and settlement status. Begin read-only; bridge execution remains gated.
- **Off-chain evidence adapter:** issuer disclosures, legal documents, audits, attestations and provider datasets.

Adapters normalize into canonical records but preserve original raw payload references, source-specific fields, timestamps and transformation versions.

## Identity and lineage

- Contract identity is (namespace, chain reference, normalized address), not address alone.
- Asset identity is not symbol alone; link provider IDs, contract addresses, issuer identifiers and aliases.
- Distinguish native assets, canonical tokens, wrapped tokens, bridged representations and synthetic claims.
- Keep project identity separate from protocol identity and each network deployment.
- Maintain merge/split history for duplicate entities.
- Preserve source IDs and transformation versions.

## Environment and execution boundaries

- Base Sepolia is a development/test environment and never contributes to production market/adoption metrics.
- Base mainnet provides actual Base activity and production contract context, read-only in the current product.
- Other mainnets begin as research/data coverage only; a registry entry does not activate wallet or contract access.
- Environment, namespace and chain reference are mandatory on chain-scoped records.
- No cross-chain signing, bridging, token movement or mainnet writes are enabled by this architecture foundation.
- Any future write support requires a chain-specific contract inventory, threat model, independent testing, user-facing risk disclosures and explicit release approval.

## Data ingestion

1. Fetch a provider/source payload.
2. Validate schema, namespace and network identity.
3. Store immutable raw reference/hash where persistence is available.
4. Normalize into a versioned canonical schema.
5. Deduplicate using chain-scoped identifiers and aliases.
6. Reconcile provider conflicts and block finality.
7. Calculate derived metrics with versioned methodology.
8. Publish with freshness, attribution and provenance metadata.

## Reliability and zero-cost policy

Free public APIs and public RPC endpoints are suitable for development, light reads and carefully cached research—not production SLAs or high-volume indexing. Use bounded requests, retry/backoff, caching, circuit breakers, provider health and graceful degradation. Add reorg-aware indexing, checkpointing and backfill before claiming reliable historical coverage.

Do not add paid RPC, data subscriptions, domains, hosting or new infrastructure without explicit approval. Do not embed provider secrets in browser bundles. If a free endpoint is unavailable or rate-limited, show source status and last update rather than silently presenting stale values as live.
