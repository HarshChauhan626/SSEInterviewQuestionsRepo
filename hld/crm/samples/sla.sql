-- needs schema
CREATE FUNCTION add_work_minutes(t TIMESTAMPTZ, m INT) RETURNS TIMESTAMPTZ LANGUAGE sql IMMUTABLE AS 'SELECT t + m * interval ''1 minute''';
INSERT INTO contacts(tenant_id,id,owner_id,name) VALUES (1,1,1,'Asha');
INSERT INTO tickets(tenant_id,id,contact_id,minutes_left,due_at) VALUES (1,7,1,90,now()-interval '1 minute'),(1,8,1,90,now()+interval '1 hour');
-- show
CREATE INDEX due_soon ON tickets (due_at)
  WHERE due_at IS NOT NULL AND NOT escalated;

-- we asked the customer: stop the clock
UPDATE tickets
   SET state = 'waiting', due_at = NULL,
       minutes_left = 90
 WHERE tenant_id = 1 AND id = 8;

-- the customer answered: run again
UPDATE tickets
   SET state = 'open',
       due_at = add_work_minutes(now(), minutes_left)
 WHERE tenant_id = 1 AND id = 8;

-- every minute: who is late?
UPDATE tickets SET escalated = TRUE
 WHERE due_at < now() AND NOT escalated
RETURNING tenant_id, id;
-- end
