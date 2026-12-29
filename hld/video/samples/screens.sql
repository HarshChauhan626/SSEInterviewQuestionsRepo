-- needs schema
CREATE FUNCTION play(a bigint, d text) RETURNS text LANGUAGE plpgsql AS $$ BEGIN
PERFORM pg_advisory_xact_lock(a);
INSERT INTO screens SELECT a, d, now() WHERE (SELECT count(*) FROM screens WHERE account = a AND device <> d AND seen_at > now() - interval '90 seconds') < 2 ON CONFLICT (account, device) DO UPDATE SET seen_at = now();
IF FOUND THEN RETURN d || ' plays'; END IF; RETURN d || ' must wait'; END $$;
-- show
-- one account, two screens. One try after the other:
BEGIN;
SELECT pg_advisory_xact_lock(81);       -- the account

INSERT INTO screens (account, device, seen_at)
SELECT 81, 'tv_1', now()
 WHERE (SELECT count(*) FROM screens
         WHERE account = 81 AND device <> 'tv_1'
           AND seen_at > now() - interval '90 seconds') < 2
ON CONFLICT (account, device)
DO UPDATE SET seen_at = now();          -- 0 rows: too many
COMMIT;
-- end
SELECT play(81,'phone'); SELECT play(81,'tablet'); UPDATE screens SET seen_at = now() - interval '2 minutes' WHERE device = 'tv_1'; SELECT play(81,'tablet');
