# Base build: Sepolia first

Qryntex's first on-chain component is a minimal evidence-commitment anchor. It is intended to make a later research record tamper-evident without placing research content, personal data, or confidential source material on-chain.

## Current implementation

- Contract: `contracts/src/EvidenceAnchor.sol`
- Tests: `contracts/test/EvidenceAnchor.t.sol`
- Toolchain: Foundry, Solidity 0.8.24
- Network target for initial deployment: Base Sepolia
- Chain ID: `84532` (`0x14a34`)
- RPC: `https://sepolia.base.org`
- Explorer: `https://sepolia-explorer.base.org`

The contract accepts a non-zero evidence hash and source-metadata hash, records the submitter and block timestamp, and emits an indexed event. A commitment can only be anchored once.

## Trust and privacy boundaries

An on-chain hash proves only that a particular commitment was submitted by an address and recorded at a particular chain time. It does **not** establish that the source is authentic, that the evidence is accurate, or that a research conclusion is true.

- Hash a canonical, versioned serialization off-chain.
- Include a random salt in commitments where low-entropy content could be guessed.
- Never publish personal data, private documents, API keys, or confidential source material.
- Keep the source document and full provenance off-chain; publish only the commitment hashes.
- Do not treat a successful transaction as an audit, verification, legal conclusion, or endorsement.

## Test and promotion policy

1. Run the Foundry test suite and static checks.
2. Deploy only to Base Sepolia using a dedicated test wallet and test ETH.
3. Verify the deployed bytecode and exercise writes, reads, events, duplicate handling, and failure cases.
4. Review contract design, deployment artifacts, gas behavior, and operational controls.
5. Mainnet deployment is a separate release decision requiring explicit human approval. No mainnet signing or deployment is enabled by this repository's CI.

## Local commands

```sh
forge test -vvv
```

For a later Base Sepolia deployment, configure `BASE_SEPOLIA_RPC_URL` and a dedicated test-only `DEPLOYER_PRIVATE_KEY` in a secure local environment. Never commit secrets or use a mainnet key for testnet work. No deployment has been performed by this change.
