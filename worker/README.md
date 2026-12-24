# Qryntex Intelligence API

A Cloudflare Worker + D1 service for persistent, provenance-preserving Qryntex snapshots. It is deliberately separate from the existing NEXORA Supabase project. The repository contains a Cloudflare Worker implementation named `qryntex-intelligence-api`. The documented URL `https://qryntex-intelligence-api.vigneshpalanisamy51.workers.dev` was checked on 2026-12-14 and returned Cloudflare's default placeholder page, not the expected JSON health response. Treat the live Worker URL and deployment status as unverified until the Cloudflare dashboard identifies the actual Worker and its D1 binding. Do not create a duplicate Worker or database.

## What it does

- Captures public CoinGecko market data and DefiLlama protocol/stablecoin data every six hours.
- Normalizes each capture into canonical entities, evidence records, claims and relationships.
- Stores immutable snapshot rows in D1; keeps the latest 120 snapshots.
- Exposes read-only endpoints for health, recent snapshots and the latest graph.
- Provides a separate optional bearer-protected ingestion endpoint for trusted server-side jobs.
- Verifies Base Sepolia wallet ownership with one-time, origin-bound EIP-191 message signatures.
- Issues opaque 12-hour bearer sessions; stores only SHA-256 token hashes in D1 and supports server-side revocation.
- Enforces five-minute nonce expiry, single-use challenges, atomic five-attempt limits and per-wallet challenge rate limits.
- Rejects unlinked claims, unlinked entities, non-HTTPS evidence URLs, duplicate identities and oversized batches.
- Keeps all evidence unverified; no reserve, safety, audit or truth claim is inferred.
- Provides owner-authenticated feature-control APIs and a public read-only runtime configuration endpoint for module visibility and operating notices. Admin control changes are audit logged.

## Network scope and environment separation

Every archived evidence record carries an explicit source scope: `global`, `multi-chain-mainnet`, `base-mainnet`, or `base-sepolia`. CoinGecko market observations are global; DefiLlama protocol and stablecoin observations are multi-chain mainnet data. Provider-reported chain names are stored as provider-scoped network identities with a `mainnet` environment label unless a native chain identifier is known. They are not assigned invented EVM chain IDs. The evidence `network_scope` column is added by migration `0002_evidence_network_scope.sql`; wallet authentication tables are added by migration `0004_wallet_authentication.sql`; owner-managed feature-control settings are added by migration `0005_feature_controls.sql`. Apply all migrations in order. Base Sepolia RPC diagnostics are not mixed into these scheduled mainnet/global snapshots.

## Free-tier operating envelope

The current Cloudflare Workers Free and D1 Free allowances are limited. The design uses one Worker, one D1 database, one scheduled capture every six hours and small source slices. Current published limits include 100,000 Worker requests/day, 10 ms CPU per invocation, D1 500 MB/database, 5 million rows read/day and 100,000 rows written/day. Limits can change and must be monitored in the Cloudflare dashboard. Exceeding D1 daily limits causes queries to fail until reset; this project must not auto-upgrade or incur paid usage.

## Verify the existing D1 binding and deploy the 2.0 Worker

The documented Worker URL did not return a valid health response during the 2026-12-14 live check. First identify the actual existing Worker in the correct Cloudflare account and verify its D1 binding. If it is absent, stop and investigate deployment history before creating anything. Do not create a second Worker or database.

From this directory, with Node.js installed and the Cloudflare account signed in:

```sh
npx wrangler@latest login
npx wrangler@latest d1 list
```

Identify the exact D1 database bound to the existing `qryntex-intelligence-api` Worker in the Cloudflare dashboard. Verify its database name, ID and migration history. Reuse that exact database only after confirming it belongs to Qryntex. The repository's `wrangler.toml` intentionally contains a placeholder ID; the guarded deployment workflow injects the owner-supplied existing ID at runtime. Never reuse NEXORA's Supabase project or another product's database.

The current Worker branch includes migrations 0001–0008. Confirm the remote migration history and compare the live schema before applying any pending migration; migration 0008 adds only AI quota counters. Never assume migrations 0001–0007 are already applied. Confirm which are already applied before proceeding. Wrangler's migration runner applies only pending migrations recorded in its migration history; if the live database was created or modified outside this migration history, stop and reconcile the schema before running migrations.

After the PR stack is merged into the default branch, the owner can use the manually gated GitHub Actions workflow **Deploy Qryntex Worker and D1 migrations**. It runs Worker tests and the frontend build, applies the pending migrations to the existing D1 database, and deploys the updated Worker only when `confirm_deploy=yes`. Until then, the same commands can be run locally after injecting the verified database ID and account ID into a local copy of `wrangler.toml`:

```sh
npx wrangler@latest d1 migrations apply qryntex-intelligence --remote
npx wrangler@latest deploy
```

The workflow does not create databases, alter billing plans, add credentials, or configure the frontend URL. After a verified Worker deployment, set the GitHub Actions repository variable `QRYNTEX_API_URL` to the verified Worker base URL for the GitHub Pages fallback. For Cloudflare Pages, set the build variable `VITE_QRYNTEX_API_URL` in the existing Pages project settings. Do not use the documented placeholder URL unless the `/health` endpoint returns the expected JSON and D1 connectivity is confirmed. These URLs are public configuration, not secrets.

Set a random ingestion token only if an external trusted job needs the protected \`POST /v1/ingest\` endpoint:

\`\`\`sh
openssl rand -hex 32
npx wrangler@latest secret put INGEST_TOKEN
\`\`\`

Never put that token in Vite variables, GitHub source files, browser storage or chat.

Deploy the Worker:

\`\`\`sh
npx wrangler@latest deploy
\`\`\`

After the Worker is deployed, add a **GitHub Actions repository variable** named `QRYNTEX_API_URL` containing its public base URL (for example, `https://qryntex-intelligence-api.<your-subdomain>.workers.dev`). This is a public endpoint URL, not a secret. The Pages deployment workflow injects it as `VITE_QRYNTEX_API_URL`; leave it unset until the API is reachable. Then rerun the Pages deployment workflow so the Intelligence Engine can show the persistent archive status.

### Wallet authentication activation

Wallet login is implemented in the new Worker code but remains unavailable on the currently deployed Worker until the Qryntex 2.0 Worker upgrade is deployed and migration `0004_wallet_authentication.sql` is applied to the verified existing Qryntex D1 database. It does not use Firebase public signup.

- `POST /v1/auth/nonce` — issues a five-minute, one-use challenge bound to the configured browser origin, wallet address and Base Sepolia chain ID 84532.
- `POST /v1/auth/verify` — recovers the signer from the exact EIP-191 message, atomically consumes the challenge and issues a 12-hour opaque bearer session.
- `GET /v1/auth/me` — validates the session against D1 and the original browser origin.
- `POST /v1/auth/logout` — revokes the server-side session.

The session token is returned once and held in browser memory only; it is never written to localStorage. D1 stores only its SHA-256 hash. Nonces expire after five minutes, are single-use and allow at most five signature-verification attempts. A wallet session does not grant administrator rights by itself. The owner console may accept a wallet session only when the recovered address is also present in the server-side `ADMIN_WALLET_ADDRESSES` allowlist. The supplied owner address is configured in `wrangler.toml`; the Worker still verifies a fresh one-time signature, the D1-backed session, origin, chain and allowlist on every admin request. The allowlist is a public address, not a private key or signing secret. Email/Firebase administration remains a separate optional path when its own UID allowlist is configured.

After deploying the Worker and applying all D1 migrations, verify `ADMIN_WALLET_ADDRESSES` contains the owner address in the Worker environment, add the Worker base URL as the GitHub Actions repository variable `QRYNTEX_API_URL` and rerun the Pages deployment. The optional guarded workflow `.github/workflows/worker-deploy.yml` can apply migrations and deploy after the owner configures its required Cloudflare credentials and explicitly confirms the deployment. GitHub only exposes `workflow_dispatch` after the workflow is present on the repository default branch; until this PR stack is merged, use the documented local Wrangler commands. Until that activation is complete, the UI must show that the backend is not connected rather than claiming login succeeded. Admin sign-in requires Base Sepolia (chain ID 84532); the wallet is asked to sign an authentication message only, never a transaction.

The first scheduled capture runs at the next six-hour UTC boundary. A manual trusted ingestion can be submitted to \`POST /v1/ingest\` with \`Authorization: Bearer <server-side-token>\` and a \`{ "graph": ..., "sourceStatus": ... }\` JSON body. The API does not expose a public write endpoint.

## Optional server-side AI inference

The optional `POST /v1/ai/assist` endpoint is available only to a wallet authenticated through the existing Base Sepolia session flow. It is disabled unless the Worker owner explicitly configures both `AI_PROVIDER_API_KEY` (a Worker secret) and `AI_MODEL` (a Worker variable). The Google API key is sent only from the Worker to the provider using a request header; it is never included in browser code, public configuration or responses.

Configure it only after checking the selected model's current pricing, free-tier eligibility, quota and provider terms. This project does not promise unlimited or permanently free inference. With either setting absent, the endpoint returns a clear unavailable response and the local deterministic analysis remains the fallback.

- `POST /v1/ai/assist` — wallet-session-authenticated text prompt, maximum 6,000 characters.
- Quota: at most 20 requests per wallet per UTC day, with at least 60 seconds between requests.
- Quota counters only are stored in D1 by wallet and date. Prompt and response bodies are not persisted by this endpoint.
- Prompts are transmitted to Google Gemini for inference. Google's own data handling, retention, safety filters and terms apply; do not submit confidential, regulated or personal data unless separately reviewed and authorized.
- Provider output is untrusted advisory text. It cannot invoke tools, sign transactions, move funds, trade, or modify external accounts. Human review remains mandatory.
- The endpoint uses a short provider timeout, bounded output, no-store response headers and generic provider error messages. Provider quotas or outages may make it unavailable.
- Apply migration `0008_ai_usage_limits.sql` before enabling the endpoint. The existing guarded Worker deployment workflow applies pending migrations only after its explicit deployment and backup confirmations.

Set the model variable in the Worker environment and add the provider key as a secret using Wrangler only after confirming the zero-cost operating envelope:

```sh
npx wrangler@latest secret put AI_PROVIDER_API_KEY
# Set AI_MODEL as a Worker environment variable in the Cloudflare dashboard
```

For `AI_MODEL`, use the model identifier currently supported by the provider account. The frontend contains an optional assistant panel, but inference remains unavailable until a verified Worker deployment, migration 0008 and explicit provider configuration are complete.

## Endpoints

- \`GET /health\` — Worker and D1 connectivity.
- \`GET /v1/snapshots\` — latest 30 snapshot summaries and source statuses.
- \`GET /v1/graph/latest\` — latest snapshot with normalized graph arrays.
- \`POST /v1/ingest\` — optional protected ingestion; 1 MB maximum body.
- \`POST /v1/ai/assist\` — optional wallet-authenticated AI inference; disabled until provider configuration and migration 0008 are active.

CORS defaults to the Qryntex GitHub Pages origin and local Vite development. Override \`ALLOWED_ORIGINS\` only with explicit trusted origins. No wildcard CORS is used.

## Test

From the repository root:

\`\`\`sh
npm run test:worker
npm run build
\`\`\`

## Current limitations

- Public provider endpoints may rate-limit, change schema or return partial data. A failed source is recorded; if every source fails, no empty snapshot is written.
- CoinGecko public API access is rate-limited and has no uptime guarantee.
- This is a scheduled market/protocol snapshotter, not a full chain indexer, wallet transaction indexer, AI research engine or verification service.
- Wallet authentication stores the public wallet address, short-lived challenge metadata and hashed session tokens in D1. It never collects private keys or seed phrases. Session tokens remain in browser memory only.
- No mainnet writes, transactions, signing, custody or contract deployment are performed.
- Retention is capped at 120 snapshots. Review D1 storage and daily row usage before increasing frequency or coverage.
- Cloudflare resources are not created by GitHub commits. Database creation and deployment require the account owner to run the commands above.
