# Qryntex wallet and QRYN testnet rewards

**Status:** Wallet connection and points dashboard are implemented in the review branch. No QRYN reward token contract or automated distribution is deployed.

## Current user experience

- The top-right wallet control connects an injected EVM wallet and switches it to Base Sepolia (chain ID 84532).
- When connected, it displays the Qryntex profile username where available and the wallet address.
- The rewards panel displays the existing in-app Season Points total and the corresponding QRYN testnet-token equivalent.
- Conversion rule: **1,000 points = 1 QRYN testnet token**. The dashboard calculates whole-token equivalents and progress toward the next token.

## Important current limitation

The current Season Points are the existing campaign state stored in the browser app. They are not yet recorded in a server-side, wallet-bound activity ledger. The dashboard is therefore an in-app progress display, not a verified cross-device balance or an enforceable token claim. Browser-local demo data can be reset and must not be treated as a final rewards record.

Periodic QRYN testnet distributions are a planned program, not an active automated payout. The dashboard explicitly tells users that distribution and eligibility verification are not yet automated. No token transfer is made by connecting a wallet.

## Requirements before real reward distribution on testnet

1. Bind a verified wallet to a user profile with a signed wallet challenge (never request a private key or seed phrase).
2. Record eligible activity in a server-side ledger with unique event IDs, timestamps, wallet identity and anti-duplicate controls.
3. Define eligible actions, point values, caps, abuse/sybil checks, campaign windows and a published distribution schedule.
4. Deploy and test a QRYN testnet ERC-20 contract and a controlled distributor/claim mechanism on Base Sepolia.
5. Run a dry-run distribution, reconcile the points ledger against token amounts, and publish transaction hashes.
6. Keep all reward language clearly testnet-only; testnet tokens have no monetary value.

The 1,000:1 conversion shown in the UI is the configured campaign rule, not a guarantee of future token allocation or monetary value.
