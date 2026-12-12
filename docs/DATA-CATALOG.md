# Qryntex 2.0 — Canonical Data Catalog

| Domain | Canonical entities | Core fields | Evidence and quality rules |
|---|---|---|---|
| Network | Chain, block, transaction, log, contract | chain ID, hash, block, timestamp, address, topics | Network-scoped IDs; retain block/source |
| Market | Asset, quote, market snapshot, exchange, pool | contract, symbol, price, cap, volume, liquidity | Currency/unit, provider timestamp, source |
| DeFi | Protocol, market, vault, pool, position, strategy | chain, contract, TVL, rates, utilization, rewards, liquidity | APR/APY methodology; avoid double-counting and TVL/inflow confusion |
| Stablecoin | Issuer, stablecoin, reserve, attestation, peg, deployment | issuer, collateral, reserve evidence, supply, chain, redemption, privileges | Supply scope, bridged/canonical status, reserve date and redemption evidence |
| RWA | Asset, issuer, SPV, product, custodian, attestation, redemption | asset class, jurisdiction, legal rights, custody, valuation, terms, token | Primary legal/issuer evidence; never infer backing or ownership from token alone |
| Ecosystem | Ecosystem, protocol, deployment, category, grant, event | canonical slug, chain, contract, category, dates | Separate project identity from deployment |
| Project | Project, organization, person, product, integration | canonical name, aliases, URLs, claims | Each material claim linked to evidence |
| Capital | Investor, fund, round, grant, launchpad, unlock | amount, currency, date, stage, participants | Announced vs confirmed vs estimated |
| On-chain | Wallet, token, holder snapshot, transfer, interaction | address, chain, token, quantity, block | Never infer identity from address alone |
| Security | Finding, privilege, proxy, verification, observation | severity, method, evidence, observed-at | Explainable signals; not an audit verdict |
| Research | Source, claim, evidence, brief, review | URL, excerpt/hash, retrieved-at, reviewer | Source capture and review history |
| Quality | Provider, ingestion run, conflict, freshness, schema | status, latency, coverage, version, error | Retain raw payload reference and transformation |

## Common provenance envelope
- provider_id, provider_name, source_url
- retrieved_at (UTC), provider_updated_at when available
- network_scope, chain_id, contract_address where relevant
- unit, currency, methodology, adapter_version
- freshness_state, confidence, verification_state
- raw_record_hash or retained raw-source reference
- review_status, conflict_group_id, supersedes_record_id

## Entity identity
Use stable internal UUIDs and provider-specific external IDs. Chain deployments use chain ID + environment + normalized contract address; bridged assets link to canonical origin to prevent double counting. Contract addresses are unique only within a chain; token symbols and project names are not unique keys. Maintain aliases and merge history rather than deleting identity history.

## Publication states
unreviewed → machine_checked → analyst_reviewed → published. Conflicts or material changes can return a record to review. AI output cannot advance a claim to verified without evidence and human review.
