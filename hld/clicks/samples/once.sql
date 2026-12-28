-- needs schema
INSERT INTO progress VALUES (3, 1000);
-- show
-- result and position in one transaction
BEGIN;
UPDATE progress SET next_offset = 1500
 WHERE partition_no = 3
   AND next_offset = 1000;
-- 0 rows? somebody else has done it: roll back

INSERT INTO clicks_minute AS m
VALUES (7, '2026-12-28 20:15+05:30', 'Pune', 120, 117)
ON CONFLICT (ad_id, minute, city) DO UPDATE
   SET clicks = m.clicks + excluded.clicks,
       valid  = m.valid  + excluded.valid;
COMMIT;
-- end
SELECT clicks, valid, (SELECT next_offset FROM progress) FROM clicks_minute;
