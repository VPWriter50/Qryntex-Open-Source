# Qryntex product parity and commercial roadmap

This document compares the read-only private pilot source with the independent open-source development product. The private pilot repository is inspected only; it is not modified or copied.

## Pilot capability inventory

The pilot source currently exposes these modules in `src/components/modules` and its application navigation:

| Pilot module | Current open-source counterpart | Porting assessment |
|---|---|---|
| Market & Pulse | Intelligence Overview + Market Intelligence | Partial; add sentiment, richer market filters and sourced signals. |
| DeFi & Yields | DeFi Intelligence | Partial; existing public protocol/yield data needs better venue, lending and pool coverage. |
| Security Scanner | Security Centre | Not equivalent yet; add evidence-backed checks only, never label a token safe from a single provider. |
| Exchanges (CEX/DEX) | Trade & Liquidity | Partial; current DEX pair discovery only. CEX venue data and market-quality comparisons remain. |
| Airdrops & Campaigns | None | Port opportunity records, eligibility evidence, checklists and user bookmarks; do not imply guaranteed rewards. |
| Launchpads & IDO/ICO | Projects & Capital | Missing dedicated sale lifecycle, allocation, vesting and launchpad directory. |
| Fundraising & Rounds | Projects & Capital | Missing structured round database, dates, amounts, investors and source provenance. |
| VCs & Investors | Projects & Capital | Missing investor profiles, theses, portfolios and sourced deal links. |
| Crypto News & Alpha | None | Port a source-attributed news feed with duplicate grouping and timestamps. |
| Articles & Research | Research Desk | Partial; add editorial library, saved briefs and reading workflows. |
| Events & Hackathons | None | Port calendar, deadlines, grants and bookmarks with timezone-aware dates. |
| Wallet Profiler | Wallet & Portfolio | Partial; current build reads Base native balances only. No behavioral labels or risk scoring yet. |
| Cross-Chain Swap | Trade & Liquidity | Pilot module is a directory/calculator utility, not a live swap executor. In-app swap execution remains a separate reviewed integration. |
| Trader & Dev Tools | Base Developer Lab | Partial; Base Sepolia RPC and contract inspection tools already exist. |

## Additional pilot application capabilities

- Persistent watchlist and bookmarks for wallets, sales, unlocks, grants, events and airdrop checklists.
- Command palette, theme preference, admin/configuration surface, legal modal, sponsorship and Pro membership UI.
- AI research briefs in selected modules.

The current independent build now has a local asset watchlist and price-threshold UI. It does not yet port the full pilot watchlist model or cross-device synchronization.

## Product architecture and sequencing

### Phase 1 — User retention and research utility
- Wallet-aware watchlists, saved projects, asset alerts and event bookmarks.
- News and event feeds with source attribution, deduplication and freshness.
- Fundraising, investor, launchpad and campaign datasets with evidence links.
- Research briefs and reusable due-diligence workspaces.

### Phase 2 — Trading and onchain operations
- Quote-only routing adapter for Base with route provenance and quote expiry.
- Transaction simulation, price impact, minimum received, gas and token risk checks.
- Explicit wallet approvals and signing only after independent security review.
- Multi-chain route discovery with chain-specific execution guards.

### Phase 3 — Business workflows
- Stablecoin payments and settlement monitoring.
- Treasury and liquidity operations, reconciliation and compliance evidence.
- RWA issuer, legal, custody, backing, servicing and redemption diligence.
- Developer APIs and paid team workspaces.

### Phase 4 — TradFi and finance intelligence
- Equities and investment research, market data licensing, portfolio analytics and institutional workflows.
- Legal, licensing, suitability and jurisdictional review before any regulated financial service functionality.

## Commercial principles

- Sell decision-grade workflows, reliable data coverage, monitoring, APIs and team collaboration—not a generic dashboard.
- Keep source, timestamp, confidence and coverage visible for every material claim.
- Separate provider-reported data, onchain-observed facts, analyst conclusions and AI-generated drafts.
- Never fabricate historic coverage, verified backing, security status, user counts or market adoption.
- Test all wallet writes on Base Sepolia first; mainnet actions require explicit user confirmation and separate release controls.
- Keep the private pilot and live production repository untouched during open-source product development.
