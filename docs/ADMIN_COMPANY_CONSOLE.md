# Qryntex Admin & Company Console

## What this adds

- A public editorial directory for published projects, fundraising, VCs, articles, airdrops, unlocks, grants, events and sources.
- A public contribution form. Submissions enter a pending review queue and are never published automatically.
- An owner/admin console for create, read, update, publish, archive and delete operations across those categories.
- Company profile settings for the public name, tagline, website, business email, X, LinkedIn and Telegram.
- A server-side audit log for administrator actions.
- Public site footer links that use the configured company settings when the Worker API is connected, with official Qryntex links as safe defaults.

## Authorization model

The browser never contains an administrator password, passcode or allowlist. Admin sign-in uses the existing Firebase Email/Password identity. The Cloudflare Worker verifies the Firebase ID token and verified-email status on every admin request, then checks the token UID against the server-only `ADMIN_UIDS` allowlist.

An ordinary verified account is not an administrator. A wallet address by itself is not proof of ownership of a Firebase identity, so the existing owner wallet address is not used as an authorization shortcut. Do not add a client-side password or a browser local-storage admin flag.

## Required activation (not performed by this code change)

The Worker and D1 database are not provisioned/deployed yet. Admin CRUD and persistent company settings will not work until the owner completes these steps:

1. In Cloudflare, create the free D1 database named `qryntex-intelligence` (or use the exact database name in `worker/wrangler.toml`) and copy its database ID into `database_id`.
2. From the repository's `worker/` directory, run:
   ```sh
   npx wrangler@latest login
   npx wrangler@latest d1 migrations apply qryntex-intelligence --remote
   npx wrangler@latest deploy
   ```
   Applying migrations installs the existing intelligence schema and migration `0003_admin_company_console.sql`.
3. In Firebase Authentication, open the owner's verified account and copy its Firebase UID. Do not share passwords or tokens.
4. In the Cloudflare Worker settings, add the non-secret variable `ADMIN_UIDS` containing only the owner's Firebase UID. Multiple approved UIDs may be comma-separated, but do not add anyone without an explicit decision.
5. In GitHub repository Settings → Secrets and variables → Actions → Variables, add `QRYNTEX_API_URL` with the deployed Worker URL. The existing `VITE_FIREBASE_API_KEY` variable remains the public Firebase web configuration.
6. Rerun the GitHub Pages deployment workflow so the API URL is compiled into the site.

The owner should sign in at the Admin & company page using the Firebase account whose UID is allowlisted. If the email is not verified, the Worker will refuse admin access.

## API and data behavior

- `GET /v1/content`: public, published records only.
- `POST /v1/submissions`: public intake, pending status only.
- `GET /v1/admin/me`: verifies that the current Firebase identity is on the admin allowlist.
- `/v1/admin/records`: allowlisted admin CRUD.
- `/v1/admin/submissions`: allowlisted review queue; approval creates a **draft**, not an automatically published record.
- `/v1/admin/settings`: allowlisted company profile editing.
- `/v1/admin/audit`: allowlisted audit history.
- `GET /v1/site/settings`: public company footer configuration.

All admin routes require a verified Firebase ID token and server-side UID allowlist. Responses are no-store. The Worker validates content categories, HTTPS source URLs, field sizes and publication status. D1 is the persistence layer. Deletes are permanent and the UI asks for confirmation.

## Important limitations

- This is an editorial content CMS, not an admin console for arbitrary database SQL, Firebase user management, GitHub repository permissions or blockchain contract ownership.
- Public submissions currently have validation but do not yet include a CAPTCHA/Turnstile integration or a dedicated abuse-monitoring dashboard. Monitor the queue and add anti-abuse controls before promoting public submissions widely.
- The audit log is append-only through the application API, but D1 administrators with direct database access can alter it.
- Admin identity is Firebase UID allowlisting. No wallet signature login, multisig, hardware-key enforcement or MFA is implemented in this release.
- The Worker/D1 deployment, migration application and owner UID configuration are separate owner activation steps; a merged frontend does not mean these services are live.
- No mainnet transaction signing, custody, token issuance or contract administration is added. Existing Base Sepolia testnet boundaries remain in force.
