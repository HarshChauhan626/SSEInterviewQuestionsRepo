import assert from 'node:assert';
// show
// each step has a way back. After "take money" there is none.
const STEPS = [
  { name: 'reserve money', undo: 'free money' },
  { name: 'confirm room',  undo: 'cancel room' },
  { name: 'take money',    last: true },     // the decision
  { name: 'write booked' },                  // must succeed
];

async function run(id, store, call) {
  const s = await store.load(id);            // after a crash, too
  while (s.going === 'forward' && s.step < STEPS.length) {
    const now = STEPS[s.step];
    const ok = await call(now.name, `${id}:${s.step}`);
    if (ok) s.step++;
    else s.going = 'back';                   // a clear "no"
    await store.save(id, s);
  }
  while (s.going === 'back' && s.step > 0) {
    const old = STEPS[s.step - 1];
    await call(old.undo, `${id}:${s.step - 1}:undo`);
    s.step--;
    await store.save(id, s);
  }
  return s.going === 'forward' ? 'booked' : 'failed';
}
// end
const mk = () => { const m = new Map(); return { load: async (i) => structuredClone(m.get(i) ?? { step: 0, going: 'forward' }), save: async (i, s) => void m.set(i, structuredClone(s)) }; };
let log = []; const world = (no, crashAt) => { const done = new Set(); return async (n, key) => { if (!done.has(key)) { done.add(key); log.push(n); } if (n === crashAt) { crashAt = null; throw Error('crash'); } return n !== no; }; };
assert.equal(await run('b1', mk(), world()), 'booked'); const good = log.join(', '); log = [];
assert.equal(await run('b2', mk(), world('confirm room')), 'failed'); assert.deepEqual(log, ['reserve money', 'confirm room', 'free money']); log = [];
const st = mk(), w = world(null, 'confirm room'); await assert.rejects(run('b3', st, w)); assert.equal(await run('b3', st, w), 'booked'); assert.equal(log.join(', '), good);
console.log('good way; no from hotel -> money freed; crash -> each thing done once');
