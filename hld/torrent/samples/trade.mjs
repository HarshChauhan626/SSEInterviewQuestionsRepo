import assert from 'node:assert';
// show
// every ten seconds: who may take pieces from me?
function choose(peers, round, random = Math.random) {
  const want = peers.filter((p) => p.interested);
  const best = [...want]
    .sort((a, b) => b.gaveMe - a.gaveMe).slice(0, 3);

  // every thirty seconds, one more by chance: a new one
  // has nothing to give yet and must get a beginning
  if (round % 3 === 0) {
    const others = want.filter((p) => !best.includes(p));
    choose.lucky = others[Math.floor(random() * others.length)];
  }
  return [...best, choose.lucky].filter(Boolean);
}
// end
const peers = [5, 0, 9, 7, 1, 0].map((g, i) => ({ id: i, gaveMe: g, interested: i !== 4 })); assert.deepEqual(choose(peers, 0, () => 0).map((p) => p.id), [2, 3, 0, 1]); assert.deepEqual(choose(peers, 1, () => .9).map((p) => p.id), [2, 3, 0, 1]); assert.deepEqual(choose(peers, 3, () => .9).map((p) => p.id), [2, 3, 0, 5]); console.log('three best, one by chance');
