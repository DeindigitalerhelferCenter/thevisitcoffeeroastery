-- The Visit Coffee Roastery – Admin-CMS
CREATE TABLE IF NOT EXISTS settings (
  key TEXT PRIMARY KEY,
  value TEXT NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS media (
  id TEXT PRIMARY KEY,
  r2_key TEXT NOT NULL,
  kind TEXT NOT NULL,          -- image | video | file
  name TEXT,
  mime TEXT,
  size INTEGER,
  cat TEXT DEFAULT 'upload',
  created_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS posts (
  id TEXT PRIMARY KEY,
  title TEXT NOT NULL,
  body TEXT,
  image TEXT,                  -- URL (/media/... oder /assets/...)
  video TEXT,                  -- URL: /media/..., YouTube, Instagram, TikTok
  link_url TEXT,
  link_label TEXT,
  event_date TEXT,             -- frei, z.B. "Fr, 11.12.2026 · 20:00"
  active INTEGER DEFAULT 1,
  pinned INTEGER DEFAULT 0,
  sort INTEGER DEFAULT 0,
  show_from TEXT,              -- YYYY-MM-DD (optional)
  show_until TEXT,             -- YYYY-MM-DD (optional)
  created_at INTEGER NOT NULL,
  updated_at INTEGER NOT NULL
);

CREATE TABLE IF NOT EXISTS messages (
  id TEXT PRIMARY KEY,
  kind TEXT NOT NULL,          -- contact | order | newsletter | reservation
  name TEXT,
  email TEXT,
  phone TEXT,
  subject TEXT,
  body TEXT,
  meta TEXT,
  ip TEXT,
  is_read INTEGER DEFAULT 0,
  created_at INTEGER NOT NULL
);
CREATE INDEX IF NOT EXISTS idx_messages_created ON messages(created_at);

CREATE TABLE IF NOT EXISTS backups (
  id TEXT PRIMARY KEY,
  label TEXT,
  data TEXT NOT NULL,
  created_at INTEGER NOT NULL
);
