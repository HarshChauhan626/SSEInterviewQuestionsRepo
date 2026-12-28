// show
// each counter: its best n, and always the parts
// of adverts that are spread over several counters
function send(sums, spread, n) {
  const all = [...sums].sort((a, b) => b[1] - a[1]);
  return [
    ...all.filter(([ad]) => !spread.has(ad)).slice(0, n),
    ...all.filter(([ad]) => spread.has(ad))];
}

function top(lists, n) {
  const sum = new Map();
  for (const [ad, clicks] of lists.flat())
    sum.set(ad, (sum.get(ad) ?? 0) + clicks);
  return [...sum].sort((a, b) => b[1] - a[1]).slice(0, n);
}
// end
import assert from 'node:assert';
const A = new Map([[1, 90], [4, 40], [8, 38], [7, 35]]), B = new Map([[2, 75], [5, 65], [7, 30]]), C = new Map([[3, 55], [7, 28], [6, 20]]), S = new Set([7]);
assert.deepEqual(top([A, B, C].map(m => send(m, S, 3)), 3), [[7, 93], [1, 90], [2, 75]]);
for (let t = 0; t < 2000; t++) { // against the slow, simple way
  const cs = Array.from({ length: 5 }, () => new Map()), all = new Map(), spread = new Set([0, 1]);
  for (let ad = 0; ad < 60; ad++) for (let c = 0; c < 5; c++) if (spread.has(ad) || ad % 5 === c) { const n = Math.floor(Math.random() * 1e9); cs[c].set(ad, n); all.set(ad, (all.get(ad) ?? 0) + n); }
  assert.deepEqual(top(cs.map(m => send(m, spread, 10)), 10), [...all].sort((a, b) => b[1] - a[1]).slice(0, 10));
}
console.log('top: 2001 cases ok');
