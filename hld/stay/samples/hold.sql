-- needs schema
INSERT INTO room_nights SELECT 3, d, 2 FROM generate_series('2027-01-10'::date, '2027-01-14', '1 day') d;
UPDATE room_nights SET sold = 2 WHERE night = '2027-01-13';
PREPARE lock_nights(bigint, date, date) AS
SELECT count(*) FROM (SELECT 1 FROM room_nights WHERE room_id=$1 AND night >= $2 AND night < $3 ORDER BY night FOR UPDATE) x;
BEGIN;
-- show
-- 1. lock the nights, always from the first to the last
SELECT night FROM room_nights
 WHERE room_id = 3
   AND night >= '2027-01-10' AND night < '2027-01-13'
 ORDER BY night
   FOR UPDATE;

-- 2. take one room in each night that still has one
UPDATE room_nights SET held = held + 1
 WHERE room_id = 3
   AND night >= '2027-01-10' AND night < '2027-01-13'
   AND held + sold < total;
-- 3 nights wanted, 3 rows changed? Go on. Else ROLLBACK.

INSERT INTO bookings VALUES ('b_5', '7f3a', 7, 3,
  '2027-01-10', '2027-01-13', 'held',
  now() + interval '10 minutes', 1290000);
-- end
COMMIT;
SELECT string_agg(held || '+' || sold, ' ' ORDER BY night) FROM room_nights;
