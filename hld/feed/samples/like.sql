-- needs schema
CREATE FUNCTION likes_it(p bigint, u bigint) RETURNS bigint LANGUAGE sql AS $$
-- show
-- one like for each person, counted in one of 16 rows
WITH new AS (
  INSERT INTO likes (post_id, user_id) VALUES (p, u)
  ON CONFLICT DO NOTHING
  RETURNING post_id, user_id
)
INSERT INTO like_counts (post_id, part, n)
SELECT post_id, user_id % 16, 1 FROM new
ON CONFLICT (post_id, part)
DO UPDATE SET n = like_counts.n + 1
RETURNING n;
-- end
$$;
SELECT likes_it(900, u) FROM generate_series(1,100) u \g /dev/null
SELECT likes_it(900, 5) \g /dev/null
SELECT 'likes ' || sum(n) || ' in ' || count(*) || ' rows' FROM like_counts;
