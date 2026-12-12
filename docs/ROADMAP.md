# Qryntex 2.0 Product & Engineering Roadmap

## Product ambition
Build a research-grade, Base-first Web3 intelligence platform that improves on the existing pilot across experience, data coverage, verification, workflows and commercial use cases. Preserve the pilot's premium visual direction while rebuilding the foundations independently.

## Implemented foundation
- [x] Independent public development repository.
- [x] React + TypeScript + Vite application and responsive design system.
- [x] Multi-module navigation and workspace layout.
- [x] Live global market and asset feeds.
- [x] Base mainnet protocol and TVL discovery.
- [x] Base DEX pair and stablecoin footprint feeds.
- [x] Base Sepolia read-only RPC diagnostics.
- [x] Per-source status, timestamps, latency and error visibility.
- [x] Explicit testnet/mainnet data separation.
- [x] GitHub Actions TypeScript and production build check (initial foundation commit).
- [ ] Verify the newest expanded build in CI and fix compiler/runtime issues.

## Product divisions
1. Market Intelligence — global market overview, asset prices, market cap, volume, dominance, liquidity, stablecoins, DEX structure, cross-chain comparisons and snapshots.
2. Ecosystem Intelligence — Base directory, chain health, protocol categories, deployments, ecosystem growth, infrastructure, grants, events and developer activity.
3. Project Intelligence — identity, team, product, business model, technology, contracts, tokenomics, traction, partnerships, risks and evidence quality.
4. Capital Intelligence — funding rounds, investors, accelerators, grants, launchpads, token unlocks and public funding signals. Every round needs attributable evidence.
5. On-Chain Intelligence — blocks, transactions, events, contracts, tokens, wallets, holders and protocol usage.
6. Research Intelligence — evidence collection, source comparison, claim extraction, briefs, due diligence, watchlists and human review.
7. Security Intelligence — verified source, proxy/upgradeability, privileged roles, mint/freeze controls, tax/transfer behaviour, holder concentration, liquidity and risk evidence. Never present automated output as a formal audit.
8. Developer Tools — Base Sepolia inspector, RPC diagnostics, wallet connection, contract read workbench, ABI utilities, event/log explorer and deployment references.

## Shared Data Quality & Verification Centre
Provider registry and terms; source URL and attribution; retrieval timestamp and schema version; freshness thresholds; field-level confidence and completeness; duplicate and conflict detection; provider health, latency, quotas and error logs; human review and publication status.

## Delivery sequence
1. Foundation: build, browser smoke tests, design review, accessibility and error states.
2. Data layer: typed adapters, normalization, source registry, entity IDs, caching policy, freshness metadata and provider limits.
3. Base ecosystem: protocols, projects, contracts, tokens, stablecoins, DEX venues, infrastructure, grants and events.
4. On-chain lab: block/log explorer, contract reads, wallet inspector, token and address profiles.
5. Project/capital intelligence: evidence-backed profiles, fundraising, investors, grants, unlocks and launchpads.
6. Security and research: multi-source evidence, research briefs, due diligence and verification.
7. Persistence and collaboration: saved watchlists, research workspaces, exports and secure accounts only after free-tier/security review.
8. Pilot readiness: source/license audit, threat model, rate-limit tests, privacy review and documentation.
9. Commercial readiness: after validation, legal review, support and sustainable data/infrastructure plan.

## Zero-cost constraints
Use free public APIs and RPC within documented limits and terms. No paid APIs, domains, hosting or AI services without explicit approval. Do not build high-volume production indexing on rate-limited public RPC. Keep secrets out of frontend bundles. No real funds or mainnet transaction execution during testnet-first development. Testnet tokens have no monetary value.

## Business hypotheses
Research subscriptions; project due-diligence reports; ecosystem intelligence; licensed data/API access; disclosed sponsored listings/research; developer utilities; institutional and white-label research. These are hypotheses, not existing revenue or partnerships.
