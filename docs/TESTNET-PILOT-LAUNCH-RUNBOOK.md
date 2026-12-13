# Qryntex 2.0 — Testnet Product Pilot Launch Runbook

**Release type:** Public testnet pilot / early-access product preview  
**Primary execution network:** Base Sepolia (chain ID 84532)  
**Application hosting:** IPFS public frontend; GitHub Pages remains a temporary preview  
**Cost policy:** Zero-cost-first; use existing repository, hosting, public testnet RPC and faucets  
**Production boundary:** No mainnet writes, real-value settlement, paid infrastructure or automatic contract deployment

## 1. What "testnet launch" means for Qryntex

Qryntex has two separate layers:

1. **The application layer** is the React/Vite web application. The existing GitHub Actions workflow builds the app and deploys the `dist` artifact to GitHub Pages when a commit reaches `main`.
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

### Local-only prototypes and simulations
- Business Infrastructure Work, Trade, RFQ, PO, invoices, expenses, evidence notes, recurring payment planner, Trust & Identity notes and Credit Lab.
- Regulatory research notes and review status.

These are stored in browser localStorage or current-session state as described by each module. They are not server-synced ledgers, regulated services, identity verification, real credit, or payment rails. Export and back up local records before clearing browser data.

## 3. Release sequence

The current work is stacked. Preserve the review order:

1. PR #52 — pilot visualization foundation.
2. PR #53 — Base Sepolia settlement infrastructure foundation.
3. PR #54 — integrated testnet product suite.
4. PR #55 — Regulatory Intelligence workspace.
5. PR #56 — IPFS-compatible static build foundation.
6. PR #57 — multichain-native foundation.
7. PR #58 — Qryntex 2.0 product and owner control plane.
8. PR #59 — manually gated IPFS testnet publication pipeline.

Review and merge each only after its own code review and CI gates pass, then rebase/refresh the next dependent PR if GitHub requires it. Do not merge PR #55 ahead of its dependencies. A successful build is not approval to merge, publish to IPFS, deploy a Worker or broadcast a contract.

PR #55 currently adds the DeFi-native Regulatory Intelligence research layer; it does not deploy contracts or change production chain state.

## 4. Pre-launch acceptance checklist

### Application and CI
- [ ] All four PRs reviewed in dependency order; no unresolved blocking review comments.
- [ ] Latest GitHub Actions build passes Worker tests, TypeScript and Vite production build.
- [ ] Contract workflow passes `forge build` and `forge test -vvv` for the contract changes.
- [ ] No secrets, private keys, seed phrases, personal data or confidential documents in source, logs or browser research notes.
- [ ] Existing app shell, wallet boundaries, API configuration and mainnet read-only behavior remain intact.
- [ ] GitHub Pages deployment workflow and repository Pages environment are confirmed; deployment is triggered only from `main`.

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

### B. Publish the web application
1. Merge the approved release commit to `main`.
2. The existing `.github/workflows/deploy.yml` workflow builds the static app and deploys the `dist` artifact to GitHub Pages.
3. Confirm the deployment workflow succeeded and open the published app.
4. Verify the app loads, the correct build is live, the API configuration is correct, and no mainnet write path is exposed.
5. This publishes the web application only. It does not deploy any smart contract.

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

- Publish the web app as a **Qryntex Base Sepolia Testnet Preview**.
- Invite developers and selected testers to use disposable test wallets.
- Provide a concise getting-started guide, supported feature matrix, known limitations, feedback route and issue template.
- Ask testers to record reproducible bugs, wallet/network, transaction hash (public testnet only), expected behavior and observed behavior. Never ask for private keys or sensitive documents.
- Track product metrics separately: successful onboarding, supported test transactions, failed/reverted transactions, feature completion, RPC errors and qualitative feedback. Mark all on-chain metrics as testnet activity.
- Do not issue rewards, promise token value, sell test tokens, or imply QRYN test tokens convert to a future asset.
- Keep a rollback path to the last known-good GitHub Pages commit. Pause affected testnet features if contract configuration, wallet behavior or RPC data cannot be trusted.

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

- Application feature work: PR #55 draft; not merged.
- CI: latest run must be checked against the latest commit before release.
- GitHub Pages: existing deployment workflow publishes from `main`; no preview-branch deployment is configured here.
- Base Sepolia contracts: manual deployment procedures exist; this runbook does not claim deployment or supply contract addresses.
- Public pilot: not launched by this document.
