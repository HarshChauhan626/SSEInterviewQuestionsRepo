import assert from 'node:assert';
import { createHmac } from 'node:crypto';
// show
const SIZE = 62 ** 7, HALF = 2 ** 21;  // 2 halves of 21 bits

function mix(n, key) {
  do {
    let left = Math.floor(n / HALF), right = n % HALF;
    for (let round = 0; round < 4; round++) {
      const h = createHmac('sha256', key).update(`${round}:${right}`);
      const noise = h.digest().readUInt32BE() % HALF;
      [left, right] = [right, left ^ noise];
    }
    n = left * HALF + right;
  } while (n >= SIZE);              // too big for 7: once more
  return n;                         // never the same for two numbers
}
// end
const ABC = '0123456789abcdefghijklmnopqrstuvwxyz'
          + 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';

function toCode(n) {
  let code = '';
  while (n > 0) {
    code = ABC[n % 62] + code;      // the rest is one character
    n = Math.floor(n / 62);         // go on with what is left
  }
  return code.padStart(7, '0');
}
const seen = new Set(); for (let i = 1; i <= 200000; i++) { const c = toCode(mix(i, 'secret')); assert.equal(c.length, 7); seen.add(c); }
assert.equal(seen.size, 200000);
const sf = (n) => { let c = ''; while (n > 0n) { c = ABC[Number(n % 62n)] + c; n /= 62n; } return c; };
const now = BigInt(Date.UTC(2026, 11, 29) - 1288834974657) << 22n;
console.log([1000, 1001, 1002].map((i) => toCode(i) + '>' + toCode(mix(i, 'secret'))).join(' '), '200000 different; snowflake length', sf(now).length);
