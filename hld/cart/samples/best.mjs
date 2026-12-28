// show
const percent = (p, max) => cart =>
  Math.min(Math.floor(cart.total * p / 100), max);
const fixed = off => cart => Math.min(off, cart.total);

const COUPONS = [
  { code: 'DIWALI', min: 50000, off: fixed(10000) },
  { code: 'TWENTY', min: 0, off: percent(20, 15000) },
  { code: 'MEGA', min: 150000, off: fixed(20000) },
  { code: 'BANK5', min: 0, off: percent(5, 5000),
    together: true },          // allowed with one other
];

// at most one normal coupon, plus those that may join
function best(cart, today = COUPONS) {
  const fits = today.filter(c => cart.total >= c.min);
  const alone = fits.filter(c => !c.together)
    .sort((a, b) => b.off(cart) - a.off(cart))[0];
  let left = cart.total;
  return [alone, ...fits.filter(c => c.together)]
    .filter(Boolean).map(c => {
      const off = c.off({ ...cart, total: left });
      left -= off;             // the next one sees less
      return { code: c.code, off };
    });
}
// end
const ok = (t, w) => { const g = JSON.stringify(best({ total: t }).map(x => x.code + x.off)); if (g !== JSON.stringify(w)) throw Error(g); };
ok(120000, ['TWENTY15000', 'BANK55000']); ok(150000, ['MEGA20000', 'BANK55000']); ok(60000, ['TWENTY12000', 'BANK52400']);
for (let i = 0; i < 20000; i++) { const t = 1 + Math.floor(Math.random() * 300000), got = best({ total: t }).reduce((a, x) => a + x.off, 0); let top = 0; for (const a of [null, ...COUPONS.filter(c => !c.together && t >= c.min)]) { const o = a ? a.off({ total: t }) : 0; top = Math.max(top, o + COUPONS[COUPONS.length - 1].off({ total: t - o })); } if (got < top) throw Error('not the best at ' + t); }
console.log('20000 carts: always the best.', JSON.stringify(best({ total: 40000 })), JSON.stringify(best({ total: 60000 })), JSON.stringify(best({ total: 100000 })));
