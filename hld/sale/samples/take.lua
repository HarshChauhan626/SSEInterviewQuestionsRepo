-- show
-- KEYS: left, buyers, taken    ARGV: user
if redis.call('SISMEMBER', KEYS[2], ARGV[1]) == 1 then
  return 'ONE PER PERSON'
end
local left = redis.call('GET', KEYS[1])
if not left or tonumber(left) <= 0 then
  return 'SOLD OUT'
end
redis.call('DECR', KEYS[1])
redis.call('SADD', KEYS[2], ARGV[1])
redis.call('XADD', KEYS[3], '*', 'user', ARGV[1])
return 'YOURS'
-- end
