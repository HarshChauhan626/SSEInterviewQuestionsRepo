-- show
CREATE TABLE flags (
  name    TEXT PRIMARY KEY,
  owner   TEXT  NOT NULL,     -- which team
  body    JSONB NOT NULL,     -- on, rules, otherwise
  version BIGINT NOT NULL,
  remove_after DATE NOT NULL  -- flags must die
);

-- every change, for ever
CREATE TABLE flag_changes (
  version BIGSERIAL PRIMARY KEY,
  flag    TEXT NOT NULL,
  body    JSONB NOT NULL,
  who     TEXT NOT NULL,
  why     TEXT NOT NULL,
  at      TIMESTAMPTZ NOT NULL DEFAULT now()
);
-- end
