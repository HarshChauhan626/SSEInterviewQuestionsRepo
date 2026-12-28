R() { redis-cli -p 6399 "$@"; }; SET() { R SET "$@"; }
# show
# remember each click number for one hour
SET click:c_81f3 1 NX EX 3600    # OK   → count it
SET click:c_81f3 1 NX EX 3600    # empty → seen before
# end
