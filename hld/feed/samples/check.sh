# 40 people like the same post at once: with one counter row, and with 16
P="psql -h 127.0.0.1 -p 5499 -U postgres -q -At -d t"; psql -h 127.0.0.1 -p 5499 -U postgres -q -c 'drop database if exists t' -c 'create database t' 2>/dev/null; $P -f schema.sql
$P -c "insert into like_counts select 1,0,0; insert into like_counts select 2,g,0 from generate_series(0,15) g"
echo "update like_counts set n=n+1 where post_id=1 and part=0;" > /tmp/a.pgb; printf '\\set r random(0,15)\nupdate like_counts set n=n+1 where post_id=2 and part=:r;\n' > /tmp/b.pgb
for f in a b; do $(ls /usr/lib/postgresql/*/bin/pgbench | tail -1) -h 127.0.0.1 -p 5499 -U postgres -n -c 40 -j 4 -T 4 -f /tmp/$f.pgb t 2>/dev/null | grep tps | sed "s/^/$f /"; done
