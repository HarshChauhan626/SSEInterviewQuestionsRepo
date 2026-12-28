// show
// all times in minutes from now
function arrival({ cooking, riderToKitchen, wait = 1,
                   ride, traffic }) {
  const pickup = Math.max(cooking, riderToKitchen) + wait;
  return pickup + ride * traffic;
}

// do not jump: 14 → 9 → 15 makes people angry
function shown(before, now) {
  if (before == null) return now;
  const diff = now - before;
  if (Math.abs(diff) < 2) return before;    // ignore
  if (diff > 0) return now;                 // later: say it
  return before - Math.min(2, -diff);       // earlier: slowly
}
// end
const a = arrival({ cooking: 8, riderToKitchen: 5, ride: 10, traffic: 1.2 });
console.log(a, shown(null, 21), shown(21, 20), shown(21, 27), shown(21, 12));
