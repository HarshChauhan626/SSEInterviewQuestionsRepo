DG.bigpicture = PLAN([['0', 'Ask and count', 'our own rooms, or those of others?', 'message-square'], ['8', 'Draw', 'search, hold, pay, confirm', 'boxes'], ['18', 'Go deep', 'nights, prices, going back', 'layers'], ['35', 'Harder questions', 'seats, overbooking, a crash', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(446, 'App to search, booking in the middle with payment, prices, database and log', STN,
  [['app', 'srch', 1], ['app', 'bk', 3], ['bk', 'pr', 2], ['pr', 'sup'], ['bk', 'db', 4], ['bk', 'pay', 5], ['job', 'db', 6], ['db', 'log', 7], ['log', 'msg', 8]], 'the booking in the middle, all others help');
DG.search = { h: 262, alt: 'What is in the search index and what only the database knows',
  draw(s) {
    [['in the index', ['name, place, pool', 'about how many are free', 'price “from”', 'seconds old'], 'chan', 100], ['only in the database', ['the exact number of rooms', 'who holds them', 'the price that counts', 'always right'], 'pbox ok', 300]].forEach(([t, L, c, x]) => { s.box(x - 94, 10, 188, 186, null, null, c); s.t(x, 38, t, 'nm'); L.forEach((l, i) => s.t(x, 76 + i * 32, l, i === 3 ? 'nm sm' : 'lb')); }); s.t(200, 226, 'the index brings people to the door', 'nm sm'); s.t(200, 248, 'the database gives out the key', 'nm sm');
  } };
DG.nights = { h: 262, alt: 'Three stays share nights. Saturday is wanted by all three, and there are two rooms',
  draw(s) {
    NX.forEach((x, i) => { s.t(x, 24, ND[i], 'nm sm'); s.wire(`M${x - 47} 34V196`, 'dash'); }); [['Asha', 0, 2, 'ok'], ['Ravi', 1, 3, 'ok'], ['Tara', 1, 2, 'err']].forEach(([n, a, b, c], i) => { s.box(NX[a] - 44, 44 + i * 48, (b - a) * 94.6 - 6, 38, null, null, 'pbox ' + c); s.t(NX[a] - 34, 68 + i * 48, n, 'nm sm', 'start'); }); ['1 of 2', '2 of 2', '1 of 2', '0 of 2'].forEach((t, i) => s.item(t, NX[i], 212, i === 1 ? 'err' : 'idle', 74)); s.t(200, 250, 'only Saturday is full, so Tara gets a no', 'nm sm');
  } };
DG.price = { h: 250, alt: 'Three prices during one booking: shown, checked, and agreed',
  draw(s) {
    [['in the list', '“from ₹4,100”', 'minutes old', 'chip'], ['when you choose', '₹4,150, valid 15 minutes', 'asked again, signed', 'chan'], ['in the booking', '₹4,150', 'copied, never changes', 'donebox']].forEach(([a, b, c, k], i) => { const y = 8 + i * 68; s.box(8, y, 384, 56, null, null, k); s.t(22, y + 24, a, 'nm sm', 'start'); s.t(378, y + 24, b, 'mono', 'end'); s.t(22, y + 44, c, 'lb', 'start'); if (i < 2) s.arrow(`M200 ${y + 56}V${y + 67}`); }); s.t(200, 236, 'each one is more certain than the one before', 'nm sm');
  } };
DG.saga = { h: 272, alt: 'States of a booking: held, paying, booked, and the ways to expired, failed and cancelled',
  draw(s) {
    const b = (x, y, t, c) => s.box(x, y, 100, 44, t, null, c, { c: 1 }); b(10, 34, 'held', 'pbox warn'); b(150, 34, 'paying', 'pbox on'); b(290, 34, 'booked', 'pbox ok'); b(10, 164, 'expired', 'pbox'); b(150, 164, 'failed', 'pbox err'); b(290, 164, 'cancelled', 'pbox'); s.arrow('M114 56H145'); s.arrow('M254 56H285'); s.arrow('M60 82V159', 'ar dash'); s.arrow('M200 82V159', 'ar dash'); s.arrow('M340 82V159', 'ar dash'); s.t(68, 124, '10 min', 'lb', 'start'); s.t(208, 124, 'a “no”', 'lb', 'start'); s.t(332, 124, 'guest', 'lb', 'end'); s.t(200, 22, 'the good way', 'lb'); s.t(200, 238, 'three ways out, and each one', 'nm sm'); s.t(200, 260, 'gives the nights back', 'nm sm');
  } };
DG.news = { h: 226, alt: 'Three points where the server can crash, and what happens with the outbox',
  draw(s) {
    [['before the transaction', 'nothing is written, nothing is sent', 'pbox'], ['after it, before sending', 'the row waits, the helper sends it', 'pbox ok'], ['after sending, before the tick', 'sent twice, noticed by the number', 'pbox warn']].forEach(([a, b, c], i) => { const y = 8 + i * 60; s.box(8, y, 384, 50, null, null, c); s.icon(32, y + 25, 'zap', 20); s.t(56, y + 21, a, 'nm sm', 'start'); s.t(56, y + 40, b, 'lb', 'start'); }); s.t(200, 212, 'wherever it crashes, nothing gets lost', 'nm sm');
  } };
DG.cancel = { h: 232, alt: 'An example of refund rules on a line of days before arrival',
  draw(s) {
    s.box(12, 48, 190, 60, null, null, 'pbox ok'); s.t(107, 74, 'all back', 'nm sm'); s.t(107, 94, '100 %', 'mono'); s.box(206, 48, 110, 60, null, null, 'pbox warn'); s.t(261, 74, 'half', 'nm sm'); s.t(261, 94, '50 %', 'mono'); s.box(320, 48, 68, 60, null, null, 'pbox err'); s.t(354, 74, 'none', 'nm sm'); s.t(354, 94, '0 %', 'mono'); s.wire('M12 132H388', 'ar'); [['30 days', 40], ['7 days', 204], ['1 day', 318]].forEach(([t, x]) => s.t(x, 154, t, 'lb')); s.t(388, 154, 'arrival', 'lb', 'end'); s.t(200, 28, 'example of a rule', 'lb'); s.t(200, 190, 'store the rule with the booking', 'nm sm'); s.t(200, 212, 'the hotel may change it tomorrow', 'nm sm');
  } };
