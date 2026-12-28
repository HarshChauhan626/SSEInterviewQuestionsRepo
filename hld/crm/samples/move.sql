CREATE TEMP TABLE changes (id BIGINT);
-- show
CREATE TABLE homes (
  tenant_id BIGINT PRIMARY KEY,
  db        TEXT NOT NULL DEFAULT 'shared',
  state     TEXT NOT NULL DEFAULT 'normal'
);

UPDATE homes SET state = 'copying'
 WHERE tenant_id = 7;
-- … copy, then follow the changes …
UPDATE homes SET state = 'locked'
 WHERE tenant_id = 7;
-- … last changes, compare …
UPDATE homes SET db = 'db_7', state = 'normal'
 WHERE tenant_id = 7;
-- end
