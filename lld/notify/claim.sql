-- Take up to 10 jobs that are due. Many workers run
-- this at once: SKIP LOCKED jumps over rows that
-- another worker is taking right now.
WITH mine AS MATERIALIZED (
    SELECT id
    FROM   jobs
    WHERE  status = 'queued' AND due <= now()
    ORDER  BY urgent DESC, due
    LIMIT  10
    FOR    UPDATE SKIP LOCKED
)
UPDATE jobs
SET    tries = tries + 1,
       -- If this worker dies, the job is due again.
       due   = now() + interval '1 minute'
FROM   mine
WHERE  jobs.id = mine.id
RETURNING jobs.id, channel, address, text, tries;
