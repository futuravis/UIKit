CREATE TABLE themes (
  id         INTEGER PRIMARY KEY,
  name       TEXT    NOT NULL UNIQUE,
  is_default INTEGER NOT NULL DEFAULT 0 CHECK (is_default IN (0, 1)),
  created_at TEXT    NOT NULL DEFAULT (datetime('now'))
);

-- At most one default theme.
CREATE UNIQUE INDEX one_default_theme ON themes (is_default) WHERE is_default = 1;

CREATE TABLE tokens (
  id         INTEGER PRIMARY KEY,
  theme_id   INTEGER NOT NULL REFERENCES themes (id) ON DELETE CASCADE,
  category   TEXT    NOT NULL CHECK (category IN ('color', 'spacing', 'radius', 'fontSize')),
  name       TEXT    NOT NULL,
  value      TEXT    NOT NULL,
  updated_at TEXT    NOT NULL DEFAULT (datetime('now')),
  UNIQUE (theme_id, category, name)
);

CREATE TABLE components (
  id          INTEGER PRIMARY KEY,
  name        TEXT NOT NULL UNIQUE,
  description TEXT NOT NULL,
  status      TEXT NOT NULL CHECK (status IN ('stable', 'beta', 'deprecated'))
);
