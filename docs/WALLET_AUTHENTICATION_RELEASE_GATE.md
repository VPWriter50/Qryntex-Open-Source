# Qryntex Wallet Authentication — Implementation & Activation Gate

## Current release status

The wallet authentication protocol is now implemented in the Qryntex Worker and Account Center. It is **code-complete but not yet live**: the Worker/D1 resources remain unprovisioned, migration 0004 has not been applied remotely, and the Pages build must receive the deployed Worker URL through the public GitHub Actions variable `QRYNTEX_API_URL`.

Public email sign-up remains paused. The existing Firebase identity is retained separately for the owner/admin console; wallet ownership does not grant administrator privileges.

## Implemented protocol

1. The browser connects an EVM wallet and checks Base Sepolia chain ID 84532.
2. The browser requests `POST /v1/auth/nonce` with its public address and chain ID.
3. The Worker validates the exact allowed browser origin, validates the address and chain, rate-limits challenge creation to eight per wallet per 15 minutes, generates a cryptographically random 256-bit nonce and stores a SHA-256 nonce hash plus the exact message.
4. The Worker returns a domain- and URI-bound EIP-191 personal-sign message with a five-minute expiry. The message explicitly says that it is a login proof, not a transaction.
5. The wallet signs that message locally. No blockchain transaction or gas payment is required.
6. The browser submits the challenge ID, public address and signature to `POST /v1/auth/verify`.
7. The Worker checks challenge origin, address, chain, expiry, nonce hash and attempt limit; recovers the EIP-191 signer with viem; compares the recovered address; and atomically consumes the challenge.
8. The Worker creates a 256-bit opaque bearer token, stores only its SHA-256 hash in D1, and returns the token once.
9. The browser holds the raw bearer token in React memory only. It is not persisted in localStorage or sessionStorage. Reloading the page requires a fresh wallet sign-in.
10. `GET /v1/auth/me` validates the session against D1 and its original browser origin. `POST /v1/auth/logout` revokes the server-side session.

## Session and abuse controls

- Base Sepolia only (chain ID 84532); no mainnet login in this release.
- Exact origin allowlist; no wildcard CORS.
- 256-bit cryptographically random challenge and session tokens.
- Five-minute nonce expiry and one-use challenge consumption.
- SHA-256 integrity check for the nonce and hash-only session-token storage.
- Maximum five signature attempts per challenge, enforced with an atomic D1 update.
- Maximum eight new challenges per wallet in a rolling 15-minute window.
- Twelve-hour fixed session lifetime; no refresh token or sliding extension in this release.
- Session revocation on explicit sign-out.
- Wallet address is public identity data; Qryntex never requests a private key or seed phrase.
- No cookies are used. Browser requests use an Authorization bearer header; no credentialed cross-site cookies or wildcard CORS are required.

## D1 schema

Migration: `worker/migrations/0004_wallet_authentication.sql`

- `wallet_auth_nonces`: challenge ID, normalized wallet address, nonce hash, exact sign-in message, origin, chain ID, issue/expiry timestamps, consumed timestamp and attempt counter.
- `wallet_auth_sessions`: session ID, normalized wallet address, token hash, origin, chain ID, issue/expiry timestamps, last-seen timestamp and revocation timestamp.

The Worker periodically removes expired nonce rows and expired/revoked session rows when new challenges are requested. Apply migrations in numerical order.

## API contract

| Method | Endpoint | Purpose |
|---|---|---|
| POST | `/v1/auth/nonce` | Request a one-time sign-in challenge |
| POST | `/v1/auth/verify` | Verify signature and issue a session |
| GET | `/v1/auth/me` | Validate the current bearer session |
| POST | `/v1/auth/logout` | Revoke the current session |

All endpoints require a configured allowed browser origin. Protected session endpoints require the bearer token. The session endpoints do not grant access to the Firebase-protected admin API.

## Activation procedure (owner action required)

1. Create the dedicated Qryntex Cloudflare D1 database; do not reuse NEXORA or another project's database.
2. Replace the placeholder `database_id` in `worker/wrangler.toml` with the database ID returned by Cloudflare.
3. From the `worker` directory, apply all remote migrations: `npx wrangler@latest d1 migrations apply qryntex-intelligence --remote`.
4. Deploy the Worker with `npx wrangler@latest deploy`.
5. Confirm `GET /health` returns Worker/D1 connectivity and test the four auth endpoints with a dedicated Base Sepolia test wallet.
6. Set the GitHub Actions repository variable `QRYNTEX_API_URL` to the deployed Worker base URL and rerun the Pages deployment.
7. Verify challenge expiry, replay, wrong origin, wrong chain, wrong wallet, invalid signature, attempt lockout, session expiry and logout before using it for any private feature.

The database ID and Cloudflare account login are owner-controlled and are not available through this repository change. No live authentication is claimed until these activation steps succeed.

## Explicit limitations

- Wallet login is not an administrator role, KYC, identity proof or proof of legal identity.
- This release does not yet provide private user data routes, cloud-synced watchlists, account recovery, wallet rotation, refresh tokens or multi-wallet linking.
- A lost browser-memory session requires a new sign-in; an inaccessible wallet requires a separately designed recovery process.
- The implementation has automated tests but has not undergone an independent security audit or penetration test.
- Do not use this release as the sole authentication mechanism for high-value or regulated operations.
