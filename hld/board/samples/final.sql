-- needs schema
INSERT INTO teams SELECT 9, u, ARRAY[1,2,3,4,5,6,7,8,9,10,c], c, now() - (u || ' minutes')::interval FROM (VALUES (1,11),(2,12),(3,13),(4,12)) v(u,c);
INSERT INTO events VALUES (9,'e1',11,40),(9,'e2',12,41),(9,'e3',1,10),(9,'e4',11,-8),(9,'e5',13,45);
-- show
-- all points from all events, from the first ball
WITH p AS (
  SELECT player_id, sum(points) AS n
    FROM events WHERE match_id = 9
   GROUP BY player_id
), s AS (
  SELECT t.user_id, t.joined_at,
         coalesce(sum(p.n * CASE
           WHEN p.player_id = t.captain THEN 2
           ELSE 1 END), 0) AS points
    FROM teams t
    LEFT JOIN p ON p.player_id = ANY (t.players)
   WHERE t.contest_id = 9
   GROUP BY t.user_id, t.joined_at
)
INSERT INTO results
      (contest_id, user_id, points, place)
SELECT 9, user_id, points,
       rank() OVER (ORDER BY points DESC, joined_at)
  FROM s
ON CONFLICT DO NOTHING;   -- a second run changes nothing
-- end
INSERT INTO results (contest_id,user_id,points,place) VALUES (9,1,0,9) ON CONFLICT DO NOTHING;
SELECT string_agg(user_id||':'||points||' place '||place, ', ' ORDER BY place) FROM results;
