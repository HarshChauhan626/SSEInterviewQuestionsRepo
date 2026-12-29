import assert from 'node:assert';
// show
// between the wish of the model and the real world
const RULES = {
  'orders.find':  { risk: 'read' },
  'mail.send':    { risk: 'write', max: 5 },
  'money.refund': { risk: 'write', askAbove: 50_000 },   // paise
};

function gate({ tool, input }, run) {
  const rule = RULES[tool];
  if (!rule || !run.may.includes(tool)) return 'no';
  if (input.customer && input.customer !== run.customer) return 'no';
  if (rule.max && (run.used[tool] ?? 0) >= rule.max) return 'no';
  if (rule.risk === 'write' && run.readStrangeText) return 'ask';
  if (rule.askAbove && input.paise > rule.askAbove) return 'ask';
  return 'yes';
}
// end
const run = { may: ['orders.find', 'money.refund', 'mail.send'], customer: 81, used: {} };
assert.equal(gate({ tool: 'orders.find', input: { customer: 81 } }, run), 'yes'); assert.equal(gate({ tool: 'orders.find', input: { customer: 82 } }, run), 'no'); assert.equal(gate({ tool: 'db.drop', input: {} }, run), 'no'); assert.equal(gate({ tool: 'money.refund', input: { customer: 81, paise: 40000 } }, run), 'yes'); assert.equal(gate({ tool: 'money.refund', input: { customer: 81, paise: 129900 } }, run), 'ask'); assert.equal(gate({ tool: 'mail.send', input: { customer: 81 } }, { ...run, readStrangeText: true }), 'ask'); assert.equal(gate({ tool: 'mail.send', input: { customer: 81 } }, { ...run, used: { 'mail.send': 5 } }), 'no'); console.log('seven wishes: 2 yes, 3 no, 2 ask');
