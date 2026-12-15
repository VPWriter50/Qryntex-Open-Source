# Qryntex 2.0 Product Architecture

## Core concept
Qryntex is a unified intelligence workspace. Its differentiation should come from connecting evidence across markets, ecosystems, projects, capital, contracts, wallets and research—not simply showing more charts.

## Smart Account as shared account context

The Smart Account is the central user account experience across Payments, Business and Markets, with identity, intelligence and community capabilities available through the same six-division shell. Its architecture is composed from reusable account, identity/attestation, token vault, escrow, payment routing, swap/conversion, simulation, read-only data, policy/compliance and event/accounting primitives. This is a target architecture; each primitive must retain an implementation and capability status. Reuse existing wallet authentication, Base Sepolia settlement, Approval Guard, swap and business workflows before introducing parallel implementations. See [Qryntex Smart Account & Financial Super-App](QRYNTEX_SMART_ACCOUNT_AND_FINANCIAL_SUPERAPP.md).

## User groups and jobs
| User group | Primary job |
|---|---|
| Researchers and analysts | Verify claims, compare projects, track narratives, produce research |
| Founders and Web3 teams | Understand ecosystem positioning, competitors, grants, investors and traction |
| Venture funds and angels | Source opportunities, monitor portfolios, assess projects and capital |
| Ecosystem teams | Measure ecosystem coverage, project health, grants, developer activity and gaps |
| Developers and auditors | Inspect networks, contracts, events, tokens and wallets |
| Traders and advanced users | Monitor market structure, liquidity, token risks and watchlists |
| Educators and communities | Learn protocols, networks, token design and market concepts |

## Experience principles
Premium dark-first visual system with accessible light mode. Dense but readable information hierarchy. Every important metric has a source, timestamp, unit, network and status. Clearly distinguish live, cached, stale, estimated and unavailable data. Testnet and mainnet are visually and semantically distinct. Provide search, filters, drill-downs, saved views, cross-module handoffs, responsive layouts, keyboard navigation and accessible contrast.

## Data domains
- Network: chain, RPC provider, block, transaction, event, contract.
- Market: asset, quote, market snapshot, exchange, DEX pair, liquidity pool.
- Ecosystem: chain, protocol, project, category, deployment, integration, grant, event.
- Capital: funding round, investor, accelerator, grant, token unlock, launchpad.
- Security: contract verification, proxy, privilege, finding, evidence, risk observation.
- Research: source, claim, evidence, brief, analyst review, watchlist.
- Quality: provider, ingestion run, normalized record, freshness, confidence, conflict, error.

## Trust model
A displayed record is not automatically a verified fact. Preserve original provider and source URL, retrieved-at timestamp, provider timestamp, network and contract identifiers, transformation version, confidence, verification state, conflicts and missing fields.

## Testnet/mainnet boundary
Base Sepolia is for developer workflows, contract experiments, wallet tests and controlled demonstrations. Base mainnet data may be used for ecosystem/market context but must be labelled as mainnet. Never use testnet balances, transactions, tokens or activity as real financial market data.

## Target architecture
1. UI and workflow modules.
2. Typed domain models and normalization.
3. Provider adapters and source registry.
4. Persistence/cache layer.
5. Scheduled ingestion and verification jobs.
6. Optional AI-assisted research with citations and human approval.

The current browser adapters are a bootstrap, not a complete historical data platform. Persistence and ingestion choices must be reviewed for free-tier limits, security, retention and provider terms.
