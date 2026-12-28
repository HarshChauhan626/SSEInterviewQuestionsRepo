# HyperLogLog: one million different people, how wrong and how big?
python3 - <<'P'
import socket
s=socket.create_connection(('127.0.0.1',6399)); f=s.makefile('rb')
def cmd(*a):
    s.sendall(b'*%d\r\n'%len(a)+b''.join(b'$%d\r\n%s\r\n'%(len(x),x) for x in [str(i).encode() for i in a]))
    r=f.readline(); 
    if r[:1]==b'$': n=int(r[1:]); return f.read(n+2)[:-2]
    return r[1:-2]
for i in range(0,1000000,1000): cmd('PFADD','h',*[f'user{k}' for k in range(i,i+1000)])
n=int(cmd('PFCOUNT','h')); print('hyperloglog says',n,'error %.2f%%'%(abs(n-1e6)/1e4),'bytes',int(cmd('MEMORY','USAGE','h')))
P
