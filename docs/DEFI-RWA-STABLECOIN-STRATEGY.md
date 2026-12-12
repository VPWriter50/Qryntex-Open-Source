# Qryntex 2.0 — DeFi, Stablecoin and RWA Product Strategy

## Product principle
Qryntex is an intelligence, workflow and developer platform—not a bank, exchange, custodian, issuer, broker, investment adviser or smart-contract auditor. Financial-product features must be evidence-led, jurisdiction-aware and designed around user control. Do not imply that a token is legally enforceable, fully backed, redeemable or safe merely because it exists on-chain.

## DeFi intelligence
### User jobs
- Discover protocols, pools and markets across supported chains.
- Compare TVL, liquidity, volume, reported APY, incentives and historical changes.
- Understand pool composition, collateral, leverage, oracle and liquidation dependencies.
- Monitor governance, upgrades, privileged roles, bridge dependencies and incidents.
- Track yield sustainability and distinguish organic fees from temporary token incentives.

### Data model
Protocol → deployment → contract → market/pool → asset pair → liquidity/volume snapshots → yield observations → risk observations → source evidence.
Every observation records provider, timestamp, chain, contract/pool ID, units and methodology. APY is a provider-reported annualized estimate, not a promised return. Do not rank by APY alone.

### Initial public integration
DefiLlama protocol directory, chain TVL and yield-pool feed; DEX Screener pair discovery. These are discovery feeds, not a complete market index or verified audit. Future ingestion should add pool history, fee/revenue context, token incentives, utilization, borrow rates, collateral quality, liquidation history and source conflict handling.

## Stablecoin intelligence
### User jobs
- Compare issuers, reserve models, redemption rights, chains and distribution.
- Monitor reported supply, chain distribution, market price, liquidity and deviations from intended peg.
- Map wallets, bridges, exchanges, custodians and payment providers.
- Evaluate treasury, supplier payment, payroll, remittance and merchant settlement workflows.
- Monitor issuer disclosures, reserve attestations, legal terms, blacklist/freeze powers and incident history.

### Required evidence
Issuer identity and jurisdiction; token contracts by chain; peg denomination; reserve assets and custodian; attestation/audit scope and date; redemption eligibility, timing and fees; freeze/blacklist controls; bridge/wrapped-token lineage; market-price venues and liquidity; supply source and timestamp.
A market price near one unit is not proof of redeemability or reserve quality. Transfer counts are not proof of real-world payments or commerce.

### Commercial workflows
- Cross-border supplier and contractor settlement research.
- Merchant checkout and payout provider comparison.
- Treasury exposure, liquidity and reconciliation monitoring.
- Payment corridor and on/off-ramp mapping.
- Stablecoin issuer and infrastructure due diligence.

## Real-world asset intelligence
### Coverage categories
Tokenized treasury products and money-market funds; private credit and receivables; commodities; real estate; infrastructure and project finance; tokenized funds and securities where lawful.

### Required evidence graph
Underlying asset → issuer/originator → legal vehicle → beneficial/contractual rights → custodian → servicer → valuation source → attestation/audit → token contract → transfer restrictions → redemption/exit path.
Record jurisdiction, investor eligibility, lockups, fees, default/impairment, valuation cadence, conflicts, insurance and recourse. Distinguish on-chain token supply from the value of verified underlying assets.

### RWA screening dimensions
- Asset existence, title/claim and legal enforceability.
- Issuer/originator and counterparty concentration.
- Custody, segregation, insurance and servicing controls.
- Valuation independence, frequency and methodology.
- Reserve/asset attestation scope, date and exceptions.
- Redemption mechanics, gates, liquidity and transfer restrictions.
- Smart-contract controls, upgrade keys, allowlists and pause powers.
- Jurisdiction, investor eligibility and regulatory status.

### Commercial workflows
Issuer and product discovery; institutional diligence; collateral and concentration monitoring; treasury product comparison; fund/asset manager intelligence; ecosystem and infrastructure mapping.

## Multi-chain product design
Base is the first-class build and developer environment. The platform data model must support EVM networks through chain IDs, network-scoped contract addresses and provider adapters. Non-EVM chains require separate address, transaction, finality and token standards adapters—not forced EVM assumptions.

Keep three data classes distinct:
1. Testnet telemetry for development and QA.
2. Mainnet on-chain observations for real network activity.
3. Provider/issuer-reported off-chain facts for markets, reserves, legal claims and asset backing.

Cross-chain bridges, wrapped assets and canonical assets must be modelled as linked but distinct entities. Never add duplicated bridged supply together as if it were unique underlying capital.

## Monetization
Pro research: advanced protocol/pool comparisons, stablecoin and RWA diligence, alerts, watchlists and cited exports.
Institutional: portfolio/treasury workspaces, risk monitoring, shared review and custom ecosystem coverage.
Ecosystem services: chain landscape reports, stablecoin/payment infrastructure maps, RWA ecosystem mapping and grant/project analysis.
Developer: read-only APIs, event feeds, SDKs and integrations after source rights and reliability are proven.
Research services: scoped diligence and sector reports with methodology and limitations.

## Product safety
No yield promises, investment recommendations, legal conclusions, audit certifications or guaranteed backing claims. Sponsored listings must be disclosed and isolated from verification, rankings and risk findings. Do not enable token issuance, custody, transfers or mainnet writes as a side effect of an intelligence feature.
