-- needs schema
INSERT INTO runs (id, tenant, agent, goal, max_spent) VALUES ('r_5',1,'a','x',5000);
PREPARE take(text) AS
-- show
-- borrow a run for one minute. Longer? Ask again in time.
UPDATE runs SET state = 'running', owner = $1,
       owned_till = now() + interval '60 seconds'
 WHERE id = (SELECT id FROM runs
              WHERE state = 'ready'
                 OR (state = 'running' AND owned_till < now())
              ORDER BY id LIMIT 1
              FOR UPDATE SKIP LOCKED)
RETURNING id;

PREPARE note(text, int) AS          -- (worker, line)
-- write into the diary, only if the run is still mine
INSERT INTO events (run_id, no, kind, body)
SELECT id, $2, 'tool_result', '{"ok": true}'
  FROM runs
 WHERE id = 'r_5' AND owner = $1 AND owned_till > now()
ON CONFLICT DO NOTHING
RETURNING no;          -- nothing? Stop at once: somebody else has it
-- end
SELECT 'A:'; EXECUTE take('A'); EXECUTE note('A', 1); UPDATE runs SET owned_till = now() - interval '1 second'; SELECT 'B:'; EXECUTE take('B'); EXECUTE note('B', 2); SELECT 'A again:'; EXECUTE note('A', 3);
