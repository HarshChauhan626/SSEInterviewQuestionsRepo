import assert from 'node:assert';
// show
// points for what is unusual. Every rule can be explained.
const RULES = [
  [30, 'new phone',          (p) => p.phoneDays < 1],
  [25, 'new receiver',       (p) => p.paidBefore === 0],
  [30, 'far above usual',    (p) => p.rupees > 5 * p.usual],
  [40, 'many in 10 minutes', (p) => p.last10min >= 5],
];

function decide(p) {
  const hit = RULES.filter(([, , test]) => test(p));
  const points = hit.reduce((sum, [n]) => sum + n, 0);
  const say = points >= 80 ? 'no' : points >= 50 ? 'ask' : 'yes';
  return { say, why: hit.map(([, name]) => name) };
}

// the check is slow or down: small amounts only
async function check(p, ask, wait = 100) {
  const late = new Promise((r) => setTimeout(r, wait, null));
  const answer = await Promise.race([ask(p).catch(() => null), late]);
  return answer ?? { say: p.rupees <= 500 ? 'yes' : 'wait', why: ['no check'] };
}
// end
const n = { phoneDays: 200, paidBefore: 3, rupees: 250, usual: 300, last10min: 0 };
assert.equal(decide(n).say, 'yes'); assert.deepEqual(decide({ ...n, phoneDays: 0, paidBefore: 0 }), { say: 'ask', why: ['new phone', 'new receiver'] }); assert.equal(decide({ ...n, phoneDays: 0, paidBefore: 0, rupees: 20000 }).say, 'no');
assert.equal((await check(n, async (p) => decide(p))).say, 'yes'); assert.equal((await check(n, () => new Promise(() => {}), 20)).say, 'yes'); assert.equal((await check({ ...n, rupees: 9000 }, async () => { throw 1; }, 20)).say, 'wait'); console.log('yes, ask, no; check down: small yes, large waits');
