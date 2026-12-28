-- show
CREATE TABLE stock (
  store_id   INT,
  product_id INT,
  on_shelf   INT NOT NULL CHECK (on_shelf >= 0),
  reserved   INT NOT NULL DEFAULT 0,
  shelf      TEXT NOT NULL,        -- 'B-04'
  PRIMARY KEY (store_id, product_id),
  CHECK (reserved BETWEEN 0 AND on_shelf)
);

-- every change of the shelf, with its reason
CREATE TABLE stock_moves (
  id         BIGSERIAL PRIMARY KEY,
  store_id   INT, product_id INT,
  change     INT  NOT NULL,        -- +24, -1
  reason     TEXT NOT NULL,
             -- delivery, sold, broken, counted
  ref        TEXT,                 -- order or truck
  at         TIMESTAMPTZ DEFAULT now(),
  UNIQUE (reason, ref, product_id)
);
-- end
