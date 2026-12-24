-- Stores quota counters only. Prompts and model responses are never written to D1.
CREATE TABLE IF NOT EXISTS ai_usage_limits (
  wallet_address TEXT NOT NULL,
  quota_date TEXT NOT NULL,
  request_count INTEGER NOT NULL DEFAULT 0 CHECK (request_count >= 0 AND request_count <= 20),
  last_request_at TEXT NOT NULL,
  PRIMARY KEY (wallet_address, quota_date)
);

CREATE INDEX IF NOT EXISTS idx_ai_usage_limits_quota_date
  ON ai_usage_limits (quota_date);
