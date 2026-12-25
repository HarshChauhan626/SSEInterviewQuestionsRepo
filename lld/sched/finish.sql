-- $1 job, $2 token from the claim, $3 next time.
-- If another machine has taken over in the meantime,
-- the token is higher, and nothing is changed.
UPDATE jobs
SET    next_run    = $3,
       lease_until = NULL
WHERE  id = $1 AND token = $2;
