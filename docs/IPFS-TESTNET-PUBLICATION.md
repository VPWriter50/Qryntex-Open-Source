# Qryntex 2.0 — IPFS testnet publication

## Architecture

- GitHub is the master engineering control plane: source, branches, reviews, CI, versioning and release history.
- GitHub Pages is a temporary preview while the product is built and reviewed.
- IPFS is the public frontend distribution layer for the testnet product. Each publication is immutable and identified by a CID.
- The React application connects to the existing Cloudflare Worker API for its conventional service layer.
- Base Sepolia (84532) remains the selected testnet for supported wallet transactions and contracts.

IPFS does not host the Worker API or the blockchain. Publishing the frontend does not deploy, upgrade or configure contracts, Worker routes, D1 migrations or wallet permissions.

## Publication pipeline

The repository includes a manually triggered workflow: **Publish Qryntex 2.0 to IPFS**. It can publish only from the reviewed `main` branch and only when the operator explicitly selects `publish_confirmed=yes`.

The workflow:
1. Checks out the exact reviewed `main` source.
2. Runs Worker security/schema tests and IPFS publisher tests.
3. Builds the relative-path IPFS frontend and verifies its assets and CID-path behavior.
4. Uploads the directory to a Kubo-compatible IPFS HTTP API with CIDv1 and pinning enabled.
5. Checks the resulting immutable CID through the configured path-style HTTPS gateway.
6. Saves a release manifest containing the CID, source commit, gateway URL, timestamp and file count as a 90-day GitHub Actions artifact.

It does not update IPNS, a mutable DNS pointer, GitHub Pages, Cloudflare Worker, D1, or any contract. The previous CID remains the rollback reference. Re-publishing creates a new immutable CID.

## Required GitHub configuration

Create a protected GitHub Actions environment named `qryntex-ipfs` and configure:

**Environment secrets**
- `IPFS_API_URL`: HTTPS URL ending in `/api/v0` for a Kubo-compatible IPFS HTTP API. This endpoint must support multipart `add`, CIDv1 and pinning.
- `IPFS_API_TOKEN`: bearer token for that API. Never commit or paste it into source.

**Repository or environment variable**
- `IPFS_GATEWAY_URL`: stable HTTPS path-style gateway origin, initially `https://ipfs.io` if that gateway is reachable and serves HTML for the published CID. The workflow constructs `/ipfs/<CID>/`.

Use only a provider whose current free quota, pin persistence, API compatibility, gateway HTML support, identity requirements and overage policy have been checked in its own dashboard and official terms. This pipeline does not select a vendor or assume permanent free hosting. Do not add a payment method, stake, pay for a plan or accept a paid transaction without a separate decision.

## Worker origin and browser access

The Worker uses an exact origin allowlist, not wildcard CORS. The default configuration includes the stable path-style `https://ipfs.io` gateway origin for public IPFS access, alongside the existing GitHub Pages preview and localhost. If another gateway or a provider-assigned stable domain is selected, add that exact HTTPS origin to `ALLOWED_ORIGINS` before deploying the Worker upgrade. CID-subdomain gateways create changing origins and should not be used until a stable origin or explicit origin strategy is configured.

Wallet-authenticated sessions remain bound to the exact browser origin and Base Sepolia chain ID. CORS is not an authorization boundary; owner routes still require the server-side wallet allowlist and a valid signed challenge. Never use wildcard CORS as a shortcut.

## Release checklist

- [ ] PR stack reviewed and merged in dependency order; publication source is the reviewed `main` branch.
- [ ] IPFS API endpoint and free quota verified; no paid activation or payment method required.
- [ ] API token stored only as a GitHub Actions environment secret.
- [ ] Stable gateway serves HTML and its origin is configured in Worker allowlist.
- [ ] Existing Worker/D1 identity and migration history verified; backup completed before any Worker migration.
- [ ] Base Sepolia contract addresses are deployed separately, independently verified and explicitly configured in the app.
- [ ] Wallet connect, read-only API, testnet actions and admin-origin behavior are tested from the chosen gateway.
- [ ] Operator explicitly selects `publish_confirmed=yes`.
- [ ] CID and release manifest are retained outside the ephemeral workflow logs.

## Rollback

An IPFS publication is immutable. Rollback means distributing the previous known-good CID or changing a separately managed mutable pointer after its own approval. Never overwrite a CID. Preserve the CID, source commit and release manifest for each publication.

## Cost and safety

The publication workflow is disabled by default and requires an explicit manual confirmation on `main`. It performs no upload during pull-request CI. If no provider offers a verified free quota with pin persistence, do not publish; retain the reproducible CI artifact and continue the preview phase until a zero-cost provider is available.
