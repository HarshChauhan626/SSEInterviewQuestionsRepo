-- needs schema
INSERT INTO stock VALUES (12,5,10,0,'A-01'),(12,7,3,0,'B-02'),(12,9,1,1,'C-01');
-- show
-- one statement for the whole basket
WITH wanted(product_id, n) AS (
  VALUES (5, 2), (7, 1)
), locked AS (
  SELECT s.product_id, w.n,
         s.on_shelf - s.reserved >= w.n AS ok
    FROM stock s JOIN wanted w USING (product_id)
   WHERE s.store_id = 12
   ORDER BY s.product_id        -- always this order
     FOR UPDATE OF s
)
UPDATE stock s SET reserved = reserved + l.n
  FROM locked l
 WHERE s.store_id = 12
   AND s.product_id = l.product_id
   AND (SELECT count(*) = 2 AND bool_and(ok)
          FROM locked)          -- all or nothing
RETURNING s.product_id;
-- end
SELECT string_agg(product_id||':'||reserved, ' ' ORDER BY product_id) FROM stock;
WITH wanted(product_id, n) AS (VALUES (5, 2), (9, 1)), locked AS (SELECT s.product_id, w.n, s.on_shelf - s.reserved >= w.n AS ok FROM stock s JOIN wanted w USING (product_id) WHERE s.store_id = 12 ORDER BY s.product_id FOR UPDATE OF s) UPDATE stock s SET reserved = reserved + l.n FROM locked l WHERE s.store_id = 12 AND s.product_id = l.product_id AND (SELECT count(*) = 2 AND bool_and(ok) FROM locked) RETURNING 'WRONG';
SELECT 'after a basket with a missing item: '||string_agg(product_id||':'||reserved, ' ' ORDER BY product_id) FROM stock;
