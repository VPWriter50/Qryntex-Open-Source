# Qryntex Privacy Policy

**Last updated:** 13 December 2026  
**Status:** Early-build policy. This document describes the current application architecture and known integrations; it is not a claim that every planned backend feature is live.

## 1. Who operates Qryntex

Qryntex is an early-stage Web3 intelligence and workflow project. Contact: [qryntexbusiness@gmail.com](mailto:qryntexbusiness@gmail.com). The public application is hosted through GitHub Pages. This policy should be reviewed by qualified privacy counsel before a commercial or regulated launch.

## 2. Information that may be processed

Depending on which feature you use:

- **Basic site and hosting requests:** GitHub Pages and its infrastructure may process technical request data such as IP address, browser, device, timestamps and security logs under the host's own policies.
- **Public market and blockchain lookups:** the browser requests information from third-party data providers and public RPC/explorer services. If you query a wallet or contract, the provider may receive the queried public address, IP address, request metadata and timestamp.
- **Wallet connection:** Qryntex can read a public wallet address and public chain data after you connect a compatible wallet. The wallet extension/provider handles connection permissions and transaction confirmations. Qryntex does not request seed phrases or private keys.
- **Public email accounts:** public email sign-up, sign-in and password reset are paused. Firebase Authentication remains in the existing owner/admin console access design; it is not offered as public account creation.
- **Browser watchlist:** the current watchlist feature stores selected asset identifiers and thresholds in browser localStorage on your device. Clearing browser/site data may remove this information. It is not currently a cloud-synced account feature.
- **Public submissions:** when the editorial directory backend is activated, a submission may include category, title, summary, source URL and an optional contact email. Submissions enter a moderation queue and are not automatically published.
- **Administrator activity:** when the Cloudflare Worker and D1 backend are activated, administrator actions may record the Firebase UID, action, resource, metadata and timestamp in an audit log.
- **Company profile:** administrator-edited company contact and social links may be stored in D1 and displayed publicly.

## 3. Third-party services

The application may communicate with CoinGecko, DefiLlama, DexScreener, Blockscout, Base public RPC/explorer endpoints, Firebase Authentication, GitHub Pages and (once activated) Cloudflare Workers/D1. The exact provider can vary by feature and availability. These providers have independent privacy policies, retention practices, availability and terms. Qryntex does not control their processing.

## 4. Purposes

Information is used to display requested market and blockchain data, connect wallet context, operate the existing owner/admin access design, receive and moderate editorial submissions when the backend is activated, operate administrative controls, protect the service, troubleshoot errors and maintain the product.

## 5. Storage and retention

- Watchlist entries are stored locally in your browser until removed or browser data is cleared.
- Any owner/admin Firebase account records are managed by Firebase according to its retention and deletion processes. Public email account creation is paused.
- If activated, public submissions, published content, company settings and admin audit events are stored in Cloudflare D1. Retention and deletion controls will be documented as the backend matures.
- Public blockchain transactions and wallet addresses are recorded on public networks and may be indexed permanently by third parties. Qryntex cannot erase blockchain records.
- Hosting and third-party providers may retain technical logs under their own policies.

## 6. Sharing and public information

Qryntex does not sell personal information. Data is shared with the service providers necessary to deliver a feature, where required by law, to protect the service, or when you choose to submit information for editorial review. Published directory entries and company contact details are public. Do not include private or confidential information in a public submission.

## 7. Security

We use managed authentication, verified-email checks and server-side administrator allowlisting in the intended admin architecture. These controls are still an early implementation and have not been represented as independently audited. No internet service can guarantee absolute security. Do not share passwords, recovery phrases, private keys or authentication tokens with the team.

## 8. Your choices and requests

You can disconnect or revoke wallet permissions through your wallet provider, clear local browser storage to remove local workspace data, stop using the application, and contact Qryntex for privacy requests. Public wallet connection is not yet server-verified login. For a privacy or deletion request concerning Qryntex-held contact/submission data, email [qryntexbusiness@gmail.com](mailto:qryntexbusiness@gmail.com) with enough detail to identify the request, but do not send passwords, tokens or private keys. Some records may need to be retained for security, legal or audit purposes. Third-party and public blockchain records are outside Qryntex's control.

## 9. Children and sensitive information

Qryntex is not designed for children. Do not submit government identifiers, financial account credentials, health information, special-category personal data or other sensitive personal information.

## 10. International processing and changes

Hosting and service providers may process information in countries other than your own. This policy may change as features and providers change. The date above indicates the latest published revision. Material changes should be reflected here.

## 11. Contact

Privacy requests and questions: [qryntexbusiness@gmail.com](mailto:qryntexbusiness@gmail.com).

**Important:** This is an operational draft for an early product, not legal advice or a substitute for jurisdiction-specific privacy review (including applicable Indian data-protection requirements and any laws applicable to users in other regions).
