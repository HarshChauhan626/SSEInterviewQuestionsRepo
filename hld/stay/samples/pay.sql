-- needs schema
INSERT INTO room_nights SELECT 3, d, 2, 2 FROM generate_series('2027-01-10'::date, '2027-01-12', '1 day') d;
INSERT INTO bookings VALUES ('b_5','k1',7,3,'2027-01-10','2027-01-13','held',now()+interval '1 minute',1), ('b_6','k2',7,3,'2027-01-10','2027-01-13','held',now()-interval '1 minute',1);
-- show
-- the guest presses "pay": from now on the clock is stopped
UPDATE bookings SET state = 'paying'
 WHERE id = 'b_5' AND state = 'held' AND pay_before > now();
-- 1 row: start the saga. 0 rows: the hold has ended.

-- a job, every few seconds: only 'held', never 'paying'
WITH old AS (
  UPDATE bookings SET state = 'expired'
   WHERE state = 'held' AND pay_before < now()
  RETURNING room_id, check_in, check_out
), n AS (
  SELECT r.room_id, r.night, count(*) AS rooms
    FROM room_nights r JOIN old o ON r.room_id = o.room_id
     AND r.night >= o.check_in AND r.night < o.check_out
   GROUP BY 1, 2
)
UPDATE room_nights r SET held = held - n.rooms
  FROM n WHERE r.room_id = n.room_id AND r.night = n.night;
-- end
SELECT string_agg(id||':'||state, ' ' ORDER BY id) FROM bookings; SELECT 'held '||string_agg(held::text, ' ' ORDER BY night) FROM room_nights;
