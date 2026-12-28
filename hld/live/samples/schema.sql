-- show
CREATE TABLE matches (
  id        TEXT PRIMARY KEY,
  title     TEXT NOT NULL,
  starts_at TIMESTAMPTZ NOT NULL,
  state     TEXT NOT NULL DEFAULT 'planned'
                      -- planned, live, over
);
CREATE TABLE renditions (
  match_id TEXT REFERENCES matches,
  name     TEXT,      -- 1080p, 720p, 480p, 240p
  kbit     INT NOT NULL,
  PRIMARY KEY (match_id, name)
);
-- one row every 10 seconds, not one per viewer
CREATE TABLE watching (
  match_id TEXT, region TEXT, at TIMESTAMPTZ,
  viewers  INT NOT NULL,
  PRIMARY KEY (match_id, at, region)
);
-- end
