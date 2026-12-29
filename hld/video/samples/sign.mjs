import assert from 'node:assert';
// show
import { createHmac, timingSafeEqual } from 'node:crypto';
const mark = (path, till, key) =>
  createHmac('sha256', key).update(`${path}|${till}`).digest('hex');

// our server gives out an address that ends
const link = (path, till, key) =>
  `${path}?till=${till}&sig=${mark(path, till, key)}`;

// the CDN checks it alone, without asking us
function allowed(path, till, sig, key, now) {
  if (now > till) return false;
  const a = Buffer.from(sig), b = Buffer.from(mark(path, till, key));
  return a.length === b.length && timingSafeEqual(a, b);
}
// end
const u = new URL('http://x' + link('/v_9/', 100, 'k')), s = u.searchParams.get('sig'); assert(allowed('/v_9/', 100, s, 'k', 50)); assert(!allowed('/v_9/', 100, s, 'k', 101)); assert(!allowed('/v_8/', 100, s, 'k', 50)); assert(!allowed('/v_9/', 999, s, 'k', 101)); console.log('good yes; late, other film, changed time no');
