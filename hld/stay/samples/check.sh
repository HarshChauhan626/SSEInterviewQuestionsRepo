# 60 guests at once want 2 to 4 nights in a small hotel with 10 rooms, in different orders of arrival
P="psql -h 127.0.0.1 -p 5499 -U postgres -q -At -d t"; psql -h 127.0.0.1 -p 5499 -U postgres -q -c 'drop database if exists t' -c 'create database t' 2>/dev/null; $P -f schema.sql
$P -c "insert into room_nights select 3, d, 10 from generate_series('2027-01-01'::date,'2027-01-06','1 day') d"
cat > /tmp/fn.sql <<'S'
create function hold(k text, r bigint, a date, b date) returns text language plpgsql as $$ declare n int; begin
 perform 1 from room_nights where room_id=r and night>=a and night<b order by night for update;
 update room_nights set held=held+1 where room_id=r and night>=a and night<b and held+sold<total; get diagnostics n = row_count;
 if n <> b-a then raise exception 'sold_out'; end if;
 insert into bookings values (k,k,1,r,a,b,'held',now()+interval '10 minutes',1); return 'held'; end $$;
S
$P -f /tmp/fn.sql
for i in $(seq 60); do s=$((i%3+1)); e=$((s+2+i%3)); $P -c "select hold('b$i',3,'2027-01-0$s','2027-01-0$e')" 2>&1 | grep -oE 'held|sold_out|deadlock' & done | sort | uniq -c | tr '\n' ' '; wait
$P -c "select 'most rooms held in a night: '||max(held)||', rows agree with bookings: '||bool_and(held=(select count(*) from bookings b where r.night>=b.check_in and r.night<b.check_out)) from room_nights r"
