CREATE TABLE trips (id text PRIMARY KEY, state text NOT NULL, offer_paise bigint NOT NULL, planned_m int NOT NULL, driven_m int, fare_paise bigint, paid_key text UNIQUE);
INSERT INTO trips VALUES ('t_1','riding',18000,9000), ('t_2','riding',18000,9000), ('t_3','coming',18000,9000);
PREPARE finish(text, int) AS
-- show
-- the end of a trip: only from "riding", and only once
UPDATE trips
   SET state = 'ended',
       driven_m = $2,
       -- the price from the offer, unless the way was
       -- more than a fifth longer than planned
       fare_paise = CASE
         WHEN $2 <= planned_m * 1.2 THEN offer_paise
         ELSE round(offer_paise::numeric * $2 / planned_m)
       END,
       paid_key = 'trip:' || id     -- one payment per trip
 WHERE id = $1 AND state = 'riding'
RETURNING id, fare_paise;
-- end
EXECUTE finish('t_1', 9400); EXECUTE finish('t_1', 9400); EXECUTE finish('t_2', 13500); EXECUTE finish('t_3', 100); SELECT string_agg(id||':'||state,' ' ORDER BY id) FROM trips;
