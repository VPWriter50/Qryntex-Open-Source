ALTER TABLE evidence
  ADD COLUMN network_scope TEXT NOT NULL DEFAULT 'unknown'
  CHECK (network_scope IN ('global', 'multi-chain-mainnet', 'base-mainnet', 'base-sepolia', 'unknown'));
