# QRYN Utility & Tokenomics — Design Proposal

**Status:** Exploratory proposal only · Base Sepolia test profile · 13 December 2026  
**Decision principle:** Product utility first; a token only if it is necessary, lawful and safer than ordinary billing.

## 1. Executive summary

QRYN is not a launched mainnet token, investment product, fundraising instrument or promise of future value. It is a test-token code profile associated with Qryntex. The product's current business proposition is the Web3 operating platform itself: wallet context, DeFi tools, market and project intelligence, evidence-led research and developer workflows. No token is required to use the current public preview.

## 2. Existing test-token profile

| Field | Base Sepolia test profile |
|---|---|
| Name | Qryntex Test Token |
| Symbol | QRYN |
| Decimals | 18 |
| Initial test supply in source | 1,000,000 |
| Maximum test supply in source | 10,000,000 |
| Network | Base Sepolia · Chain ID 84532 |
| Confirmed deployed address | None recorded |
| Confirmed on-chain supply | None recorded |

These values describe code-level test parameters only. They are not final mainnet supply, allocation, distribution or issuance decisions. No deployed address, circulating supply, holders, market price or liquidity is confirmed.

## 3. Product-linked utility hypotheses (not active)

If a token is ever justified, potential utility candidates could include:
1. **API/data usage credits:** optional metering for high-volume APIs, historical data and normalized exports.
2. **Research workflow credits:** optional consumption for advanced exports, scheduled monitoring, alert rules and collaborative diligence.
3. **Evidence workflow credits:** optional evidence packaging, timestamped snapshots and integrity commitments. A hash does not prove the truth of a claim.
4. **Developer workflow credits:** optional event subscriptions, contract intelligence and automation.
5. **Contributor recognition:** non-financial recognition for reviewed corrections, source curation and research contributions, only with anti-abuse, eligibility, tax and legal controls.

These are hypotheses. First validate whether ordinary subscriptions, fiat payments or stablecoin payments can serve users more simply and with lower regulatory risk. Core public intelligence, safety notices and basic self-custody controls should not require token ownership.

## 4. Business revenue is separate from token economics

Potential company revenue, if the product earns it, may come from research workspaces, data/API services, institutional monitoring, developer integrations and commissioned research. No customer revenue, paid plan, enterprise contract or active subscription is claimed in this release.

Product revenue belongs to the operating business under its eventual legal and commercial structure. QRYN does not represent equity, debt, ownership, dividends, profit rights, a share of revenue or a claim on company assets.

## 5. Explicit exclusions

No fixed team/community/treasury/liquidity allocation, vesting percentages, sale schedule or distribution method is approved. No public sale, presale, private sale, exchange listing, liquidity provision, staking APR, lending yield, dividend, revenue share, buyback, price floor, guaranteed discount, passive income, redemption promise or appreciation claim is offered or promised. No QRYN fundraising or airdrop is authorized.

## 6. Supply, authority and design questions

Before any mainnet specification is approved, decide and disclose:
- Fixed supply versus capped mintable supply, and why.
- Whether minting remains possible, who controls it and how authority is constrained.
- Whether burning is voluntary or tied to real service consumption.
- Treasury, team, contributor and ecosystem allocations, beneficial control, vesting and unlocks, if any.
- Upgradeability, ownership, pause, recovery and emergency powers.
- Whether transferable tokens are necessary or non-transferable usage credits are safer.
- Distribution, eligibility, transfer restrictions, disclosures and tax treatment.

The current test contract source includes an owner-only mint function bounded by its cap. This is a test implementation, not an approved mainnet authority model.

## 7. Conditional release gates

1. Complete Base Sepolia tests for supply, cap, transfers, allowances, mint/burn permissions, ownership, events and edge cases.
2. Confirm any test deployment with transaction, chain, address, verified source and runtime bytecode; do not describe code as a deployed token.
3. Demonstrate recurring product usage and validate that tokenization adds value over conventional billing.
4. Complete threat modelling, independent smart-contract security audit and remediation.
5. Obtain jurisdiction-specific legal, tax, privacy, sanctions, consumer and regulatory advice for target markets.
6. Publish final token design, authority model, supply, allocation, vesting, distribution and risk disclosures.
7. Obtain explicit owner approval for a separate mainnet deployment and any distribution, sale or liquidity action.

Testnet activity is not adoption, revenue, TVL, liquidity or evidence of token demand. Passing these gates does not guarantee that a mainnet token will launch; Qryntex may decide not to issue one.

## 8. Risk disclosures

Token utility may never materialize; demand may be absent; contracts may contain vulnerabilities; networks and providers may fail; transactions may be irreversible; laws may change; and any future token price could be volatile or zero. Users could lose all value. No future value or return is represented.

## 9. Relationship to Qryntex

Qryntex is a software, intelligence, research and workflow product. QRYN is not equity, debt, a deposit, a claim on company revenue or a share of platform assets. Any final token model requires a separate product, technical, legal and governance decision.
