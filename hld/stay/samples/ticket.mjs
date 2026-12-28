import assert from 'node:assert';
// show
import { createHmac, timingSafeEqual } from 'node:crypto';
const sign = (text, key) =>
  createHmac('sha256', key).update(text).digest('base64url');

// what is inside the QR code
const ticket = (t, key) => {
  const text = `${t.id}.${t.show}.${t.seats.join('-')}`;
  return `${text}.${sign(text, key)}`;
};

// at the door, also without a network
function check(code, key) {
  const cut = code.lastIndexOf('.');
  const a = Buffer.from(code.slice(cut + 1));
  const b = Buffer.from(sign(code.slice(0, cut), key));
  return a.length === b.length && timingSafeEqual(a, b);
}
// end
const c = ticket({ id: 'b_5', show: 's_9', seats: ['F7', 'F8'] }, 'k'); assert(check(c, 'k')); assert(!check(c.replace('F8', 'F9'), 'k')); assert(!check(c, 'other')); console.log('real ticket yes, changed seat no');
