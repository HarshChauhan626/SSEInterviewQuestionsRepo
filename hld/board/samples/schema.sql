-- show
CREATE TABLE teams (              -- fixed at the toss
  contest_id BIGINT, user_id BIGINT,
  players    INT[] NOT NULL,      -- 11 of them
  captain    INT   NOT NULL,      -- counts double
  joined_at  TIMESTAMPTZ NOT NULL,
  PRIMARY KEY (contest_id, user_id)
);

CREATE TABLE events (             -- each run, each wicket
  match_id   BIGINT, id TEXT,
  player_id  INT NOT NULL, points INT NOT NULL,
  PRIMARY KEY (match_id, id)      -- never twice
);

CREATE TABLE results (            -- when it is over
  contest_id BIGINT, user_id BIGINT,
  points     INT NOT NULL, place INT NOT NULL,
  prize      BIGINT NOT NULL DEFAULT 0,
  PRIMARY KEY (contest_id, user_id)
);
-- end
