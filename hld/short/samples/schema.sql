-- show
CREATE TABLE links (
  code       text PRIMARY KEY,        -- 'k3Qz8Pa' or an own name
  url        text NOT NULL,
  url_hash   bytea NOT NULL,          -- short, so the index stays small
  owner_id   bigint NOT NULL,
  own_name   boolean NOT NULL DEFAULT false,
  state      text NOT NULL DEFAULT 'live'
             CHECK (state IN ('live', 'blocked')),
  ends_at    timestamptz,             -- empty = no end
  created_at timestamptz NOT NULL DEFAULT now()
);
-- one made-up code per person and page
CREATE UNIQUE INDEX ON links (owner_id, url_hash) WHERE NOT own_name;

CREATE TABLE number_blocks (          -- a single row
  id      int PRIMARY KEY CHECK (id = 1),
  next_no bigint NOT NULL
);

CREATE TABLE clicks_per_minute (
  code   text,
  minute timestamptz,
  batch  text,                        -- which helper, which bundle
  n      int NOT NULL,
  PRIMARY KEY (code, minute, batch)   -- a bundle counts once
);
-- end
