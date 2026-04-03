-- attacks captured from honeypots
CREATE TABLE IF NOT EXISTS attacks (
  id TEXT PRIMARY KEY,
  hid TEXT,
  ip TEXT,
  user_agent TEXT,
  keystrokes TEXT,
  submitted_creds TEXT,
  fingerprint TEXT,
  ts INTEGER
);

-- aliases for ICDC
CREATE TABLE IF NOT EXISTS aliases (
  id TEXT PRIMARY KEY,
  alias_email TEXT,
  real_email TEXT,
  created_at INTEGER,
  ttl_days INTEGER,
  destroyed INTEGER DEFAULT 0
);

-- sinkhole captures
CREATE TABLE IF NOT EXISTS sink_requests (
  id TEXT PRIMARY KEY,
  path TEXT,
  ip TEXT,
  headers TEXT,
  body TEXT,
  ts INTEGER
);

-- human validation queue (HAPF)
CREATE TABLE IF NOT EXISTS human_tasks (
  id TEXT PRIMARY KEY,
  type TEXT,
  payload TEXT,
  status TEXT,
  created_at INTEGER,
  resolved_at INTEGER
);

-- transactions scored by TTSL
CREATE TABLE IF NOT EXISTS transactions (
  id TEXT PRIMARY KEY,
  payload TEXT,
  score INTEGER,
  action TEXT,
  ts INTEGER
);

-- decoys / synthetic personas
CREATE TABLE IF NOT EXISTS decoys (
  id TEXT PRIMARY KEY,
  persona TEXT,
  email TEXT,
  created_at INTEGER,
  interactions INTEGER DEFAULT 0
);

-- honeytokens (simple list)
CREATE TABLE IF NOT EXISTS honeytokens (
  id TEXT PRIMARY KEY,
  token TEXT,
  created_at INTEGER,
  used INTEGER DEFAULT 0
);
