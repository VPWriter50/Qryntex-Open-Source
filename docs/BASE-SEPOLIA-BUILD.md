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
2. Create a dedicated test-only wallet. Do not use a wallet holding real assets.
3. Set the testnet RPC and test-only key in your local shell; do not put either secret in source control:

```sh
export BASE_SEPOLIA_RPC_URL="https://sepolia.base.org"
export DEPLOYER_PRIVATE_KEY="0x<TESTNET-ONLY-PRIVATE-KEY>"
```

4. Run the deployment script, explicitly targeting Base Sepolia:

```sh
forge script contracts/script/DeployEvidenceAnchor.s.sol:DeployEvidenceAnchor \
  --rpc-url "$BASE_SEPOLIA_RPC_URL" \
  --broadcast -vvvv
```

The script checks `block.chainid == 84532` before reading the key or broadcasting. Review the deployed address and transaction receipt in the Base Sepolia explorer. Keep the deployment address and transaction hash in your own release record.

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

Only `DEPLOYER_PRIVATE_KEY` is mandatory. The remaining settings can be overridden locally if you intentionally need a separate test instance:

```sh
export BASE_SEPOLIA_RPC_URL="https://sepolia.base.org"
export DEPLOYER_PRIVATE_KEY="0x<TESTNET-ONLY-PRIVATE-KEY>"
# Optional overrides:
# export TOKEN_NAME="Qryntex Test Token"
# export TOKEN_SYMBOL="QRYN"
# export TOKEN_INITIAL_SUPPLY=1000000
# export TOKEN_MAX_SUPPLY=10000000

forge script contracts/script/DeployQryntexTestToken.s.sol:DeployQryntexTestToken \
  --rpc-url "$BASE_SEPOLIA_RPC_URL" \
  --broadcast -vvvv
```

The script checks the chain ID before reading the key, requires a non-zero key, validates the initial supply against the cap, and checks that converting whole-token supply values to 18-decimal base units cannot overflow. Keep the private key in your local shell environment only; never paste it into ChatGPT, GitHub issues, source files or logs.

**Deployment remains a deliberate manual action.** Qryntex has not deployed QRYN by merging this code. Use a dedicated disposable test wallet and obtain test ETH from a faucet you independently trust. A QRYN Base Sepolia token is a valueless test asset only; it has no promised redemption, market, liquidity, governance rights or investment utility. Do not sell it, market it as an investment or imply it is a mainnet token.


## Token Distribution Intelligence

The app's Token Distribution page uses Blockscout API v2 read endpoints for token metadata, holder records and transfer history on Base Sepolia. It supports cursor pagination for holder and transfer lists and a browser-generated JSON research export.

- Holder balances are displayed using the token's reported decimals; raw values remain in the export.
- The displayed top-ten share is calculated only from the first ten returned holder rows against the indexed total supply. It is not a complete ownership or concentration assessment.
- The page intentionally omits token price, market capitalisation, liquidity, TVL and any monetary valuation for testnet assets.
- Explorer holder counts and transfer records are indexed observations and can be incomplete or delayed.
- Exports are generated locally; they are not uploaded to Qryntex or persisted to a Qryntex account.

Use this for testnet contract observation, not investment, compliance or security conclusions.
