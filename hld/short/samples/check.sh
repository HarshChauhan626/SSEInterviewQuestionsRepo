# 40 at once ask for a block, 40 at once shorten the same page
P="psql -h 127.0.0.1 -p 5499 -U postgres -q -At -d t"; psql -h 127.0.0.1 -p 5499 -U postgres -q -c 'drop database if exists t' -c 'create database t' 2>/dev/null; $P -f schema.sql; $P -c 'insert into number_blocks values (1,1)'
for i in $(seq 40); do $P -c 'update number_blocks set next_no=next_no+1000 where id=1 returning next_no-1000' & done | sort -u | wc -l | sed 's/^/different blocks of 40: /'; wait
for i in $(seq 40); do $P -c "insert into links(code,url,url_hash,owner_id) values('c$i','https://a.in',sha256('https://a.in'::bytea),7) on conflict(owner_id,url_hash) where not own_name do update set owner_id=links.owner_id returning code" & done | sort | uniq -c | sed 's/^/same page, 40 times: /'; wait
