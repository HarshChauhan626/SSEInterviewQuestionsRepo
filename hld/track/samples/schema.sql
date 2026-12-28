-- show
CREATE TABLE riders (
  id        BIGINT PRIMARY KEY,
  zone      TEXT NOT NULL,
  state     TEXT NOT NULL DEFAULT 'free',
            -- off, free, asked, busy
  order_id  BIGINT,
  ask_until TIMESTAMPTZ
);

CREATE TABLE deliveries (
  order_id  BIGINT PRIMARY KEY,
  zone      TEXT NOT NULL,
  rider_id  BIGINT REFERENCES riders,
  ready_at  TIMESTAMPTZ,   -- what the kitchen expects
  state     TEXT NOT NULL DEFAULT 'searching'
);
-- positions are not here. The newest ones are in
-- Redis, all of them are in the event log.
-- end
