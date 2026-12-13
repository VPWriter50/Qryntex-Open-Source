# Qryntex Wallet Authentication Release Gate

## Current behavior

The public Account page offers a Base Sepolia wallet connection preview. It requests the public address, checks the chain and displays local connection state. It does **not** sign a message, create an account, issue a session or unlock private backend routes. Public email sign-up is paused.

## Required secure login protocol

A production wallet login must not trust a client-side boolean, localStorage value, wallet address alone or a signature generated from a client-created nonce.

1. Client requests a challenge from the Qryntex Worker.
2. Worker generates a cryptographically random, one-time nonce and stores its hash with issue time, expiry, expected origin, chain ID and purpose.
3. Worker returns a domain-bound sign-in message (EIP-4361-compatible format) with URI, version, chain ID, nonce, issued-at, expiration and request ID.
4. Wallet signs the exact message through personal_sign or a compatible EIP-191 flow. No transaction is sent.
5. Worker verifies the signature cryptographically, recovers the signer address, validates domain/origin/chain/purpose/expiry and atomically consumes the nonce.
6. Worker creates a short-lived session using secure, HttpOnly, SameSite cookies; refresh rotation, logout/revocation, rate limits and session binding are required.
7. Private routes re-check the session server-side. Admin access additionally requires a separate explicit server-side wallet allowlist and audit logging.

## Threat controls

- One-time nonce, short expiry and replay prevention.
- Exact origin and domain validation; strict CORS and CSRF controls.
- Chain ID and message-purpose binding.
- Signature recovery and normalized address comparison.
- Rate limiting and abuse monitoring.
- Secure cookie/session rotation and revocation; no bearer session in localStorage.
- No seed phrase/private key collection.
- Wallet ownership never grants administrator rights by default.
- Recovery and wallet-rotation procedure before enabling privileged workflows.

## Deployment prerequisites

Cloudflare Worker and D1 are currently code-defined but not provisioned/deployed. Implement and test the challenge/session endpoints, apply a reviewed D1 migration, configure secrets outside source control, run replay/domain/expiry/chain-switch tests, and verify all private endpoints before calling this feature wallet login. Do not activate public signup as a fallback unless explicitly approved.
