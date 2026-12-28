# 20 clients, coupon with 50 uses, 200 users who all try several times
P="psql -h 127.0.0.1 -p 5499 -U postgres -q -At"; $P -c 'drop database if exists t' -c 'create database t' 2>/dev/null; $P -d t -f schema.sql; $P -d t -c "insert into coupons values ('D','{}','{}',now()-interval '1 day',now()+interval '1 day',50,100000000)"
$P -d t -c "create function claim(u bigint) returns text language plpgsql as \$\$ begin update coupons set uses_left=uses_left-1, money_left=money_left-10000 where code='D' and uses_left>0 and money_left>=10000; if not found then return 'gone'; end if; insert into coupon_uses values ('D',u,1,10000,'held',now()); return 'ok'; exception when unique_violation then return 'twice'; end \$\$"
printf '\\set u random(1,200)\nSELECT claim(:u);\n' > /tmp/c.sql
/usr/lib/postgresql/16/bin/pgbench -n -h 127.0.0.1 -p 5499 -U postgres -c 20 -j 2 -t 40 -f /tmp/c.sql t 2>&1 | grep -E "failed"
$P -d t -c "select 'left '||uses_left||', money given '||100000000-money_left from coupons" -c "select 'uses '||count(*)||', users '||count(distinct user_id) from coupon_uses"
