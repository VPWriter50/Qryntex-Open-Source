# Stablecoin Value-Capture Intelligence

## Purpose

The Stablecoin Intelligence workspace treats stablecoins as financial infrastructure and maps economic activity across five layers:

1. Reserves and reserve service providers
2. Issuers
3. Distribution: exchanges, wallets, payment networks and on/off-ramps
4. Applications: merchants, fintech, treasury, remittance, lending and settlement
5. Users and blockchains

The analytical question is not only how much supply exists, but who owns distribution, where balances are used, which workflows create recurring demand, and which participants capture fees, spreads, reserve income or software revenue.

## Current implementation

The first implementation reuses the existing stablecoin provider feed and adds:

- Provider-returned stablecoin directory and chain footprint.
- Provider-reported circulating pegged USD values, aggregated only across the returned asset set.
- Base chain presence count.
- A price-deviation indicator for returned assets whose peg type is `peggedUSD` and whose price is available. A deviation of at least 1% is a monitoring flag, not a diagnosis.
- Top-five asset share of returned supply. This is asset-level concentration, not issuer-level concentration.
- Search and chain filters.
- Explicit provider status, source endpoint, retrieval timestamp and latency where available.
- A value-chain framework, economic capture map and a list of missing measurement categories.

No missing field is replaced with a fabricated value. If the provider is unavailable, the interface reports that state.

## Measurement model

### Supply and reserve layer

- Circulating supply by asset, chain and issuer (where attribution is reliable)
- Reserve composition, maturity, duration and custody counterparties
- Reserve income and operating cost disclosures
- Redemption terms, redemption capacity and concentration
- Attestation or audit publication date, scope and assurance type

Supply is not issuer profit. Reserve income depends on asset composition, rates, costs and contractual arrangements. A reserve attestation is not automatically a full financial audit.

### Distribution layer

- Exchange and market-maker depth, spreads and venue concentration
- Wallet and payment integrations
- Fiat on/off-ramp coverage and geographic availability
- Merchant acceptance and payout reach
- Existing balances, recurring activity and switching costs

An integration announcement is not proof of active usage or monetization.

### Application and user layer

- Payment, payroll, remittance and merchant settlement activity
- Corporate treasury and B2B payment flows
- Adjusted transfer activity and counterparties
- Repeat usage and retention where measurable
- Application revenue mechanisms: processing, FX, treasury software, lending and service fees

Raw transfer counts can include exchange churn, bots, bridge movements, internal treasury activity and contract operations. Do not label raw transfers as commerce or real-world adoption.

### Blockchain layer

- Stablecoin transfer fees and blockspace consumption
- Stablecoin-related active contracts and counterparties
- Network fee contribution with methodology and denominator disclosed

A chain's total fees cannot be attributed to stablecoins without a defensible attribution method.

## Value-capture categories

| Layer | Potential capture | Evidence needed |
|---|---|---|
| Reserves | Custody, asset-management and cash-management economics | Reserve disclosures and provider contracts |
| Issuer | Reserve income, issuance/redemption fees and enterprise services | Financial disclosures, reserve reports and fee schedules |
| Exchange | Trading fees, spreads and conversion | Venue volume, fee schedules and market-quality checks |
| Wallet / distribution | Conversion, payment, custody and embedded-finance services | Product terms, integrations and monetization disclosures |
| Application | Processing, FX, treasury software and lending | Product pricing, transaction evidence and company disclosures |
| Blockchain | Fees and blockspace demand | Attributed on-chain activity and network fee data |

## Interpretation rules

- Market capitalization and circulating supply are not sufficient proxies for adoption, velocity, revenue or profit.
- Stablecoin transfer counts are not equivalent to payment volume.
- A price deviation is a signal to investigate, not proof of insolvency or redemption failure.
- Yield must be assessed by source and risk: reserve-backed income differs from lending, leverage, liquidity incentives and credit exposure.
- Distinguish issuer-level concentration from asset-level concentration.
- Preserve the provider, endpoint, retrieval time, units, coverage and transformation logic for every metric.
- Separate observed data, issuer claims, analyst interpretation and hypotheses.
- Do not infer reserve quality or redemption capacity from market price alone.

## Known gaps / next implementation stages

1. Issuer and legal-entity registry with primary-source links.
2. Reserve disclosure ingestion with report date, asset classes, auditor/attestor and scope.
3. Chain-level supply history and net issuance/redemption events.
4. Transfer activity normalized for exchange churn, bridges and contract activity.
5. Distribution graph: wallets, exchanges, payment providers, ramps and merchants.
6. Application usage and revenue disclosures.
7. Cross-layer concentration, switching-cost and dependency analysis.
8. Historical snapshots, freshness monitoring and corroboration.

The current page is a first-stage research interface, not a complete stablecoin data product. Issuer economics, actual payment usage, velocity, distribution strength and application revenue are not yet indexed.

## Safety and scope

Qryntex is an intelligence and workflow platform. This module does not issue, custody, redeem, transfer or manage stablecoins. It does not provide investment advice, guarantee peg stability or certify issuer solvency. No token deployment, wallet signing or mainnet transaction is part of this feature.
