-- One row per seat and show. $1 hold, $2 show,
-- $3 the seats, for example '{C4,C5,C6}'.
BEGIN;

SELECT seat FROM show_seats
WHERE  show_id = $2 AND seat = ANY ($3)
ORDER  BY seat          -- always the same order
FOR    UPDATE;          -- lock these rows

UPDATE show_seats
SET    hold_id = $1,
       hold_until = now() + interval '5 minutes'
WHERE  show_id = $2 AND seat = ANY ($3)
AND    NOT booked
AND    (hold_until IS NULL OR hold_until <= now());

-- As many rows as seats? COMMIT. Fewer? ROLLBACK.
COMMIT;
