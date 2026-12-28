-- needs schema
-- show
ALTER TABLE contacts ENABLE ROW LEVEL SECURITY;

CREATE POLICY own_company ON contacts
  USING (tenant_id =
    current_setting('app.tenant')::BIGINT);

-- the API does this for every request
BEGIN;
SET LOCAL app.tenant = '1';
SELECT name FROM contacts;   -- only company 1
COMMIT;
-- end
CREATE ROLE api_user LOGIN;
GRANT ALL ON contacts TO api_user;
INSERT INTO contacts(tenant_id,id,owner_id,name) VALUES (1,1,1,'Asha'),(1,2,1,'Ravi'),(2,1,1,'Kabir');
SET ROLE api_user;
BEGIN; SET LOCAL app.tenant='1'; SELECT 'company 1 sees '||count(*) FROM contacts; COMMIT;
BEGIN; SET LOCAL app.tenant='2'; SELECT 'company 2 sees '||count(*) FROM contacts; COMMIT;
DO $$ BEGIN INSERT INTO contacts(tenant_id,id,owner_id,name) VALUES (2,9,1,'x'); RAISE EXCEPTION 'bad'; EXCEPTION WHEN insufficient_privilege OR undefined_object OR invalid_text_representation THEN RAISE NOTICE 'write without tenant refused'; END $$;
RESET ROLE; DROP OWNED BY api_user; DROP ROLE api_user;
