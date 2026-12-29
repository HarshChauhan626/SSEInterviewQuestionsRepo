-- show
CREATE TABLE posts (
  id       bigint PRIMARY KEY,      -- grows with time
  author   bigint NOT NULL,
  body     text NOT NULL,
  photo    text,                    -- only the address
  deleted  boolean NOT NULL DEFAULT false
);
CREATE INDEX ON posts (author, id DESC);

CREATE TABLE follows (
  follower bigint,
  author   bigint,
  PRIMARY KEY (follower, author)    -- whom do I follow?
);
CREATE INDEX ON follows (author, follower);  -- who follows me?

CREATE TABLE likes (
  post_id  bigint,
  user_id  bigint,
  PRIMARY KEY (post_id, user_id)    -- one like per person
);

CREATE TABLE like_counts (
  post_id  bigint,
  part     int,                     -- 0 to 15
  n        bigint NOT NULL,
  PRIMARY KEY (post_id, part)
);
-- the finished lists are in Redis: feed:u_7 -> post ids
-- end
