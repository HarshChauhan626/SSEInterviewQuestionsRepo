for c in ZADD ZREVRANGE ZREVRANK ZCOUNT ZSCORE; do eval "$c() { redis-cli -p 6399 $c \"\$@\"; }"; done
# show
ZADD m_9 912 asha 870 ravi 655 meera 611 kabir

ZREVRANGE m_9 0 9 WITHSCORES     # the top ten
ZREVRANK  m_9 meera              # 2 → place 3
ZREVRANGE m_9 1 3 WITHSCORES     # around her
ZCOUNT    m_9 "(655" +inf          # 2 have more points
# end
