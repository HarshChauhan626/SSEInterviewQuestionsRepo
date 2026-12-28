import { createHash } from 'node:crypto';
// show
// 0 to 9999, always the same for this user and flag
function place(flag, userId) {
  const h = createHash('sha256')
    .update(flag + ':' + userId).digest();
  return h.readUInt32BE(0) % 10000;
}

function isOn(flag, user, fallback) {
  const f = flags.get(flag);       // in memory
  if (!f) return fallback;
  if (!f.on) return false;
  for (const r of f.rules) {       // first match wins
    const fits = Object.entries(r.if)
      .every(([k, v]) => user[k] === v);
    if (!fits) continue;
    if (r.percent == null) return r.then;
    return place(flag, user.id) < r.percent * 100;
  }
  return f.otherwise;
}
// end
const flags = new Map([['a', { on: true, rules: [{ if: { group: 'testers' }, then: true }, { if: { country: 'IN' }, percent: 10 }], otherwise: false }]]);
const N = 100000, ids = Array.from({ length: N }, (_, i) => i), at = p => { flags.get('a').rules[1].percent = p; return new Set(ids.filter(i => isOn('a', { id: i, country: 'IN' }, false))); };
const p10 = at(10), p25 = at(25), kept = [...p10].filter(i => p25.has(i)).length;
const both = ids.filter(i => place('a', i) < 1000 && place('b', i) < 1000).length;
let t = process.hrtime.bigint(); for (let i = 0; i < 1e6; i++) isOn('a', { id: i, country: 'IN' }, false); const ns = Number(process.hrtime.bigint() - t) / 1e6;
console.log(`10%: ${p10.size}, 25%: ${p25.size}, kept ${kept} of ${p10.size}, in both flags at 10%: ${both}, ${ns.toFixed(0)} ns each, tester abroad ${isOn('a', { id: 1, country: 'US', group: 'testers' }, false)}, unknown flag ${isOn('zz', {}, 'fallback')}`);
