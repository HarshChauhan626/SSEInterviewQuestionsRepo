R() { redis-cli -p 6399 "$@"; }; SET() { r=$(R SET "$@"); echo "[${r}]"; }
# show
# remember the number, and where in the log it was
SET click:c_81f3 3:1041 NX GET EX 3600
# → empty     new: count it

SET click:c_81f3 3:1041 NX GET EX 3600
# → 3:1041    the same place in the log: we read it
#             again after a crash. Count it

SET click:c_81f3 3:1077 NX GET EX 3600
# → 3:1041    another place: sent twice. Skip it
# end
