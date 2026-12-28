redis-cli -p 6399 del north >/dev/null
GEOADD() { redis-cli -p 6399 GEOADD "$@"; }; GEOSEARCH() { redis-cli -p 6399 GEOSEARCH "$@"; }
# show
# the newest position of each rider, one list per zone
GEOADD north 77.0266 28.4595 rider:3
GEOADD north 77.0410 28.4702 rider:4
GEOADD north 77.0259 28.4610 rider:5

# free riders within 2 km of the kitchen, nearest first
GEOSEARCH north FROMLONLAT 77.0255 28.4600 \
  BYRADIUS 2 km ASC COUNT 10 WITHDIST
# → rider:5  0.1180
#   rider:3  0.1208
#   rider:4  1.8932
# end
