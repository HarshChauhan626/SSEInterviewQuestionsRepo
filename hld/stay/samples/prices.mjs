import assert from 'node:assert';
const later = (ms, v) => new Promise((r) => setTimeout(() => r(v), ms));
// show
// ask all at once, and stop waiting after 800 ms
async function offers(room, suppliers, cache, wait = 800) {
  const one = async (s) => {
    try {
      const price = await s.price(room, AbortSignal.timeout(wait));
      cache.set(s.name + room, price);
      return { from: s.name, price, fresh: true };
    } catch {                     // too slow, or broken
      const price = cache.get(s.name + room);
      return price && { from: s.name, price, fresh: false };
    }
  };
  const all = await Promise.all(suppliers.map(one));
  return all.filter(Boolean).sort((a, b) => a.price - b.price);
}
// end
const sup = (name, ms, price) => ({ name, price: (r, signal) => Promise.race([later(ms, price), new Promise((_, no) => signal.addEventListener('abort', () => no(Error('slow'))))]) });
const cache = new Map([['Cr_3', 4100]]), t = Date.now(), r = await offers('r_3', [sup('A', 20, 4300), sup('B', 60, 4200), sup('C', 3000, 9), sup('D', 3000, 9)], cache, 200);
assert.deepEqual(r.map((x) => [x.from, x.fresh]), [['C', false], ['B', true], ['A', true]]); assert(Date.now() - t < 500); console.log('C old, B and A fresh, D left out, in', Date.now() - t < 300 ? 'time' : Date.now() - t); process.exit(0);
