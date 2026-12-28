-- needs schema
INSERT INTO stock VALUES (12,9,3,0,'C-01');
INSERT INTO stock_moves(store_id,product_id,change,reason,ref) VALUES (12,9,24,'delivery','t1'),(12,9,-21,'sold','many');
-- show
-- the picker says: the system shows 3, I see 1
BEGIN;
INSERT INTO stock_moves
       (store_id, product_id, change, reason, ref)
VALUES (12, 9, -2, 'counted', 'pick-o_7');

UPDATE stock
   SET on_shelf = on_shelf - 2,
       reserved = least(reserved, on_shelf - 2)
 WHERE store_id = 12 AND product_id = 9;
COMMIT;

-- which products are wrong again and again?
SELECT product_id, count(*), sum(change)
  FROM stock_moves
 WHERE store_id = 12 AND reason = 'counted'
   AND at > now() - interval '30 days'
 GROUP BY product_id ORDER BY 2 DESC LIMIT 20;
-- end
SELECT 'shelf '||on_shelf||', sum of moves '||(SELECT sum(change) FROM stock_moves WHERE product_id=9) FROM stock;
