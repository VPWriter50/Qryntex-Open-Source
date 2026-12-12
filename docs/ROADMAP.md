# Qryntex 2.0 — Build Roadmap

This roadmap keeps the first release practical, verifiable, and independent from the existing Qryntex deployment.

## Phase 1 — Base Sepolia developer foundation

- [x] Establish a clean repository independent from legacy Qryntex source.
- [x] Add a React + TypeScript + Vite application shell.
- [x] Add read-only Base Sepolia RPC diagnostics.
- [x] Add optional injected-wallet inspection without signing or transactions.
- [x] Add an automated TypeScript and production-build workflow.
- [ ] Obtain a passing CI build.
- [ ] Add browser-level smoke tests and responsive review.

## Phase 2 — Base ecosystem intelligence

- [ ] Define canonical ecosystem, protocol, token, contract, and chain entities.
- [ ] Add source registry, attribution, update timestamps, and confidence metadata.
- [ ] Separate official ecosystem records from community-submitted records.
- [ ] Add Base ecosystem directory and evidence-backed project profiles.

## Phase 3 — Project and contract intelligence

- [ ] Add verified contract-address records and explorer references.
- [ ] Record deployment chain, deployer where publicly available, verification status, and source links.
- [ ] Add project funding and team information only where evidence is attributable.
- [ ] Flag unknown, stale, and conflicting fields instead of inventing values.

## Phase 4 — On-chain intelligence

- [ ] Start with public Base data and documented free endpoints.
- [ ] Track block freshness, contract events, and selected public metrics.
- [ ] Record provider limits and ingestion failures.
- [ ] Never represent testnet activity as mainnet adoption or market activity.

## Phase 5 — Research and data quality

- [ ] Source registry and provenance for every important claim.
- [ ] Freshness, confidence, completeness, duplicate, and conflict checks.
- [ ] Human review before publishing high-impact research.
- [ ] Clear distinction between sourced facts, estimates, and analysis.

## Operating constraints

- Target a zero-cost development path; no paid APIs, domains, or hosting without explicit approval.
- Respect provider terms, rate limits, and redistribution restrictions.
- Keep secrets and private credentials out of browser code and Git history.
- No mainnet transactions, signing flows, or production deployments in the initial milestone.
- The existing Qryntex production and private repositories are out of scope and must remain untouched.
