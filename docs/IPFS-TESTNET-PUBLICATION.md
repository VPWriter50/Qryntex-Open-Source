# Qryntex 2.0 — IPFS testnet publication

## Architecture

- GitHub is the master engineering control plane: source, branches, reviews, CI, versioning and release history.
- GitHub Pages https://vpwriter50.github.io/Qryntex-Open-Source/ is the currently verified testnet preview. Cloudflare Pages https://qryntex.pages.dev still served the previous UI after the latest merge and must be reconciled.
- IPFS is the public frontend distribution layer for the testnet product. Each publication is immutable and identified by a CID.
- The React application includes a Worker API client, but the documented public Worker URL returned Cloudflare's placeholder page during the 2026-12-14 check. Verify the actual Worker and D1 binding before treating the API as live.
- Base Sepolia (84532) remains the selected testnet for supported wallet transactions and contracts.

IPFS does not host the Worker API or the blockchain. Publishing the frontend does not deploy, upgrade or configure contracts, Worker routes, D1 migrations or wallet permissions.

## Publication pipeline

The repository includes a manually triggered workflow: **Publish Qryntex 2.0 to IPFS**. It can publish only from the reviewed `main` branch and only when the operator explicitly selects `publish_confirmed=yes`.

The workflow:
1. Checks out the exact reviewed `main` source.
2. Runs Worker security/schema tests and IPFS publisher tests.
3. Builds the relative-path IPFS frontend and verifies its assets and CID-path behavior.
4. Uploads the static directory to Pinata's IPFS API using a protected JWT, multipart relative paths and CIDv1.
5. Checks the resulting immutable CID through the configured path-style HTTPS gateway.
6. Saves a release manifest containing the CID, source commit, Pinata provider, gateway URL, timestamp, file count and reported pin size as a 90-day GitHub Actions artifact.

It does not update IPNS, a mutable DNS pointer, GitHub Pages, Cloudflare Worker, D1, or any contract. The previous CID remains the rollback reference. Re-publishing creates a new immutable CID.

## Required GitHub configuration

Create a protected GitHub Actions environment named `qryntex-ipfs` and configure:

**Environment secrets**
- `PINATA_JWT`: a Pinata API JWT with only the `pinFileToIPFS` permission. Never commit or paste it into source, frontend code or chat.

**Repository Actions variables**
- `IPFS_GATEWAY_URL`: stable dedicated Pinata HTTPS gateway origin, for example `https://your-gateway.mypinata.cloud`. Enter only scheme and host; the workflow constructs `/ipfs/<CID>/`. This repository variable is shared by both the IPFS publisher and Worker deployment workflow.
- `QRYNTEX_API_URL`: the existing Cloudflare Worker base URL, used by the IPFS frontend build.

Pinata's official pricing currently lists a $0 Free plan with 1 GB storage, 10 GB monthly bandwidth and one gateway; its table also lists 500 files and 10,000 requests. Verify the live account quotas before publishing. No paid plan, payment method, overage or additional storage is authorized. See https://pinata.cloud/pricing.

## Worker origin and browser access

The Worker uses an exact origin allowlist, not wildcard CORS. The guarded Worker deployment workflow includes the Cloudflare Pages origin and GitHub Pages fallback; an optional IPFS gateway origin is added only when configured. The deployed Worker itself remains unverified. Do not use CID-subdomain gateways for wallet-authenticated browser sessions. CID-subdomain gateways create changing origins and should not be used until a stable origin or explicit origin strategy is configured.

Wallet-authenticated sessions remain bound to the exact browser origin and Base Sepolia chain ID. CORS is not an authorization boundary; owner routes still require the server-side wallet allowlist and a valid signed challenge. Never use wildcard CORS as a shortcut.

## Release checklist

- [x] Initial product stack PRs #52–#59 merged in dependency order; publication source is the reviewed `main` branch.
- [ ] Pinata Free plan and current account quotas verified; no paid activation or payment method required.
- [ ] `PINATA_JWT` stored only as a `qryntex-ipfs` environment secret.
- [ ] Repository variable `IPFS_GATEWAY_URL` set to the stable dedicated gateway origin.
- [ ] Repository variable `QRYNTEX_API_URL` points to the existing Worker base URL.
- [ ] Stable gateway serves HTML and its origin is configured in Worker allowlist.
- [ ] Existing Worker/D1 identity and migration history verified; independent recovery copy retained and encrypted pre-migration artifact generated before any Worker migration.
- [ ] Base Sepolia contract addresses are deployed separately, independently verified and explicitly configured in the app.
- [ ] Wallet connect, read-only API, testnet actions and admin-origin behavior are tested from the chosen gateway.
- [ ] Operator explicitly selects `publish_confirmed=yes`.
- [ ] CID and release manifest are retained outside the ephemeral workflow logs.

## Rollback

An IPFS publication is immutable. Rollback means distributing the previous known-good CID or changing a separately managed mutable pointer after its own approval. Never overwrite a CID. Preserve the CID, source commit and release manifest for each publication.

## Cost and safety

The publication workflow is disabled by default and requires an explicit manual confirmation on `main`. It performs no upload during pull-request CI. If Pinata's verified free quota is unavailable or exceeded, do not publish; retain the reproducible CI artifact and continue the preview phase.
