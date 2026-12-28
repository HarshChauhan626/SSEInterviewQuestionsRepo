-- needs schema
INSERT INTO coupons VALUES ('DIWALI','{}','{}',now()-interval '1 day',now()+interval '1 day',2,1000000);
-- show
BEGIN;
UPDATE coupons
   SET uses_left  = uses_left - 1,
       money_left = money_left - 10000
 WHERE code = 'DIWALI'
   AND now() BETWEEN starts_at AND ends_at
   AND uses_left > 0 AND money_left >= 10000;
       -- 0 rows: used up, roll back

INSERT INTO coupon_uses
VALUES ('DIWALI', 5, 71, 10000, 'held',
        now() + interval '15 minutes');
       -- second time for this user: refused
COMMIT;
-- end
SELECT uses_left, money_left, (SELECT count(*) FROM coupon_uses) FROM coupons;
