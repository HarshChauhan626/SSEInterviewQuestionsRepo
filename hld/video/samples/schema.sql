-- show
CREATE TABLE videos (
  id       text PRIMARY KEY,
  owner    bigint NOT NULL,
  title    text NOT NULL,
  state    text NOT NULL DEFAULT 'preparing'
           CHECK (state IN ('preparing', 'ready', 'broken', 'gone')),
  seconds  int,
  plan     text NOT NULL DEFAULT 'free',   -- who may watch
  regions  text[]                          -- empty = everywhere
);

CREATE TABLE jobs (                 -- one piece in one quality
  video_id  text REFERENCES videos,
  piece     int,
  quality   int,                    -- 240, 480, 720, 1080
  state     text NOT NULL DEFAULT 'open',
  taken_till timestamptz,
  tries     int NOT NULL DEFAULT 0,
  PRIMARY KEY (video_id, piece, quality)
);

CREATE TABLE screens (              -- who is watching right now
  account  bigint,
  device   text,
  seen_at  timestamptz NOT NULL,
  PRIMARY KEY (account, device)
);

CREATE TABLE watched (              -- where did I stop?
  person   bigint,
  video_id text,
  at_sec   int NOT NULL,
  told_at  timestamptz NOT NULL,    -- time on the device
  PRIMARY KEY (person, video_id)
);
-- end
