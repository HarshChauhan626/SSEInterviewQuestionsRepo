# how many positions a second does one Redis take?
redis-benchmark -p 6399 -n 300000 -r 100000 -c 50 -q GEOADD north 77.0266 28.4595 rider:__rand_int__ | tr '\r' '\n' | tail -1
redis-cli -p 6399 geoadd north 77.1 28.5 x >/dev/null; echo "100000 riders use $(redis-cli -p 6399 memory usage north samples 0) bytes"
