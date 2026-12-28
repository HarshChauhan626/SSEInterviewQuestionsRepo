# 300 people at once want 20 phones, in Redis and in Postgres. Some press twice.
redis-cli -p 6399 set left 20 >/dev/null
for i in $(seq 1 300); do redis-cli -p 6399 --eval take.lua left buyers taken , $((i % 250)) h$i & done > /tmp/pg_out.txt; wait
echo "redis: $(sort /tmp/pg_out.txt | uniq -c | tr '\n' ' ') left $(redis-cli -p 6399 get left)"
R="redis-cli -p 6399"; $R flushall >/dev/null; $R set left 1 >/dev/null; T() { $R --eval take.lua left buyers taken , $1 $2; }; B() { $R --eval give_back.lua left buyers , $1 $2; }
echo "retry: $(T 7 h1) / again $(T 7 h1) / second wish $(T 7 h2) / other $(T 8 h3) / back $(B 7 h1) / back twice $(B 7 h1) / tries again $(T 7 h4) / late job for old hold $(B 7 h1) / left $($R get left)"
$R flushall >/dev/null; $R set mumbai 1 >/dev/null; $R set pune 2 >/dev/null; C() { $R --eval cities.lua buyers mumbai pune delhi , $1; }; echo "cities: $(C asha) $(C ravi) $(C ravi) $(C tara) $(C john)"
P="psql -h 127.0.0.1 -p 5499 -U postgres -q -At -d t"; psql -h 127.0.0.1 -p 5499 -U postgres -q -c 'drop database if exists t' -c 'create database t' 2>/dev/null; $P -f schema.sql; $P -c 'insert into sale_items values (1,20)'
$P -c "create function take(u bigint) returns void language plpgsql as \$\$ begin update sale_items set held = held + 1 where id = 1 and held + sold < total; if not found then return; end if; insert into holds(id,item_id,user_id,pay_before) values (gen_random_uuid()::text,1,u,now()+interval '10 minutes'); exception when unique_violation then null; end \$\$"
printf '\\set u random(1, 250)\nSELECT take(:u);\n' > /tmp/take.sql
/usr/lib/postgresql/16/bin/pgbench -n -h 127.0.0.1 -p 5499 -U postgres -c 20 -j 2 -t 50 -f /tmp/take.sql t >/tmp/pgb.txt 2>&1; grep tps /tmp/pgb.txt
$P -c "select 'postgres: held '||held||', holds '||(select count(*) from holds)||', people '||(select count(distinct user_id) from holds) from sale_items"
