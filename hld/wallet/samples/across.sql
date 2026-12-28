CREATE SCHEMA db1; CREATE SCHEMA db2;
CREATE TABLE db1.entries (payment_id INT, account_id TEXT, paise BIGINT);
CREATE TABLE db1.outbox (payment_id INT PRIMARY KEY, receiver TEXT, paise BIGINT, done BOOLEAN NOT NULL DEFAULT FALSE);
CREATE TABLE db2.entries (LIKE db1.entries);
CREATE TABLE db2.received (key TEXT PRIMARY KEY);
-- show
-- database 1: take it, and remember to send it
BEGIN;
INSERT INTO db1.entries VALUES
  (9, 'w_asha',     -25000),
  (9, 'on_the_way',  25000);
INSERT INTO db1.outbox VALUES (9, 'w_shop', 25000);
COMMIT;

-- database 2: add it, but only once
BEGIN;
INSERT INTO db2.received VALUES ('p_9');
  -- already there? stop, and answer “done”
INSERT INTO db2.entries VALUES
  (9, 'from_db1', -25000),
  (9, 'w_shop',    25000);
COMMIT;
-- end
DO $$ BEGIN INSERT INTO db2.received VALUES ('p_9'); INSERT INTO db2.entries VALUES (9,'from_db1',-25000),(9,'w_shop',25000); RAISE EXCEPTION 'booked twice'; EXCEPTION WHEN unique_violation THEN NULL; END $$;
SELECT 'on the way + from_db1 = ' || ((SELECT sum(paise) FROM db1.entries WHERE account_id='on_the_way') + (SELECT sum(paise) FROM db2.entries WHERE account_id='from_db1')) || ', shop ' || (SELECT sum(paise) FROM db2.entries WHERE account_id='w_shop') || ', each db ' || (SELECT sum(paise) FROM db1.entries) || ' ' || (SELECT sum(paise) FROM db2.entries);
