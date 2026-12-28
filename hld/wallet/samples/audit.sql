-- needs schema
INSERT INTO accounts VALUES ('a', 100), ('b', 50); INSERT INTO payments(key,state) VALUES ('k1','success'),('k2','success');
INSERT INTO entries VALUES (1,'a',100),(1,'b',-100),(2,'b',50),(2,'a',-50);
-- show
-- every night: does each payment add up to zero?
SELECT payment_id, sum(paise)
  FROM entries
 GROUP BY payment_id
HAVING sum(paise) <> 0;

-- and is each balance the sum of its entries?
SELECT a.id, a.balance, coalesce(sum(e.paise), 0)
  FROM accounts a
  LEFT JOIN entries e ON e.account_id = a.id
 GROUP BY a.id, a.balance
HAVING a.balance <> coalesce(sum(e.paise), 0);
-- end
