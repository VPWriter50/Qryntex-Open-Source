# Qryntex — Decentralised Frontend Hosting Plan

**Current deployment:** The latest merged testnet build is verified on GitHub Pages at https://vpwriter50.github.io/Qryntex-Open-Source/. The existing Cloudflare Pages URL https://qryntex.pages.dev still served the previous UI during the 2026-12-14 post-merge check; verify its Git integration, production branch and latest deployment before treating it as current. The Worker endpoint is also unverified and returned a Cloudflare placeholder page. IPFS remains optional and separately gated.  
**Status:** Filebase documentation reviewed; deployment workflow and runbook prepared. No Filebase account, bucket, Site, access key or deployment has been created. No IPFS content has been published.  
**Primary blockchain:** Base Sepolia (chain ID 84532)  
**Cost policy:** ₹0 / $0 incremental. No gas, payment method, paid credit, top-up, overage or paid plan.  
**Release policy:** No automatic production publication. All external hosting and IPFS release actions remain separately gated.

## 1. Provider assessment and decision

The decision is based on recurring free capacity, compatibility with the existing GitHub workflow, static React/Vite delivery, preview isolation, operational continuity and the prohibition on gas or paid activation.

| Candidate | Role fit | Zero-cost assessment | Decision |
|---|---|---|---|
| **Cloudflare Pages** | Existing Qryntex Pages URL https://qryntex.pages.dev; current deployment was stale after the latest main merge | Existing project; no new host or paid plan required. | **Verify the existing project deployment before using it for the current pilot.** |
| **GitHub Pages** | Existing fallback static host | Already used by the repository. | Retain as fallback; do not remove it. |
| **Filebase Sites + CDN** | IPFS-backed static-site hosting with a stable myfilebase.site address backed by IPNS; CAR upload to an IPFS bucket | Free plan lists 1 Site, 1 IPNS name, 1 bucket and 5 GB shared storage. Current pricing advertises 10 GB IPFS egress, while detailed pricing/sign-up docs state 5 GB; use 5 GB as the conservative cap. Free-tier over-limit traffic is blocked, not automatically billed. No credit card or gas is required for signup. | Candidate for isolated IPFS frontend trial only; no production approval until browser, routing, bandwidth and API-origin tests pass. |
| **IPFS + Pinata** | Immutable content-addressed distribution and independent pin/recovery copy; not a Git-based frontend build host by itself | Pinata currently lists a $0 tier with 1 GB storage, 500 files, 10 GB monthly bandwidth, 10,000 requests and one gateway. | Optional secondary pin/recovery layer only, within verified free quota. |
| **4EVERLAND Hosting** | Git-connected hosting with IPFS deployment and an assigned HTTPS domain | Official docs describe an unconditional 7-day Trial (1 GB IPFS, 50 build minutes, 1 GB bandwidth). The recurring Standard free allowance requires on-chain identity registration/account activation; overages are billable. | **Not selected as primary**: the Trial is temporary and Standard activation conflicts with the strict no-gas/no-charge rule. Reconsider only if terms change and account activation is verifiably free. |
| **Fleek** | Previously a Web3 hosting option | IPFS documentation records that Fleek hosting was discontinued on 31 January 2026. | Excluded. |

### Conventional hosting candidate: Cloudflare Pages

- It offers a recurring free static-hosting tier rather than a short trial.
- GitHub integration builds on pushes and can create preview deployments for pull requests and non-production branches without updating the production deployment.
- Static asset delivery is free and unlimited under the documented Pages pricing model. Build and file limits remain applicable.
- It fits the current React/Vite application and keeps the frontend close to the existing Cloudflare Worker/API infrastructure.
- It does not require on-chain identity registration or a wallet transaction.

Official references:
- [Cloudflare Pages Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/)
- [Cloudflare Pages preview deployments](https://developers.cloudflare.com/pages/configuration/preview-deployments/)
- [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/)
- [Cloudflare Pages static asset pricing](https://developers.cloudflare.com/pages/functions/pricing/)
- [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [Pinata pricing](https://pinata.cloud/pricing)
- [Filebase Sites overview](https://filebase.com/docs/ipfs/sites/overview)
- [Filebase pricing](https://filebase.com/pricing/)
- [Filebase detailed pricing and free-tier limits](https://filebase.com/docs/account/pricing)
- [Filebase IPFS bandwidth usage](https://filebase.com/docs/ipfs/bandwidth-usage)
- [Filebase CAR upload instructions](https://filebase.com/docs/ipfs/pinning/pinning-files)
- [IPFS documentation: Fleek hosting discontinued](https://docs.ipfs.tech/case-studies/fleek/)

## 2. Roles are deliberately separate

- **GitHub is the engineering control plane:** source of truth, branches, pull requests, reviews, CI, release history and reproducible build inputs.
- **Cloudflare Pages is the intended existing host:** verify the qryntex project is connected to the correct repository and main production branch, and confirm a deployment for the latest main commit before using its URL.
- **Filebase Sites and Pinata are optional future IPFS candidates:** no account, bucket, gateway or publication is required for the current GitHub Pages testnet preview.
- **GitHub Pages is the currently verified testnet preview:** keep it available while the Cloudflare Pages deployment is reconciled.
- **IPFS is the optional decentralised distribution layer:** a reviewed static build can be packaged as a content-addressed release and pinned by one or more providers. IPFS is not the API host.
- **Pinata is optional pinning/recovery infrastructure:** retain the existing publisher code as dormant and manually gated. Do not assume a Pinata gateway is a GitHub-connected build platform.
- **Filebase Sites traffic is IPFS egress:** it consumes the Filebase IPFS bandwidth allowance; it is not covered by the separate free-egress benefit for ordinary S3-compatible object storage.
- **The existing Qryntex Worker/API remains a conventional service:** IPFS hosting does not decentralise this API, and that is acceptable for the initial zero-cost pilot.
- **Base Sepolia is the blockchain execution environment:** it hosts test contracts and records test transactions. It does not host the React website.

## 3. Build compatibility

The application uses Vite and React. The existing Cloudflare Pages project builds with root base path `/`. The dedicated `npm run build:ipfs` target sets Vite's base path to `./` so generated JavaScript, CSS and bundled assets resolve relative to an optional IPFS publication.

For the current Cloudflare Pages site and its branch previews, use the root-path build:
- Build command: `npm run build:ipfs`
- Build output directory: `dist`
- Production branch: do not select or deploy `main` during the isolated evaluation.
- Preview branch: only `feat/qryntex-premium-home-and-navigation` (or a later explicitly approved feature branch).
- Keep environment variables limited to existing public configuration. Never place secrets in Vite variables or frontend bundles.

The GitHub Actions build workflow validates both standard and IPFS targets, checks relative assets and dynamic imports, smoke-tests assets under a CID path, and uploads the IPFS-compatible `dist` directory as a short-lived CI artifact (7 days).

A separate manually triggered IPFS publication workflow uploads the reviewed `main` build to Pinata. It requires explicit confirmation and a configured user-owned secret. It is not part of a Cloudflare Pages preview and must remain dormant.



## 4. Filebase Sites isolated evaluation

Filebase Sites hosts a static website from an IPFS CID and gives it a stable HTTPS address under myfilebase.site through IPNS. The Free plan lists one Site, one IPNS name and one bucket. A custom domain is not included. See the [Sites overview](https://filebase.com/docs/ipfs/sites/overview).

### Zero-cost guardrails

- Create an ordinary free Filebase account only; signup documentation says no credit card is required.
- Filebase's published pricing page currently advertises 10 GB of IPFS egress on Free, while its detailed pricing and signup documentation describe 5 GB/month. Budget to 5 GB/month until the account console explicitly confirms the allowance for this account.
- Site responses count as IPFS bandwidth. The free-tier allowance is a hard cap: detailed documentation says over-limit downloads are blocked with HTTP 403/read-only behavior rather than automatically billed. Never upgrade to restore service.
- Free storage is 5 GB shared across storage tiers; keep the complete site archive comfortably below 4 GB and the file count below 500.
- Do not add a payment method, enable a paid plan, buy credits, or use paid overages. If the dashboard requires a payment method or shows any charge before upload, stop.
- Inbound uploads are documented as free. The free tier includes S3 API operation allowances; do not approach their limits.

### Deployment shape

1. Create one IPFS bucket in the Filebase Console and create the one free Site there after the first upload.
2. The manually gated GitHub workflow builds npm run build:ipfs, verifies assets, copies index.html to 404.html as a candidate SPA fallback, packages dist as a CAR file, and uploads the CAR to the IPFS bucket using the IPFS S3 endpoint https://s3.filebase.com with import=car metadata.
3. The workflow reads the resulting CID from the uploaded object's x-amz-meta-cid metadata and writes it to the workflow summary. The workflow does not create a Site, update an IPNS record, or publish to a production URL.
4. Create the Filebase Site manually in the Console using that CID. Record the exact myfilebase.site URL and CID.
5. Verify root page, scripts, styles, fonts, images, nested-route refreshes, browser console, mobile layout and the API-origin boundary. The 404.html fallback is a test candidate; do not assume SPA routing works until the actual Site URL is tested.
6. For a later approved update, upload a new CAR under a new commit-specific key, then manually update the Site to the new CID. Retain the previous CID for rollback.

### Required GitHub Actions secrets

- FILEBASE_KEY: Filebase access key.
- FILEBASE_SECRET: Filebase secret key.

The workflow also requires the name of the already-created IPFS bucket as a dispatch input. Store credentials only as GitHub Actions secrets. Never put them in Vite variables, repository files, chat, build artifacts or browser code. Do not use the ordinary S3 endpoint s3.filebase.io for the IPFS CAR import; the IPFS endpoint is s3.filebase.com in region us-east-1.

### Execution gate

The workflow is manual-only and requires publish_confirmed=yes. It is restricted to the named Qryntex feature branch and cannot run until the workflow file is available from the repository's default branch. This PR remains draft and unmerged, so live dispatch is intentionally unavailable at this stage. Do not merge this product PR just to enable hosting. No secrets need to be sent to ChatGPT.

## 5. Existing Cloudflare Pages project and release checks

1. First review the CI artifact and confirm its contents and size. No hosting provider is needed to run CI.
2. Use the existing qryntex Pages project connected to this repository. Do not create a second Pages project or change its production branch. Verify branch-preview behavior in the current dashboard settings before relying on preview URLs.
3. Configure the production branch so that no production deployment can occur during the evaluation. Restrict preview builds to the feature branch.
4. Use `npm run build:ipfs` and `dist`. Keep deployment previews separate from the existing live site and Worker.
5. Use only the free plan. Stop if Cloudflare asks for a paid upgrade, payment method, paid credit or other charge.
6. Record the branch preview URL and build commit. Verify root page, JS/CSS/images/fonts, responsive layout, refresh, in-app navigation, browser-console errors and expected API behavior.
7. Check the exact preview origin against the Worker allowlist before testing authenticated API routes. Do not broaden CORS or use wildcards.
8. Do not change Worker `ALLOWED_ORIGINS`, deploy the Worker, migrate D1, replace the current website or alter production settings as part of this evaluation.
9. Keep GitHub Pages available as the fallback. The existing Cloudflare Pages project is already the current host; promote only reviewed main-branch changes through the normal release process.

### Known API-origin gate

The checked-in `worker/wrangler.toml` currently lists `https://vpwriter50.github.io` and `http://localhost:5173` in `ALLOWED_ORIGINS`. A new `pages.dev` preview origin is not automatically authorized. The deployed Worker's effective configuration must be verified separately; checked-in configuration is not proof of deployed state.

The intended Cloudflare Pages origin and GitHub Pages fallback are included in the guarded Worker deployment configuration, but the live Worker URL itself returned a placeholder page during the 2026-12-14 check. Authenticated API and owner-session flows remain unavailable until the actual Worker and its D1 binding are identified, the migration history and independent backup are verified, and the Worker upgrade is explicitly approved. Branch-preview origins are not automatically trusted.

## 6. IPFS and Pinata secondary distribution

The IPFS build is already compatible with relative asset paths. IPFS documentation supports a GitHub Actions workflow that can create a CAR file and report a CID before a pinning provider is selected; pinning is optional for the initial build artifact inspection.

Pinata remains an optional secondary pin/recovery layer:
- Current public pricing lists Free at $0 with 1 GB storage, 500 files, 10 GB monthly bandwidth, 10,000 requests and one gateway. Verify the account dashboard before relying on those quotas.
- The current publisher workflow remains manually gated and requires `publish_confirmed=yes` on `main`, a configured `PINATA_JWT`, and a stable gateway URL.
- Do not configure credentials, publish, or trigger that workflow as part of a hosting preview.
- If a secondary pin is approved later, use the exact reviewed CID and confirm that storage, bandwidth, requests and file count remain within free quota.

4EVERLAND is not required for this architecture. Do not create an account, connect a wallet, activate Standard, sign a transaction, top up, enable pay-as-you-go or consume the temporary Trial merely to keep it as a fallback.

## 7. Zero-cost enforcement

- No paid plan, paid credits, payment method, top-up, on-chain activation, gas fee, pay-as-you-go resource or overage.
- Use only resources visibly included in the free quota; stop before quota exhaustion.
- Do not delete the GitHub Pages fallback or existing Worker/API, and do not create duplicate Pages projects or D1 databases.
- Never publish a public IPFS release, merge the draft PR, deploy a contract, migrate D1, or alter production CORS as part of a hosting compatibility test.
- Keep the existing Pinata publisher code and credentials (if any) untouched; the Cloudflare Pages test does not require IPFS secrets.
- Do not assume that a free plan is unlimited: monitor build minutes, storage, request limits and any provider-specific fair-use restrictions.

## 8. IPFS-specific acceptance checks

- [x] Build output uses relative JavaScript, CSS and dynamic-chunk references.
- [x] CI verifies local HTML assets and dynamic-import targets exist inside `dist`.
- [x] CI smoke-tests assets under an IPFS CID path.
- [ ] Built asset URLs load through a real IPFS gateway path containing the CID.
- [ ] Refresh and in-app navigation work through a real IPFS gateway.
- [ ] Fonts, icons, images and all static assets load.
- [ ] API requests use the existing configured HTTPS Worker/API endpoint and required CORS policy.
- [ ] No API key, private key, seed phrase or secret is embedded in the frontend bundle.
- [ ] Browser-local data is described accurately: localStorage is scoped to the gateway origin/browser profile and is not automatically portable between gateways or devices.
- [ ] The UI labels Base Sepolia/test assets clearly and does not imply mainnet activity.
- [ ] The CID, source commit and release manifest are recorded.
- [ ] A previous known-good CID is retained for rollback.

## 9. Wallet authentication and API-origin release gate

Wallet nonce creation and verification enforce exact browser-origin checks. A CID-subdomain gateway or a new Pages preview can change the browser origin.

Before public IPFS release or enabling wallet-auth/API use from a new host:
- [ ] Choose a stable URL whose browser origin and update behavior are understood.
- [ ] Inspect the deployed Worker's effective `ALLOWED_ORIGINS` configuration.
- [ ] If required, add only the exact approved stable origin through a separately reviewed Worker change and explicit deployment approval.
- [ ] Keep exact-origin checks; never use wildcard CORS for wallet-authenticated endpoints.
- [ ] Test nonce creation, signature verification, session validation, logout, CORS preflight and account/network changes from the final origin.
- [ ] Confirm wallet provider behavior and origin-specific session separation after each release.

No Worker source, deployed Worker environment, D1 schema or wallet-auth policy is changed by the frontend hosting evaluation. Until this gate is completed, describe a host deployment as a static frontend preview, not a fully operational authenticated Qryntex deployment.

## 10. Important limits

IPFS content is immutable: changing the application produces a new CID. A gateway or mutable naming layer is needed for a stable human-facing entry point. IPFS does not guarantee that content remains available forever; persistence depends on pinning or provider availability. A provider's free plan can change or impose rate, storage, bandwidth or account restrictions.

IPFS also does not make Qryntex's Worker, RPC providers, market-data APIs, wallet providers or other external dependencies decentralised. The application must continue to show source outages and rate limits rather than silently inventing data.

## 11. Current status

- [x] Dedicated relative-path IPFS build target added.
- [x] CI configured to build and retain a temporary IPFS artifact for review.
- [x] Latest observed PR build verification passed Worker API tests, IPFS publisher tests, TypeScript/production build, IPFS build, relative asset verification, CID-path smoke test and artifact upload.
- [x] Filebase Sites assessed: IPFS/IPNS static hosting is suitable for an isolated trial; free egress documentation differs (5 GB versus 10 GB), so 5 GB is the conservative cap; free-tier over-limit traffic is blocked rather than automatically billed.
- [x] Filebase manual CAR-upload workflow and runbook prepared; no account, credentials, bucket, Site or deployment created.
- [ ] Filebase free account and one IPFS bucket created by the owner.
- [ ] Filebase access keys stored as GitHub Actions secrets (never in source or chat).
- [ ] Filebase CAR upload and Site creation.
- [ ] Filebase Site browser QA, including SPA fallback and API-origin restrictions.
- [ ] Cloudflare Pages feature-branch preview connected and deployed.
- [ ] Cloudflare Pages static-hosting browser QA.
- [ ] Worker/API exact-origin release gate completed.
- [ ] Gateway-path browser QA.
- [ ] Wallet-auth/API exact-origin release gate completed.
- [ ] Optional Pinata account free quota verified.
- [ ] Public IPFS publication.
- [ ] Base Sepolia contract deployment and end-to-end QA remain separate, manual steps.

No Filebase account, bucket or Site has been connected by this update; no Filebase credentials have been added; no CAR has been uploaded; no IPFS content has been published; no Cloudflare production setting, Worker, D1 schema or contract has been changed; no public testnet launch is claimed by this document.
