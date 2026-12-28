// show
const LADDER = [240, 480, 720, 1080];
const KBIT = { 240: 400, 480: 1200, 720: 2800, 1080: 5500 };

// speed: measured with the last pieces, in kbit/s
// buffer: seconds of video that are already loaded
function nextQuality(speed, buffer, now) {
  if (buffer < 4) return LADDER[0];  // nearly empty
  const safe = speed * 0.8;          // keep a reserve
  const best = LADDER.filter(q => KBIT[q] <= safe).pop()
    ?? LADDER[0];
  if (best <= now) return best;      // down: at once
  if (buffer < 10) return now;       // up: only if calm
  return LADDER[LADDER.indexOf(now) + 1];  // one step
}
// end
const t = [[9000, 12, 480, 720], [9000, 5, 480, 480], [1600, 12, 1080, 480], [9000, 2, 1080, 240], [300, 12, 480, 240], [9000, 12, 1080, 1080]];
for (const [s, b, n, want] of t) if (nextQuality(s, b, n) !== want) throw Error([s, b, n, nextQuality(s, b, n)]);
console.log('6 cases ok');
