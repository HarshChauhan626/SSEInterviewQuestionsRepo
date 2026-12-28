DG.kitchens = { h: 262, alt: 'What is calculated before, what is looked up, and what is asked at the end',
  draw(s) {
    [['once, when a kitchen changes', 'which cells it serves, minutes to each', 'chip'], ['every minute', 'open, busy, popular right now', 'chan'], ['with each search', 'one cell, filter, sort, 20 rows', 'pbox on'], ['when ordering', 'still open? this address? what price?', 'pbox ok']].forEach(([a, b, c], i) => { const y = 8 + i * 56; s.box(8, y, 384, 48, null, null, c); s.t(22, y + 20, a, 'nm sm', 'start'); s.t(22, y + 38, b, 'lb', 'start'); }); s.t(200, 250, 'the more often it runs, the less it does', 'nm sm');
  } };
DG.trip = { h: 240, alt: 'What the driver, the passenger and the database see in each state',
  draw(s) {
    const H = ['coming', 'riding', 'ended']; H.forEach((h, i) => s.box(100 + i * 98, 10, 92, 34, h, null, i === 2 ? 'pbox ok' : 'pbox on', { c: 1, r: 9 })); [['passenger', 'car, code', 'way, share', 'bill, stars']  , ['driver', 'pickup', 'way', 'next trip'], ['map', 'visible', 'visible', 'off'], ['phone', 'masked', 'masked', 'closed']].forEach((r, i) => { const y = 72 + i * 32; s.t(12, y, r[0], 'nm sm', 'start'); r.slice(1).forEach((t, k) => s.t(146 + k * 98, y, t, 'lb')); }); s.t(200, 204, 'after the end, nobody sees the other any more', 'nm sm'); s.t(200, 226, 'masked: a number that only works for this trip', 'lb');
  } };
