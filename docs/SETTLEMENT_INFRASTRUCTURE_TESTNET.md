# Qryntex Settlement Infrastructure — Base Sepolia pilot

**Status:** Experimental testnet integration in a review branch.  
**Network:** Base Sepolia (chain ID 84532) only.  
**Assets:** Faucet-funded test ERC-20 assets only.  
**Production status:** No deployment, mainnet write path, payment processor, custody service or real-money settlement is enabled.

## Product intent

Settlement Infrastructure extends the existing Qryntex 2.0 DeFi and on-chain command centre. It is an additive business-facing workflow, not a replacement for existing market intelligence, wallet, Base ecosystem, security, research, DeFi or pilot visualization work.

The first proof of concept demonstrates one funded business milestone:
1. A buyer connects an existing self-custodied wallet on Base Sepolia.
2. The buyer configures the deployed test escrow and its immutable test-token address.
3. The UI verifies both contracts and confirms the escrow's configured payment token.
4. The buyer approves an exact test-token amount.
5. The buyer creates a milestone escrow with a seller address, order reference and terms hash.
6. The buyer may release the milestone to the seller or refund it while it remains open.
7. The UI reads authoritative escrow state from Base Sepolia and links submitted transactions to the explorer.

Each milestone is a separate escrow record. An order with several milestones uses a distinct reference for each milestone. Order references and terms are hashed; do not write personal, confidential, commercially sensitive or identifying information to a public chain.

## Contract design

QryntexSettlementEscrow.sol is deliberately small:
- One immutable ERC-20 payment token is set at deployment.
- A buyer funds each escrow using transferFrom.
- Only the recorded buyer can release the amount to the recorded seller.
- Only the recorded buyer can refund an open escrow to themselves.
- A milestone can settle only once.
- Duplicate order IDs, zero amounts, invalid sellers and non-contract token addresses are rejected.
- State is updated before external token transfers and a reentrancy guard protects state-changing entry points.
- The contract has no owner withdrawal, arbitrary token recovery, upgrade, fee, relayer or admin override.

The buyer-controlled release/refund model is a testnet demonstration, not a complete commercial escrow or dispute-resolution product. It does not independently verify delivery, prove that a seller performed, adjudicate disputes, or provide timeout-based refunds. These require explicit product, legal and security design before production.

## Deployment procedure

Deployment is intentionally not automatic. The deploy script refuses every chain except Base Sepolia and requires an already deployed test ERC-20 token address.

1. Run local Foundry tests: forge build && forge test -vvv.
2. Obtain Base Sepolia test ETH from an official faucet.
3. Deploy or select a test ERC-20 on Base Sepolia. Do not use a mainnet token.
4. Configure the test token address as SETTLEMENT_TOKEN_ADDRESS.
5. Use a Foundry keystore/account workflow for signing; never put a private key in a shell command, environment file, browser, issue or GitHub file.
6. Simulate deployment first, inspect the target chain and constructor argument, then broadcast only after the operator explicitly confirms.
7. Record the resulting contract address, transaction hash, chain ID, compiler settings and token address in a separate deployment record. Do not commit secrets.

Example command shape (operator must supply a configured Foundry account and Base Sepolia RPC):
  
    SETTLEMENT_TOKEN_ADDRESS=0x... forge script contracts/script/DeployQryntexSettlementEscrow.s.sol:DeployQryntexSettlementEscrow --rpc-url https://sepolia.base.org --account ACCOUNT_NAME --sender DEPLOYER_ADDRESS --broadcast

This document does not authorize or claim a deployment. The UI requires the operator to paste and verify the actual deployed addresses.

## UI configuration

In the Settlement Infrastructure page:
- Connect the existing wallet on Base Sepolia.
- Enter the actual escrow contract address and the token address used in its constructor.
- Verify contract bytecode, immutable token configuration, token symbol/decimals and wallet balance.
- Approve the exact milestone amount.
- Create, inspect, release or refund test milestones.

The browser stores current-session activity references in component state. It is not a business ledger or durable backend. The contract state and Base Sepolia explorer are the source of truth for on-chain actions.

## Test coverage

Foundry tests cover:
- Exact amount locking and record fields.
- Buyer-authorized release and seller receipt.
- Buyer refund of an open milestone.
- Rejection of non-buyer release/refund.
- Prevention of double settlement and duplicate order IDs.
- Zero amount, self-seller and insufficient allowance rejection.

CI should run forge build && forge test -vvv. Passing unit tests do not constitute a security audit.

## Explicitly out of scope for this first slice

- Mainnet deployment or mainnet writes.
- Real USDC or other real-value assets.
- Payment acceptance APIs, bank rails, FX, off-ramp/redemption or custody.
- KYB/KYC, sanctions screening, tax, GST/VAT, invoicing compliance or legal entity verification.
- Automated delivery verification, arbitration, timeouts, partial releases within one escrow, refunds by seller, or admin recovery.
- Production indexing, persistent business accounts, backend APIs or paid providers.
- Credit, yield generation, treasury automation or cross-chain settlement.

## Next validation gates

1. CI and local Foundry tests pass.
2. Review contract semantics and failure modes.
3. Perform an explicit, user-controlled Base Sepolia deployment after the review branch is accepted.
4. Test buyer/seller wallet journeys using test assets and independent wallets.
5. Collect external developer and business pilot feedback.
6. Add indexing, order/milestone grouping, delivery evidence and dispute workflows only after user testing.
7. Keep any future mainnet feature behind separate security, legal, compliance and explicit product-owner release gates.
