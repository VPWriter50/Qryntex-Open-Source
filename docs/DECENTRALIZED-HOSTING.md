# Qryntex — Decentralised Frontend Hosting Plan

**Status:** IPFS build and manually gated publication pipeline implemented; no provider connected and no content published  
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

The GitHub Actions build workflow validates both targets and uploads the IPFS-compatible `dist` directory as a short-lived CI artifact (7 days). A separate manually triggered publication workflow can upload the reviewed `main` build to a configured Kubo-compatible IPFS HTTP API, request CIDv1 pinning, verify the result through a stable path-style HTTPS gateway, and preserve a release manifest. It cannot run from a feature branch or pull-request build. No provider is configured and no content has been published yet.

## 3. Provider evaluation (checked 13 December 2026)

### 4EVERLAND — first trial candidate, not yet approved for long-term hosting

Official hosting documentation supports GitHub-connected deployment, IPFS pinning, a gateway URL and immutable content hashes. Its public pricing page currently advertises free monthly resources (250 build minutes, 100 GB bandwidth and a variable 6–25 GB IPFS-storage range). The detailed account documentation is more restrictive: a 7-day Trial includes 1 GB IPFS storage and 1 GB bandwidth; the Standard tier requires on-chain identity registration and account activation. The documentation and marketing page do not present identical quota detail, so the exact account-specific allowance must be checked in the dashboard before use.

**Zero-cost rule:** the 7-day trial may be evaluated only if signup requires no payment method or paid transaction. Do not activate Standard, complete on-chain identity registration, stake, top up, or enable pay-as-you-go until all steps and any network fees are known and separately approved. Set spend/overage protections if offered. Treat the trial as a temporary proof-of-hosting, not a durable free production commitment.

**Gateway compatibility warning:** 4EVERLAND's documentation says its shared public gateway at `ipfs.4everland.io` currently does not support HTML content, so do not use that URL as the Qryntex website entry point. Its Hosting product documentation says deployments receive two free domains (`name.4everland.app` and `name-4everlandorg.4everland.app`) and can also be accessed through IPFS gateway + CID. A dedicated gateway can use a stable provider subdomain with a path-style CID URL. For Qryntex, prefer a stable Hosting-assigned or dedicated-gateway origin only after confirming it remains unchanged across redeployments; that exact origin can then be considered for the Worker's allowlist.

Official references:
- [4EVERLAND hosting](https://www.4everland.org/hosting/)
- [4EVERLAND pricing](https://www.4everland.org/price/)
- [Detailed pricing model](https://docs.4everland.org/get-started/billing-and-pricing/pricing-model)
- [4EVERLAND site deployment and assigned domains](https://docs.4everland.org/hositng/guides/site-deployment)
- [4EVERLAND gateway URL formats and HTML limitation](https://docs.4everland.org/gateways)
- [4EVERLAND dedicated gateways](https://docs.4everland.org/gateways/dedicated-gateways)
- [Registration and account-tier details](https://docs.4everland.org/get-started/quick-start-guide/registration)

### Aleph Cloud — secondary evaluation only

Aleph Cloud supports React static sites and IPFS delivery, but its detailed hosting documentation describes credit consumption and automatic garbage collection when credits run out. Its marketing page mentions a free tier, while the operational documentation makes clear that continued hosting depends on available credits. Do not assume indefinite zero-cost persistence without checking the console's exact free allocation and resource estimate.

References: [Aleph Cloud web hosting](https://aleph.cloud/web-hosting/) and [hosting documentation](https://docs.aleph.cloud/devhub/deploying-and-hosting/web-hosting/).

### Pinata — not yet evaluated

Keep Pinata as a possible pinning-only alternative. Do not select it until its current free pinning/storage/bandwidth quotas and retention behavior have been verified from official documentation.

**Provider decision:** no account is connected, no payment method is added, and no provider is selected for ongoing production availability by this build. If no provider offers genuinely persistent hosting within a verified free allowance, keep the IPFS artifact as a reproducible release candidate and use the existing free preview/fallback until funding.

## 4. Release and publication model

1. GitHub CI tests the application and creates the IPFS-compatible build artifact.
2. Review and merge the dependency stack; the publisher accepts only the reviewed `main` branch.
3. Configure a Kubo-compatible HTTPS API endpoint and bearer token as protected GitHub Actions environment secrets, plus a stable HTTPS path-style gateway URL as a repository/environment variable. The provider must be confirmed to support multipart directory add, CIDv1 and pinning.
4. A release owner manually starts **Publish Qryntex 2.0 to IPFS** and explicitly selects `publish_confirmed=yes`.
5. The workflow records the immutable CID, source commit, build timestamp, provider API host, gateway URL and gateway check in a 90-day release-manifest artifact.
6. Verify wallet, API and Base Sepolia interactions from the selected gateway origin. The existing Worker allowlist includes `https://ipfs.io` for the initial path-style gateway; a different provider origin must be added exactly before Worker deployment.
7. Keep the previous known-good CID available for rollback. Mutable naming/IPNS remains out of scope until a free, recoverable update mechanism is verified.

No provider credentials, API tokens, wallet secrets or private keys belong in the repository, frontend bundle, public CI logs or chat. Provider credentials, if eventually required, must be narrowly scoped and stored as repository/environment secrets only after explicit approval. The initial implementation intentionally has no provider upload action or secret requirement.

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

No IPFS content has been published, no provider account has been connected, no contract has been deployed and no public testnet launch is claimed by this document.
