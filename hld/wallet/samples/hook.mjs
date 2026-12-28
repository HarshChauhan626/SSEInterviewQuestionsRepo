import assert from 'node:assert';
// show
import { createHmac, timingSafeEqual } from 'node:crypto';
// is this call really from the card company, and new?
function real(body, time, signature, secret, now) {
  if (Math.abs(now - time) > 300) return false;   // 5 minutes
  const want = createHmac('sha256', secret)
    .update(`${time}.${body}`).digest();
  const got = Buffer.from(signature, 'hex');
  return got.length === want.length && timingSafeEqual(got, want);
}
// end
const s = createHmac('sha256', 'k').update('100.{"id":1}').digest('hex');
assert(real('{"id":1}', 100, s, 'k', 120)); assert(!real('{"id":2}', 100, s, 'k', 120)); assert(!real('{"id":1}', 100, s, 'k', 900)); assert(!real('{"id":1}', 100, 'ab', 'k', 120)); console.log('real yes; changed, old and short no');
