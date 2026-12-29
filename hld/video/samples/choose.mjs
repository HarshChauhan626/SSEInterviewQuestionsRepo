import assert from 'node:assert';
// show
const LADDER = [            // kilobits a second
  { q: 240, kbit: 400 }, { q: 480, kbit: 1200 },
  { q: 720, kbit: 3000 }, { q: 1080, kbit: 6000 },
];

// before each piece of four seconds: which quality?
function choose({ speed, buffer, now }) {
  if (buffer < 5) return LADDER[0].q;        // nearly empty: be safe
  const safe = speed * 0.7;                  // it may get slower
  const best = LADDER.filter((l) => l.kbit <= safe).at(-1) ?? LADDER[0];
  if (best.q > now && buffer < 15) return now;  // up only when calm
  return best.q;
}
// end
assert.equal(choose({ speed: 10000, buffer: 2, now: 240 }), 240); assert.equal(choose({ speed: 10000, buffer: 10, now: 480 }), 480); assert.equal(choose({ speed: 10000, buffer: 20, now: 480 }), 1080); assert.equal(choose({ speed: 2000, buffer: 20, now: 1080 }), 480);
const play = (pick) => { let buf = 0, q = 240, stops = 0, sum = 0, started = false; for (let i = 0; i < 150; i++) { const speed = i >= 50 && i < 80 ? 1500 : 9000; q = pick({ speed: i && (i - 1 >= 50 && i - 1 < 80 ? 1500 : 9000) || 1000, buffer: buf, now: q }); const need = LADDER.find((l) => l.q === q).kbit * 4 / speed; if (started && need > buf) stops += need - buf; buf = Math.min(30, Math.max(0, buf - need) + 4); started = true; sum += q; } return [Math.round(stops), Math.round(sum / 150)]; };
console.log('ten minutes, slow for two: ours stops', play(choose)[0], 's; always 1080 stops', play(() => 1080)[0], 's');
