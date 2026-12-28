-- needs schema
-- show
CREATE TABLE field_defs (
  tenant_id BIGINT, object TEXT, key TEXT,
  label TEXT, type TEXT,      -- text, number, date
  required BOOLEAN DEFAULT FALSE,
  PRIMARY KEY (tenant_id, object, key)
);

-- company 1 sells cars and adds a field
INSERT INTO field_defs VALUES
  (1, 'contact', 'car_model', 'Car model', 'text');

-- they search by it every day: index one field
CREATE INDEX car_idx ON contacts
  ((custom->>'car_model')) WHERE tenant_id = 1;

SELECT name FROM contacts
 WHERE tenant_id = 1
   AND custom->>'car_model' = 'Nexon';
-- end
INSERT INTO contacts(tenant_id,id,owner_id,name,custom) SELECT 1,g,1,'n'||g,jsonb_build_object('car_model','m'||g) FROM generate_series(1,20000) g;
INSERT INTO contacts VALUES (1,99999,1,'Asha',null,'{"car_model":"Nexon"}');
ANALYZE contacts;
EXPLAIN SELECT name FROM contacts WHERE tenant_id = 1 AND custom->>'car_model' = 'Nexon';
