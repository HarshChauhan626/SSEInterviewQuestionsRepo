-- needs schema
INSERT INTO follows SELECT 7, a FROM generate_series(1,5) a;
INSERT INTO posts SELECT i, 1 + i % 5, 'post ' || i FROM generate_series(1,100000) i; ANALYZE;
PREPARE page(bigint, bigint) AS
-- show
-- the next 20 after the last post that I have seen
SELECT p.id, p.author
  FROM posts p
  JOIN follows f ON f.author = p.author AND f.follower = $1
 WHERE p.id < $2          -- the last id of the page before
   AND NOT p.deleted
 ORDER BY p.id DESC
 LIMIT 20;
-- end
CREATE TEMP TABLE one AS SELECT p.id FROM posts p ORDER BY id DESC LIMIT 20;
INSERT INTO posts SELECT i, 1, 'new' FROM generate_series(100001,100003) i;
SELECT 'offset shows again: ' || count(*) FROM (SELECT id FROM posts ORDER BY id DESC OFFSET 20 LIMIT 20) x JOIN one USING (id);
SELECT 'cursor shows again: ' || count(*) FROM (SELECT id FROM posts WHERE id < (SELECT min(id) FROM one) ORDER BY id DESC LIMIT 20) x JOIN one USING (id);
