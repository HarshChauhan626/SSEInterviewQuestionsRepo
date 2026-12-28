-- needs schema
INSERT INTO sale_items VALUES (1, 2);
INSERT INTO holds(id,item_id,user_id,pay_before) VALUES ('h_1',1,50,now()-interval '1 second'); UPDATE sale_items SET held=1;
-- show
-- take one: count and hold in one transaction
BEGIN;
UPDATE sale_items SET held = held + 1
 WHERE id = 1 AND held + sold < total;
      -- 0 rows changed: sold out, roll back
INSERT INTO holds (id, item_id, user_id, pay_before)
VALUES ('h_7', 1, 77, now() + interval '10 minutes');
COMMIT;

-- every few seconds: give back what nobody paid
WITH gone AS (
  UPDATE holds SET state = 'expired'
   WHERE state = 'held' AND pay_before < now()
  RETURNING item_id
)
UPDATE sale_items i SET held = held - g.n
  FROM (SELECT item_id, count(*) AS n
          FROM gone GROUP BY item_id) g
 WHERE i.id = g.item_id;
-- end
SELECT 'held '||held||' sold '||sold||' total '||total FROM sale_items;
