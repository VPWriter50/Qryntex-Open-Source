# Qryntex Browser Deployment Console — Base Sepolia

**Status:** Browser deployment flow prepared for review; not yet published or used to deploy contracts.  
**Network:** Base Sepolia only (chain ID 84532).  
**Signing:** The connected wallet owner reviews and approves each contract-creation transaction.  
**Production:** No Base Mainnet writes, Cloudflare production deployment, or real-asset use.

## What the console does

The Token & Contract Studio includes an owner-controlled deployment console for three contracts:

1. **Qryntex Test Token (QRYN):** 1,000,000 initial supply, 10,000,000 maximum supply, 18 decimals.
2. **Qryntex Settlement Escrow:** deployed with the exact QRYN token address as its immutable payment token.
3. **EvidenceAnchor:** separate evidence-hash registry contract.

GitHub Actions compiles the Solidity sources with the repository's pinned Foundry/solc configuration and exports only the ABI and contract-creation bytecode needed by the browser. The artifacts are static public files; they contain no wallet credentials, RPC secrets or user data.

## Owner-controlled sequence

1. Open the Qryntex testnet app and navigate to Token & Contract Studio.
2. Connect a dedicated disposable Base Sepolia wallet. The console checks chain ID 84532.
3. Confirm the wallet is funded only with test ETH. Never use a wallet holding real assets.
4. Review the QRYN token parameters and choose Review & deploy QRYN. The browser estimates gas and opens the wallet's transaction confirmation. Verify the network and contract-creation request, then approve or reject it yourself.
5. Wait for a successful Base Sepolia receipt. The console records the created contract address and transaction hash in browser-local storage.
6. Deploy the escrow. Before constructing its deployment transaction, the browser checks that the saved QRYN address has bytecode and that its on-chain name, symbol, decimals and maximum supply match the expected QRYN test-token profile. The escrow constructor receives that exact token address.
7. Deploy EvidenceAnchor as a separate wallet-approved transaction.
8. Independently inspect all three addresses and transaction receipts on the Base Sepolia explorer. Copy the addresses and transaction hashes into a separate secure record; browser storage is not a backup.

Each contract deployment is a separate user action and transaction. The console does not batch or autonomously sign transactions. It never requests or stores seed phrases or private keys.

## Build and artifact generation

The CI and GitHub Pages build runs:

- forge build using foundry.toml (solc 0.8.24, optimizer enabled, 200 runs, no bytecode metadata hash).
- node scripts/export-contract-deployment-artifacts.mjs to write:
  - public/contracts/qryntex-test-token.json
  - public/contracts/qryntex-settlement-escrow.json
  - public/contracts/evidence-anchor.json
- npm run build to package the static browser application and artifacts.

The exported files are build outputs, not checked-in compiled contracts. If they are unavailable, the console disables deployment and shows an artifact-load error.

## Receipt and recovery behavior

- A transaction hash is saved locally as soon as the wallet returns it.
- A contract address is recorded only after the browser observes a successful receipt containing a contract address.
- If a transaction remains pending after the polling window, inspect its hash on the explorer before taking any further action. Do not submit a duplicate deployment while the first transaction is pending.
- If browser storage is cleared, the local deployment list is lost. The chain remains the source of truth; recover addresses from the wallet transaction history or explorer.
- The browser console is not a deployment monitor or durable registry.

## Safety and product boundaries

- These are experimental testnet contracts, not audited production financial infrastructure.
- QRYN on Base Sepolia has no monetary value, redemption promise, market, liquidity or investment utility.
- The escrow is buyer-controlled: the buyer can release or refund an open escrow. There is no seller acceptance, delivery oracle, dispute resolution, timeout refund, arbitration or admin recovery.
- Do not deposit real assets or use the escrow for commercial settlement.
- EvidenceAnchor proves only that a hash was submitted by an address and recorded on-chain. It does not prove the underlying evidence is true or authentic.
- Never anchor personal data, confidential documents, commercially sensitive information or low-entropy secrets.
- Wallet approval is always required. Do not approve unexpected contract creation, network switching or transactions.
- Base Mainnet remains read-only. No production contract deployment is included in this console.
