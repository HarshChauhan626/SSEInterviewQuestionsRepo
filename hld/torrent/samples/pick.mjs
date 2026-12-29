import assert from 'node:assert';
// show
// which piece do I ask this computer for?
function pick(have, asked, peer, peers, random = Math.random) {
  const can = have.map((_, i) => i)
    .filter((i) => !have[i] && !asked.has(i) && peer.has[i]);
  if (!can.length) return null;

  const mine = have.filter(Boolean).length;
  if (mine < 4) return can[Math.floor(random() * can.length)];

  const count = (i) => peers.filter((p) => p.has[i]).length;
  const least = Math.min(...can.map(count));    // the rarest
  const rare = can.filter((i) => count(i) === least);
  return rare[Math.floor(random() * rare.length)];
}
// end
const P = (s) => ({ has: [...s].map((c) => c === '1') }); const peers = [P('11111111'), P('11110100'), P('11110110')]; const have = [...'11110000'].map((c) => c === '1');
assert.equal(pick(have, new Set(), peers[0], peers, () => 0), 4); assert.equal(pick(have, new Set([4, 7]), peers[0], peers, () => 0), 6); assert.equal(pick(have, new Set(), peers[1], peers), 5); assert.equal(pick([...'11111111'].map(() => true), new Set(), peers[0], peers), null); console.log('rarest first, nothing asked twice');
