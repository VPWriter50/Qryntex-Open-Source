# Qryntex 2.0 — Admin Feature Control Matrix

**Status:** Implemented in source · Worker/D1 activation pending  
**Security model:** Owner-only wallet session · Base Sepolia authentication challenge · server-side allowlist · audit logged

## Purpose

The Admin Feature Control panel gives the project owner granular operational control over public module availability and status messaging. It is not a wallet, treasury, signing, contract or production permissions console.

## Control fields

Each feature record contains:
- feature_key: stable key for a product module or Business Infrastructure workspace.
- enabled: whether the module is available to users.
- mode: normal, limited, maintenance or hidden.
- message: optional public-facing operational notice, maximum 300 characters.
- updated_at and updated_by: audit context.

Hidden removes the module from public navigation. Maintenance and limited retain the module and show an operational notice. Disabling a module also hides its navigation entry. Home cannot be disabled.

## Product control groups

### Core experience
Home, Markets, Networks, Base ecosystem, Research, Evidence Graph and Data Quality.

### DeFi and on-chain
Swap & Liquidity, Settlement, DeFi, Approval Guard, Portfolio, On-chain Activity, Token Distribution, Base Sepolia Testnet Studio, Token & Contract Studio, Contract Verification and Developer Tools.

### Business Infrastructure
Parent module and individual controls:
- Work
- Trade & procurement
- Payments & settlement
- Treasury
- Trust & identity
- Credit Lab

A child workspace cannot be enabled while the parent Business Infrastructure module is disabled. Parent and child switches affect visibility, not the validity or legal status of local records.

### Research and opportunities
Projects, Capital & Investors, Opportunities, Directory, Stablecoins, RWA, Diligence, Security Centre, Developer Tools and Watchlist.

### Platform and identity
Wallet & Account, QRYN information, Use Cases, About, User Guide, FAQ and Regulatory Intelligence.

## API and persistence

Migration 0005_feature_controls.sql creates the feature_controls D1 table and seeds the default release posture.

- GET /v1/admin/feature-controls — authenticated owner read.
- PUT /v1/admin/feature-controls — authenticated owner update with key/mode/value validation and audit event.
- GET /v1/site/feature-controls — public read-only configuration used by the frontend to filter navigation and business workspace tabs.

Every update is written to D1 and recorded in admin_audit_log. The frontend uses safe built-in defaults when the API is not configured or unavailable.

## Hard safety boundaries

Feature controls do not and cannot authorize:
- Base Mainnet transaction writes.
- Cross-chain signing or bridge execution.
- Mainnet token issuance, minting, sale or liquidity provisioning.
- Custody, private-key access or account recovery.
- Real-money payment processing, remittance, regulated escrow or automatic settlement.
- Real lending, borrowing, credit decisions or yield.
- Paid APIs, RPC subscriptions, hosting or new external infrastructure.

These remain disabled by code-level boundaries and require separate product, security, legal, operational and explicit owner release approval. An admin toggle is not a security control or regulatory authorization.

## Current activation status

The feature-control UI, API routes, D1 migration and tests are committed on a draft branch. The dedicated Qryntex Cloudflare Worker/D1 resources are not provisioned or deployed. The owner login and persistent controls therefore remain unavailable until the activation runbook is completed. No cloud resource has been created and no remote migration has been applied by this code change.
