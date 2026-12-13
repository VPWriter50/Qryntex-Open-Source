PRAGMA foreign_keys = ON;

-- One-time Base Sepolia wallet sign-in challenges. The original message is
-- retained briefly so the server verifies the exact bytes the wallet signed.
CREATE TABLE IF NOT EXISTS wallet_auth_nonces (
  id TEXT PRIMARY KEY,
  wallet_address TEXT NOT NULL,
  nonce_hash TEXT NOT NULL UNIQUE,
  message_text TEXT NOT NULL,
  origin TEXT NOT NULL,
  chain_id INTEGER NOT NULL CHECK (chain_id = 84532),
  issued_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  created_at TEXT NOT NULL,
  consumed_at TEXT,
  attempts INTEGER NOT NULL DEFAULT 0 CHECK (attempts >= 0 AND attempts <= 5)
);
CREATE INDEX IF NOT EXISTS idx_wallet_auth_nonces_address_created
  ON wallet_auth_nonces(wallet_address, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_wallet_auth_nonces_expiry
  ON wallet_auth_nonces(expires_at);

-- Opaque bearer sessions are stored only as SHA-256 hashes. The raw session
-- token is returned once and held in browser memory, never localStorage.
CREATE TABLE IF NOT EXISTS wallet_auth_sessions (
  id TEXT PRIMARY KEY,
  wallet_address TEXT NOT NULL,
  token_hash TEXT NOT NULL UNIQUE,
  origin TEXT NOT NULL,
  chain_id INTEGER NOT NULL CHECK (chain_id = 84532),
  created_at TEXT NOT NULL,
  expires_at TEXT NOT NULL,
  last_seen_at TEXT NOT NULL,
  revoked_at TEXT
);
CREATE INDEX IF NOT EXISTS idx_wallet_auth_sessions_token
  ON wallet_auth_sessions(token_hash, expires_at, revoked_at);
CREATE INDEX IF NOT EXISTS idx_wallet_auth_sessions_wallet
  ON wallet_auth_sessions(wallet_address, created_at DESC);
