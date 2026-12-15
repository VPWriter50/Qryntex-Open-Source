# Qryntex x402 + USDC — Base Sepolia testnet

**Status:** Code added in a review branch. Not deployed.  
**Network:** Base Sepolia only (chain ID 84532; CAIP-2 `eip155:84532`).  
**Asset:** Circle-issued Base Sepolia test USDC, 6 decimals.  
**Facilitator:** Public x402 testnet facilitator at `https://x402.org/facilitator`.  
**Test resource price:** 0.01 test USDC.  
**Production:** No mainnet network, mainnet token, fiat provider, custody service or real-money settlement is enabled.

## What is implemented

### Worker resource server

- `GET /v1/x402/status` reports whether the testnet receiver is configured.
- `GET /v1/x402/protected-resource` is gated by x402 v2 exact EVM payment middleware.
- The resource server advertises Base Sepolia USDC only.
- The facilitator verifies the payment authorization and settles the testnet USDC transfer before the resource response is returned.
- The Worker exposes the x402 protocol response headers to the browser and permits the `PAYMENT-SIGNATURE` request header.
- If the receiver address is missing or invalid, the paid endpoint fails closed with HTTP 503.
- No D1 migration is required for this x402 slice. No server private key is needed; the public testnet facilitator is used.

### Browser client

The Remittance workspace includes an x402 test panel that:
1. Connects an injected wallet to Base Sepolia.
2. Reads the wallet's USDC balance from the official testnet USDC contract.
3. Checks the Qryntex Worker x402 status endpoint.
4. Uses the browser wallet to sign the EIP-3009 authorization requested by x402.
5. Retries the paid request through `@x402/fetch`.
6. Displays the resource response and payment-response header, then refreshes the USDC balance.

Qryntex never asks for a seed phrase or private key. The payment signature must be approved in the user's wallet.

## Token details

- Network: Base Sepolia, chain ID 84532.
- CAIP-2: `eip155:84532`.
- USDC contract: `0x036CbD53842c5426634e7929541eC2318f3dCF7e`.
- Decimals: 6.
- Official Circle contract list: https://developers.circle.com/stablecoins/usdc-contract-addresses
- Official Circle faucet: https://faucet.circle.com/
- Base Sepolia explorer: https://sepolia-explorer.base.org/

Circle states that testnet tokens have no financial value and are not backed by real US dollars.

## Configuration required before testing

### 1. Choose a Base Sepolia receiver wallet

Set the GitHub Actions repository variable `X402_PAY_TO` to a wallet address controlled by the Qryntex test operator on Base Sepolia. It is a public receiving address, not a private key. Do not use a mainnet-only address configuration or a third-party address without permission.

The guarded Worker deployment workflow injects this value into `worker/wrangler.toml`. If the variable is absent, the x402 endpoints remain disabled.

### 2. Deploy the Worker manually

The existing `Deploy Qryntex Worker and D1 migrations` workflow is manually gated. It requires the existing D1 identity and encrypted-backup confirmations before it will run. Review the workflow and confirm the existing database backup is available before using it. No Worker deployment is performed by this code change.

The Worker will continue to use the existing `qryntex-intelligence` D1 binding; this x402 feature does not add or modify database tables.

### 3. Configure the Pages preview

Set the Cloudflare Pages preview build environment variable:

```text
VITE_QRYNTEX_API_URL=https://<your-deployed-qryntex-worker-host>
```

Use the exact deployed Worker base URL, without a path suffix. The Worker CORS allowlist includes the Qryntex production origin, GitHub Pages fallback, localhost, and the current Qryntex feature-preview origin.

Rebuild the Pages preview after setting the variable. Alternatively, the panel allows an operator to enter the Worker base URL for a local test session.

### 4. Fund a test wallet

1. Connect MetaMask or another injected EVM wallet.
2. Switch to Base Sepolia (chain ID 84532).
3. Request Base Sepolia USDC from https://faucet.circle.com/.
4. Refresh the USDC balance in the Qryntex panel.
5. Check the Worker endpoint, then approve the 0.01 USDC payment in the wallet.

For the x402 EIP-3009 flow, the facilitator handles transaction submission. A separate native test ETH balance may still be useful for other Base Sepolia wallet tests.

## Relationship to Qryntex cross-border payment flows

x402 is an HTTP payment protocol. In this integration it pays for a Qryntex test resource and transfers 0.01 test USDC to the configured Qryntex test receiver wallet.

It does **not**:
- convert USDC to INR, AED, USD or another fiat currency;
- collect fiat from a bank, UPI, card, ACH or local payment rail;
- send a beneficiary's bank payout;
- route a user-selected beneficiary wallet dynamically;
- provide escrow, custody, chargebacks, compliance or remittance licensing.

The existing USDC-to-fiat, fiat-to-USDC and USDC-to-USDC-to-fiat corridor screens remain simulations except for the explicitly identified x402 test-resource payment. The x402 resource payment is not the remittance principal. Actual fiat collection and payout still require separately integrated authorized providers and jurisdiction-specific compliance.

## Test commands

From the repository root after installing dependencies:

```bash
npm run test:worker
npm run build
```

The x402 worker tests cover status reporting, receiver validation and fail-closed behavior when the receiver is not configured. A successful local build or unit test does not prove an on-chain settlement. Complete a wallet-driven Base Sepolia payment only after the Worker receiver is configured and deployed.

## Release restrictions

- Keep all network and token settings on Base Sepolia.
- Do not add Base mainnet or the mainnet USDC contract to this test configuration.
- Do not store a wallet private key, seed phrase, facilitator key or API secret in frontend code, Git, or Pages build variables.
- Do not deploy to production Pages or merge to `main` until the preview, wallet flow, and Worker endpoint have been tested.
