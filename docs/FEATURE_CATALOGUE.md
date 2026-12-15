# Qryntex Feature Catalogue

**Product:** Qryntex Web3 — Intelligence for the Onchain Economy  
**Release stage:** Early build / Base Sepolia testnet-first · multichain-native architecture  
**Updated:** 13 December 2026

This catalogue maps the current application navigation to its purpose, a sensible first-use path and the boundary users should understand. The app navigation is organized around Qryntex DealFlow, Business Passport and GrantFlow alongside DeFi & Digital Assets, Intelligence & Research, Build & Test, and Account & Governance. The business product family and testnet pilot rules are documented in [DEALFLOW-BUSINESS-PASSPORT-GRANTFLOW.md](DEALFLOW-BUSINESS-PASSPORT-GRANTFLOW.md) and [TESTNET-BUSINESS-PILOT-CAMPAIGN.md](TESTNET-BUSINESS-PILOT-CAMPAIGN.md). The 30-module long-range architecture is documented separately. “Available” means an interface or workflow exists in the current build; it does not guarantee that every provider, chain, dataset or backend service is available at all times. A page name is not a promise of execution capability.

## Smart Account-led financial super-app direction

The Smart Account is the shared account context across the six divisions. The long-term product ambition spans payment gateway and P2P journeys, multi-currency and FX discovery, contractor and global-work operations, crypto-to-fiat quote and partner routing, and neobank-style account controls. The current build must not imply live fiat accounts, UPI, cards, payroll payout, off-ramp, deposit protection or licensed banking. See [Smart Account architecture](QRYNTEX_SMART_ACCOUNT_AND_FINANCIAL_SUPERAPP.md).

## Product pillars and operating areas

- **Business Infrastructure:** Qryntex DealFlow (primary), Qryntex Business Passport and Qryntex GrantFlow. Shared workflows connect counterparties, orders, milestones, invoices, evidence and testnet settlement demonstrations.
- **DeFi & Digital Assets:** Swap & liquidity, DeFi research, portfolio, Approval Guard, stablecoin and RWA intelligence.
- **Intelligence & Research:** Markets, ecosystem, networks, projects, capital, opportunities, directory, diligence, research, evidence graph, security research, data quality, on-chain activity, token analytics and watchlists.
- **Build & Test:** Base Sepolia, Token Studio, contract verification and developer tools.
- **Account & Governance:** Wallet account, QRYN disclosures, use cases, platform information, admin, user guide, FAQs and legal documents.
- **User dashboard:** Local learning and Testnet Business Pilot preview activities. Points remain self-attested and local until a separately approved server-verified campaign is launched.

See [ECOSYSTEM_MODULES_ROADMAP.md](ECOSYSTEM_MODULES_ROADMAP.md) for all 30 researched modules, build phases, token policy and risk gates.


## Qryntex Web3 release additions (13 December 2026)

- **Multichain-native architecture:** canonical CAIP-2 EVM network registry; Base Sepolia is the only current write-enabled network; Base Mainnet is read-only; Ethereum, Arbitrum One, OP Mainnet and Polygon PoS are research/data candidates. Solana and other non-EVM networks require dedicated adapters.
- **Article-style User Guide:** searchable guide library opens detailed articles for onboarding, product map, network policy, wallet safety, DeFi, Business Infrastructure, intelligence, evidence/security, tokenomics, points, privacy/terms and administration.
- **Owner Feature Control Plane:** authenticated controls for module availability, normal/limited/maintenance/hidden modes, user-facing notices and individual Work, Trade, Payments, Treasury, Trust and Credit Lab visibility. Controls are D1-backed after backend activation and do not grant transaction permissions.
- **Project identity:** public project description and operating status are explicit; no unverified incorporated company or legal entity is represented.

## Current release additions (13 December 2026)

- **Uniswap V3 swap cockpit:** Base Sepolia-only ERC-20 exact-input flow with QuoterV2 quote, official router/pool checks, exact approval, simulation and user-confirmed execution. Requires test liquidity and test assets; not independently end-to-end validated for every wallet/token/pool.
- **Settlement Infrastructure:** an additive Base Sepolia pilot for fixed-token milestone escrow. The buyer verifies the escrow/test-token contracts, approves an exact amount, locks a milestone, reads the on-chain record, and releases or refunds an open escrow. Each milestone is a separate record. Experimental; no deployment is claimed and real funds/mainnet writes are not supported.
- **Business Infrastructure workspace:** adds local-first Work, Trade, invoice, treasury, trust and credit-simulation views. Counterparty and obligation records, purchase orders, shipment stages, document checklists, invoice metadata, recurring-payment schedules and evidence notes remain in browser storage. The treasury view is read-only Base Sepolia native ETH; the credit lab is mathematical simulation only. No backend sync, KYB, customs, tax, carrier, bank, credit or recurring-payment contract integration is active.
- **Uniswap V3 liquidity position inspector:** read-only Base Mainnet/Base Sepolia position NFT lookup by manually entered ID. Shows token pair, fee, tick range, in-range state, raw liquidity and stored owed-token amounts; not a full fee accrual or USD valuation.
- **Aave:** read-only position inspection plus Base Sepolia lending lab; no mainnet lending writes.
- **Portfolio and permissions:** native ETH/nonce snapshot only (not full ERC-20/NFT aggregation); manual ERC-20 token/spender allowance inspection with Base Sepolia-only revocation.
- **Admin:** owner wallet auth code and allowlist are configured, but backend access remains blocked until Worker/D1 activation, migrations 0001–0004 and Pages API variable setup.

## How to read status

- **Available · provider-dependent:** the interface and data workflow exist; source availability, freshness and coverage vary.
- **Available · read-only:** the page inspects public data or wallet context without sending a transaction.
- **Testnet-only:** supported writes are restricted to Base Sepolia and require explicit wallet confirmation.
- **Local prototype:** records are stored in this browser and may be lost when site data is cleared.
- **Preview / limited:** the interface exists but some data, persistence, automation or operational controls are incomplete.
- **Not enabled:** do not assume a native execution or commercial service exists.

## Home

| Navigation item | Purpose and how to use it | Current status and boundary |
|---|---|---|
| Home | Start from the Web3 operating command center: discover ecosystems, manage a wallet, inspect approvals, use DeFi, build test contracts, monitor onchain activity, verify deployments and find opportunities. Market and network intelligence is secondary context beneath the action launchpad. | Action links open existing Qryntex workflows. Wallet, protocol and onchain capabilities remain network- and provider-dependent; the launchpad does not imply every execution path is enabled. |
| User guide | Learn the product, its audience, architecture, feature boundaries, network policy, QRYN status and safe first-use steps. | Available. Documentation is explanatory, not a guarantee that every roadmap capability is live. |
| My dashboard | Launch wallet, approval, DeFi and onchain activity workflows from the operating launchpad; continue into developer, security and discovery workspaces. The learning checklist and local activity ledger remain available below. | Local workspace prototype. Wallet and onchain features are provider-dependent; learning points are self-attested and local only. |
| FAQs | Search answers about wallets, supported networks, QRYN, points, data, privacy and product limitations. | Available. Check the linked policy documents for the latest formal terms. |

## Explore

| Navigation item | Purpose and how to use it | Current status and boundary |
|---|---|---|
| Markets | Compare provider-reported assets and market observations. Check source, timestamp, units and provider status before drawing conclusions. | Available · provider-dependent. Not an executable quote, order book, brokerage or trading recommendation. |
| Swap & liquidity | Explore Base liquidity and use the Uniswap V3 Base Sepolia swap cockpit to request a QuoterV2 estimate, approve the exact ERC-20 input amount and submit a wallet-confirmed exact-input swap. | Discovery on Base Mainnet; swap execution is Base Sepolia testnet-only (84532). Official router/quoter/factory bytecode is checked, quotes are simulated, allowance is exact-amount only and transactions require separate wallet confirmation. No mainnet swap writes. Real-wallet transaction flow has not yet been independently end-to-end exercised; test liquidity and RPC availability vary. |
| Settlement | Connect on Base Sepolia, configure and verify the deployed test escrow and its immutable test-token address, approve an exact amount, create a milestone escrow, inspect its on-chain state, then release or refund while open. Experimental contract; deployment and end-to-end wallet testing remain separate validation steps. No mainnet or real-money support. |
| Business Infrastructure | Open Work, Trade, Payments, Treasury, Trust & Identity, and Credit Lab tabs. Add local counterparties, work obligations, purchase orders, invoice records, recurring-payment plans and evidence notes; inspect connected Base Sepolia native test ETH; model collateral/repayment scenarios. | Local browser prototype. Export JSON before clearing site data. Not KYB, customs, tax, accounting, banking, payment processing, credential verification or lending. Only the separate Settlement Hub has an on-chain business-payment test path. |
| Base ecosystem | Review Base network context, protocols and ecosystem signals. Follow original sources for project-specific claims. | Available · provider-dependent. Metrics and ecosystem lists are incomplete snapshots, not proof of adoption or project endorsement. |
| Networks | Compare supported network context and inspect which data is available. Treat each network-feature combination separately. | Read-only research where an adapter exists and has been validated. A listed chain does not imply wallet writes or full feature parity. |
| DeFi | Research protocols, DEXs, lending venues and reported yield observations. Inspect Aave V3 positions on Base Mainnet, inspect Uniswap V3 LP position NFTs on Base/Base Sepolia, and use the Aave lending lab to supply, withdraw, borrow, repay or toggle collateral on Base Sepolia. | Mainnet position inspection is read-only. Lending actions are testnet-only (84532), require exact-amount approvals where needed, preflight simulation and separate wallet confirmation for every transaction. No mainnet lending writes. Uniswap position NFT IDs must be entered manually; recorded owed tokens are not a complete uncollected-fee estimate. Position and health-factor reads are snapshots, not liquidation alerts or financial advice. Reported APY is not guaranteed return. |
| Stablecoins | Study stablecoin issuers, supply, chain distribution, reserve disclosures and payment infrastructure. Open primary issuer and filing sources. | Research/registry workflows. No issuance, redemption, custody or payment processing. Supply does not prove payment usage, liquidity or reserve quality. |
| Real-world assets | Discover tokenized asset projects, issuers and available evidence. Check legal issuer disclosures and underlying asset details. | Research/discovery. Listing is not endorsement, proof of ownership, legal enforceability or investment suitability. |
| Projects | Review project profiles and available ecosystem, token and evidence context. Follow linked sources and distinguish facts from claims. | Preview · source coverage varies. Inclusion does not verify a project's legitimacy or quality. |
| Capital & investors | Explore available fundraising and investor context for research and diligence. Confirm rounds and participants against original disclosures. | Preview · data may be incomplete or unverified. Not an offer, solicitation, valuation or investment recommendation. |
| Opportunities | Discover grants, campaigns, testnets, quests and other opportunities. Verify eligibility, deadlines and instructions on the official project site. | Discovery only. No guaranteed eligibility, allocation, reward or airdrop. Beware impersonation and malicious links. |
| Directory | Browse curated research and directory records. Check publication context and source links before reuse. | Preview. Backend submission and moderation persistence depend on Worker/D1 activation and are not currently live. |

## Onchain

| Navigation item | Purpose and how to use it | Current status and boundary |
|---|---|---|
| Base Sepolia | Connect a compatible wallet, inspect testnet network context and use supported test workflows. Obtain test ETH from a faucet and inspect every wallet confirmation. | Testnet-only. Chain ID 84532. Test assets have no intended monetary value. Wallet writes require user confirmation. |
| Approval Guard | Inspect one ERC-20 token/spender allowance for the connected wallet on Base Mainnet or Base Sepolia. Check the exact token, spender, network and allowance amount. | Available · read-only on Base Mainnet and Base Sepolia. The first release is a manual token/spender inspector, not a complete approval scanner. Revocation is Base Sepolia-only and requires wallet confirmation; no mainnet write is enabled. Not an audit or safety verdict. |
| Token studio | Use supported ERC-20 test-contract workflows such as inspection and selected token operations. Verify chain, contract, recipient, amount and permissions before confirming. | Testnet-only. No mainnet writes or production token issuance. |
| Activity | Inspect supported Base Sepolia transaction and event context. Use the explorer link to verify the transaction independently. | Read-only indexer view. Indexers can lag or omit data; not a complete multi-chain transaction history. |
| Token holders | Review indexed test-token holder and transfer context. Check block/explorer references and data freshness. | Read-only testnet analytics. No testnet valuation, real adoption or monetary ownership claim. |
| Contract verification | Compare the observed test contract against expected network, bytecode and token metadata checks. Open the explorer and inspect the underlying result. | Preliminary verification only. It is not an audit, formal verification or guarantee of safety; no deployed QRYN address is confirmed. |
| Developer tools | Inspect supported network diagnostics, contract calls, logs and developer workflows. Confirm chain and ABI inputs. | Preview / limited. Not a general production RPC service or complete SDK/API offering. |

## Intelligence

| Navigation item | Purpose and how to use it | Current status and boundary |
|---|---|---|
| Portfolio | Connect a wallet when needed and inspect supported public address and balance context. Check the selected address and network. | Read-only wallet context for supported assets/networks. Not custody, accounting, tax reporting or complete asset aggregation. |
| Watchlist | Save assets and revisit selected observations or thresholds. Review local persistence limitations. | Local prototype. Browser storage may be cleared; no cloud synchronization or cross-device profile. |
| Diligence | Organize project questions, evidence, sources and review notes. Record what is verified, claimed or still unknown. | Workspace preview. Do not treat a saved note or evidence link as independent verification. |
| Research | Review research-oriented views and supporting source context. Follow primary sources and note missing evidence. | Preview · provider/source coverage varies. Research content is not investment advice. |
| Evidence graph | Explore relationships between entities, sources and claims. Follow each edge to the underlying evidence and check its date and scope. | Available · data-dependent. A graph relationship or content hash does not establish that a claim is true. |
| Security centre | Review preliminary wallet, token or contract indicators where supported. Use results as prompts for further investigation. | Preliminary indicators only. Not an audit, exploit guarantee, security certification or personalized security service. |
| Data quality | Review provider availability and data-quality context. Compare timestamps, missing fields and source coverage before using an observation. | Available · provider-dependent. Health indicators describe the observed feed, not the truth of every underlying record. |

## Account

| Navigation item | Purpose and how to use it | Current status and boundary |
|---|---|---|
| Wallet & account | Connect or inspect a supported wallet session and review account-related controls. Use only a trusted wallet provider. | Wallet connection is available in the global top bar. Wallet sign-in requires the Worker and D1 migration 0004; the session is Base Sepolia scoped. |
| QRYN token | Read the test-token profile and the proposed, conditional utility discussion. Review the token exclusions and launch gates. | Test-token profile/proposal only. No confirmed deployed address, mainnet token, sale, allocation, listing, liquidity or yield programme. |
| Use cases | Understand how different Web3 user groups may use the platform and which workflows are available. | Explanatory view. Use cases do not imply that every workflow is implemented. |
| About Qryntex | Read the platform description, mission, vision, product map, roadmap, potential business model and cautions. | Explanatory view. Commercial models and roadmap items are proposals, not active services or revenue. |
| Admin console | Manage content, submissions, company settings, infrastructure status and audit records. Sign in with the server-allowlisted owner wallet using a one-time Base Sepolia signature. | Wallet-based admin authorization is implemented in code and configured for the supplied owner address in `worker/wrangler.toml`. It is not operational until the dedicated Worker is deployed, D1 migration 0004 is applied and the Pages API URL is configured. Every admin request is rechecked server-side. |
| Privacy | Read the current privacy disclosure and understand local storage, wallet connection and third-party data boundaries. | Policy draft for an early build; obtain qualified legal review before commercial launch. |
| Terms | Read the terms, disclaimers and risk cautions before using the preview. | Operational draft; not a substitute for jurisdiction-specific legal advice or a completed commercial legal review. |

## Regulatory Intelligence

| Navigation item | Purpose and how to use it | Current status and boundary |
|---|---|---|
| Regulatory Intelligence | Explore the 14-jurisdiction research profiles, regulator and legislation starting portals, product activity-perimeter checklist, counsel questions, local review notes and JSON export. | Research prototype. Seed profiles and portal links require manual verification against current official instruments, versions and commencement dates. Review status is a local research log, not counsel approval, a legal opinion, licence or compliance certification. No automated regulatory feed or legal decision engine is active. |

See [Global Regulatory Intelligence](GLOBAL_REGULATORY_INTELLIGENCE.md) for evidence standards, testnet boundaries and mainnet-readiness gates.

## Safe first-use workflow

1. Browse Home, the User Guide and FAQs without connecting a wallet.
2. Open a page and check its source links, timestamps, units and provider status.
3. Connect a self-custody wallet only when the workflow requires it. Confirm the address and network in the wallet itself.
4. For supported writes, use Base Sepolia (84532), obtain faucet test ETH and review the full transaction in the wallet before signing.
5. Verify transaction outcomes independently in the Base Sepolia explorer.
6. Do not use mainnet funds or assume testnet assets have monetary value.
7. Never share a recovery phrase, private key, password, API key or authentication token with Qryntex or anyone claiming to support it.

## Platform-wide boundaries

- Base Mainnet writes remain disabled. Mainnet is read-only by policy.
- Native Qryntex swaps, lending, borrowing, staking, bridge execution, token issuance and stablecoin redemption are not enabled as live services.
- Testnet actions and test data must not be represented as real adoption, TVL, revenue, liquidity or monetary value.
- Public APIs, RPC providers and indexers can be rate-limited, stale, incomplete or unavailable.
- Automated checks are not independent security audits. An evidence hash does not prove the underlying claim.
- Qryntex is not a bank, exchange, broker, custodian, issuer, payment processor, investment adviser or auditor.
- Cloudflare Worker + D1 public backend activation is pending. Public cloud accounts, server-synced profiles, submissions and points are not active.
- User dashboard points are local, self-attested learning acknowledgements only. They are not QRYN, money, airdrop eligibility, governance rights or promised future rewards.

## Related documents

- [User Guide](USER_GUIDE.md)
- [FAQ](FAQ.md)
- [Platform Overview](PLATFORM_OVERVIEW.md)
- [User Points Policy](USER_POINTS_POLICY.md)
- [Privacy Policy](PRIVACY_POLICY.md)
- [Terms & Cautions](TERMS_AND_CAUTIONS.md)
- [QRYN Tokenomics Proposal](QRYN_TOKENOMICS_PROPOSAL.md)
- [Testnet-to-Mainnet Release Policy](TESTNET_TO_MAINNET_RELEASE_POLICY.md)


## Flagship business products

- **Qryntex DealFlow (primary):** procurement, RFQs, quotation comparison, orders, project obligations, delivery/acceptance, invoice lifecycle, receivables/payables, reconciliation and evidence history. Current Business Infrastructure records are browser-local prototypes; no live accounting, banking, customs or logistics integration is active.
- **Qryntex Business Passport:** reusable business profiles, declared capabilities, credential metadata, issuer/expiry status and evidence references. Current trust notes are not identity/KYB/AML verification or accreditation.
- **Qryntex GrantFlow:** grant programme, application, budget, reviewer, milestone, deliverable and accountability workflows. Current escrow is experimental Base Sepolia-only where configured; no real grant funding or custody is provided.

See [the product family specification](DEALFLOW-BUSINESS-PASSPORT-GRANTFLOW.md) for user journeys, 23 use-case mapping, test requirements and build order. See [the pilot campaign rules](TESTNET-BUSINESS-PILOT-CAMPAIGN.md) for local points and campaign limitations.
