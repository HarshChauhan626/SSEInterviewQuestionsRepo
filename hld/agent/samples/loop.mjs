import assert from 'node:assert';
// show
// the model only suggests. Our code decides and acts.
async function agent(goal, model, tools, max) {
  const talk = [{ role: 'user', text: goal }];
  for (let step = 1; step <= max.steps; step++) {
    const say = await model(talk);
    max.paise -= say.cost;
    if (max.paise < 0) return { state: 'stopped', why: 'too expensive' };
    if (!say.tool) return { state: 'done', text: say.text, step };

    const tool = tools[say.tool];
    const result = tool
      ? await tool(say.input).catch((e) => `error: ${e.message}`)
      : `error: there is no tool "${say.tool}"`;
    talk.push({ role: 'assistant', ...say },
              { role: 'tool', text: String(result) });
  }
  return { state: 'stopped', why: 'too many steps' };
}
// end
const plan = [{ tool: 'order', input: 81 }, { tool: 'magic', input: 1 }, { text: 'A new lamp is on its way.' }]; let i = 0; const m = async () => ({ cost: 10, ...plan[i++] });
const r = await agent('lamp', m, { order: async (n) => `order of ${n}: lamp` }, { steps: 20, paise: 1000 }); assert.equal(r.state, 'done'); assert.equal(r.step, 3);
const loop = async () => ({ cost: 10, tool: 'order', input: 1 }); assert.equal((await agent('x', loop, { order: async () => { throw Error('down'); } }, { steps: 20, paise: 1000 })).why, 'too many steps'); assert.equal((await agent('x', loop, {}, { steps: 20, paise: 55 })).why, 'too expensive'); console.log('done in 3 steps; endless loop stopped; budget stopped');
