# one million players: memory, speed of a place, and the same question in SQL
python3 - <<'P'
import socket,time,random
s=socket.create_connection(('127.0.0.1',6399)); f=s.makefile('rb')
def send(*a): s.sendall(b'*%d\r\n'%len(a)+b''.join(b'$%d\r\n%s\r\n'%(len(x),x) for x in [str(i).encode() for i in a]))
def rd(): return f.readline()
random.seed(1); N=1000000
for i in range(0,N,1000):
    a=[]
    for k in range(i,i+1000): a+= [random.randint(0,1200), f'u{k}']
    send('ZADD','big',*a); rd()
send('MEMORY','USAGE','big','SAMPLES','0'); print('memory MB', int(rd()[1:])/1e6)
t=time.time()
for i in range(5000): send('ZREVRANK','big',f'u{random.randrange(N)}'); rd()
print('ZREVRANK round trip us', round((time.time()-t)/5000*1e6))
P
redis-benchmark -p 6399 -n 200000 -r 1000000 -c 50 -q ZREVRANK big u__rand_int__ | tr '\r' '\n' | tail -1
P="psql -h 127.0.0.1 -p 5499 -U postgres -q -At"; $P -c 'drop database if exists t' -c 'create database t' 2>/dev/null; $P -d t -c "create table s as select g id,(random()*1200)::int p from generate_series(1,1000000) g" -c "create index on s(p)" -c "vacuum analyze s" -c "\timing on" -c "select count(*) from s where p > 600" -c "select count(*) from s where p > 600" | grep -v Timing | tail -2 | tr '\n' ' '
