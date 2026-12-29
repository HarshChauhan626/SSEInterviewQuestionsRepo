import assert from 'node:assert';
import { createHash } from 'node:crypto';
const id = (s) => createHash('sha1').update(String(s)).digest().readUInt32BE();
// show
// distance is not kilometres: compare the numbers bit by bit
const far = (a, b) => (a ^ b) >>> 0;

// ask the closest ones that I know, they know closer ones
async function find(key, start, ask) {
  let near = [...start], asked = new Set(), rounds = 0;
  for (;;) {
    near.sort((a, b) => far(a, key) - far(b, key));
    near = near.slice(0, 8);                // keep the best 8
    const next = near.filter((n) => !asked.has(n)).slice(0, 3);
    if (!next.length) return { near, rounds };
    rounds++;
    next.forEach((n) => asked.add(n));
    const heard = await Promise.all(next.map((n) => ask(n, key)));
    near = [...new Set([...near, ...heard.flat()])];
  }
}
// end
const N = 20000, all = Array.from({ length: N }, (_, i) => id('n' + i)).sort((a, b) => a - b);
// every node knows up to 8 others in each "distance class"
const known = new Map(); const table = (n) => { if (known.has(n)) return known.get(n); const t = []; for (let b = 0; b < 32; b++) { const base = ((n ^ (1 << b)) >>> b << b) >>> 0, end = base + 2 ** b; let lo = 0, hi = N; while (lo < hi) { const m = (lo + hi) >> 1; all[m] < base ? lo = m + 1 : hi = m; } let k = 0; const c = []; while (lo + k < N && all[lo + k] < end) { c.push(all[lo + k]); k++; if (k > 200) break; } for (let i = 0; i < 8 && c.length; i++) t.push(c.splice(id(n + ':' + b + ':' + i) % c.length, 1)[0]); } known.set(n, t); return t; };
let sum = 0, asks = 0, ok = 0; const T = 200; for (let q = 0; q < T; q++) { const key = id('film' + q), me = all[id('me' + q) % N]; const r = await find(key, table(me).slice(-8), async (n, k) => { asks++; return [...table(n)].sort((a, b) => far(a, k) - far(b, k)).slice(0, 8); }); sum += r.rounds; const best = all.reduce((a, b) => far(b, key) < far(a, key) ? b : a); if (r.near[0] === best) ok++; }
console.log(`${N} computers: found ${ok} of ${T}, ${(sum / T).toFixed(1)} rounds, ${Math.round(asks / T)} questions`); assert(ok >= T * .99);
