-- needs schema
INSERT INTO accounts VALUES ('w_asha', 40000), ('w_shop', 0);
-- show
BEGIN;
-- 1. the same key again? then stop here
INSERT INTO payments (key, state)
VALUES ('7f3a', 'success');

-- 2. lock both, always in the same order
SELECT id FROM accounts
 WHERE id IN ('w_asha', 'w_shop')
 ORDER BY id FOR UPDATE;

-- 3. two entries, together zero
INSERT INTO entries VALUES
  (currval('payments_id_seq'), 'w_asha', -25000),
  (currval('payments_id_seq'), 'w_shop',  25000);

-- 4. the balances follow. CHECK refuses less than 0
UPDATE accounts SET balance = balance - 25000
 WHERE id = 'w_asha';
UPDATE accounts SET balance = balance + 25000
 WHERE id = 'w_shop';
COMMIT;
-- end
SELECT string_agg(id||' '||balance, ', ' ORDER BY id) FROM accounts;
