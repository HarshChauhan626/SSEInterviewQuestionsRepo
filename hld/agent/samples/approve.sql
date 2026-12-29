-- needs schema
INSERT INTO runs (id, tenant, agent, goal, state, max_spent) VALUES ('r_5',1,'a','x','waiting',5000); INSERT INTO approvals VALUES ('a_2','r_5','{"tool":"money.refund","paise":129900}','h_9c1',null,null,now()+interval '1 day');
CREATE FUNCTION say(a text, h text) RETURNS text LANGUAGE sql AS $$
-- show
-- one answer, in time, for exactly what the person has seen
WITH said AS (
  UPDATE approvals SET answer = a, by_user = 12
   WHERE id = 'a_2' AND answer IS NULL
     AND ends_at > now() AND hash = h
  RETURNING run_id
)
UPDATE runs SET state = 'ready'      -- wake it up
  FROM said WHERE runs.id = said.run_id AND runs.state = 'waiting'
RETURNING runs.id;
-- end
$$;
SELECT 'other text: ' || coalesce(say('yes','h_old'),'no'); SELECT 'yes: ' || coalesce(say('yes','h_9c1'),'no'); SELECT 'second answer: ' || coalesce(say('no','h_9c1'),'no'); SELECT answer FROM approvals;
