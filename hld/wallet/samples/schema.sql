-- show
CREATE TABLE accounts (
  id      TEXT PRIMARY KEY,     -- w_asha, bank, fees
  balance BIGINT NOT NULL DEFAULT 0,       -- paise
  may_be_negative BOOLEAN NOT NULL DEFAULT FALSE,
  CHECK (balance >= 0 OR may_be_negative)
);

CREATE TABLE payments (
  id      BIGSERIAL PRIMARY KEY,
  key     TEXT NOT NULL UNIQUE,   -- from the app
  state   TEXT NOT NULL,
          -- pending, success, failed
  at      TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE entries (            -- only added to
  payment_id BIGINT NOT NULL REFERENCES payments,
  account_id TEXT   NOT NULL REFERENCES accounts,
  paise      BIGINT NOT NULL CHECK (paise <> 0)
);
-- end
