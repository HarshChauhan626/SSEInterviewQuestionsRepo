-- needs schema
-- show
-- every person stores the way from the top
CREATE TABLE people (
  tenant_id BIGINT, id BIGINT, name TEXT,
  path TEXT,                  -- '/1/2/5/'
  PRIMARY KEY (tenant_id, id)
);
CREATE INDEX ON people
  (tenant_id, path text_pattern_ops);

-- what may person 2 (north) see?
SELECT c.name
  FROM contacts c
  JOIN people p ON p.tenant_id = c.tenant_id
               AND p.id = c.owner_id
 WHERE c.tenant_id = 1
   AND p.path LIKE '/1/2/%';
-- end
INSERT INTO people VALUES (1,1,'head','/1/'),(1,2,'north','/1/2/'),(1,3,'south','/1/3/'),(1,5,'meera','/1/2/5/'),(1,6,'ravi','/1/3/6/');
INSERT INTO contacts(tenant_id,id,owner_id,name) VALUES (1,1,5,'deal of meera'),(1,2,6,'deal of ravi'),(1,3,2,'deal of north');
SELECT string_agg(c.name, ', ' ORDER BY c.id) FROM contacts c JOIN people p ON p.tenant_id=c.tenant_id AND p.id=c.owner_id WHERE c.tenant_id=1 AND p.path LIKE '/1/2/%';
