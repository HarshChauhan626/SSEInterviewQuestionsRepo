import assert from 'node:assert';
const store = new Map([['k3Qz8Pa', { url: 'https://shop.in', state: 'live' }]]), redisMap = new Map(); let reads = 0, redisDown = false;
const redis = { get: async (k) => { if (redisDown) throw Error('down'); return redisMap.get(k); }, set: async (k, v) => { if (!redisDown) redisMap.set(k, v); } };
const db = { link: async (c) => { reads++; await new Promise((r) => setTimeout(r, 20)); return store.get(c) ?? null; } };
const memory = { m: new Map(), get(k) { const e = this.m.get(k); return e && e.till > Date.now() ? e.v : undefined; }, set(k, v, s) { this.m.set(k, { v, till: Date.now() + s * 1000 }); } };
// show
const asking = new Map();             // code, running question

async function find(code) {
  const near = memory.get(code);      // 1. in this server
  if (near) return near;

  if (!asking.has(code))              // many ask, one goes
    asking.set(code, load(code).finally(() => asking.delete(code)));
  return asking.get(code);
}

async function load(code) {
  let link = await redis.get(code).catch(() => null);  // 2. Redis
  if (!link) {
    link = await db.link(code) ?? { state: 'none' };   // 3. database
    const keep = link.state === 'none' ? 60 : 86400;   // seconds
    redis.set(code, link, keep).catch(() => {});
  }
  memory.set(code, link, 5);          // five seconds are enough
  return link;
}
// end
await Promise.all(Array.from({ length: 1000 }, () => find('k3Qz8Pa'))); const a = reads;
await Promise.all(Array.from({ length: 1000 }, () => find('nothing'))); const b = reads - a;
memory.m.clear(); redisMap.clear(); redisDown = true; assert.equal((await find('k3Qz8Pa')).url, 'https://shop.in');
console.log(`1000 people, ${a} read; 1000 wrong codes, ${b} read; works without Redis`); assert.deepEqual([a, b], [1, 1]);
