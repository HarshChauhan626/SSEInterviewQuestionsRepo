// show
// she was a guest on the phone, now she logs in
function merge(account, guest, maxEach = 10) {
  const out = new Map(account.map(i => [i.id, { ...i }]));
  for (const g of guest) {
    const a = out.get(g.id);
    if (!a) out.set(g.id,
      { ...g, count: Math.min(g.count, maxEach) });
    else a.count = Math.min(
      Math.max(a.count, g.count), maxEach);  // not a + b
  }
  return [...out.values()];
}
// end
const m = merge([{ id: 'shoes', count: 1 }, { id: 'milk', count: 2 }], [{ id: 'milk', count: 3 }, { id: 'book', count: 1 }]);
console.log(JSON.stringify(m), JSON.stringify(merge(m, [{ id: 'milk', count: 3 }, { id: 'book', count: 1 }])) === JSON.stringify(m) ? 'same after a second merge' : 'DIFFERENT');
