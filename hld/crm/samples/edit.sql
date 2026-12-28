CREATE TEMP TABLE deals (tenant_id BIGINT, id BIGINT, stage TEXT, amount INT, version INT);
INSERT INTO deals VALUES (1, 42, 'open', 5, 6);
-- show
-- Meera: If-Match: "6"
UPDATE deals
   SET stage = 'won', version = version + 1
 WHERE tenant_id = 1 AND id = 42
   AND version = 6;        -- one row changed

-- Ravi, a moment later: If-Match: "6"
UPDATE deals
   SET amount = 6, version = version + 1
 WHERE tenant_id = 1 AND id = 42
   AND version = 6;
-- no row changed: answer 412
-- end
SELECT stage, amount, version FROM deals;
