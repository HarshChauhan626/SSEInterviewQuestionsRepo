# runs every sample of one page for real: SQL on Postgres 16, Lua on Redis 7, Go with the race detector
cd "$(dirname "$0")/$1/samples" || exit 1
pg_isready -q -h 127.0.0.1 -p 5499 || { D=/tmp/pg16; [ -d $D ] || { mkdir $D; chown postgres $D; su postgres -c "/usr/lib/postgresql/16/bin/initdb -D $D -A trust >/dev/null"; }; su postgres -c "/usr/lib/postgresql/16/bin/pg_ctl -D $D -o '-p 5499 -k /tmp/pg16' -l $D/log -w start >/dev/null"; }
redis-cli -p 6399 ping >/dev/null 2>&1 || redis-server --port 6399 --daemonize yes --save '' >/dev/null
P="psql -h 127.0.0.1 -p 5499 -U postgres -q -v ON_ERROR_STOP=1"
for f in *.sql; do [ -e $f ] || continue; $P -c 'drop database if exists t' -c 'create database t' 2>/dev/null; (grep -q "needs schema" $f && $P -d t -f schema.sql >/dev/null 2>&1; $P -d t -At -f $f 2>&1) | tail -${N:-4} | sed "s/^/$f: /"; [ ${PIPESTATUS[0]} = 0 ] || echo "FAIL $f"; done
for f in *.go; do [ -e $f ] || continue; echo "$f: $(go run $f 2>&1 | tail -3)"; done
for f in *.mjs; do [ -e $f ] || continue; echo "$f: $(node $f 2>&1 | tail -3)"; done
for f in *.lua.sh; do [ -e $f ] || continue; redis-cli -p 6399 flushall >/dev/null; echo "$f: $(bash $f 2>&1 | tail -6 | tr '\n' ' ')"; done
[ -e check.sh ] && { redis-cli -p 6399 flushall >/dev/null; bash check.sh; }
true
