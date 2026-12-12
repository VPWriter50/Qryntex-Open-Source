PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS snapshots (
  id TEXT PRIMARY KEY,
  captured_at TEXT NOT NULL,
  created_at TEXT NOT NULL,
  entity_count INTEGER NOT NULL DEFAULT 0 CHECK (entity_count >= 0),
  evidence_count INTEGER NOT NULL DEFAULT 0 CHECK (evidence_count >= 0),
  claim_count INTEGER NOT NULL DEFAULT 0 CHECK (claim_count >= 0),
  relationship_count INTEGER NOT NULL DEFAULT 0 CHECK (relationship_count >= 0),
  source_status_json TEXT NOT NULL DEFAULT '{}'
);

CREATE INDEX IF NOT EXISTS idx_snapshots_created_at ON snapshots(created_at DESC);

CREATE TABLE IF NOT EXISTS entities (
  snapshot_id TEXT NOT NULL,
  canonical_id TEXT NOT NULL,
  kind TEXT NOT NULL,
  display_name TEXT NOT NULL,
  network_json TEXT,
  address TEXT,
  underlying_entity_id TEXT,
  PRIMARY KEY (snapshot_id, canonical_id),
  FOREIGN KEY (snapshot_id) REFERENCES snapshots(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_entities_snapshot_kind ON entities(snapshot_id, kind);
CREATE INDEX IF NOT EXISTS idx_entities_display_name ON entities(display_name);

CREATE TABLE IF NOT EXISTS evidence (
  snapshot_id TEXT NOT NULL,
  id TEXT NOT NULL,
  provider_id TEXT NOT NULL,
  provider_name TEXT NOT NULL,
  source_url TEXT NOT NULL,
  retrieved_at TEXT NOT NULL,
  provider_observed_at TEXT,
  network_json TEXT,
  status TEXT NOT NULL CHECK (status IN ('unverified','corroborated','conflicted','rejected')),
  confidence TEXT NOT NULL CHECK (confidence IN ('low','medium','high')),
  methodology TEXT,
  limitations_json TEXT NOT NULL DEFAULT '[]',
  PRIMARY KEY (snapshot_id, id),
  FOREIGN KEY (snapshot_id) REFERENCES snapshots(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_evidence_snapshot_provider ON evidence(snapshot_id, provider_id);

CREATE TABLE IF NOT EXISTS claims (
  snapshot_id TEXT NOT NULL,
  id TEXT NOT NULL,
  subject_entity_id TEXT NOT NULL,
  predicate TEXT NOT NULL,
  object_value_json TEXT,
  unit TEXT,
  currency TEXT,
  as_of TEXT NOT NULL,
  evidence_ids_json TEXT NOT NULL DEFAULT '[]',
  analysis_only INTEGER NOT NULL DEFAULT 0 CHECK (analysis_only IN (0,1)),
  PRIMARY KEY (snapshot_id, id),
  FOREIGN KEY (snapshot_id) REFERENCES snapshots(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_claims_snapshot_subject ON claims(snapshot_id, subject_entity_id);
CREATE INDEX IF NOT EXISTS idx_claims_snapshot_predicate ON claims(snapshot_id, predicate);

CREATE TABLE IF NOT EXISTS relationships (
  snapshot_id TEXT NOT NULL,
  id TEXT NOT NULL,
  from_entity_id TEXT NOT NULL,
  relation TEXT NOT NULL,
  to_entity_id TEXT NOT NULL,
  evidence_ids_json TEXT NOT NULL DEFAULT '[]',
  PRIMARY KEY (snapshot_id, id),
  FOREIGN KEY (snapshot_id) REFERENCES snapshots(id) ON DELETE CASCADE
);
CREATE INDEX IF NOT EXISTS idx_relationships_snapshot_from ON relationships(snapshot_id, from_entity_id);
CREATE INDEX IF NOT EXISTS idx_relationships_snapshot_to ON relationships(snapshot_id, to_entity_id);
