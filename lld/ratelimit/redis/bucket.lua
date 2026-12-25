-- KEYS[1] user   ARGV: size, tokens per second
local size  = tonumber(ARGV[1])
local rate  = tonumber(ARGV[2])
local t     = redis.call('TIME')
local now   = t[1] + t[2] / 1000000
local b     = redis.call('HMGET', KEYS[1], 'n', 'at')
local n     = tonumber(b[1]) or size
local at    = tonumber(b[2]) or now

n = math.min(size, n + math.max(0, now - at) * rate)
local ok = 0
if n >= 1 then n = n - 1; ok = 1 end

redis.call('HSET', KEYS[1], 'n', tostring(n),
           'at', string.format('%.6f', now))
redis.call('EXPIRE', KEYS[1],
           math.ceil(size / rate) + 1)
return ok
