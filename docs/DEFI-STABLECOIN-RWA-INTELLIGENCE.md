# Qryntex 2.0 — DeFi, Stablecoin and RWA Intelligence

## Product architecture
Qryntex is Base-first and multi-chain by design. The chain registry is extensible; each record is scoped to a chain ID and environment. Base Sepolia is the primary test environment for Qryntex's own integrations and contract workflows. Mainnet metrics describe real economic activity and are sourced independently.

## DeFi intelligence
Track:
- Protocol registry, categories, deployments, contracts and supported chains.
- TVL snapshots with provider, timestamp, methodology and chain attribution.
- DEX pools, token pairs, liquidity depth, volume, fees and pool age where sourced.
- Lending markets: supplied/borrowed assets, utilization, rates, collateral factors and liquidation parameters.
- Yield opportunities: source protocol, strategy, underlying exposure, reward emissions, lockups and withdrawal constraints.
- Liquid staking/restaking: underlying asset, exchange rate, validator/operator exposure, withdrawal queue and slashing assumptions.
- Derivatives/perpetuals: open interest, funding, liquidations and venue-specific methodology where licensed sources exist.
- Risk context: oracle dependencies, bridge exposure, admin controls, concentration and composability.

Never label APY as guaranteed. Distinguish reward APR from sustainable yield, and TVL from unique capital or net inflows. Avoid double-counting assets reused across protocols.

## Stablecoin intelligence
Track:
- Issuer, token, legal entity, jurisdiction and redemption policy.
- Fiat-backed, crypto-collateralized, commodity-backed, synthetic and algorithmic design labels.
- Reserve composition, attestations/audits, publication cadence and auditor identity.
- Chain deployments, contract addresses, decimals, canonical/bridged status and supply snapshots.
- Transfer volume/count, active addresses and payment/settlement signals where available.
- Liquidity, pool depth, venue concentration, peg deviations and redemption constraints.
- Freeze/blacklist/pause/mint/burn privileges and upgrade controls.
- Cross-chain bridge and wrapped-asset dependencies.

A supply metric across all chains must not be represented as Base-only supply. Circulating supply, on-chain supply, market cap and reserve value are different measures.

## RWA intelligence
Asset classes:
- Tokenized cash and government securities.
- Private credit and receivables.
- Commodities and precious metals.
- Real estate and infrastructure.
- Funds and other securities/financial products.

For each product, capture:
- Underlying asset, issuer, SPV/fund and jurisdiction.
- Legal rights represented by the token, transfer restrictions and eligible investor rules.
- Custodian, administrator, servicer, valuation agent and auditor.
- Reserve/asset attestations, audit documents, valuation methodology and reporting dates.
- Redemption process, minimums, fees, gates, settlement time and liquidity limits.
- Token contract, chain, admin privileges, transfer controls, oracle and bridge exposure.
- Default, counterparty, legal, operational, liquidity and technology risks.

On-chain tokenization is not proof of legal ownership, enforceable redemption or asset backing. Do not call a product "fully backed", "regulated" or "audited" without linked primary evidence and jurisdiction-specific review.

## Multi-chain model
- Chain identity is numeric chain ID plus namespace; chain names are labels, never primary keys.
- Separate canonical project identity from each chain deployment.
- Store contract addresses with chain ID and environment.
- Normalize timestamps to UTC and quantities with token decimals.
- Keep testnet records in isolated namespaces; exclude them from production economic aggregates.
- Record bridges/wrapped representations to avoid double counting and to trace canonical asset origin.

## Business workflows
1. Compare DeFi protocol risk and liquidity before allocation.
2. Identify stablecoin distribution, payment rails and issuer concentration.
3. Discover tokenized treasury/private-credit products and perform issuer/asset diligence.
4. Map chain ecosystems and protocol deployment expansion.
5. Produce cited investment, ecosystem and risk briefs.
6. Monitor changes in supply, liquidity, admin privileges, redemption terms and protocol metrics.

## Publication controls
Every claim links to primary or reputable secondary evidence, with retrieval date and scope. Provider category matches are discovery hints, not verified classifications. Human review is required for legal, issuer, backing, regulatory and security claims.
