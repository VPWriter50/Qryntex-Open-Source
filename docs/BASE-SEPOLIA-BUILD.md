# Base build: Sepolia first

Qryntex is now building and testing its first on-chain component on Base. The current stage is a testnet deployment and integration workflow, not a production launch.

## Network boundaries

- Base Sepolia: chain ID `84532` (`0x14a34`), RPC `https://sepolia.base.org`, explorer `https://sepolia-explorer.base.org`.
- Base Mainnet: chain ID `8453` (`0x2105`), RPC `https://mainnet.base.org`, explorer `https://basescan.org`.
- The deployment script hard-reverts unless the connected chain ID is exactly 84532.
- Never use a mainnet private key for testnet development. Never commit private keys, seed phrases or RPC credentials.

## EvidenceAnchor

- Contract: `contracts/src/EvidenceAnchor.sol`
- Tests: `contracts/test/EvidenceAnchor.t.sol`
- Deployment script: `contracts/script/DeployEvidenceAnchor.s.sol`
- Solidity: 0.8.24; Foundry.
- The contract accepts non-zero evidence and source hashes, records the submitter and timestamp, emits an indexed event, and rejects duplicate evidence hashes.

A blockchain commitment proves that a hash was submitted by a wallet and recorded on a chain. It does not prove the underlying evidence is true, authentic, safe, audited or legally sufficient.

## Automated tests

```sh
forge test -vvv
```

The CI suite currently covers successful anchoring, zero evidence hash, zero source hash and duplicate prevention.

## Testnet deployment (manual, wallet-owner controlled)

1. Install Foundry and obtain Base Sepolia test ETH from a faucet you trust.
2. Create or import a dedicated test-only signer into Foundry encrypted local keystore. Do not use a wallet holding real assets. The command prompts locally; never paste a private key into chat, source control, a CI variable or a terminal command line:

```sh
cast wallet import qryntex-base-sepolia --interactive
export FOUNDRY_ACCOUNT="qryntex-base-sepolia"
export DEPLOYER_ADDRESS="$(cast wallet address --account "$FOUNDRY_ACCOUNT")"
export BASE_SEPOLIA_RPC_URL="https://sepolia.base.org"
```

4. Run the deployment script, explicitly targeting Base Sepolia:

```sh
# Simulate first; this command does not broadcast.
forge script contracts/script/DeployEvidenceAnchor.s.sol:DeployEvidenceAnchor \
  --rpc-url "$BASE_SEPOLIA_RPC_URL" \
  --account "$FOUNDRY_ACCOUNT" --sender "$DEPLOYER_ADDRESS" -vvvv

# Broadcast only after reviewing the simulation and sender.
forge script contracts/script/DeployEvidenceAnchor.s.sol:DeployEvidenceAnchor \
  --rpc-url "$BASE_SEPOLIA_RPC_URL" \
  --account "$FOUNDRY_ACCOUNT" --sender "$DEPLOYER_ADDRESS" --broadcast -vvvv
```

The script hard-reverts unless `block.chainid == 84532`. Foundry uses the encrypted local keystore and prompts for its password; the script does not read a raw private-key environment variable. Review the deployed address and transaction receipt in the Base Sepolia explorer.

## Browser wallet integration

The Qryntex Base Developer Lab supports a user-controlled EIP-1193 wallet connection, chain switching to Base Sepolia, browser-side salted SHA-256 commitments and an explicit `eth_sendTransaction` call to the configured EvidenceAnchor address. The wallet must show and approve the transaction. The browser sends only two 32-byte hashes to the contract; the evidence text and source reference remain in the browser.

The app's local transaction proof is not a substitute for checking the receipt. Confirm transaction status, destination contract, event log and chain ID on the explorer before treating an anchor as confirmed.

## Privacy and integrity

- Never anchor personal data, private documents, API keys, confidential material or low-entropy secrets.
- Use a fresh random salt to reduce guessing attacks against low-entropy evidence.
- Preserve the salt and canonical evidence representation separately; without them, the commitment cannot be reproduced.
- Keep original source documents and provenance off-chain.
- Hashes are not encryption. Do not assume an opaque hash makes sensitive content safe to publish.

## Mainnet promotion gate

Mainnet is a separate release decision. It requires a reviewed contract, reproducible deployment artifact, independent security review appropriate to the risk, tested monitoring and recovery procedures, and explicit human approval. No mainnet deployment, signing, or transaction is enabled by this development workflow.


## Qryntex Test Token (QRYN) deployment profile

The optional test-token script is `contracts/script/DeployQryntexTestToken.s.sol`. It refuses to broadcast unless the RPC reports Base Sepolia chain ID `84532`.

The default test profile is:

| Setting | Default |
|---|---:|
| Token name | Qryntex Test Token |
| Symbol | QRYN |
| Decimals | 18 |
| Initial supply | 1,000,000 QRYN |
| Maximum supply | 10,000,000 QRYN |

Use the encrypted Foundry account created above. The remaining settings can be overridden locally if you intentionally need a separate test instance:

```sh
export BASE_SEPOLIA_RPC_URL="https://sepolia.base.org"
export FOUNDRY_ACCOUNT="qryntex-base-sepolia"
export DEPLOYER_ADDRESS="$(cast wallet address --account "$FOUNDRY_ACCOUNT")"
# Optional overrides:
# export TOKEN_NAME="Qryntex Test Token"
# export TOKEN_SYMBOL="QRYN"
# export TOKEN_INITIAL_SUPPLY=1000000
# export TOKEN_MAX_SUPPLY=10000000

# Simulate first; this command does not broadcast.
forge script contracts/script/DeployQryntexTestToken.s.sol:DeployQryntexTestToken \
  --rpc-url "$BASE_SEPOLIA_RPC_URL" --account "$FOUNDRY_ACCOUNT" \
  --sender "$DEPLOYER_ADDRESS" -vvvv

# Broadcast only after reviewing the simulation and sender.
forge script contracts/script/DeployQryntexTestToken.s.sol:DeployQryntexTestToken \
  --rpc-url "$BASE_SEPOLIA_RPC_URL" --account "$FOUNDRY_ACCOUNT" \
  --sender "$DEPLOYER_ADDRESS" --broadcast -vvvv
```

The script checks the chain ID, validates the initial supply against the cap, and checks that converting whole-token supply values to 18-decimal base units cannot overflow. Foundry reads the encrypted local keystore; never paste private keys, keystore passwords or seed phrases into ChatGPT, GitHub issues, source files or logs.

**Deployment remains a deliberate manual action.** Qryntex has not deployed QRYN by merging this code. Use a dedicated disposable test wallet and obtain test ETH from a faucet you independently trust. A QRYN Base Sepolia token is a valueless test asset only; it has no promised redemption, market, liquidity, governance rights or investment utility. Do not sell it, market it as an investment or imply it is a mainnet token.



## Read-only QRYN deployment verification

After a testnet deployment, run the combined read-only verifier from the repository root:

```sh
export BASE_SEPOLIA_RPC_URL="https://sepolia.base.org"
export QRYN_CONTRACT_ADDRESS="0x<DEPLOYED_TESTNET_TOKEN_ADDRESS>"
# Optional: verify the deployed escrow points to the exact QRYN test-token address.
export QRYNTEX_ESCROW_ADDRESS="0x<DEPLOYED_TESTNET_ESCROW_ADDRESS>"
# Optional: check that an EvidenceAnchor contract has deployed bytecode.
export QRYNTEX_EVIDENCE_ANCHOR_ADDRESS="0x<DEPLOYED_EVIDENCE_ANCHOR_ADDRESS>"
bash contracts/script/verify-testnet-deployment.sh
```

The verifier checks Base Sepolia chain ID, token bytecode and QRYN name/symbol/decimals/cap/supply/owner. If an escrow address is supplied, it checks escrow bytecode and confirms its immutable `paymentToken()` equals the supplied QRYN token. If an EvidenceAnchor address is supplied, it checks deployed bytecode. It is read-only and sends no transaction. These checks do not establish source verification, contract safety, correct ownership, economic value or an independent audit.

## Wallet authentication

The Qryntex Worker includes Base Sepolia EIP-191 wallet login. It requests a five-minute origin-bound nonce, verifies the exact signed message server-side, consumes the challenge once, and issues a 12-hour revocable bearer session whose hash is stored in D1. The browser keeps the raw token in memory only. Login requires the Cloudflare Worker to be deployed and D1 migration `0004_wallet_authentication.sql` applied. Wallet login does not grant admin privileges. See `worker/README.md` for activation and endpoints.

## Token Distribution Intelligence

The app's Token Distribution page uses Blockscout API v2 read endpoints for token metadata, holder records and transfer history on Base Sepolia. It supports cursor pagination for holder and transfer lists and a browser-generated JSON research export.

- Holder balances are displayed using the token's reported decimals; raw values remain in the export.
- The displayed top-ten share is calculated only from the first ten returned holder rows against the indexed total supply. It is not a complete ownership or concentration assessment.
- The page intentionally omits token price, market capitalisation, liquidity, TVL and any monetary valuation for testnet assets.
- Explorer holder counts and transfer records are indexed observations and can be incomplete or delayed.
- Exports are generated locally; they are not uploaded to Qryntex or persisted to a Qryntex account.

Use this for testnet contract observation, not investment, compliance or security conclusions.


## Settlement escrow deployment (after QRYN test token)

Deploy the QRYN test token first. The escrow constructor permanently fixes the payment-token address, so deploying the escrow before the token or using the wrong token address requires a new escrow deployment.

Set the verified token address from the preceding deployment:

```sh
export SETTLEMENT_TOKEN_ADDRESS="0x<DEPLOYED_QRYN_TEST_TOKEN_ADDRESS>"
```

Simulate the escrow deployment first. This checks the Base Sepolia chain ID and confirms that the supplied token address has deployed bytecode; it does not broadcast a transaction:

```sh
forge script contracts/script/DeployQryntexSettlementEscrow.s.sol:DeployQryntexSettlementEscrow \
  --rpc-url "$BASE_SEPOLIA_RPC_URL" \
  --account "$FOUNDRY_ACCOUNT" --sender "$DEPLOYER_ADDRESS" -vvvv
```

Only after reviewing the simulation, token address, sender and estimated testnet gas, broadcast from the local encrypted Foundry keystore:

```sh
forge script contracts/script/DeployQryntexSettlementEscrow.s.sol:DeployQryntexSettlementEscrow \
  --rpc-url "$BASE_SEPOLIA_RPC_URL" \
  --account "$FOUNDRY_ACCOUNT" --sender "$DEPLOYER_ADDRESS" --broadcast -vvvv
```

Then deploy EvidenceAnchor separately using the same simulation-first and explicit-broadcast procedure in the EvidenceAnchor section above. Record all three contract addresses and transaction hashes locally. Run the combined read-only verifier with the token, escrow and EvidenceAnchor addresses before enabling any UI workflow.

### Escrow limitations for this testnet

The current escrow is deliberately a minimal experiment, not a production trade-settlement system:

- It accepts only the immutable QRYN test-token address supplied at construction.
- The buyer creates an escrow after approving the exact token allowance.
- Only the buyer can release funds to the seller or refund funds to the buyer.
- There is no seller acceptance, milestone oracle, dispute resolution, arbitration, expiry, cancellation by seller, fee model or emergency recovery.
- The contract has not received an independent security audit. Do not use real assets, promise settlement finality, or represent this as production-ready escrow.
- Use test counterparties and tiny test amounts only. Confirm every transaction and emitted event on the Base Sepolia explorer.

The frontend must keep settlement actions disabled until the deployed token and escrow addresses have been independently checked, the escrow's `paymentToken()` matches the approved QRYN test token, and the user has explicitly selected Base Sepolia. A contract address alone is not sufficient evidence of a safe or correctly configured deployment.
