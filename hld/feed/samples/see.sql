-- needs schema
CREATE TABLE blocks (who bigint, whom bigint, PRIMARY KEY (who, whom)); CREATE TABLE people (id bigint PRIMARY KEY, private boolean NOT NULL DEFAULT false);
INSERT INTO people VALUES (1,false),(2,true),(3,false),(4,true); INSERT INTO follows VALUES (7,1),(7,2),(7,3); INSERT INTO posts VALUES (11,1,'ok',null,false),(12,2,'private, I follow',null,false),(13,3,'blocked me',null,false),(14,4,'private, not followed',null,false),(15,1,'gone',null,true); INSERT INTO blocks VALUES (3,7);
PREPARE see(bigint, bigint[]) AS
-- show
-- $1 is me, $2 are the ids from my list
SELECT p.id, p.body
  FROM unnest($2) WITH ORDINALITY AS l(id, place)
  JOIN posts  p ON p.id = l.id AND NOT p.deleted
  JOIN people a ON a.id = p.author
 WHERE (NOT a.private OR EXISTS (
         SELECT 1 FROM follows
          WHERE follower = $1 AND author = a.id))
   AND NOT EXISTS (
         SELECT 1 FROM blocks
          WHERE (who, whom) IN (($1, a.id), (a.id, $1)))
 ORDER BY l.place;
-- end
EXECUTE see(7, '{15,14,13,12,11}');
