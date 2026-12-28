import assert from 'node:assert';
// show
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
// end
assert.equal(toCode(125), '0000021'); assert.equal(toCode(1000), '00000g8'); console.log('ok');
