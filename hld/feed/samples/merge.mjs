import assert from 'node:assert';
// show
// my finished list, plus the newest posts of the stars I follow.
// All lists are sorted: newest first.
function merge(lists, limit) {
  const at = lists.map(() => 0), out = [];
  while (out.length < limit) {
    let best = -1;
    lists.forEach((l, i) => {
      if (at[i] < l.length && (best < 0 || l[at[i]] > lists[best][at[best]]))
        best = i;
    });
    if (best < 0) break;              // all are empty
    const id = lists[best][at[best]++];
    if (out.at(-1) !== id) out.push(id);  // no post twice
  }
  return out;
}
// end
assert.deepEqual(merge([[90, 70, 20], [80, 70, 10], [85]], 5), [90, 85, 80, 70, 20]); assert.deepEqual(merge([[], []], 5), []);
const a = Array.from({ length: 21 }, (_, k) => Array.from({ length: 500 }, (_, i) => 1e6 - i * 21 - k)), t = performance.now(); for (let i = 0; i < 1000; i++) merge(a, 20); console.log('21 lists merged in about', ((performance.now() - t) / 1000).toFixed(3), 'ms');
