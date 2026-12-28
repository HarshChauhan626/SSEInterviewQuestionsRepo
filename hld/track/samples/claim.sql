-- needs schema
INSERT INTO riders(id,zone) VALUES (3,'north'); INSERT INTO deliveries(order_id,zone) VALUES (7,'north'),(8,'north');
-- show
-- reserve this rider for 30 seconds
UPDATE riders
   SET state = 'asked', order_id = 7,
       ask_until = now() + interval '30 seconds'
 WHERE id = 3
   AND (state = 'free'
        OR (state = 'asked' AND ask_until < now()))
RETURNING id;
   -- no row: another zone was faster, take the next one

-- the rider says yes
UPDATE riders SET state = 'busy', ask_until = NULL
 WHERE id = 3 AND state = 'asked'
   AND order_id = 7 AND ask_until > now()
RETURNING id;
-- end
UPDATE riders SET state='asked', order_id=8 WHERE id=3 AND (state='free' OR (state='asked' AND ask_until<now())) RETURNING 'WRONG';
SELECT 'rider '||id||' '||state||' order '||order_id FROM riders;
