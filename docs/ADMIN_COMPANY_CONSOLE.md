# Qryntex Admin & Company Console

**Status:** Frontend and Worker routes implemented in code · Cloudflare activation pending  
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
- The D1 database ID is still a placeholder. The guarded deployment workflow is available, but it will refuse to run unless the owner supplies the database ID and Cloudflare credentials.
- A dedicated Qryntex Worker/D1 has not been provisioned and deployed.
- Remote D1 migrations, including `0004_wallet_authentication.sql` and `0005_feature_controls.sql`, have not been applied.
- The GitHub Actions repository variable `QRYNTEX_API_URL` has not been configured to point to a deployed Worker.

A wallet address in source code is only an allowlist configuration. It cannot authenticate a user while the backend is unavailable. Connecting the wallet on the public site does not grant admin access.

## Activation checklist

This must be completed by the repository/cloud account owner using their own authenticated Cloudflare and GitHub sessions. Never send account passwords, API tokens, private keys, seed phrases or recovery codes in chat.

1. Open the repository and review `worker/wrangler.toml`. Confirm the D1 binding is named `DB`, database name is `qryntex-intelligence`, and the ID is still the placeholder.
2. From the repository's `worker/` directory, authenticate Wrangler with the correct Cloudflare account:
   ```sh
   npx wrangler@latest login
   ```
3. Create a dedicated Qryntex D1 database:
   ```sh
   npx wrangler@latest d1 create qryntex-intelligence
   ```
   Copy the returned database ID into `database_id` in `worker/wrangler.toml`. Do not reuse NEXORA or any other project's database.
4. Add the dedicated database ID as the GitHub Actions repository variable `QRYNTEX_D1_DATABASE_ID`. Add `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` as GitHub Actions repository secrets. The token should have only the account permissions needed for Worker Scripts:Edit and D1:Edit (plus any Cloudflare-required account read permission for Wrangler). Do not grant unrelated zone, DNS, billing or user-management permissions. Never paste these values into chat or source code.
5. After this PR stack is merged into the repository's default branch, open GitHub Actions → **Deploy Qryntex Worker and D1 migrations**, select the approved release branch, set `confirm_deploy` to `yes`, and optionally provide the exact Worker `/health` URL. The workflow runs Worker tests and the frontend build, applies migrations 0001–0005 to the dedicated remote database, then deploys the Worker. Until the workflow reaches the default branch, use the equivalent Wrangler commands locally from this branch. Do not run deployment until the database ID and Cloudflare credentials have been configured. The workflow does not create the database, add secrets, change billing plans or configure the frontend URL.
6. Alternatively, the owner may run the two Wrangler commands locally from `worker/`: `npx wrangler@latest d1 migrations apply qryntex-intelligence --remote` followed by `npx wrangler@latest deploy`. Confirm migrations 0001 through 0005 are applied successfully. Do not skip or reorder them.
7. Test the deployed Worker health endpoint and confirm D1 connectivity before exposing it to the frontend.
8. In GitHub repository Settings → Secrets and variables → Actions → Variables, create/update the repository variable `QRYNTEX_API_URL` with the deployed Worker base URL (for example, `https://qryntex-intelligence-api.<your-subdomain>.workers.dev`). This URL is public configuration, not a secret.
9. Re-run the Pages deployment workflow so `VITE_QRYNTEX_API_URL` is included in the frontend build.
10. Open the Admin Console, connect the allowlisted owner wallet on Base Sepolia (84532), inspect the domain and message, and sign the one-time authentication message. This is a message signature, not a transaction.
11. Confirm `/v1/admin/me` authorizes the owner and that content, project identity, feature controls, submissions and audit operations persist. Test that disabled modules disappear from navigation, Business sub-workspaces respond to their individual controls, and Home remains available. Test logout and session revocation.

## Feature and business control plane

Migration `0005_feature_controls.sql` creates the `feature_controls` table and seeds the initial module matrix. The authenticated routes are:
- `GET /v1/admin/feature-controls` — owner-only current control state.
- `PUT /v1/admin/feature-controls` — validates known keys, booleans, mode values and message length; writes each change and records an audit event.
- `GET /v1/site/feature-controls` — public read-only runtime configuration consumed by the frontend.

The control matrix includes major product modules and the individual Business Infrastructure tabs. `hidden` removes a module from public navigation; `maintenance` and `limited` keep it visible with an operator notice. Home cannot be disabled. Business child workspaces cannot be enabled while the parent Business Infrastructure module is disabled.

These are availability and messaging controls, not security entitlements. They do not grant wallet signing, contract execution, mainnet writes, token issuance, bridge execution, custody, lending, paid services or real-money settlement. Such actions remain hard-gated in code and require separate security/legal/operational review and explicit owner approval.

The guarded deployment workflow does not create the D1 database; database creation remains a deliberate owner action. See [Admin Feature Control Matrix](ADMIN_FEATURE_CONTROL_MATRIX.md) for the complete module list, control modes, business sub-workspace controls, API behavior and hard safety boundaries.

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
