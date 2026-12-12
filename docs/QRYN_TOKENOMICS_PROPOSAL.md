# QRYN Utility & Tokenomics — Design Proposal

**Status:** Exploratory proposal only · Base Sepolia test profile · 12 December 2026

## 1. Executive summary

QRYN is intended to be considered only as a possible utility layer for Qryntex if a real product economy is demonstrated. The design principle is **product utility first, token only if necessary**. QRYN is not currently a live mainnet token, investment product, fundraising instrument or promise of future value.

## 2. Existing test-token specification

| Field | Base Sepolia test profile |
|---|---|
| Name | Qryntex Test Token |
| Symbol | QRYN |
| Decimals | 18 |
| Initial test supply | 1,000,000 |
| Maximum test supply | 10,000,000 |
| Network | Base Sepolia · Chain ID 84532 |

These values are inherited from the existing test contract profile. They are not a final mainnet allocation or issuance decision. The contract has not been deployed in the recorded project state; no contract address or on-chain supply is confirmed.

## 3. Proposed utility candidates

1. **Research/API credits:** optional consumption credits for higher-volume API access, research exports and automation.
2. **Evidence workflows:** optional fees for evidence packaging, timestamped records or proof-of-integrity workflows. A hash commitment does not prove the underlying claim.
3. **Workspace automation:** usage credits for scheduled monitoring, alert rules, team workspaces and reusable data pipelines.
4. **Contributor programme:** possible recognition for validated data corrections, curated sources and reviewed research. This would require anti-abuse, eligibility, tax and governance rules.

Every use case is conditional. First test whether ordinary subscriptions, fiat payments or stablecoin payments can serve users more simply and with less regulatory risk. Core safety notices and essential public information should not require token ownership.

## 4. Explicit exclusions from this proposal

No guaranteed yield, staking APR, dividends, revenue share, profit rights, buyback, price floor, appreciation, redemption promise, exchange listing, public sale or investment return. No fixed team/community/treasury/liquidity allocation, vesting percentages or sale schedule has been approved. Do not publish invented allocation percentages.

## 5. Supply and authority design questions

Before any mainnet specification is approved, decide and disclose:

- Fixed supply versus capped mintable supply, with a clear reason.
- Whether any mint function remains; who controls it and how that authority is constrained.
- Whether burn is voluntary or tied to actual service consumption.
- Treasury and contributor allocations, vesting, cliffs, unlocks and beneficial-control disclosures, if any.
- Upgradeability, ownership transfer, emergency pause and recovery design.
- Whether token transfers are required at all, or non-transferable service credits are safer.
- Independent contract audit, verified source, reproducible build and operational key controls.

The current test contract includes an owner-only mint function up to its immutable cap. This is a test implementation, not an approved mainnet authority design.

## 6. Conditional launch gates

1. Complete Base Sepolia test coverage for supply, transfers, allowances, mint/burn permissions, ownership changes, edge cases and event indexing.
2. Demonstrate recurring product usage and validate that tokenization adds value over ordinary billing.
3. Complete independent smart-contract security audit and remediation; document threat model and incident response.
4. Obtain jurisdiction-specific legal, tax, privacy, sanctions, consumer and regulatory advice.
5. Publish final tokenomics, contract permissions, allocations, vesting, risks, distribution method and verified official contract address.
6. Obtain explicit owner approval for a separate mainnet deployment and any distribution or liquidity action.

Testnet activity is not adoption, revenue, TVL, liquidity or evidence of token demand. Passing these gates does not guarantee that a mainnet token will launch. The project may decide not to issue one.

## 7. Risk disclosures

Token utility may fail to materialize; demand may be absent; contracts can contain vulnerabilities; public networks can congest or fail; token transfers may be irreversible; regulation can change; market prices, if any, may be volatile or zero; and users may lose all value. No representation of future value or return is made.

## 8. Relationship to Qryntex

The platform is an intelligence, research and workflow product. QRYN must not be positioned as equity, debt, a claim on company revenue, a deposit, a share of profits or a guaranteed claim on platform assets. Any final token model requires a fresh product, technical and legal decision.
