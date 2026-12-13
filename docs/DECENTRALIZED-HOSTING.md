# Qryntex — Decentralised Frontend Hosting Plan

**Decision:** Cloudflare Pages is the preferred primary static frontend host; IPFS is an optional decentralised distribution channel; Pinata is an optional secondary pin/recovery provider.  
**Status:** Decision based on current published free-tier terms and repository architecture. No new Pages project has been connected, no hosting account has been changed, and no IPFS content has been published.  
**Primary blockchain:** Base Sepolia (chain ID 84532)  
**Cost policy:** ₹0 / $0 incremental. No gas, payment method, paid credit, top-up, overage or paid plan.  
**Release policy:** No automatic production publication. All external hosting and IPFS release actions remain separately gated.

## 1. Provider assessment and decision

The decision is based on recurring free capacity, compatibility with the existing GitHub workflow, static React/Vite delivery, preview isolation, operational continuity and the prohibition on gas or paid activation.

| Candidate | Role fit | Zero-cost assessment | Decision |
|---|---|---|---|
| **Cloudflare Pages** | Git-connected static frontend hosting, branch/PR previews, stable `pages.dev` origin; same provider family as the existing Worker/API | Free plan documents 500 builds/month, 20-minute build timeout, 20,000 files/site and 25 MiB/file. Static asset requests are free and unlimited. | **Preferred primary frontend host**, subject to an isolated branch-preview and API-origin test. |
| **GitHub Pages** | Existing temporary preview and fallback static host | Already used by the repository; GitHub documents a 1 GB published-site limit and a soft 100 GB/month bandwidth limit. | Keep as the current preview/fallback; do not remove or replace it during this evaluation. |
| **IPFS + Pinata** | Immutable content-addressed distribution and independent pin/recovery copy; not a Git-based frontend build host by itself | Pinata currently lists a $0 tier with 1 GB storage, 500 files, 10 GB monthly bandwidth, 10,000 requests and one gateway. | Optional decentralised distribution / secondary pin, only within the account's verified free quota. |
| **4EVERLAND Hosting** | Git-connected hosting with IPFS deployment and an assigned HTTPS domain | Official docs describe an unconditional 7-day Trial (1 GB IPFS, 50 build minutes, 1 GB bandwidth). The recurring Standard free allowance requires on-chain identity registration/account activation; overages are billable. | **Not selected as primary**: the Trial is temporary and Standard activation conflicts with the strict no-gas/no-charge rule. Reconsider only if terms change and account activation is verifiably free. |
| **Fleek** | Previously a Web3 hosting option | IPFS documentation records that Fleek hosting was discontinued on 31 January 2026. | Excluded. |

### Why Cloudflare Pages wins

- It offers a recurring free static-hosting tier rather than a 7-day trial.
- GitHub integration builds on pushes and can create preview deployments for pull requests and non-production branches without updating the production deployment.
- Static asset delivery is free and unlimited under the documented Pages pricing model. Build and file limits remain applicable.
- It fits the current React/Vite application and keeps the frontend close to the existing Cloudflare Worker/API infrastructure.
- It does not require on-chain identity registration, a wallet transaction or an IPFS pinning purchase.

Official references:
- [Cloudflare Pages Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/)
- [Cloudflare Pages preview deployments](https://developers.cloudflare.com/pages/configuration/preview-deployments/)
- [Cloudflare Pages limits](https://developers.cloudflare.com/pages/platform/limits/)
- [Cloudflare Pages static asset pricing](https://developers.cloudflare.com/pages/functions/pricing/)
- [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits)
- [Pinata pricing](https://pinata.cloud/pricing)
- [4EVERLAND pricing model](https://docs.4everland.org/get-started/billing-and-pricing/pricing-model)
- [4EVERLAND account registration requirements](https://docs.4everland.org/get-started/quick-start-guide/registration)
- [IPFS documentation: Fleek hosting discontinued](https://docs.ipfs.tech/case-studies/fleek/)

## 2. Roles are deliberately separate

- **GitHub is the engineering control plane:** source of truth, branches, pull requests, reviews, CI, release history and reproducible build inputs.
- **Cloudflare Pages is the preferred primary static frontend host:** deploy only an isolated feature-branch preview first. The production branch must not be connected or deployed as part of this evaluation.
- **GitHub Pages remains the existing temporary preview/fallback:** keep it available until a new host has passed all checks.
- **IPFS is the optional decentralised distribution layer:** a reviewed static build can be packaged as a content-addressed release and pinned by one or more providers. IPFS is not the API host.
- **Pinata is optional pinning/recovery infrastructure:** retain the existing publisher code as dormant and manually gated. Do not assume a Pinata gateway is a GitHub-connected build platform.
- **The existing Qryntex Worker/API remains a conventional service:** IPFS hosting does not decentralise this API, and that is acceptable for the initial zero-cost pilot.
- **Base Sepolia is the blockchain execution environment:** it hosts test contracts and records test transactions. It does not host the React website.

## 3. Build compatibility

The application uses Vite and React. The standard `npm run build` target keeps the existing GitHub Pages repository path. The dedicated `npm run build:ipfs` target sets Vite's base path to `./`, so generated JavaScript, CSS and bundled assets resolve relative to the published directory/CID.

For a Cloudflare Pages branch preview, use the relative-path build:
- Build command: `npm run build:ipfs`
- Build output directory: `dist`
- Production branch: do not select or deploy `main` during the isolated evaluation.
- Preview branch: only `feat/qryntex-premium-home-and-navigation` (or a later explicitly approved feature branch).
- Keep environment variables limited to existing public configuration. Never place secrets in Vite variables or frontend bundles.

The GitHub Actions build workflow validates both standard and IPFS targets, checks relative assets and dynamic imports, smoke-tests assets under a CID path, and uploads the IPFS-compatible `dist` directory as a short-lived CI artifact (7 days).

A separate manually triggered IPFS publication workflow uploads the reviewed `main` build to Pinata. It requires explicit confirmation and a configured user-owned secret. It is not part of a Cloudflare Pages preview and must remain dormant.

## 4. Cloudflare Pages isolated evaluation

1. First review the CI artifact and confirm its contents and size. No hosting provider is needed to run CI.
2. If the owner elects to connect the account, create a separate Cloudflare Pages project for the Qryntex feature branch. Authorize only the required GitHub repository; do not grant broader access than necessary.
3. Configure the production branch so that no production deployment can occur during the evaluation. Restrict preview builds to the feature branch.
4. Use `npm run build:ipfs` and `dist`. Keep deployment previews separate from the existing live site and Worker.
5. Use only the free plan. Stop if Cloudflare asks for a paid upgrade, payment method, paid credit or other charge.
6. Record the branch preview URL and build commit. Verify root page, JS/CSS/images/fonts, responsive layout, refresh, in-app navigation, browser-console errors and expected API behavior.
7. Check the exact preview origin against the Worker allowlist before testing authenticated API routes. Do not broaden CORS or use wildcards.
8. Do not change Worker `ALLOWED_ORIGINS`, deploy the Worker, migrate D1, replace the current website or alter production settings as part of this evaluation.
9. Keep GitHub Pages available as the fallback. Do not make Cloudflare Pages the production host until a separate release review and explicit owner approval.

### Known API-origin gate

The checked-in `worker/wrangler.toml` currently lists `https://vpwriter50.github.io` and `http://localhost:5173` in `ALLOWED_ORIGINS`. A new `pages.dev` preview origin is not automatically authorized. The deployed Worker's effective configuration must be verified separately; checked-in configuration is not proof of deployed state.

Therefore, a Cloudflare Pages preview can be used to validate static hosting and asset delivery, but authenticated API and wallet-session flows must be treated as blocked until the exact stable preview origin has passed a separate reviewed Worker configuration and deployment gate. Do not change production CORS during this build task.

## 5. IPFS and Pinata secondary distribution

The IPFS build is already compatible with relative asset paths. IPFS documentation supports a GitHub Actions workflow that can create a CAR file and report a CID before a pinning provider is selected; pinning is optional for the initial build artifact inspection.

Pinata remains an optional secondary pin/recovery layer:
- Current public pricing lists Free at $0 with 1 GB storage, 500 files, 10 GB monthly bandwidth, 10,000 requests and one gateway. Verify the account dashboard before relying on those quotas.
- The current publisher workflow remains manually gated and requires `publish_confirmed=yes` on `main`, a configured `PINATA_JWT`, and a stable gateway URL.
- Do not configure credentials, publish, or trigger that workflow as part of a hosting preview.
- If a secondary pin is approved later, use the exact reviewed CID and confirm that storage, bandwidth, requests and file count remain within free quota.

4EVERLAND is not required for this architecture. Do not create an account, connect a wallet, activate Standard, sign a transaction, top up, enable pay-as-you-go or consume the temporary Trial merely to keep it as a fallback.

## 6. Zero-cost enforcement

- No paid plan, paid credits, payment method, top-up, on-chain activation, gas fee, pay-as-you-go resource or overage.
- Use only resources visibly included in the free quota; stop before quota exhaustion.
- Never switch or delete the existing GitHub Pages deployment, existing Worker/API or current production hosting during this task.
- Never publish a public IPFS release, merge the draft PR, deploy a contract, migrate D1, or alter production CORS as part of a hosting compatibility test.
- Keep the existing Pinata publisher code and credentials (if any) untouched; the Cloudflare Pages test does not require IPFS secrets.
- Do not assume that a free plan is unlimited: monitor build minutes, storage, request limits and any provider-specific fair-use restrictions.

## 7. IPFS-specific acceptance checks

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

## 8. Wallet authentication and API-origin release gate

Wallet nonce creation and verification enforce exact browser-origin checks. A CID-subdomain gateway or a new Pages preview can change the browser origin.

Before public IPFS release or enabling wallet-auth/API use from a new host:
- [ ] Choose a stable URL whose browser origin and update behavior are understood.
- [ ] Inspect the deployed Worker's effective `ALLOWED_ORIGINS` configuration.
- [ ] If required, add only the exact approved stable origin through a separately reviewed Worker change and explicit deployment approval.
- [ ] Keep exact-origin checks; never use wildcard CORS for wallet-authenticated endpoints.
- [ ] Test nonce creation, signature verification, session validation, logout, CORS preflight and account/network changes from the final origin.
- [ ] Confirm wallet provider behavior and origin-specific session separation after each release.

No Worker source, deployed Worker environment, D1 schema or wallet-auth policy is changed by the frontend hosting evaluation. Until this gate is completed, describe a host deployment as a static frontend preview, not a fully operational authenticated Qryntex deployment.

## 9. Important limits

IPFS content is immutable: changing the application produces a new CID. A gateway or mutable naming layer is needed for a stable human-facing entry point. IPFS does not guarantee that content remains available forever; persistence depends on pinning or provider availability. A provider's free plan can change or impose rate, storage, bandwidth or account restrictions.

IPFS also does not make Qryntex's Worker, RPC providers, market-data APIs, wallet providers or other external dependencies decentralised. The application must continue to show source outages and rate limits rather than silently inventing data.

## 10. Current status

- [x] Dedicated relative-path IPFS build target added.
- [x] CI configured to build and retain a temporary IPFS artifact for review.
- [x] Latest observed PR build verification passed Worker API tests, IPFS publisher tests, TypeScript/production build, IPFS build, relative asset verification, CID-path smoke test and artifact upload.
- [x] Provider assessment completed: Cloudflare Pages preferred primary static host; IPFS/Pinata optional; 4EVERLAND not selected under strict no-gas/no-charge requirements; Fleek excluded because hosting was discontinued.
- [ ] Cloudflare Pages feature-branch preview connected and deployed.
- [ ] Cloudflare Pages static-hosting browser QA.
- [ ] Worker/API exact-origin release gate completed.
- [ ] Gateway-path browser QA.
- [ ] Wallet-auth/API exact-origin release gate completed.
- [ ] Optional Pinata account free quota verified.
- [ ] Public IPFS publication.
- [ ] Base Sepolia contract deployment and end-to-end QA remain separate, manual steps.

No new Pages project has been connected, no Cloudflare production setting has been changed, no 4EVERLAND or Pinata account has been connected by this update, no IPFS content has been published, no contract has been deployed and no public testnet launch is claimed by this document.
