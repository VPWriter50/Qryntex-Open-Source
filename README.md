# QRYNTEX — Hybrid Intelligence for the Autonomous Economy

**IMPORTANT STATUS**: QRYNTEX is an evolving **TESTNET-ONLY, non-custodial software demonstration**. The product direction combines AI workflows, machine-learning and statistical intelligence, quantum-inspired optimization research, business finance and commerce workflows, security, and blockchain connectivity. Current local balances, business examples, token staking/governance screens, and most financial workflows are simulations. Test assets (`tUSD`, `tINR`, `tAED`, `tETH`, `tBTC`, `QRYN`) have zero real value in this application. There is no token sale, custody of user funds, licensed fiat settlement, or production financial service in this build.

## Product direction and current working previews

QRYNTEX is one platform with a shared core and six connected areas: **AI, QUANTUM, FINANCE, COMMERCE, SECURITY, and NETWORK**. This branch adds a browser-local Business Cash & Obligations Planner with validated CSV import/export, a bounded deterministic Business Intelligence Agent, and a quantum-inspired simulated-annealing experiment compared with a greedy baseline. Imported business records stay in browser memory for the current session and are not uploaded or persisted by this workspace. The optional AI assistant is a separately gated external-provider adapter; it remains unavailable until the Worker and D1 migration are verified and the owner configures a provider. The quantum simulator and optimization heuristic run on a classical CPU.

See [the hybrid intelligence platform plan](docs/HYBRID_INTELLIGENCE_PLATFORM_PLAN.md) and [the QRYN token and decentralization policy](docs/QRYN_TOKEN_DECENTRALIZATION_POLICY.md).

## Single Constant Rename
To rename the product globally across every screen, header, footer, and receipt, update `APP_NAME` in `/src/lib/config.ts`.

## Architecture & Simulated Chain Adapter (`/src/lib/chain/adapter.ts`)
Most product workflows (account balances, transfers, escrow, streams, swaps, remittance, receipts, and fiat conversion) are **local simulations** backed by Zustand + `localStorage` (`qryntex-testnet-store-v2`). A separate Settings → Developer panel can connect an injected wallet to **Base Sepolia (84532)**, read its native test ETH balance, and send user-approved native test ETH. That panel does not provide USDC/ERC-20 settlement, deployed escrow, sponsored gas, or fiat payout.

The simulated adapter remains separate from the native test ETH wallet panel. No QRYN or USDC contract is deployed by this branch, and no real stablecoin or fiat payment is enabled.

### Swapping in Real Base Sepolia Contracts
1. Deploy `/contracts/QryntexCore.sol` to Base Sepolia using Foundry (`forge test` against `/contracts/QryntexCore.t.sol` first).
2. Configure `wagmi` + `viem` + ERC-4337 Paymaster transport for chain ID `84532`.
3. Replace the simulated promise body of each typed function in `/src/lib/chain/adapter.ts` with `writeContract` / `readContract` calls while keeping the UI components and Zustand selectors untouched.

## Included Modules (23 Modules + Legal Templates)
1. **Onboarding & Identity + Daily Test Faucet** (`Passkey` simulation, `@username`, Human Score, EN/HI toggle, zero private key storage)
2. **Money Account Home** (Multi-currency balances with INR equivalents, Quick Actions, Savings Vaults, Spending Limits, Allowlists, Sub-Accounts, Social Recovery Guardians, Simulated Partner Top-Up)
3. **Send / Receive / Pay** (`@username` transfers, Mock Camera QR scanner, Payment Links, Scheduled Payments, Merchant QR)
4. **Freelancer Escrow** (Milestone contracts, partial/full release, QRYN-staked Arbitrator Jury voting, Proof-of-Income CSV)
5. **Payroll & Live Salary Streams** (1-click batch payroll, % splits, live ticking per-second streams, Multi-Sig approval queue, CSV import/export)
6. **Merchant Gateway & Demo Chai Shop** (Interactive checkout, embeddable HTML snippet, escrow refunds, webhook log, subscription dunning)
7. **Remittance Corridors** (`UAE / US / SG / UK → India` comparison vs Traditional Wire / Wise / Western Union, 3-step tracker)
8. **DEX & FX Router** (Split-route aggregator preview, stablecoin FX pools, limit/DCA orders, simulated order book, Recharts curve)
9. **Markets Explorer** (Sortable table, watchlist, token detail charts, project listing submission)
10. **Paper Trading Sandbox** (Simulated stocks/ETFs/commodities labeled `"Simulated, no value, not securities"`)
11. **Business Treasury** (Multi-currency reserves, bulk payouts, accounting CSV, risk-labeled yield simulations)
12. **Supply Chain Finance Demo** (3-role Exporter / Financier / Buyer invoice lifecycle)
13. **AI & Quantum Lab** (bounded local business agent, validated CSV workflow, optional wallet-authenticated server AI adapter disabled pending configuration, linear-regression forecast baseline, two-qubit statevector simulator, and classical simulated-annealing comparison; no QPU)
14. **Reputation & Credit Layer** (Score from payment/escrow history, shareable credentials, lender consent controls)
15. **Savings Circles** (Chit-style rotating pot tracker marked `"Simulated; legal review required before launch"`)
16. **India VDA Tax Tool** (Income-tax Act 2025 Sections 194(1) and 393(1) educational proxy + accountant CSV export; not a filing calculation)
17. **Points, Quests & Referrals** (Action-verified quests & anti-bot integrity explainer)
18. **Transparency Dashboard** (Recharts charts for verified vs raw DAU, tx volume, 30-day cohorts)
19. **QRYN Token Design Preview** (Local-only staking-tier and governance simulations; no token sale or on-chain enforcement)
20. **Mock Block Explorer** (Inspect simulated blocks, tx hashes, simulation-only gas labels, and 8 undeployed architecture layers)
21. **Learn & Help** (Plain-language guides, scam warnings, support form)
22. **Settings & Developer** (Data JSON export, language/region controls, Chain Adapter inspector)
23. **Compliance Admin (`/admin`)** (Interactive geo-gating flags, sanctions check mock, incident banner toggle)
## Regional demo coverage
The region selector contains 14 demo profiles: India, European Union, United Arab Emirates, United Kingdom, Malaysia, Japan, South Korea, Hong Kong, Australia, New Zealand, Singapore, United States, Canada, and Latin America. These profiles enable localised UI and test workflows only. Currency labels and corridor examples are illustrative; no local bank, UPI, ACH, SEPA, Faster Payments, PIX, SPEI, or other fiat rail is connected. Real collection and payout require authorized providers and jurisdiction-specific approvals.


## x402 + USDC testnet payments

The Remittance workspace includes a Base Sepolia x402 test-payment panel using Circle-issued test USDC. See [the x402 testnet setup and safety guide](docs/X402_BASE_SEPOLIA_TESTNET.md). The x402 payment unlocks a test HTTP resource only; fiat collection and beneficiary payouts remain simulated.


## Optional AI inference boundary

The Worker now contains a separate, optional wallet-authenticated AI gateway. It is disabled until the owner verifies the existing Cloudflare Worker/D1 deployment, applies migration 0008, and explicitly configures a provider model and server-side API key. The AI Lab includes an optional assistant panel with an explicit Base Sepolia message-signature sign-in action and provider/limitation disclosures; it calls this endpoint through the wallet-session adapter, while provider credentials remain server-side. The local deterministic agent and statistical tools remain the available fallback. See [Worker AI gateway setup and limitations](worker/README.md#optional-server-side-ai-inference). Provider quotas, pricing and data-handling terms must be checked before enabling any external inference; no permanently free or unlimited model access is promised.
