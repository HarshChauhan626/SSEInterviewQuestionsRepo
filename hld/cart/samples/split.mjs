// show
// 100.00 off, spread over the items, to the paisa
function split(off, prices) {
  const total = prices.reduce((a, b) => a + b, 0);
  const parts = prices.map(p =>
    Math.floor(off * p / total));
  let rest = off - parts.reduce((a, b) => a + b, 0);
  // the lost paise go to the biggest fractions
  const order = prices
    .map((p, i) => [(off * p) % total, i])
    .sort((a, b) => b[0] - a[0] || a[1] - b[1]);
  for (const [, i] of order) {
    if (rest === 0) break;
    parts[i]++;
    rest--;
  }
  return parts;
}
// end
let bad = 0; for (let k = 0; k < 20000; k++) { const p = Array.from({ length: 1 + k % 7 }, (_, i) => 1 + (k * 7919 + i * 104729) % 99999), t = p.reduce((a, b) => a + b, 0), off = 1 + (k * 31) % t, s = split(off, p); if (s.reduce((a, b) => a + b, 0) !== off || s.some((x, i) => x > p[i] || x < 0)) bad++; }
console.log(split(10000, [49900, 24900, 24900]), 'wrong in 20000 random baskets:', bad);
