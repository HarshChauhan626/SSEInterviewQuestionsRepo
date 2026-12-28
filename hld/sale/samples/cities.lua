-- show
-- KEYS: buyers, then the counters, nearest first
-- ARGV: user
if redis.call('HEXISTS', KEYS[1], ARGV[1]) == 1 then
  return 'ONE PER PERSON'
end
for i = 2, #KEYS do
  local left = redis.call('GET', KEYS[i])
  if left and tonumber(left) > 0 then
    redis.call('DECR', KEYS[i])
    redis.call('HSET', KEYS[1], ARGV[1], KEYS[i])
    return KEYS[i]          -- the hold remembers it
  end
end
return 'SOLD OUT'
-- end
