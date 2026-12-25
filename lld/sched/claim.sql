-- A machine asks for one job that is due. It gets the
-- job for one minute only. The token grows each time.
WITH mine AS MATERIALIZED (
    SELECT id
    FROM   jobs
    WHERE  next_run <= now()
    AND    (lease_until IS NULL OR lease_until < now())
    ORDER  BY next_run
    LIMIT  1
    FOR    UPDATE SKIP LOCKED
)
UPDATE jobs
SET    lease_until = now() + interval '1 minute',
       token       = token + 1
FROM   mine
WHERE  jobs.id = mine.id
RETURNING jobs.id, token, next_run;
