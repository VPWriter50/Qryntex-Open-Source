# Qryntex — Decentralised Frontend Hosting Plan

**Status:** Build foundation only; no external hosting provider connected  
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

The GitHub Actions build workflow validates both targets and uploads the IPFS-compatible `dist` directory as a short-lived CI artifact (7 days). This is a build artifact for inspection—not a persistent host, IPFS pin, public deployment or testnet launch.

## 3. Initial provider evaluation

Evaluate providers in this order, using their current free-plan terms at the time of activation:

1. **4EVERLAND:** first candidate for GitHub-connected IPFS deployment and gateway delivery.
2. **Aleph Cloud:** alternative decentralised static hosting candidate.
3. **Pinata:** optional IPFS pinning / persistence support if its free allowance is sufficient.

Do not rely on remembered quota numbers or assume a free tier remains unchanged. Before choosing a provider, verify its current free storage, bandwidth, build, pinning, gateway, account verification and inactivity limits. Do not add a payment method or upgrade plan merely to complete a trial.

## 4. Release and publication model

1. GitHub CI tests the application and creates the IPFS-compatible build artifact.
2. Review the exact source commit and inspect the artifact.
3. A release owner manually initiates publication to the selected IPFS provider.
4. Record the resulting CID, source commit, build timestamp, provider and gateway URL in a release manifest.
5. Confirm that the published CID serves the application correctly and that wallet/network checks still behave as expected.
6. Publish a mutable name (such as IPNS or a provider-managed pointer) only if its free availability, update semantics and recovery path are verified. Otherwise distribute the immutable CID.
7. Keep the previous known-good CID available for rollback.

No provider credentials, API tokens, wallet secrets or private keys belong in the repository, frontend bundle, public CI logs or chat. Provider credentials, if eventually required, must be narrowly scoped and stored as repository/environment secrets only after explicit approval. The initial implementation intentionally has no provider upload action or secret requirement.

## 5. IPFS-specific acceptance checks

- [ ] Built asset URLs are relative and load through a gateway path containing the CID.
- [ ] Refresh and in-app navigation work without relying on server-side SPA rewrites.
- [ ] Fonts, icons, images and all static assets load.
- [ ] Browser wallet injection and user-approved wallet signing work from the chosen gateway origin.
- [ ] API requests use the existing configured HTTPS Worker/API endpoint and required CORS policy.
- [ ] No API key, private key, seed phrase or secret is embedded in the frontend bundle.
- [ ] Browser-local data is described accurately: localStorage is scoped to the gateway origin/browser profile and is not automatically portable between gateways or devices.
- [ ] The UI labels Base Sepolia/test assets clearly and does not imply mainnet activity.
- [ ] The CID, source commit and release manifest are recorded.
- [ ] A previous known-good CID is retained for rollback.

## 6. Important limits

IPFS content is immutable: changing the application produces a new CID. A gateway or mutable naming layer is needed for a stable human-facing entry point. IPFS does not guarantee that content remains available forever; persistence depends on pinning or provider availability. A provider's free plan can change or impose rate, storage, bandwidth or account restrictions.

IPFS also does not make Qryntex's Worker, RPC providers, market-data APIs, wallet providers or other external dependencies decentralised. The application must continue to show source outages and rate limits rather than silently inventing data.

## 7. Current status

- [x] Dedicated relative-path IPFS build target added.
- [x] CI configured to build and retain a temporary IPFS artifact for review.
- [ ] CI result verified for this branch.
- [ ] Gateway-path browser QA.
- [ ] Provider free-plan and persistence review.
- [ ] Manual provider trial and CID verification.
- [ ] Public IPFS publication.
- [ ] Base Sepolia contract deployment and end-to-end QA remain separate, manual steps.

No IPFS content has been published, no provider account has been connected, no contract has been deployed and no public testnet launch is claimed by this document.
