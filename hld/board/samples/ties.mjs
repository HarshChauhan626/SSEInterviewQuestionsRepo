// show
// more points first. Same points: who joined earlier
const HOUR_MS = 3_600_000;

function sortKey(points, joinedAt, startsAt) {
  const early = Math.min(Math.max(startsAt - joinedAt, 0),
                         1000 * HOUR_MS - 1);
  return points * 1000 * HOUR_MS + early;
}
const pointsOf = key => Math.floor(key / (1000 * HOUR_MS));
// end
const T = Date.parse('2026-12-28T19:30+05:30'), a = sortKey(611, T - 5e6, T), b = sortKey(611, T - 4e6, T), c = sortKey(612, T, T);
console.log(a > b, c > a, pointsOf(a), 'largest safe points', Math.floor(Number.MAX_SAFE_INTEGER / (1000 * HOUR_MS)) - 1);
