# Qryntex wallet profiles and administrator access

## Wallet profile sign-in

- Wallet sign-in is Base Sepolia-only (chain ID 84532).
- The Worker issues a short-lived, origin-bound, one-time nonce. The wallet signs a login message; the Worker recovers the signer and issues an opaque 12-hour session.
- The browser stores the opaque session token in sessionStorage, not localStorage. It is cleared when the browser session ends or the user logs out/changes account.
- The first successful sign-in creates a profile with a unique username and home region. The Worker stores the profile keyed by the wallet address. Reconnecting the same wallet restores that profile.
- Profiles are server-persisted after migration 0006 is applied. The existing campaign points are still browser-local demo state and are not yet synced across devices or validated from server activity.

## Administrator access

- The owner wallet is configured in the Worker server variable `ADMIN_WALLET_ADDRESSES`. The Qryntex owner wallet supplied by the project owner is included in the branch's Wrangler configuration.
- The admin page is moved to the bottom of the navigation and hidden unless the signed-in wallet passes `GET /v1/admin/me`.
- The Worker verifies the session and checks the server-side allowlist on every `/v1/admin/*` request.
- Only the owner wallet can grant or revoke delegated administrator wallets through `/v1/admin/wallets`.
- Delegated wallets are stored in D1 table `admin_wallet_allowlist`. The owner address is not removable through the delegated access manager.
- Admin page access is still a UI gate around the existing local demo-control center. Any future production-impacting controls must call the protected Worker API; local browser state is not an authorization boundary for external systems.

## Required release setup

1. Verify the existing Worker D1 database identity and backup before any migration.
2. Apply `worker/migrations/0006_wallet_profiles_and_admin_allowlist.sql` only after reviewing migration history and obtaining explicit deployment approval.
3. Deploy the Worker with `ADMIN_WALLET_ADDRESSES` set to the owner address. Never place private keys in Wrangler variables.
4. Set `VITE_QRYNTEX_API_URL` in the Cloudflare Pages preview environment to the deployed Worker base URL, then rebuild the preview.
5. Test owner login, non-owner denial, delegated admin grant/revoke, profile restore after reconnect, account switching, and expired sessions.
6. Do not deploy to production until preview QA passes.

## Region selectors

The remittance form now has separate From Region and To Region selectors. Current route pricing and simulated execution are supported only for the existing inbound corridors to India. Other region pairs can be selected but are clearly marked unsupported and cannot be sent until real corridor configuration, pricing and partner support are added.
