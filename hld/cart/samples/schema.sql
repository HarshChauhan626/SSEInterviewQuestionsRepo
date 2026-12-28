-- show
CREATE TABLE coupons (
  code       TEXT PRIMARY KEY,
  rule       JSONB NOT NULL,     -- when does it fit?
  effect     JSONB NOT NULL,     -- what does it do?
  starts_at  TIMESTAMPTZ NOT NULL,
  ends_at    TIMESTAMPTZ NOT NULL,
  uses_left  INT    NOT NULL CHECK (uses_left >= 0),
  money_left BIGINT NOT NULL CHECK (money_left >= 0)
);

CREATE TABLE coupon_uses (
  code     TEXT   NOT NULL REFERENCES coupons,
  user_id  BIGINT NOT NULL,
  order_id BIGINT NOT NULL,
  off      BIGINT NOT NULL,      -- paise
  state    TEXT   NOT NULL,      -- held, used, back
  until    TIMESTAMPTZ
);
CREATE UNIQUE INDEX once_each
  ON coupon_uses (code, user_id)
  WHERE state IN ('held', 'used');
-- end
