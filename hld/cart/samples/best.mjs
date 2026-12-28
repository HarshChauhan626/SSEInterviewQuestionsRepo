// show
const percent = (p, max) => cart =>
  Math.min(Math.floor(cart.total * p / 100), max);
const fixed = off => cart => Math.min(off, cart.total);

const COUPONS = [
  { code: 'DIWALI', min: 50000, off: fixed(10000) },
  { code: 'TWENTY', min: 0, off: percent(20, 15000) },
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
console.log(JSON.stringify(best({ total: 40000 })), JSON.stringify(best({ total: 60000 })), JSON.stringify(best({ total: 100000 })));
