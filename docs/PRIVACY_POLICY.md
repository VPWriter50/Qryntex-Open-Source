# Qryntex Privacy Policy

**Last updated:** 13 December 2026  
**Status:** Early-build operational draft. Qualified privacy counsel must review this policy before commercial use.

## 1. Project and contact
Qryntex is an early-stage Web3 operating platform and research project. The public preview is hosted through GitHub Pages. Contact: [qryntexbusiness@gmail.com](mailto:qryntexbusiness@gmail.com). This policy describes the current preview and known integrations; roadmap features are not treated as active data processing.

## 2. Information processed
Depending on which features you use, the application and its independent providers may process:
- Technical request information such as IP address, browser/device details, timestamps and security logs under hosting/provider policies.
- Public wallet addresses and selected chain identifiers when you connect a wallet or request wallet-specific reads.
- Public RPC, explorer and blockchain queries, including token, contract, position-NFT and transaction lookups you initiate.
- Market, protocol, stablecoin, network and project lookup requests sent to third-party data providers.
- Information entered into browser-local workspaces, such as watchlists, opportunity records, research notes and learning-points ledger.
- Information voluntarily submitted for editorial review when a submission interface is available and backend services are active.
- If the owner-only admin backend is activated in future, wallet address, nonce/challenge metadata, signature-verification result, session hash and administrative actions required for authentication and audit logging.

Do not enter passwords, private keys, recovery phrases, exchange credentials, government identifiers or confidential information into Qryntex.

## 3. Wallet connection and on-chain reads
The browser wallet provider may expose the public address and selected network to the app. Wallet connection itself requests account access; it does not automatically sign a message or submit a transaction. Specific testnet workflows may request signatures or wallet-confirmed transactions after you initiate them. Qryntex does not request or store seed phrases or private keys and does not custody assets.

Wallet addresses, balances, transactions, token approvals and contract interactions are public blockchain information. RPC, explorer and indexer providers may receive the address and query metadata and may independently log those requests. Public blockchain records generally cannot be deleted by Qryntex.

## 4. Browser-local storage
Some preferences, watchlists, opportunity records, research snapshots and dashboard learning points may be stored in browser local storage on your device. These records are not currently synchronized to a cloud account. Anyone with access to the same browser profile/device may be able to view them. Clearing site data may remove them. Local points are self-attested and not server-verified.

## 5. Third-party services
The app may request data from public market APIs, protocol data sources, RPC endpoints, block explorers, wallet providers, GitHub Pages hosting and other linked providers. If the optional backend is activated, Cloudflare Workers and D1 will process the requests and records necessary for its functions. Each provider operates under its own terms, logs, retention and privacy practices. Provider availability and free-tier limits may change.

## 6. Backend, accounts and admin status
The Cloudflare Worker + D1 schema, migrations and wallet-authentication routes are prepared in the codebase, but the dedicated cloud resources are not provisioned/deployed and the public Pages API URL is not configured in this release. Therefore public cloud accounts, server-backed points, cross-device sync, persistent public submissions and owner/admin sessions are not currently active. The owner wallet allowlist in source code is not itself a live authentication service.

If the admin backend is activated, owner authentication is designed around an origin-bound, one-time Base Sepolia EIP-191 challenge, a server-verified wallet signature, a D1-backed revocable session and a server-side admin allowlist. The bearer session token is held in browser memory; only its SHA-256 hash is stored in D1. Authentication requires the wallet address, chain and origin checks. A wallet address alone is not sufficient for admin access.

## 7. Submissions and publication
Where a submission feature is available, submitted content may be reviewed, moderated, rejected or published with source attribution. Approval does not guarantee factual accuracy or endorsement. Do not submit confidential or sensitive personal information. Qryntex does not claim to sell personal information.

## 8. Security
Wallet connection is permission-based and user-controlled. No internet service can guarantee absolute security. The application has not undergone a complete independent security audit. Automated checks are not an audit. Do not share recovery phrases, private keys, passwords or authentication tokens. Use a trusted wallet and verify every signature/transaction prompt.

## 9. Your choices and requests
You can disconnect or revoke wallet permissions through your wallet provider, clear browser storage to remove local workspace data, stop using the preview and contact qryntexbusiness@gmail.com for privacy requests. Qryntex cannot erase public blockchain records or logs controlled by independent third-party providers. Some records may need to be retained where required by law or for security.

## 10. Children, sensitive data and international processing
Qryntex is not designed for children. Do not submit sensitive personal information. Hosting, RPC, wallet and data providers may process information in countries other than your own. Applicable privacy requirements vary by jurisdiction; qualified legal advice is required before commercial launch.

## 11. Changes
Material changes to data collection, account functionality, storage, authentication or providers should be reflected in an updated policy. Contact [qryntexbusiness@gmail.com](mailto:qryntexbusiness@gmail.com).
