-- needs schema
INSERT INTO sale_items VALUES (1, 2, 1, 0);
INSERT INTO holds(id,item_id,user_id,pay_before) VALUES ('h_7',1,50,now()+interval '1 minute');
-- show
-- the money has arrived
WITH paid AS (
  UPDATE holds SET state = 'sold'
   WHERE id = 'h_7' AND state = 'held'
  RETURNING item_id
)
UPDATE sale_items i
   SET held = held - 1, sold = sold + 1
  FROM paid WHERE i.id = paid.item_id;
-- 0 rows: the hold was gone. Try to take one again,
-- and if there is none, send the money back.
-- end
SELECT 'held '||held||' sold '||sold FROM sale_items;
