import assert from 'node:assert';
// A small simulation: one source and n computers, 64 pieces. In each round everybody can send one piece and receive up to four.
// show
// one round: everybody sends one piece to somebody who needs it
function round(nodes, rarest) {
  const got = nodes.map(() => 0), send = [];
  for (const from of shuffle(nodes)) {
    const to = shuffle(nodes).find((n) => got[n.id] < 4
      && [...from.has].some((p) => !n.has.has(p) && !n.next.has(p)));
    if (!to) continue;
    const piece = rarest([...from.has]
      .filter((p) => !to.has.has(p) && !to.next.has(p)));
    to.next.add(piece); got[to.id]++; send.push(piece);
  }
  for (const n of nodes) { n.next.forEach((p) => n.has.add(p)); n.next.clear(); }
  return send.length;
}
// end
let seed = 7; const rnd = () => (seed = (seed * 48271) % 2147483647) / 2147483647; const shuffle = (a) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const M = 64, run = (n, rare) => { const nodes = Array.from({ length: n + 1 }, (_, id) => ({ id, has: new Set(id ? [] : Array.from({ length: M }, (_, i) => i)), next: new Set() })); let r = 0; while (nodes.some((x) => x.has.size < M) && r < 100000) { const c = Array(M).fill(0); nodes.forEach((x) => x.has.forEach((p) => c[p]++)); round(nodes, (ps) => rare ? shuffle(ps).reduce((a, b) => c[b] < c[a] ? b : a) : Math.min(...ps)); r++; } return r; };
const out = [10, 100, 300].map((n) => `${n}: server ${n * M}, swarm ${run(n, true)}, in order ${run(n, false)}`); console.log(out.join(' | '));
