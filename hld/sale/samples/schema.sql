-- show
CREATE TABLE sale_items (
  id    BIGINT PRIMARY KEY,
  total INT NOT NULL,
  held  INT NOT NULL DEFAULT 0,
  sold  INT NOT NULL DEFAULT 0,
  CHECK (held >= 0 AND held + sold <= total)
);

CREATE TABLE holds (
  id         TEXT PRIMARY KEY,   -- same as in Redis
  item_id    BIGINT NOT NULL REFERENCES sale_items,
  user_id    BIGINT NOT NULL,
  state      TEXT NOT NULL DEFAULT 'held',
                       -- held, sold, expired
  pay_before TIMESTAMPTZ NOT NULL
);
-- one phone for each person
CREATE UNIQUE INDEX one_each
  ON holds (item_id, user_id)
  WHERE state IN ('held', 'sold');
CREATE INDEX late ON holds (pay_before)
  WHERE state = 'held';
-- end
