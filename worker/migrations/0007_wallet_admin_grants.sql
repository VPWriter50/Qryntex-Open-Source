PRAGMA foreign_keys = ON;

-- Additional administrator wallets are granted and revoked only by the owner.
CREATE TABLE IF NOT EXISTS wallet_admin_grants (
  wallet_address TEXT PRIMARY KEY,
  granted_by TEXT NOT NULL,
  created_at TEXT NOT NULL,
  revoked_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_wallet_admin_grants_active
  ON wallet_admin_grants(revoked_at, created_at DESC);
