-- show
-- KEYS: left, buyers           ARGV: user, hold
-- only if this person still has exactly this hold
if redis.call('HGET', KEYS[2], ARGV[1]) == ARGV[2] then
  redis.call('HDEL', KEYS[2], ARGV[1])
  redis.call('INCR', KEYS[1])
  return 'BACK'
end
return 'NOTHING TO DO'
-- end
