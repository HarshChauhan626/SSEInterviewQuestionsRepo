-- needs schema
INSERT INTO videos VALUES ('v_9', 1, 'trip'); INSERT INTO jobs (video_id, piece, quality) SELECT 'v_9', p, q FROM generate_series(1,3) p, unnest('{240,1080}'::int[]) q;
CREATE FUNCTION take() RETURNS TABLE (p int, q int) LANGUAGE sql AS $$
-- show
-- a worker takes one piece. Two never take the same one.
UPDATE jobs SET state = 'taken', tries = tries + 1,
       taken_till = now() + interval '2 minutes'
 WHERE (video_id, piece, quality) = (
   SELECT video_id, piece, quality FROM jobs
    WHERE state = 'open'
       OR (state = 'taken' AND taken_till < now())  -- it died
    ORDER BY quality, piece          -- small ones first
    LIMIT 1 FOR UPDATE SKIP LOCKED)
RETURNING piece, quality;
-- end
$$;
CREATE FUNCTION done(p int, q int) RETURNS text LANGUAGE sql AS $$
UPDATE jobs SET state = 'done' WHERE video_id = 'v_9' AND piece = p AND quality = q;
SELECT 1::text $$;
SELECT * FROM take(); SELECT done(1,240);
UPDATE jobs SET state='done' WHERE piece < 3 OR quality = 240;
PREPARE ready AS UPDATE videos v SET state = 'ready' WHERE id = 'v_9' AND state = 'preparing' AND NOT EXISTS (SELECT 1 FROM jobs WHERE video_id = v.id AND state <> 'done') RETURNING 'ready';
SELECT 'open: ' || count(*) FROM jobs WHERE state <> 'done'; EXECUTE ready; UPDATE jobs SET state = 'done'; EXECUTE ready; EXECUTE ready;
