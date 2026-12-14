# Qryntex Admin & Company Console

**Status:** Qryntex testnet frontend merged to main · GitHub Pages preview verified · Cloudflare Pages deployment still needs verification · Worker/D1 live status unverified  
**Updated:** 13 December 2026

## What the console is for

The owner-only console is designed to manage:
- Research/content records across projects, fundraising, investors, articles, airdrops, unlocks, grants, events and sources.
- Public submissions and editorial review.
- Public project identity: name, tagline, detailed description, operating/legal-status notice, contact email and public channels. The profile must not imply an unverified incorporated legal entity.
- Per-module availability and operating modes: normal, limited, maintenance or hidden.
- Business Infrastructure parent and individual Work, Trade, Payments, Treasury, Trust & Identity and Credit Lab controls.
- User-facing operational notices, infrastructure/release status and server-recorded audit events.
- Infrastructure/release status.
- Server-recorded administrative audit events.

It is not a public user account, wallet dashboard, treasury or transaction console. Admin actions do not provide custody or mainnet transaction permissions.

## Why owner login is not working yet

The login interface is deliberately disabled when the frontend has no API base URL. In the current repository state:
- Worker routes and authentication code exist.
- The owner wallet is configured in `ADMIN_WALLET_ADDRESSES` in `worker/wrangler.toml`.
- The documented Worker URL `https://qryntex-intelligence-api.vigneshpalanisamy51.workers.dev` was checked on 2026-12-14; it returned Cloudflare's default placeholder page rather than a JSON health response. Do not treat this URL as live or D1-connected until the actual Worker is identified and `/health` returns the expected JSON.
- The live `GET /v1/site/feature-controls` endpoint currently returns 404, so the Qryntex 2.0 public feature-control route is not active on the deployed Worker. A `GET` probe to `/v1/auth/nonce` also returned 404, but that route is designed for `POST`; the GET result does not establish whether wallet authentication is deployed. Verify the POST flow after the Worker upgrade.
- The live `/v1/site/settings` endpoint still returns the older `Multi-Chain Crypto Intelligence` tagline, confirming that the deployed public identity has not been upgraded.
- The repository's `worker/wrangler.toml` still has a placeholder D1 ID. The actual live Worker-to-D1 binding and remote migration history have not been inspected because Cloudflare account access is not connected here.
- Do not create a second Worker or D1 database. First identify the database already bound to the live Worker, then reuse that exact database only after confirming it is the intended Qryntex database.
- The frontend contains a fallback URL for the documented Worker, but that endpoint is currently unverified. Set `QRYNTEX_API_URL` for the GitHub Pages workflow and `VITE_QRYNTEX_API_URL` in Cloudflare Pages only after confirming the actual Worker health endpoint.

A wallet address in source code is only an allowlist configuration. It cannot authenticate a user while the backend is unavailable. Connecting the wallet on the public site does not grant admin access.

## Activation checklist

This must be completed by the repository/cloud account owner using their own authenticated Cloudflare and GitHub sessions. Never send account passwords, API tokens, private keys, seed phrases or recovery codes in chat.

1. In Cloudflare Workers & Pages, identify the actual Qryntex Worker and its deployed URL. The documented URL returned a placeholder page on 2026-12-14; do not proceed on the assumption that it is live. After identifying the correct Worker, verify its `/health` JSON response and D1 connectivity. A healthy response alone does not prove the new 2.0 routes are deployed.
2. In the correct Cloudflare account, inspect the identified existing Worker configuration and its D1 binding. From the authenticated `worker/` directory, use `npx wrangler@latest login` if needed, then `npx wrangler@latest d1 list`. Confirm the exact database name and ID already bound to that Worker. Do not create a replacement database.
3. Verify that the existing database is the Qryntex database and inspect its migration history. The 2.0 deployment expects migrations 0001–0005 in order. If the database is not the expected Qryntex database or the migration history cannot be established, stop and reconcile it before deployment.
4. Add that exact existing database ID as the `qryntex-worker` GitHub Actions environment variable `QRYNTEX_D1_DATABASE_ID`. Add `CLOUDFLARE_API_TOKEN`, `CLOUDFLARE_ACCOUNT_ID` and a separate `QRYNTEX_D1_BACKUP_PASSPHRASE` (at least 32 characters) as secrets in the protected `qryntex-worker` environment. Store the backup passphrase separately offline as well. The token should have only Workers Scripts:Edit and D1:Edit plus any Cloudflare-required account read permission. Do not grant unrelated zone, DNS, billing or user-management permissions. Never paste credentials into chat or source code.
5. Create an independent off-platform recovery copy of the existing Qryntex D1 database and store its recovery credentials/passphrase separately. The guarded workflow additionally exports the current remote database, encrypts it, checksums it and uploads only the encrypted artifact before migrations. Do not proceed if the database identity or recoverability is uncertain.
6. After PR #60 is merged into the repository's default branch and all required environment values are configured, open GitHub Actions → **Deploy Qryntex Worker and D1 migrations**. Set `confirm_deploy` and `backup_confirmed` to `yes`, and provide the exact Worker `/health` URL. The workflow verifies the configured D1 UUID against an existing database named `qryntex-intelligence`, lists remote migration history, exports and encrypts a pre-migration backup, uploads the encrypted artifact, then applies only unapplied migrations and deploys the Worker. It refuses to proceed if the database identity, gateway origin, secrets, export or encrypted artifact check fails. Do not bypass this workflow with direct migration/deploy commands.
8. Test the deployed Worker health endpoint and confirm D1 connectivity before exposing it to the frontend.
9. In GitHub repository Settings → Secrets and variables → Actions → Variables, create/update the repository variable `QRYNTEX_API_URL` with the deployed Worker base URL (for example, `https://qryntex-intelligence-api.<your-subdomain>.workers.dev`). This URL is public configuration, not a secret.
10. After the Worker health and 2.0 endpoints are verified, run **Publish Qryntex 2.0 to IPFS** with explicit confirmation. The publisher builds using the configured `QRYNTEX_API_URL`, publishes the frontend CID and checks the configured Pinata gateway. GitHub Pages remains the temporary preview.
11. Open the Admin Console, connect the allowlisted owner wallet on Base Sepolia (84532), inspect the domain and message, and sign the one-time authentication message. This is a message signature, not a transaction.
12. Confirm `/v1/admin/me` authorizes the owner and that content, project identity, feature controls, submissions and audit operations persist. Test that disabled modules disappear from navigation, Business sub-workspaces respond to their individual controls, and Home remains available. Test logout and session revocation.

## Feature and business control plane

Migration `0005_feature_controls.sql` creates the `feature_controls` table and seeds the initial module matrix. The authenticated routes are:
- `GET /v1/admin/feature-controls` — owner-only current control state.
- `PUT /v1/admin/feature-controls` — validates known keys, booleans, mode values and message length; writes each change and records an audit event.
- `GET /v1/site/feature-controls` — public read-only runtime configuration consumed by the frontend.

The control matrix includes major product modules and the individual Business Infrastructure tabs. `hidden` removes a module from public navigation; `maintenance` and `limited` keep it visible with an operator notice. Home cannot be disabled. Business child workspaces cannot be enabled while the parent Business Infrastructure module is disabled.

These are availability and messaging controls, not security entitlements. They do not grant wallet signing, contract execution, mainnet writes, token issuance, bridge execution, custody, lending, paid services or real-money settlement. Such actions remain hard-gated in code and require separate security/legal/operational review and explicit owner approval.

The guarded deployment workflow does not create a D1 database. Before applying migrations, it verifies that the configured UUID matches an existing database named `qryntex-intelligence`, prints remote migration history, exports the full D1 database, encrypts the SQL dump with AES-256-CBC/PBKDF2 using `QRYNTEX_D1_BACKUP_PASSPHRASE`, writes a SHA-256 checksum and uploads only the encrypted export as a 90-day artifact. The workflow then applies migrations and deploys only when `confirm_deploy=yes` and `backup_confirmed=yes` are selected. The owner must retain an independent off-platform recovery copy and passphrase; the encrypted GitHub artifact is a secondary recovery copy, not the sole backup. To decrypt the artifact locally, verify its SHA-256 checksum first, then run `openssl enc -d -aes-256-cbc -pbkdf2 -iter 600000 -in qryntex-d1-pre-migration.sql.enc -out qryntex-d1-pre-migration.sql -pass env:QRYNTEX_D1_BACKUP_PASSPHRASE` with the passphrase supplied through a protected local environment variable. See [Admin Feature Control Matrix](ADMIN_FEATURE_CONTROL_MATRIX.md) for the complete module list, control modes, business sub-workspace controls, API behavior and hard safety boundaries.

## Authentication design

- One-time, origin-bound EIP-191 challenge on Base Sepolia (84532).
- Five-minute nonce expiry and single-use challenge.
- Server-side signature recovery and owner wallet allowlist check.
- D1-backed 12-hour opaque bearer session; only SHA-256 token hash stored in D1.
- Server-side authorization checked for admin routes.
- Logout revokes the session.
- No private key or seed phrase is sent to Qryntex.

The admin wallet allowlist is public configuration; it is not a secret. Never add private credentials to source code or repository variables.

## Operational safeguards

- Use only a dedicated Qryntex D1 database.
- Keep ingestion tokens and other secrets in Cloudflare Worker secrets, never in Vite variables or Git.
- Do not enable public write endpoints or bypass admin checks.
- Back up D1 and test restore procedures before relying on persistent editorial records.
- Keep testnet/mainnet boundaries intact. The console does not enable mainnet writes.
- Confirm every destructive content action and review the audit trail.
- Treat user submissions as untrusted input; review before publication.

## Current limitations

Until activation is completed, the console cannot authenticate, read/write content, review submissions, persist company settings or retrieve server audit events. The public site may still display the console UI, but that is not evidence that its backend is operational.

Contact: qryntexbusiness@gmail.com.
