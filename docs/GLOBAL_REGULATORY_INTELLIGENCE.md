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

## Product activity perimeter

Assess at least these Qryntex activities separately:

- Market/protocol intelligence and research.
- Wallet connection and read-only public data.
- Transaction preparation, signing, routing and execution.
- Token creation, deployment, offer, distribution and promotion.
- Crypto exchange, transfer, custody, key control and administration.
- Stablecoin and fiat payment processing.
- Escrow and milestone settlement.
- Credit, lending, yield and treasury.
- Business, trade, invoice and procurement workflows.
- KYC/KYB, AML, sanctions and transaction monitoring.
- Personal data, analytics, evidence and on-chain references.

Do not infer that a whole product is regulated or unregulated from its label. Map the exact activity and legal entity.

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
