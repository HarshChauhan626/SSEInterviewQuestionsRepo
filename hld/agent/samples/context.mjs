import assert from 'node:assert';
const count = (t) => Math.ceil(t.length / 4);
// show
// what goes into the next question to the model?
function build({ rules, goal, facts, talk }, room) {
  const must = [rules, goal];
  let left = room - must.reduce((n, t) => n + count(t), 0);

  const recent = [];                       // newest first
  for (const t of [...talk].reverse()) {
    if (count(t) > left * 0.7 && recent.length) break;
    recent.unshift(t);
    left -= count(t);
  }
  const known = [];                        // best facts first
  for (const f of [...facts].sort((a, b) => b.fit - a.fit)) {
    if (f.fit < 0.5 || count(f.text) > left) continue;
    known.push(f.text);
    left -= count(f.text);
  }
  return [...must, ...known, ...recent];
}
// end
const out = build({ rules: 'r'.repeat(400), goal: 'g'.repeat(40), facts: [{ text: 'likes blue', fit: .9 }, { text: 'born in Pune', fit: .2 }], talk: Array.from({ length: 50 }, (_, i) => `step ${i} ` + 'x'.repeat(300)) }, 800); const n = out.reduce((a, t) => a + count(t), 0); assert(n <= 800); assert(out.at(-1).startsWith('step 49')); assert(out.includes('likes blue') && !out.includes('born in Pune')); console.log(n, 'of 800 used,', out.length - 3, 'newest steps, one fact');
