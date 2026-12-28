-- needs schema
INSERT INTO room_nights SELECT 3, d, 2, 0, 1 FROM generate_series('2027-01-10'::date, '2027-01-12', '1 day') d;
INSERT INTO bookings VALUES ('b_5','k1',7,3,'2027-01-10','2027-01-13','booked',now(),1290000);
CREATE FUNCTION cancel() RETURNS SETOF date LANGUAGE sql AS $$
-- show
WITH gone AS (
  UPDATE bookings SET state = 'cancelled'
   WHERE id = 'b_5' AND state = 'booked'   -- only once
  RETURNING id, room_id, check_in, check_out
), msg AS (
  INSERT INTO outbox (topic, body)
  SELECT 'refund', jsonb_build_object('booking', id) FROM gone
)
UPDATE room_nights r SET sold = sold - 1
  FROM gone g
 WHERE r.room_id = g.room_id
   AND r.night >= g.check_in AND r.night < g.check_out
RETURNING r.night;
-- end
$$;
SELECT 'first: '||count(*) FROM cancel(); SELECT 'second: '||count(*) FROM cancel(); SELECT 'refunds '||count(*) FROM outbox; SELECT 'sold '||string_agg(sold::text,' ') FROM room_nights;
