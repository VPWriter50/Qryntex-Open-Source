# Qryntex email authentication and security setup

**Status:** Initial client-side email identity interface implemented; provider configuration and server-side authorization are not yet activated.

## Zero-cost provider choice

Use **Firebase Authentication on the Spark (no-cost) plan**, with Email/Password enabled. Firebase lists most Authentication methods as no-cost on Spark; phone authentication is paid. Do not upgrade to Blaze or Firebase Authentication with Identity Platform for this project without explicit owner approval. Check current quotas before launch.

Official references:
- https://firebase.google.com/docs/auth/
- https://firebase.google.com/docs/auth/web/start
- https://firebase.google.com/docs/reference/rest/auth/
- https://firebase.google.com/docs/projects/billing/firebase-pricing-plans
- https://firebase.google.com/docs/auth/limits

## Owner setup steps

1. Create a dedicated Firebase project for Qryntex. Do not reuse the NEXORA Supabase project or any unrelated production identity project.
2. Keep the project on the Spark plan. Do not attach a billing account or upgrade plan.
3. Add a Web app in Firebase Project Settings.
4. In Authentication → Sign-in method, enable Email/Password. Do not enable phone/SMS authentication.
5. In Authentication → Settings, enable email enumeration protection if the project exposes that setting, set a suitable password policy, and review authorized domains. Add the actual GitHub Pages domain (vpwriter50.github.io) and local development domain as needed.
6. In Authentication email templates, configure a clear Qryntex sender/branding and verify the action links use the intended authorized domain.
7. Copy the Firebase Web API key into the GitHub repository Actions variable named VITE_FIREBASE_API_KEY. This is a public client identifier, not a server secret, but restrict the Google Cloud API key to the required Identity Toolkit API and approved website referrers where compatible with local development.
8. For local development, put the same public key in an ignored .env.local file as VITE_FIREBASE_API_KEY=... . Never commit .env.local.
9. Trigger the GitHub Pages deployment workflow and verify signup, verification email, sign-in, sign-out, and password reset on the deployed domain.

The browser key is intentionally compiled into the public frontend. Never put Firebase Admin SDK credentials, service-account JSON, private keys, refresh tokens, signing keys, or server secrets in Vite variables or frontend files.

## What the current implementation does

- Email/password account creation and sign-in through Firebase Identity Toolkit REST endpoints.
- Verification email request after signup and when an unverified account signs in.
- Password-reset email request with a generic success response to reduce account enumeration.
- A client-side password rule of at least 12 characters, with uppercase, lowercase and a number.
- Looks up the Firebase profile to display email-verification status.
- Keeps the returned session in component memory only; refreshing the page signs the user out.
- Does not store passwords, ID tokens or refresh tokens in localStorage, sessionStorage, cookies, D1, or Git.
- Does not collect wallet seed phrases or private keys.

## Important security boundary

**Email signup is not the same as application authorization.** The current app remains a public intelligence site. The initial account component does not yet protect user data or D1 records. A Worker identity probe at GET /v1/me now validates Firebase ID-token signatures and requires verified email, but no private data or user-scoped storage endpoint exists yet. Do not add private/user-specific data or sensitive API actions on the assumption that the frontend sign-in state is sufficient.

Before introducing authenticated backend features, extend and test the existing Worker verifier and implement all of the following:
1. The initial verifier now checks Firebase ID-token RS256 signatures using Google's Secure Token JWKS; validates issuer, audience (exact Firebase project ID), subject, expiration, issued-at time, authentication time, algorithm and verified email; and caches keys according to the provider's cache-control max-age. Extend tests for key rotation and failure/recovery cases before protected data is added.
2. Require a verified email claim (email_verified === true) for protected routes. Never trust a client-supplied user ID or email; derive the identity from the verified token's subject.
3. Authorize every object read/write against that authenticated UID. Deny by default. Use prepared D1 statements and explicit schemas.
4. Add server-side rate limits and abuse controls for signup-adjacent and sensitive endpoints. CORS is not authentication and is not an abuse-control boundary.
5. Add request size limits, strict content types, input validation, safe error messages, audit events that exclude credentials, and no-store responses for private data.
6. Keep privileged provider credentials in Worker secrets only. Do not implement server-side wallet signing or custodial asset operations.
7. Test expired, malformed, wrong-project, wrong-signature, unverified-email, replayed, and revoked/deleted-user scenarios. Document incident response and account deletion/data export before storing personal data.

## Security hardening checklist

- [ ] Firebase project created and verified to remain on Spark.
- [ ] Email/Password enabled; phone auth and paid Identity Platform upgrade remain off.
- [ ] Authorized domains and API-key referrer/API restrictions configured.
- [ ] Email verification and password reset tested on deployed domain.
- [ ] Firebase project ID is set in Worker vars and public API key is configured through repository variable; no service credentials committed.
- [ ] Security headers and Content Security Policy are reviewed against every required data/RPC provider before deployment.
- [x] Worker has a cryptographic Firebase ID-token verifier and a verified-email identity probe (/v1/me).\n- [ ] Worker validates key rotation, provider outage, and all invalid-token cases in deployed integration tests before private routes are added.
- [ ] UID-scoped authorization, rate limiting, abuse monitoring, and account lifecycle controls are tested.
- [ ] Independent security review completed before production user data or sensitive operations are enabled.

## No unsupported claims

This is a security-conscious initial integration, **not a security audit, penetration test, or guarantee of account safety**. MFA is not included in this first version. Do not describe Qryntex as audited, enterprise-secure, or fully protected until independent testing and the backend controls above are complete.
