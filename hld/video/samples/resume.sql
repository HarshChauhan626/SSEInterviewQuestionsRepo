-- needs schema
PREPARE beat(int, timestamptz) AS
-- show
-- keep the newest news, not the one that arrives last
INSERT INTO watched (person, video_id, at_sec, told_at)
VALUES (7, 'v_9', $1, $2)
ON CONFLICT (person, video_id) DO UPDATE
   SET at_sec = EXCLUDED.at_sec, told_at = EXCLUDED.told_at
 WHERE EXCLUDED.told_at > watched.told_at;
-- end
EXECUTE beat(1290, '2026-12-29 20:00'); EXECUTE beat(300, '2026-12-29 21:00'); EXECUTE beat(1500, '2026-12-29 20:10');
SELECT 'continue at ' || at_sec FROM watched;
