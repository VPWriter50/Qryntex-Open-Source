# Qryntex — Decentralised Frontend Hosting Plan

**Status:** Pinata folder publisher and manually gated IPFS release pipeline implemented; Pinata account/gateway not configured and no content published  
**Primary blockchain:** Base Sepolia (chain ID 84532)  
**Cost policy:** ₹0 / $0 incremental until funding, within free quotas  
**Release policy:** No automatic publication to IPFS or any third-party host

## 1. Roles are deliberately separate

- **GitHub is the engineering control plane:** source of truth, branches, pull requests, reviews, CI, release history and reproducible build inputs. It is not the product's blockchain or permanent hosting identity.
- **GitHub Pages is a temporary development preview:** useful while building and reviewing the product. It is not the intended long-term Web3-native distribution layer.
- **IPFS is the first decentralised frontend distribution candidate:** the production build can be uploaded as immutable static content and addressed by its content identifier (CID).
- **Base Sepolia is the blockchain execution environment:** it hosts deployed test contracts and records test transactions. It does not host the React website.
- **The existing Qryntex Worker/API remains a conventional service:** IPFS hosting does not decentralise this API, and that is acceptable for the initial zero-cost pilot.

## 2. Build compatibility

The application uses Vite and React. The standard build keeps the existing GitHub Pages repository path. The dedicated `npm run build:ipfs` target sets Vite's base path to `./`, so generated JavaScript, CSS and bundled assets resolve relative to the published directory/CID rather than assuming a domain-root path.

The GitHub Actions build workflow validates both targets and uploads the IPFS-compatible `dist` directory as a short-lived CI artifact (7 days). A separate manually triggered publication workflow uploads the reviewed `main` build as a directory to Pinata's IPFS pinning API, requests CIDv1, verifies the result through a stable path-style HTTPS gateway, and preserves a release manifest. It cannot run from a feature branch or pull-request build. No provider is configured and no content has been published yet.

## 3. Provider decision — zero-cost-first

### 4EVERLAND Hosting — primary Web3 frontend host (approved for isolated trial)

4EVERLAND Hosting is the preferred frontend-hosting candidate because it provides GitHub-connected static-site builds, IPFS deployment, immutable CIDs and Hosting-assigned HTTPS domains. The app's dedicated `npm run build:ipfs` target already emits relative asset paths, so the same build can be tested without changing the application or its API.

**Only the no-payment Trial tier is permitted for the first proof-of-hosting.** The current official documentation describes the Trial as free for 7 days, with 1 GB IPFS storage, 50 build minutes and 1 GB bandwidth. It also says Hosting is enabled on Trial and that deployments receive free `*.4everland.app` domains. Trial availability expires automatically. The Standard tier may advertise monthly free resources, but activation requires on-chain identity registration; it is therefore excluded from this strictly $0/₹0 build unless activation can be completed without gas or other cost and is separately approved. Do not activate Standard, connect a wallet for registration, sign a transaction, stake, top up, enable pay-as-you-go or incur an overage.

**Deployment rule:** first deploy only a reviewed feature-branch build to an isolated 4EVERLAND test project. Do not connect the production `main` branch or enable automatic production deployment. Check the account dashboard's actual free quota before starting; stop if a payment method, paid credit, wallet transaction or charge authorization is requested. The 7-day Trial is a temporary compatibility test, not a claim of permanent free hosting.

**Important gateway distinction:** 4EVERLAND's shared public IPFS gateway documentation says it does not currently serve HTML. Therefore the Qryntex website must be tested through the Hosting-assigned `*.4everland.app` domain, not assumed to work through `ipfs.4everland.io`. Record the CID and separately test the assigned domain, asset loading, refresh, in-app navigation, API calls and wallet behavior. Do not add a 4EVERLAND origin to the Worker's allowlist until the exact stable origin has been approved in a separate reviewed change.

Official references:
- [4EVERLAND Hosting](https://www.4everland.org/hosting/)
- [Hosting deployment and assigned domains](https://docs.4everland.org/hositng/guides/site-deployment)
- [Trial and Standard registration requirements](https://docs.4everland.org/get-started/quick-start-guide/registration)
- [Detailed free resource limits and overage pricing](https://docs.4everland.org/get-started/billing-and-pricing/pricing-model)
- [Public IPFS gateway HTML limitation](https://docs.4everland.org/gateways)

### Pinata — optional secondary IPFS pinning / recovery layer

Pinata is no longer the primary frontend-hosting decision. Retain the existing Pinata folder publisher as dormant, manually gated infrastructure that may be used later as an optional second pin/recovery copy if its account's $0 quota is sufficient. Its official pricing page currently lists a Free plan with 1 GB storage, 10 GB monthly bandwidth and one gateway; verify current account quotas before any use.

No Pinata account, gateway, API token or secret is required for the 4EVERLAND Hosting trial. Do not configure `PINATA_JWT`, publish to Pinata or enable the publication workflow as part of this build. If a secondary pin is ever approved, it must be an explicit separate operation with a reviewed CID and no paid upgrade or overage.

Official reference: [Pinata pricing](https://pinata.cloud/pricing).

### Zero-cost enforcement

- No paid plan, paid credits, payment method, top-up, on-chain activation, gas fee, pay-as-you-go resource, or overage.
- Use only resources visibly included in the free Trial allowance; stop before quota exhaustion.
- Never switch or delete the existing Cloudflare Pages deployment, existing Worker/API or current production hosting.
- Never publish a public release, merge the draft PR, deploy a contract, migrate D1, or alter production CORS as part of a hosting compatibility test.
- Keep the existing Pinata publisher code and credentials (if any) untouched; the test does not require secrets.

## 4. Isolated hosting trial and release model

1. GitHub CI builds and verifies both the normal app and the IPFS-compatible static artifact from the feature branch.
2. Review the artifact and confirm its size is within the 4EVERLAND Trial's displayed free quota before deploying.
3. The owner may authorize a separate 4EVERLAND test project using GitHub OAuth. Select only `feat/qryntex-premium-home-and-navigation`; do not connect `main). Use the repository's IPFS build command `npm run build:ipfs` and output directory `dist`.
4. Keep deployment manual. Do not enable auto-deploy for production, add secrets, or configure API credentials. If the dashboard requires payment, a paid credit, on-chain identity registration or a wallet transaction, stop without proceeding.
5. Record the deployment CID and the assigned Hosting domain. Test the assigned domain, not the generic public IPFS gateway, for HTML.
6. Verify root page, all JS/CSS/images/fonts, browser refresh, in-app navigation, responsive layout, Worker API connectivity, and absence of browser-console errors. Test wallet connection only as a non-signing compatibility check; do not sign or transact.
7. Confirm that no 4EVERLAND quota has exceeded the Trial allocation. Capture the dashboard's remaining build minutes, storage and bandwidth.
8. Keep the deployment isolated and temporary. Do not change Worker `ALLOWED_ORIGINS`, publish a production CID, or replace the existing website.
9. Pinata may be evaluated later as an optional secondary copy, only after separate explicit approval and free-quota verification.

The existing Pinata publication workflow remains disabled unless a release owner manually starts it on `main` with `publish_confirmed=yes`; it is not part of this trial. The 4EVERLAND trial does not need the Pinata secret or gateway variable.

## 5. Build inspection and IPFS-specific acceptance checks

The first CI artifact (run #700) completed both standard and IPFS builds successfully. A follow-up CI run #707 passed the same builds plus the new automated `npm run verify:ipfs` check, which rejects root-relative asset paths and verifies that local HTML assets and dynamic-import targets exist inside `dist`. The run #707 artifact contains `index.html`, one main JavaScript bundle, one CSS bundle and the dynamically imported `ccip` chunk. The HTML references JavaScript and CSS through `./assets/...`, and the dynamic chunk uses a relative import. The run #707 artifact SHA-256 is `1cf7db4f4b2b68e76566aee82d51d8179d25b9e8a53b6392b5be05e1764ada69`.

The app uses state-driven in-app page navigation rather than a pathname-based React Router, which avoids a server-side SPA rewrite requirement for its current navigation model. This static inspection is not a substitute for a live gateway/browser test.

- [x] Build output uses relative JavaScript, CSS and dynamic-chunk references.
- [ ] Built asset URLs load through a real IPFS gateway path containing the CID.
- [ ] Refresh and in-app navigation work through a real IPFS gateway.
- [ ] Fonts, icons, images and all static assets load.
- [ ] Browser wallet injection and user-approved wallet signing work from the chosen gateway origin.
- [ ] API requests use the existing configured HTTPS Worker/API endpoint and required CORS policy.
- [ ] No API key, private key, seed phrase or secret is embedded in the frontend bundle.
- [ ] Browser-local data is described accurately: localStorage is scoped to the gateway origin/browser profile and is not automatically portable between gateways or devices.
- [ ] The UI labels Base Sepolia/test assets clearly and does not imply mainnet activity.
- [ ] The CID, source commit and release manifest are recorded.
- [ ] A previous known-good CID is retained for rollback.

## 6. Wallet authentication and API-origin release gate

A source inspection of the existing Worker found that `allowedOrigin()` defaults to the exact origins `https://vpwriter50.github.io` and `http://localhost:5173`. The checked-in `worker/wrangler.toml` also lists those origins in `ALLOWED_ORIGINS`. Wallet nonce creation and verification reject unlisted browser origins, and wallet sessions are bound to the exact origin that requested the challenge.

Consequently, an IPFS gateway deployment is **not yet wallet-auth/API-ready**, even though its static assets build correctly. A CID-subdomain gateway may also change origin between releases, depending on the provider's URL mode.

Before public IPFS release:
- [ ] Choose a gateway URL whose browser origin and update behavior are understood.
- [ ] Inspect the deployed Worker's effective `ALLOWED_ORIGINS` configuration; the checked-in Wrangler file is not proof of the deployed value.
- [ ] If required, add only the exact approved stable origin through a separately reviewed Worker change and explicit deployment approval.
- [ ] Keep exact-origin checks; never use wildcard CORS for wallet-authenticated endpoints.
- [ ] Test nonce creation, signature verification, session validation, logout, CORS preflight and account/network changes from the final gateway origin.
- [ ] Confirm wallet provider behavior and origin-specific session separation after each release.

No Worker source, deployed Worker environment, D1 schema or wallet-auth policy is changed by this IPFS build PR. Until this gate is completed, describe IPFS as a static frontend hosting proof, not a fully operational authenticated Qryntex deployment.

## 7. Important limits

IPFS content is immutable: changing the application produces a new CID. A gateway or mutable naming layer is needed for a stable human-facing entry point. IPFS does not guarantee that content remains available forever; persistence depends on pinning or provider availability. A provider's free plan can change or impose rate, storage, bandwidth or account restrictions.

IPFS also does not make Qryntex's Worker, RPC providers, market-data APIs, wallet providers or other external dependencies decentralised. The application must continue to show source outages and rate limits rather than silently inventing data.

## 8. Current status

- [x] Dedicated relative-path IPFS build target added.
- [x] CI configured to build and retain a temporary IPFS artifact for review.
- [x] CI run #700 passed, including Worker tests, standard build, IPFS build and artifact upload.
- [x] CI run #707 passed, including the automated IPFS asset-integrity verifier.
- [ ] Gateway-path browser QA.
- [ ] Wallet-auth/API exact-origin release gate completed.
- [x] Initial official provider terms reviewed; 4EVERLAND trial is time-limited and Standard activation has on-chain identity requirements; Aleph hosting depends on credits.
- [ ] Confirm provider-specific free allocation and persistence at account signup.
- [ ] Manual provider trial and CID verification.
- [ ] Public IPFS publication.
- [ ] Base Sepolia contract deployment and end-to-end QA remain separate, manual steps.

No 4EVERLAND or Pinata account has been connected by this build update, no IPFS content has been published, no contract has been deployed and no public testnet launch is claimed by this document.
