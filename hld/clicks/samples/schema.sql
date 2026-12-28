-- show
CREATE TABLE clicks_minute (
  ad_id   BIGINT      NOT NULL,
  minute  TIMESTAMPTZ NOT NULL,
  city    TEXT        NOT NULL,
  clicks  BIGINT      NOT NULL,
  valid   BIGINT      NOT NULL,   -- the ones we bill
  PRIMARY KEY (ad_id, minute, city)
);

-- which part of the log is already counted?
CREATE TABLE progress (
  partition_no INT PRIMARY KEY,
  next_offset  BIGINT NOT NULL
);
-- end
