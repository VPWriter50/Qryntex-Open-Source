# QRYN and QRYNTEX Decentralization Policy

**Status:** Architecture decision for testnet development. This is not a token issuance, legal opinion, or mainnet launch authorization.

## Decision

QRYNTEX will be **decentralization-first and progressively decentralized**, while keeping its own network-token concept as an optional future coordination mechanism. The application must remain useful without holding, buying, staking, or connecting a token.

The current QRYN balances, staking tiers, and governance votes in this repository are local simulations. This branch does not establish a canonical production token, deploy a mainnet token, or activate on-chain governance.

## 1. Product access must not depend on a token

- Core AI research, business intelligence, document analysis, supplier workflows, and public blockchain research should be usable without a wallet.
- Do not require QRYN to sign up, access ordinary features, or export user data.
- Do not make users buy or stake a token to receive essential financial or business functionality.
- Keep network fees payable in the chain's native gas asset or supported payment rails where appropriate; do not invent a token requirement.

## 2. What decentralization means for QRYNTEX

1. **Self-custody:** users retain control of their own wallets and signing keys. QRYNTEX must never ask users to paste seed phrases or private keys.
2. **Chain portability:** use provider-neutral interfaces and keep business logic independent of one chain. Base Sepolia remains the current testnet integration target; additional chains are added only when tested.
3. **Verifiable evidence:** publish transaction references, signed attestations, and salted hashes where appropriate. Never publish private invoices, personal information, credentials, or raw business documents on a public chain.
4. **Data portability:** provide user-controlled export and deletion for off-chain personal workspaces. Use open formats and avoid proprietary lock-in.
5. **Provider portability:** AI, data, storage, indexing, and optimization providers must sit behind replaceable adapters. The product must have useful deterministic fallbacks.
6. **Open development:** keep architecture, interfaces, tests, and deployment instructions reviewable in the public repository.

Decentralization does not require putting every database row, model call, or business document on-chain. Private and high-volume data should remain off-chain with clear access controls; only minimal proofs or references should be anchored publicly.

## 3. QRYN token role — if and when justified

Potential future roles, subject to user research, security review, and legal approval:

- protocol governance over clearly scoped, non-custodial parameters;
- optional network coordination or contribution accounting;
- optional access to non-essential ecosystem features only if there is a demonstrated reason and a non-token alternative;
- testnet participation and protocol testing, with no monetary value.

Do not promise or implement these as live benefits until the corresponding contracts, governance process, and operational controls exist.

### Explicitly excluded from the initial design

- guaranteed returns, yield, profit share, dividends, or appreciation claims;
- representing QRYN as INR, USD, USDC, a bank deposit, or a stablecoin;
- using token balances as a creditworthiness score;
- mandatory token staking for basic access;
- automatic trading, lending, borrowing, custody, or transfers by agents;
- token-sale, airdrop, listing, or allocation promises;
- hidden admin minting, undisclosed supply changes, or unilateral treasury control.

If a future staking feature is considered, it must have a documented purpose, audited contracts, transparent lock/unlock and slashing rules (if any), and a legal review. Do not imply staking is live merely because a local UI control exists.

## 4. Canonical token identity must be verified

The repository currently models QRYN as a test token and local UI simulation. It does not, by itself, prove that a production token contract exists or that any separately deployed asset is the official QRYNTEX network token.

Before any production token integration:
- verify chain, contract address, deployer, source verification, ownership/admin roles, supply, mint/burn permissions, and upgradeability;
- reconcile any existing QRYN testnet asset and any separately created Ethereum asset without silently renaming, merging, or replacing either;
- publish one canonical token specification and official contract registry only after the owner explicitly approves it;
- never treat similarly named tickers as the same asset.

## 5. Governance and decentralization path

**Stage A — Testnet and owner-led safety:** publish contracts and tests; use a clearly disclosed owner-controlled testnet configuration; no real-value claims.

**Stage B — Independent review:** threat model, external review where available, reproducible tests, documented upgrade and emergency procedures, and public issue tracking.

**Stage C — Shared control:** move sensitive administration to a transparent multisig and timelock where practical; separate routine operations from emergency powers; publish signer and permission policies.

**Stage D — Progressive governance:** introduce narrowly scoped proposals, delegation, quorum and execution rules only after active users and independent participants exist. Governance must not control user wallets or private data.

Do not claim that a project is fully decentralized while one operator can unilaterally change contracts, data, access, or treasury rules.

## 6. India and operational safeguards

Token distribution, exchange, transfer, custody, administration, or services that enable control over virtual digital assets can trigger tax, reporting, and anti-money-laundering obligations depending on the actual activity. Obtain India-specific legal and tax advice before offering these services, selling or distributing a token, or enabling mainnet financial flows. The app should remain a software and testnet demonstration until approvals and operational obligations are understood.

## 7. Launch gates

No mainnet token launch or token-based financial service until all are true:

- canonical token identity and contract scope approved by the owner;
- legal and tax review for the actual operating model and jurisdictions;
- security audit and reproducible contract tests;
- transparent supply, allocation, minting, treasury, and governance disclosures;
- wallet safety, incident response, and user-support procedures;
- no dependency on paid infrastructure that the project cannot sustain;
- ordinary product features remain accessible without token ownership.

**Bottom line:** build a useful decentralized platform first. Keep QRYN as a testnet design concept until there is a real network need, verified canonical identity, and a safe lawful way to operate it.


## 8. India reference points checked for this design (24 December 2026)

- The Income-tax Act, 2025 treats income from transfer of a virtual digital asset under Section 194(1), Table serial number 4, at 30%, subject to the stated conditions: [Income Tax Department — Section 194](https://wm.incometaxindia.gov.in/w/section-194-78).
- TDS on consideration for transfer of a virtual digital asset is addressed under Section 393(1), Table serial number 8(vi), at 1%, with payer-category thresholds and conditions: [Income Tax Department — Section 393](https://wm.incometaxindia.gov.in/w/section-393-5).
- The Government has stated that VDA service providers carrying on specified activities such as exchange between VDAs and fiat, VDA transfers, safekeeping/administration, or instruments enabling control over VDAs are within FIU-IND's AML/CFT reporting framework and must register where the activity makes them reporting entities: [PIB — Ministry of Finance statement](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2308131&lang=1&reg=48).

These are reference points, not a complete legal analysis. The applicable obligations depend on what QRYNTEX actually operates, where users are located, and whether it facilitates or controls regulated activities. Re-check the law and obtain professional advice before a mainnet launch or token-related service.
