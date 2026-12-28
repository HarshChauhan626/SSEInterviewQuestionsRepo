-- needs schema
INSERT INTO room_nights VALUES (3,'2027-01-10',2,1,0);
INSERT INTO bookings VALUES ('b_5','k1',7,3,'2027-01-10','2027-01-11','paying',now(),1);
-- show
-- the change and the message: both are written, or none
BEGIN;
UPDATE bookings SET state = 'booked'
 WHERE id = 'b_5' AND state = 'paying';
UPDATE room_nights SET held = held - 1, sold = sold + 1
 WHERE room_id = 3 AND night >= '2027-01-10'
   AND night < '2027-01-11';
INSERT INTO outbox (topic, body)
VALUES ('booked', '{"booking": "b_5"}');
COMMIT;

-- a helper sends what is left. Two helpers never take the same.
BEGIN;
SELECT id, topic, body FROM outbox WHERE NOT sent
 ORDER BY id LIMIT 100 FOR UPDATE SKIP LOCKED;
-- send them to the log, and only then:
UPDATE outbox SET sent = true WHERE id = ANY ('{1}');
COMMIT;
-- end
SELECT 'left '||count(*) FROM outbox WHERE NOT sent;
