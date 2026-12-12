PRAGMA foreign_keys = ON;

CREATE TABLE IF NOT EXISTS content_records (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL CHECK (category IN ('projects','fundraising','vcs','articles','airdrops','unlocks','grants','events','sources')),
  title TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  summary TEXT NOT NULL DEFAULT '',
  body_json TEXT NOT NULL DEFAULT '{}',
  source_url TEXT,
  status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft','published','archived')),
  created_at TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  updated_by TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_content_category_status ON content_records(category,status,updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_content_updated ON content_records(updated_at DESC);

CREATE TABLE IF NOT EXISTS public_submissions (
  id TEXT PRIMARY KEY,
  category TEXT NOT NULL CHECK (category IN ('projects','fundraising','vcs','articles','airdrops','unlocks','grants','events','sources')),
  title TEXT NOT NULL,
  payload_json TEXT NOT NULL,
  submitter_email TEXT,
  status TEXT NOT NULL DEFAULT 'pending' CHECK (status IN ('pending','approved','rejected')),
  created_at TEXT NOT NULL,
  reviewed_at TEXT,
  reviewed_by TEXT,
  review_note TEXT
);
CREATE INDEX IF NOT EXISTS idx_submissions_status_created ON public_submissions(status,created_at DESC);

CREATE TABLE IF NOT EXISTS site_settings (
  setting_key TEXT PRIMARY KEY,
  value_json TEXT NOT NULL,
  updated_at TEXT NOT NULL,
  updated_by TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS admin_audit_log (
  id TEXT PRIMARY KEY,
  actor_uid TEXT NOT NULL,
  action TEXT NOT NULL,
  resource_type TEXT NOT NULL,
  resource_id TEXT,
  details_json TEXT NOT NULL DEFAULT '{}',
  created_at TEXT NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_admin_audit_created ON admin_audit_log(created_at DESC);
