-- show
CREATE TABLE runs (
  id        text PRIMARY KEY,
  tenant    bigint NOT NULL,
  agent     text NOT NULL,           -- with its version
  goal      text NOT NULL,
  state     text NOT NULL DEFAULT 'ready' CHECK (state IN
    ('ready','running','waiting','done','failed','stopped')),
  owner     text,                    -- which worker
  owned_till timestamptz,
  spent     bigint NOT NULL DEFAULT 0,   -- paise
  max_spent bigint NOT NULL
);

CREATE TABLE events (                -- the diary. Only added to
  run_id  text REFERENCES runs,
  no      int,
  kind    text NOT NULL,             -- model_said, tool_result ..
  body    jsonb NOT NULL,
  PRIMARY KEY (run_id, no)           -- each number only once
);

CREATE TABLE approvals (
  id       text PRIMARY KEY,
  run_id   text NOT NULL REFERENCES runs,
  action   jsonb NOT NULL,           -- exactly what will be done
  hash     text NOT NULL,
  answer   text,                     -- empty = still open
  by_user  bigint,
  ends_at  timestamptz NOT NULL
);
-- end
