-- needs schema
CREATE TABLE jobs (id BIGSERIAL PRIMARY KEY, tenant_id BIGINT, state TEXT DEFAULT 'ready', last_run TIMESTAMPTZ);
CREATE TABLE turns (tenant_id BIGINT PRIMARY KEY, last_turn TIMESTAMPTZ DEFAULT '-infinity');
INSERT INTO turns(tenant_id) VALUES (1),(2);
INSERT INTO jobs(tenant_id) SELECT 2 FROM generate_series(1,10);
INSERT INTO jobs(tenant_id) VALUES (1);
-- show
-- whose turn? the company that waited longest
WITH turn AS (
  SELECT tenant_id FROM turns t
   WHERE EXISTS (SELECT 1 FROM jobs j
                  WHERE j.tenant_id = t.tenant_id
                    AND j.state = 'ready')
   ORDER BY last_turn, tenant_id LIMIT 1
   FOR UPDATE SKIP LOCKED
), used AS (
  UPDATE turns SET last_turn = clock_timestamp()
   WHERE tenant_id IN (SELECT tenant_id FROM turn)
)
UPDATE jobs SET state = 'running'
 WHERE id = (SELECT id FROM jobs
              WHERE state = 'ready' AND tenant_id =
                    (SELECT tenant_id FROM turn)
              ORDER BY id LIMIT 1
              FOR UPDATE SKIP LOCKED)
RETURNING tenant_id, id;
-- end
WITH turn AS (SELECT tenant_id FROM turns t WHERE EXISTS (SELECT 1 FROM jobs j WHERE j.tenant_id=t.tenant_id AND j.state='ready') ORDER BY last_turn, tenant_id LIMIT 1 FOR UPDATE SKIP LOCKED), used AS (UPDATE turns SET last_turn=clock_timestamp() WHERE tenant_id IN (SELECT tenant_id FROM turn)) UPDATE jobs SET state='running' WHERE id=(SELECT id FROM jobs WHERE state='ready' AND tenant_id=(SELECT tenant_id FROM turn) ORDER BY id LIMIT 1 FOR UPDATE SKIP LOCKED) RETURNING tenant_id, id;
