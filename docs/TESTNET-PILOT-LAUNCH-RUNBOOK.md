# Qryntex 2.0 — Testnet Product Pilot Launch Runbook

**Release type:** Public Base Sepolia testnet product / early access  
**Primary execution network:** Base Sepolia (chain ID 84532)  
**Application hosting:** GitHub Pages current verified public testnet site https://vpwriter50.github.io/Qryntex-Open-Source/; Cloudflare Pages https://qryntex.pages.dev requires a fresh deployment verification; optional IPFS publication remains separately gated  
**Cost policy:** Zero-cost-first; use existing repository, hosting, public testnet RPC and faucets  
**Production boundary:** No mainnet writes, real-value settlement, paid infrastructure or automatic contract deployment

## 1. What "testnet launch" means for Qryntex

Qryntex has two separate layers:

1. **The application layer** is the React/Vite web application. The latest merged main build is verified on GitHub Pages at https://vpwriter50.github.io/Qryntex-Open-Source/. The existing Cloudflare Pages URL https://qryntex.pages.dev was checked after the merge and still serves the previous UI; verify its project connection, production branch and latest deployment before directing testers there. IPFS is optional and has not been published.
2. **The blockchain execution layer** is Base Sepolia. Wallet-connected actions that are explicitly supported use chain ID 84532, test ETH and test ERC-20 assets. A website deployment does not deploy a smart contract; contract deployment is a separate, manual, wallet-owner-controlled operation.

The testnet product is therefore a usable web application connected to a public test blockchain—not a new blockchain, private chain or claim that all product modules are on-chain.

## 2. Release scope for the first public pilot

### Available as research / read-only experiences
- Markets, network and protocol intelligence, stablecoin and RWA research, project and capital discovery, and evidence-led research.
- Wallet context and supported read-only portfolio / contract inspection.
- Regulatory Intelligence for 14 jurisdictions, with a DeFi-native activity perimeter.
- Token holder / transfer observation where the selected testnet explorer indexer supports it.

Provider data can be delayed, incomplete, rate-limited or unavailable. Label provider observations and testnet observations distinctly.

### Testnet-only transaction experiences
- Base Sepolia wallet connection, chain checks and supported test ETH / ERC-20 interactions.
- Uniswap V3 testnet swap cockpit only where the configured contracts, token pair, quote and actual testnet liquidity are available.
- Aave Base Sepolia inspection / lending lab only within the currently implemented testnet adapter and supported markets.
- Experimental fixed-test-token milestone escrow only after its test ERC-20 and escrow contracts have each been deployed, configured and independently verified by the operator.
- Test-token contract studio / QRYN test profile only after a separate deliberate deployment decision.

Every transaction must be initiated by the user and separately approved in the wallet. Mainnet write operations remain blocked.

### Local-first business workflows and simulations
- Business Infrastructure Work, Trade, RFQ, PO, invoices, expenses, evidence notes, recurring payment planner, Trust & Identity notes and Credit Lab.
- Regulatory research notes and review status.

These are stored in browser localStorage or current-session state as described by each module. They are not server-synced ledgers, regulated services, identity verification, real credit, or payment rails. Export and back up local records before clearing browser data.

## 3. Release sequence

The initial release stack PRs #52–#59 has been merged into `main` in dependency order. The final merge commit is `d38cb3a4aa4c88ab4da1a4eb0ef17af60063eb59`. The exact main-branch build verification run #841 and temporary GitHub Pages deployment run #107 passed. PR merges and GitHub Pages testnet deployment do not publish the frontend to IPFS, upgrade the Worker/D1 database or deploy contracts.

PR #60 has merged the Pinata publication tooling and stronger Worker/D1 safeguards. Pinata publication remains dormant until the owner configures a verified free-tier gateway and explicitly approves a publication. A successful build is not approval to publish to IPFS, deploy a Worker or broadcast a contract.

## 4. Pre-launch acceptance checklist

### Application and CI
- [x] Initial product stack PRs #52–#59 merged into `main` in dependency order.
- [ ] Follow-up provider and Worker safety PR reviewed and merged.
- [ ] Latest GitHub Actions build passes Worker tests, TypeScript and Vite production build.
- [ ] Contract workflow passes `forge build` and `forge test -vvv` for the contract changes.
- [ ] No secrets, private keys, seed phrases, personal data or confidential documents in source, logs or browser research notes.
- [ ] Existing app shell, wallet boundaries, API configuration and mainnet read-only behavior remain intact.
- [x] GitHub Pages latest testnet build deployed successfully from the merged main commit.
- [ ] Verify Cloudflare Pages project qryntex is building the latest main commit; the current public URL still serves the previous UI.
- [x] GitHub Pages fallback remains available and current.
- [ ] Pinata account, gateway and narrowly scoped API key configured; IPFS CID publication verified.

### Testnet contracts and configuration
- [ ] Confirm the wallet network is Base Sepolia (84532) before each write.
- [ ] Use a dedicated test-only wallet with no real assets or production credentials.
- [ ] Obtain test ETH only from a faucet independently checked by the operator; faucet access is not guaranteed.
- [ ] Deploy/select only test ERC-20 assets with no redemption, sale, promised value or migration rights.
- [ ] For escrow, deploy the test token first, then deploy escrow with that exact token address; verify both bytecodes, token metadata, immutable token configuration, constructor arguments and receipts.
- [ ] Record chain ID, contract address, deployment transaction, compiler settings, source commit and verification evidence in a deployment manifest.
- [ ] Confirm every contract/router/spender address used by the UI is the intended Base Sepolia address.
- [ ] Do not enable a swap if a verified route and real testnet liquidity cannot be established.
- [ ] Do not describe unit tests as an audit.

### Wallet and user journey
- [ ] Test connect, disconnect, account change, wrong-chain, rejected signature, insufficient test ETH, insufficient token balance, insufficient allowance and reverted transaction.
- [ ] Confirm exact token, amount, recipient, spender/router, minimum output/slippage and network are visible before wallet confirmation.
- [ ] Verify successful receipts and explorer links; never display pending submission as confirmed.
- [ ] Test with separate buyer and seller wallets for escrow; verify buyer-only release/refund and no double settlement.
- [ ] Test RPC outage, rate limits, stale quotes and faucet unavailability with clear error states.

### Product and regulatory boundaries
- [ ] Every transaction surface is explicitly labelled Base Sepolia / TESTNET.
- [ ] Testnet assets and activity are excluded from real TVL, revenue, liquidity, user adoption and market metrics.
- [ ] No real-money payment, fiat on/off-ramp, custody, exchange, lending, yield, remittance or mainnet write is offered.
- [ ] No user is asked to enter seed phrases, private keys, identity documents or sensitive business information.
- [ ] Regulatory Intelligence is described as research support, not legal advice, permission, licence, compliance certification or a regulator-approved sandbox.
- [ ] Testnet status is not represented as a blanket legal exemption. Obtain jurisdiction- and feature-specific advice before any real-value or production service.

## 5. Deployment flow

### A. Build and review
1. Keep work on the existing feature branches and draft PRs.
2. Run the repository CI workflows and resolve failures.
3. Review the exact merged commit and release diff.
4. Merge the stacked PRs in order only after explicit product-owner approval.

### B. Publish the web application to IPFS
1. Use the verified GitHub Pages testnet site for the current release. Update the existing Cloudflare Pages project qryntex only after checking its Git integration, production branch and latest deployment; do not create a second Pages project.
2. Create/verify a Pinata account on the $0 Free plan; confirm the current storage, bandwidth, file and request quotas in the dashboard.
3. Create one dedicated public gateway and configure its stable HTTPS origin as `IPFS_GATEWAY_URL`.
4. Create a narrowly scoped Pinata API key with only `pinFileToIPFS`; store its JWT as the protected GitHub Actions environment secret `PINATA_JWT` in `qryntex-ipfs`.
5. Run the manually gated **Publish Qryntex 2.0 to IPFS** workflow from `main`, selecting `publish_confirmed=yes` only after reviewing the exact source commit and quota.
6. Confirm the release manifest, CID, gateway check and static asset loading. Keep the previous known-good CID.
7. This publishes the frontend only. It does not upgrade the Worker or deploy any smart contract.

### C. Deploy test contracts (separate manual action)
1. Follow `docs/BASE-SEPOLIA-BUILD.md` and `docs/SETTLEMENT_INFRASTRUCTURE_TESTNET.md`.
2. Use a dedicated encrypted local Foundry keystore; never paste keys or passwords into chat, source, CI or shell history.
3. Simulate each deployment first and verify chain ID 84532, deployer, constructor parameters and addresses.
4. Broadcast only after the wallet owner/operator explicitly approves the transaction.
5. Independently verify bytecode, configuration and receipts on the Base Sepolia explorer.
6. Enter the verified addresses in the relevant UI configuration and run the buyer/seller journey.

No contract address is assumed or pre-filled by this runbook. No deployment is claimed by passing CI or merging code.

## 6. Public pilot format

Start as a small, opt-in developer pilot rather than a broad public financial launch:

- Publish the web app as a **Qryntex Base Sepolia Testnet Product**.
- Invite developers and selected testers to use disposable test wallets.
- Provide a concise getting-started guide, supported feature matrix, known limitations, feedback route and issue template.
- Ask testers to record reproducible bugs, wallet/network, transaction hash (public testnet only), expected behavior and observed behavior. Never ask for private keys or sensitive documents.
- Track product metrics separately: successful onboarding, supported test transactions, failed/reverted transactions, feature completion, RPC errors and qualitative feedback. Mark all on-chain metrics as testnet activity.
- Do not issue rewards, promise token value, sell test tokens, or imply QRYN test tokens convert to a future asset.
- Keep a rollback path to the last known-good Cloudflare Pages deployment and Git commit; retain the GitHub Pages fallback. Pause affected testnet features if contract configuration, wallet behavior or RPC data cannot be trusted.

## 7. What must happen before any mainnet or real-value launch

A testnet pilot is not a shortcut to production. Each intended production feature needs its own:
- legal entity, jurisdiction and product-perimeter analysis;
- legal, licensing, AML/KYC, privacy, consumer and tax review as applicable;
- threat model, independent smart-contract/security review and reproducible deployment;
- production-grade monitoring, incident response, support, governance and recovery;
- reviewed custody/key-control and admin model;
- data-provider, oracle, liquidity and counterparty risk assessment;
- explicit owner approval for the exact feature, commit, contracts, addresses and release.

Mainnet writes remain out of scope until all applicable gates are met and separately approved.

## 8. Current launch status

**Application pilot: DEPLOYED. Contract pilot: NOT YET DEPLOYED.** These are separate release gates.

- Initial Qryntex 2.0 product stack: PRs #52–#59 merged into `main`.
- Product experience foundation: PR #70 merged on 2026-12-15 as `904d016ed7d8aa0874dd11c1ca1c66086bfe4ba7`.
- Post-merge application build and regression suite: GitHub Actions run [#49482103203](https://github.com/VPWriter50/Qryntex-Open-Source/actions/runs/49482103203) passed.
- Public GitHub Pages testnet deployment: run [#49482103262](https://github.com/VPWriter50/Qryntex-Open-Source/actions/runs/49482103262) passed; published site: https://vpwriter50.github.io/Qryntex-Open-Source/.
- Smart Account and global platform roadmap: PR #73 merged on 2026-12-15 as `f7fa1e643dea6b6d619f2f2a16e84189c9e5173d`; its complete build-verification workflow passed, including Worker security/schema tests, workspace safety regression, Base Sepolia contract tests, deployment-verifier checks, IPFS pipeline tests, TypeScript/Vite production build and IPFS-path smoke tests.
- PR #71 and PR #72 were closed as superseded, not merged independently. Their reconciled Smart Account and roadmap changes are included in PR #73.
- Cloudflare Pages https://qryntex.pages.dev has not been redeployed or verified against this release and is not the pilot URL.
- No IPFS CID or deployed test-contract address is asserted by this runbook.
- Pinata publisher and guarded Worker deployment tooling exist; no configured Pinata account/gateway/key or current IPFS publication is claimed.
- Existing Cloudflare Worker and D1 feature-control deployment remain separate; verify Worker identity, D1 binding and migration history before any upgrade.
- Base Sepolia contract source and manual deployment procedures exist. No QRYN test-token, settlement-escrow or EvidenceAnchor deployment address/receipt has been verified for this release. Do not enable escrow UI until the token and escrow are deployed, verified and correctly configured.
- Public IPFS testnet publication: not yet performed.

**Pilot boundary:** the deployed website is a public testnet product preview. Only the individual Base Sepolia interactions whose contracts, network, configuration, liquidity and wallet confirmation are actually available may be described as operational. Local-first workflows remain local; research and read-only modules remain non-execution features. No real-money service, mainnet write or commercial financial service is launched.
