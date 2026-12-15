PRAGMA foreign_keys = ON;

-- Wallet-bound profile data is stored server-side so reconnecting the same
-- Base Sepolia wallet restores the same Qryntex username and home region.
CREATE TABLE IF NOT EXISTS wallet_profiles (
  wallet_address TEXT PRIMARY KEY,
  username TEXT NOT NULL UNIQUE COLLATE NOCASE,
  region TEXT NOT NULL DEFAULT 'IND',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_wallet_profiles_username ON wallet_profiles(username COLLATE NOCASE);

-- Delegated administrator wallets. The owner remains defined only by the
-- server-side ADMIN_WALLET_ADDRESSES setting and cannot be removed here.
CREATE TABLE IF NOT EXISTS admin_wallet_allowlist (
  wallet_address TEXT PRIMARY KEY,
  label TEXT NOT NULL DEFAULT '',
  granted_by TEXT NOT NULL,
  created_at TEXT NOT NULL,
  revoked_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_admin_wallet_allowlist_active
  ON admin_wallet_allowlist(revoked_at, wallet_address);
