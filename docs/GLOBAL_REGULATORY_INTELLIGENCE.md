# Qryntex Global Regulatory Intelligence — Testnet MVP

**Status:** Research workspace prototype  
**Scope:** India, EU, UK, US, Singapore, UAE, Canada, Australia, Japan, Hong Kong, Switzerland, South Korea, Brazil and South Africa  
**Cost policy:** Zero-cost-first; browser-local research records; no paid legal-data API or new hosted backend  
**Last updated:** 13 December 2026

## Purpose

Regulatory Intelligence is an integrated Qryntex research workspace. It provides a structured country explorer, regulator/source directory, topic inventory, product activity perimeter, counsel questions, local review notes and JSON export.

It is not a legal opinion, compliance certification, regulatory approval, licence, or guarantee that a Qryntex feature may be offered in a jurisdiction. The UI's "Source review logged" status records a user's research activity only; it does not mean counsel has cleared the activity or that the law has been independently verified.

## Zero-cost architecture

- React + TypeScript component in the existing Qryntex frontend.
- Static, curated starter profiles and links to public regulator / legislation portals.
- Browser localStorage for research notes and review states.
- User-initiated JSON export for portability and backup.
- No new Worker, D1 database, paid API, subscription, external SDK or secret.
- No personal/customer identity documents or confidential client data should be entered into local notes.
- No server synchronisation or cross-device backup is implemented.

This is a research seed dataset, not a live legal update feed. Public regulator portals must be checked manually. A link to a regulator homepage does not verify that a particular statute, rule, commencement date or interpretation remains current.

## Jurisdiction coverage

1. India
2. European Union
3. United Kingdom
4. United States
5. Singapore
6. United Arab Emirates
7. Canada
8. Australia
9. Japan
10. Hong Kong
11. Switzerland
12. South Korea
13. Brazil
14. South Africa

Each profile supplies an initial authority directory, framework/topic checklist and counsel questions. The exact scope may depend on the operator, establishment, user, counterparties, asset, custody/control model, transaction flow, marketing and local nexus.

## DeFi-native product activity perimeter

Qryntex is DeFi-native. Regulatory Intelligence must classify the actual protocol primitive, user journey and operator role—not flatten the product into a generic compliance checklist. Assess these separately:

- DEX interfaces, swaps, AMMs, aggregators and transaction routing.
- Liquidity pools, LP positions, liquidity incentives and market-making functions.
- Lending, borrowing, collateral management and money markets.
- Yield vaults, staking, restaking and reward distribution.
- Stablecoins, collateral assets, reserves, redemption and depeg mechanisms.
- Bridges, cross-chain messaging, wrapped assets and transfer routing.
- Oracles, price feeds, data providers and protocol dependencies.
- DAO governance, proposals, voting, treasury execution and delegated control.
- Token issuance, deployment, distribution, incentives and promotion.
- Wallet connection, signing, simulation, transaction construction and execution.
- Custody, key control, smart-contract administration and upgrade authority.
- RWA tokenisation, tokenised funds and on-chain securities exposures.
- Protocol analytics: TVL, liquidity, fees, volume, risk and evidence provenance.
- Escrow, settlement and business payment integrations.
- KYC/KYB, AML, sanctions, travel-rule and monitoring touchpoints.
- Personal data, analytics, evidence and on-chain references.

For each feature, distinguish the protocol, front end, developer, operator, administrator, intermediary, issuer, validator, custodian and user roles. Map the exact asset, transaction flow, fees, discretion, control, territorial nexus and legal entity. A DeFi label, non-custodial design, smart contract or decentralised governance model is not by itself a legal classification or exemption.


## India — verified official-source starter records (checked 13 December 2026)

These records are a focused first pass for India. They do not settle whether any Qryntex module is a VDA service, payment system, securities activity or otherwise regulated; that depends on the precise role and flow.

| Source / instrument | Pinpoint and status | Qryntex relevance | Verification |
|---|---|---|---|
| Prevention of Money-laundering Act, 2002, read with Department of Revenue notification F. No. P-12011/12/2022-ES Cell-DOR (7 March 2023) | PMLA section 2(1)(sa)(vi) activity notification; official FIU-IND registration circular reproduces five notified activity classes: fiat/VDA exchange, VDA/VDA exchange, VDA transfer, safekeeping/administration or control instruments, and financial services related to an issuer's offer/sale. | Screen swaps/DEX or routing, transfer, custody/key-control, and issuer/token launch or distribution roles. Do not assume protocol analytics or a non-custodial UI automatically meets or avoids the definition. | FIU-IND registration circular dated 4 July 2023; checked against the official PDF. Exact current PMLA text and later amendments still require counsel verification. |
| FIU-IND, AML/CFT/CPF Guidelines for Reporting Entities Providing Services Related to Virtual Digital Assets (updated 8 January 2026) | Consolidated operational guidance for reporting entities under PMLA, PML Rules and related laws; includes CDD/KYC, ongoing due diligence, transaction monitoring, suspicious transaction reporting and record-keeping. | Relevant only after the operator/activity is classified as a covered reporting entity; use as a control checklist, not as proof that Qryntex is one. | Official FIU-IND PDF and downloads page checked 13 December 2026. |
| FIU-IND, 3rd revision of Circular for Registration of VDA Service Providers as Reporting Entity (15 September 2025) | Current registration-process source listed by FIU-IND downloads page at time of review. | If covered, registration workflow, principal officer/designated director, ownership and operational details require a separate entity-readiness workstream. | Official FIU-IND downloads page checked 13 December 2026; retrieve and verify complete circular before implementation. |
| RBI, Master Direction on Regulation of Payment Aggregators (15 September 2025; updated 11 November 2026) | Applies to bank and non-bank entities undertaking payment aggregator business; includes authorisation, merchant due diligence, escrow, governance, security and cross-border PA provisions. | Screen fiat payment collection, merchant settlement, escrow-account or cross-border payment integrations. A smart-contract escrow demo is not automatically a PA, but the real operating flow must be analysed. | RBI official master direction page checked 13 December 2026. |

Official primary sources:
- FIU-IND, 4 July 2023 VDA service-provider registration circular: https://fiuindia.gov.in/pdfs/downloads/VDASP04072023.pdf
- FIU-IND downloads index (lists 8 January 2026 AML/CFT/CPF Guidelines and 15 September 2025 third-revision registration circular): https://fiuindia.gov.in/files/downloads/downloads.html
- FIU-IND, AML/CFT/CPF Guidelines updated 8 January 2026: https://fiuindia.gov.in/pdfs/downloads/VDA08012026.pdf
- RBI, Master Direction on Regulation of Payment Aggregators (updated 11 November 2026): https://rbi.org.in/Scripts/BS_ViewMasterDirections.aspx?Id=12896
- RBI press release on the 2025 PA Directions: https://www.rbi.org.in/scripts/FS_PressRelease.aspx?prid=61218

**Important:** The five PMLA activity classes above are statutory activity categories reproduced in FIU-IND guidance; this is not a conclusion that every DEX, DAO, bridge, interface, analytics provider or Qryntex feature is a VDA service provider. The facts, control, business model, and legal interpretation matter. Record contrary or uncertain views rather than force a yes/no answer.

## Evidence standard for future records

Every substantive rule record should include:

- Jurisdiction and regulator.
- Instrument title and exact legal citation (article, section, rule or notice).
- Official source URL and issuer.
- Instrument status: enacted, in force, future commencement, consultation, guidance, repealed or superseded.
- Publication date, commencement/effective date and last verified date.
- Applicable entity/activity, territorial nexus and relevant exemptions.
- Qryntex feature IDs and transaction/data flow affected.
- Source excerpt or concise paraphrase, reviewer and review history.
- Confidence and unresolved interpretation, clearly separated from the legal text.

Prefer official gazettes, consolidated legislation, regulator rulebooks and formal regulator guidance. Secondary sources may help discover issues but should not be the final authority. Record the precise version and verify amendments and commencement before relying on a source.

## Testnet boundaries

Testnet is not a universal legal exemption. Keep testnet activities genuinely simulated and controlled:

- Use test assets with no intended monetary value and no redemption promise.
- Do not accept customer deposits or real-money payment instructions.
- Do not custody, administer or control customer assets or private keys.
- Do not represent simulated KYC/AML or sanctions checks as actual clearance.
- Do not offer real lending, yield, exchange, payment, remittance or escrow services.
- Do not market simulated token distributions as investment offers, allocations or guaranteed rewards.
- Restrict access where a jurisdiction-specific risk or legal review requires it.
- Avoid writing personal information to public immutable chains.
- Maintain a clear distinction between research, simulation and production.

These are conservative product controls, not a conclusion that every testnet activity is legally permissible in every country.

## Mainnet readiness gates

No jurisdiction should be marked production-ready until the operating entity has completed a documented review of:

1. Legal entity, establishment and local nexus.
2. Activity-by-activity regulatory perimeter.
3. Required licence, registration, notification, exemption or local authorised partner.
4. AML/CFT, sanctions, customer due diligence and transfer-information duties.
5. Payments, stablecoin, custody, safeguarding and client-asset rules.
6. Securities, investment advice, token issuance and financial promotion rules.
7. Privacy, data localisation/transfer, retention and breach response.
8. Tax, accounting, consumer protection and disclosures.
9. Outsourcing, cloud, cybersecurity, incident reporting and resilience.
10. Local counsel sign-off, compliance-owner approval and documented launch conditions.

A successful testnet does not grant mainnet permission. Mainnet release decisions must be made per country, per legal entity and per feature.

## Immediate limitations / next work

- Replace broad portal links with exact instrument pages, consolidated versions and pinpoint citations.
- Verify all legal status and commencement dates against official sources.
- Add structured rule records, versioning, review dates and change history.
- Add feature-to-rule mapping with evidence references and explicit unresolved states.
- Add source freshness alerts only after a free, reliable, lawful feed mechanism is identified.
- Add test scenarios for operator location, customer location, counterparty location, asset, custody, payment route and marketing.
- Add export/import validation and automated tests.
- Have qualified counsel in each relevant jurisdiction review before commercial access.

## Official starting portals

The application contains a jurisdiction-specific list of regulator and legislation portals. Useful global starting points include:

- India: https://fiuindia.gov.in/ ; https://www.rbi.org.in/ ; https://www.sebi.gov.in/ ; https://www.indiacode.nic.in/
- EU: https://eur-lex.europa.eu/ ; https://www.esma.europa.eu/ ; https://www.eba.europa.eu/
- UK: https://www.fca.org.uk/ ; https://www.legislation.gov.uk/ ; https://ico.org.uk/
- US: https://www.fincen.gov/ ; https://www.sec.gov/ ; https://www.cftc.gov/ ; https://ofac.treasury.gov/
- Singapore: https://www.mas.gov.sg/ ; https://sso.agc.gov.sg/
- UAE: https://www.centralbank.ae/ ; https://www.vara.ae/ ; https://www.adgm.com/ ; https://www.dfsa.ae/
- Canada: https://fintrac-canafe.canada.ca/ ; https://www.securities-administrators.ca/ ; https://laws-lois.justice.gc.ca/
- Australia: https://www.austrac.gov.au/ ; https://asic.gov.au/ ; https://www.legislation.gov.au/
- Japan: https://www.fsa.go.jp/en/ ; https://elaws.e-gov.go.jp/ ; https://www.ppc.go.jp/en/
- Hong Kong: https://www.sfc.hk/ ; https://www.hkma.gov.hk/ ; https://www.elegislation.gov.hk/
- Switzerland: https://www.finma.ch/en/ ; https://www.fedlex.admin.ch/en/
- South Korea: https://www.fsc.go.kr/eng/ ; https://www.kofiu.go.kr/eng/ ; https://www.law.go.kr/LSW/eng/engMain.do
- Brazil: https://www.bcb.gov.br/en ; https://www.gov.br/cvm/en ; https://www.planalto.gov.br/ccivil_03/
- South Africa: https://www.fsca.co.za/ ; https://www.fic.gov.za/ ; https://www.resbank.co.za/en/home

## Disclaimer

This document and the Qryntex workspace are for product research and education. They do not provide legal, tax, investment, accounting or regulatory advice. Laws and supervisory expectations change. The operator must obtain current, jurisdiction-specific professional advice and any required authorisations before offering regulated services.

## Feature-entry regulatory checkpoints (13 December 2026)

The application now displays a regulatory checkpoint before the page content for relevant feature areas, including business workflows, settlement, DeFi, swaps, stablecoins, RWA, wallet permissions, token/contract tools, research and testnet interactions.

- The checkpoint uses the existing 14 jurisdiction profiles listed above; it does not add jurisdictions.
- The selected jurisdiction is user-controlled and shared with the Regulatory Intelligence country explorer through browser-local preference `qryntex.legal-jurisdiction.v1`. India is the initial default, not a determination of the user's legal residence.
- Each feature maps to relevant activity-perimeter prompts from the existing DeFi-native feature list and displays that jurisdiction's starting legal framework and regulator/source directory.
- The notice is informational issue spotting only. It does not decide whether a law applies, whether a licence is needed, whether a user may access a feature, or whether Qryntex is compliant.
- Testnet status does not automatically remove legal, consumer, privacy, advertising, sanctions or other obligations.
- The country profiles and legal instruments are curated research seeds, not a live legal update feed. Users must verify current primary sources and obtain qualified local advice before commercial activity.

The global application banner also states that Qryntex is a testnet demo, not a live financial product; that workflows may be mock-ups, local prototypes or testnet experiments; and that the campaign points do not promise QRYN, an airdrop or future allocation.
