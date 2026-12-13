# Qryntex Intelligence API

A Cloudflare Worker + D1 service for persistent, provenance-preserving Qryntex snapshots. It is deliberately separate from the existing NEXORA Supabase project. The currently deployed Worker is `https://qryntex-intelligence-api.vigneshpalanisamy51.workers.dev`; its health endpoint has been verified as healthy with D1 connected. The repository branch now contains a newer Qryntex 2.0 wallet-authentication and feature-control implementation that still needs to be deployed to that existing Worker.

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

## Create the isolated database

From this directory, with Node.js installed and the Cloudflare account signed in:

\`\`\`sh
npx wrangler@latest login
npx wrangler@latest d1 create qryntex-intelligence
\`\`\`

Copy the returned database ID into \`database_id\` in \`wrangler.toml\`. This creates a separate Qryntex database; do not select or reuse a NEXORA database.

Apply the schema:

\`\`\`sh
npx wrangler@latest d1 migrations apply qryntex-intelligence --remote
\`\`\`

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

Wallet login is implemented in the Worker but remains unavailable until the owner provisions the Worker and applies migration `0004_wallet_authentication.sql` to the dedicated Qryntex D1 database. It does not use Firebase public signup.

- `POST /v1/auth/nonce` — issues a five-minute, one-use challenge bound to the configured browser origin, wallet address and Base Sepolia chain ID 84532.
- `POST /v1/auth/verify` — recovers the signer from the exact EIP-191 message, atomically consumes the challenge and issues a 12-hour opaque bearer session.
- `GET /v1/auth/me` — validates the session against D1 and the original browser origin.
- `POST /v1/auth/logout` — revokes the server-side session.

The session token is returned once and held in browser memory only; it is never written to localStorage. D1 stores only its SHA-256 hash. Nonces expire after five minutes, are single-use and allow at most five signature-verification attempts. A wallet session does not grant administrator rights by itself. The owner console may accept a wallet session only when the recovered address is also present in the server-side `ADMIN_WALLET_ADDRESSES` allowlist. The supplied owner address is configured in `wrangler.toml`; the Worker still verifies a fresh one-time signature, the D1-backed session, origin, chain and allowlist on every admin request. The allowlist is a public address, not a private key or signing secret. Email/Firebase administration remains a separate optional path when its own UID allowlist is configured.

After deploying the Worker and applying all D1 migrations, verify `ADMIN_WALLET_ADDRESSES` contains the owner address in the Worker environment, add the Worker base URL as the GitHub Actions repository variable `QRYNTEX_API_URL` and rerun the Pages deployment. The optional guarded workflow `.github/workflows/worker-deploy.yml` can apply migrations and deploy after the owner configures its required Cloudflare credentials and explicitly confirms the deployment. GitHub only exposes `workflow_dispatch` after the workflow is present on the repository default branch; until this PR stack is merged, use the documented local Wrangler commands. Until that activation is complete, the UI must show that the backend is not connected rather than claiming login succeeded. Admin sign-in requires Base Sepolia (chain ID 84532); the wallet is asked to sign an authentication message only, never a transaction.

The first scheduled capture runs at the next six-hour UTC boundary. A manual trusted ingestion can be submitted to \`POST /v1/ingest\` with \`Authorization: Bearer <server-side-token>\` and a \`{ "graph": ..., "sourceStatus": ... }\` JSON body. The API does not expose a public write endpoint.

## Endpoints

- \`GET /health\` — Worker and D1 connectivity.
- \`GET /v1/snapshots\` — latest 30 snapshot summaries and source statuses.
- \`GET /v1/graph/latest\` — latest snapshot with normalized graph arrays.
- \`POST /v1/ingest\` — optional protected ingestion; 1 MB maximum body.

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
