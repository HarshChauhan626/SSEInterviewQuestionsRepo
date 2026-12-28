-- show
-- calculated when a kitchen changes its area, not in the search
CREATE TABLE serves (
  cell       text,               -- a small square of the map
  kitchen_id bigint,
  ride_min   int NOT NULL,       -- usual minutes to this cell
  PRIMARY KEY (cell, kitchen_id)
);
-- end
