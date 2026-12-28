-- show
-- KEYS: left, buyers, taken    ARGV: user, hold
local mine = redis.call('HGET', KEYS[2], ARGV[1])
if mine == ARGV[2] then
  return 'YOURS'             -- same request, sent again
elseif mine then
  return 'ONE PER PERSON'
end
local left = redis.call('GET', KEYS[1])
if not left or tonumber(left) <= 0 then
  return 'SOLD OUT'
end
redis.call('DECR', KEYS[1])
redis.call('HSET', KEYS[2], ARGV[1], ARGV[2])
redis.call('XADD', KEYS[3], '*',
  'user', ARGV[1], 'hold', ARGV[2])
return 'YOURS'
-- end
