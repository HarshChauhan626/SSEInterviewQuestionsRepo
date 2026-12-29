import assert from 'node:assert';
// show
// send the parts that are missing, four at a time
async function upload(file, partSize, store) {
  const n = Math.ceil(file.length / partSize);
  const have = new Set(await store.parts());     // after a break
  const open = Array.from({ length: n }, (_, i) => i)
    .filter((i) => !have.has(i));

  const lane = async () => {
    for (let i; (i = open.shift()) !== undefined; ) {
      const part = file.subarray(i * partSize, (i + 1) * partSize);
      for (let t = 0; ; t++) {
        try { await store.put(i, part); break; }
        catch (e) { if (t === 4) throw e; await wait(2 ** t); }
      }
    }
  };
  await Promise.all([lane(), lane(), lane(), lane()]);
  return store.finish(n);                        // now it is one file
}
// end
function wait(n) { return new Promise((r) => setTimeout(r, n)); }
const got = new Map(); let puts = 0, dead = false; const store = { parts: async () => [...got.keys()], put: async (i, p) => { puts++; if (dead && got.size >= 6) throw Error('offline'); if (puts === 3) throw Error('blip'); got.set(i, Buffer.from(p)); }, finish: async (n) => { assert.equal(got.size, n); return Buffer.concat(Array.from({ length: n }, (_, i) => got.get(i))); } };
const file = Buffer.from(Array.from({ length: 1000 }, (_, i) => i % 251)); dead = true; await assert.rejects(upload(file, 100, store)); await wait(50); const before = got.size, p0 = puts; dead = false; const whole = await upload(file, 100, store); assert(whole.equals(file)); console.log(`${before} parts were there, only ${puts - p0} sent after the break`); assert.equal(puts - p0, 10 - before);
