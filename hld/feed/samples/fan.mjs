import assert from 'node:assert';
// show
const KEEP = 500, STAR = 100_000;     // followers

// a helper reads "new post" from the log
async function spread(post, db, lists) {
  if (await db.followers(post.author) >= STAR) return 0;  // later
  let last = 0, sent = 0;
  for (;;) {                          // 1,000 people at a time
    const people = await db.activeFollowers(post.author, last, 1000);
    if (!people.length) return sent;
    await lists.addMany(people, post.id, KEEP);
    sent += people.length;
    last = people.at(-1);             // go on from here
  }
}
// end
const mk = () => { const m = new Map(); return { m, addMany: async (ps, id, keep) => { for (const p of ps) { const l = m.get(p) ?? []; if (!l.includes(id)) { l.push(id); l.sort((a, b) => b - a); l.length = Math.min(l.length, keep); } m.set(p, l); } } }; };
const db = (n) => ({ followers: async () => n, activeFollowers: async (_, last, k) => Array.from({ length: Math.max(0, Math.min(k, n - last)) }, (_, i) => last + i + 1) });
const L = mk(); assert.equal(await spread({ id: 9, author: 1 }, db(2500), L), 2500); await spread({ id: 9, author: 1 }, db(2500), L); assert.deepEqual(L.m.get(2500), [9]);
for (let i = 10; i < 700; i++) await L.addMany([1], i, KEEP); assert.equal(L.m.get(1).length, 500); assert.equal(await spread({ id: 9, author: 1 }, db(200000), L), 0);
console.log('2,500 lists, twice is once, at most 500 ids, a star writes 0');
