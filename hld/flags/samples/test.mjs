import { createHash } from 'node:crypto';
import assert from 'node:assert';
const place = (flag, id) => createHash('sha256').update(flag + ':' + id).digest().readUInt32BE(0) % 10000;
const user = { id: 7 };
// show
const side = place('green-button', user.id) < 5000
  ? 'B' : 'A';

// how often would chance alone show such a
// difference, or a bigger one?
function chance(boughtA, boughtB, people) {
  const a = boughtA / people, b = boughtB / people;
  const both = (a + b) / 2;
  const spread = Math.sqrt(
    2 * both * (1 - both) / people);
  return tail(Math.abs(a - b) / spread);
}

chance(50, 58, 1000);        // 0.43    not clear
chance(1000, 1160, 20000);   // 0.0004  clear
// end
function tail(z) { // two sides of the normal curve, by adding up small steps
  let s = 0; const h = 1e-4; for (let x = 0; x < z; x += h) s += Math.exp(-((x + h / 2) ** 2) / 2) * h; return 1 - 2 * s / Math.sqrt(2 * Math.PI);
}
const p1 = chance(50, 58, 1000), p2 = chance(1000, 1160, 20000), need = (1.96 + .8416) ** 2 * (.05 * .95 + .058 * .942) / .008 ** 2;
assert(Math.abs(p1 - .43) < .005 && p2 < .0005 && p2 > .00035); assert(['A', 'B'].includes(side));
let b = 0; for (let i = 0; i < 100000; i++) b += place('green-button', i) < 5000; assert(Math.abs(b - 50000) < 700);
console.log('chance', p1.toFixed(3), p2.toFixed(5), 'needed on each side', Math.round(need), 'B side of 100000:', b);
