import assert from 'node:assert';
// show
// ask the diary first. Only what is missing is really done.
function replay(diary, append) {
  let no = 0;
  return async function step(name, doIt) {
    const old = diary[no++];
    if (old) {
      if (old.name !== name) throw Error(`code changed: ${old.name}`);
      return old.result;              // from the diary, no cost
    }
    const result = await doIt();
    await append({ name, result });   // first write, then go on
    return result;
  };
}

async function refund(step) {
  const order = await step('find order', () => tools.find(81));
  const text  = await step('ask model', () => tools.model(order));
  return await step('send mail', () => tools.mail(text));
}
// end
let calls = [], crash = true; const tools = { find: async (n) => { calls.push('find'); return 'lamp ' + n; }, model: async (o) => { calls.push('model'); return 'sorry for the ' + o; }, mail: async () => { if (crash) { crash = false; throw Error('power'); } calls.push('mail'); return 'sent'; } };
const diary = []; await assert.rejects(refund(replay(diary, async (e) => diary.push(e)))); assert.equal(diary.length, 2); assert.equal(await refund(replay([...diary], async (e) => diary.push(e))), 'sent'); assert.deepEqual(calls, ['find', 'model', 'mail']); await assert.rejects(replay([{ name: 'old', result: 1 }], async () => {})('new', async () => 1), /code changed/); console.log('after the crash: model asked once in total, mail sent once');
