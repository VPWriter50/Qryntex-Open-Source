PRAGMA foreign_keys = ON;

-- Persistent wallet-linked user profiles. A profile is keyed by the normalized
-- wallet address; signing in again retrieves the same record across browsers.
CREATE TABLE IF NOT EXISTS wallet_profiles (
  wallet_address TEXT PRIMARY KEY,
  username TEXT NOT NULL DEFAULT '',
  display_name TEXT NOT NULL DEFAULT '',
  region_code TEXT NOT NULL DEFAULT 'IND',
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  FOREIGN KEY (wallet_address) REFERENCES wallet_auth_sessions(wallet_address)
);
CREATE UNIQUE INDEX IF NOT EXISTS idx_wallet_profiles_username
  ON wallet_profiles(lower(username)) WHERE username <> '';
