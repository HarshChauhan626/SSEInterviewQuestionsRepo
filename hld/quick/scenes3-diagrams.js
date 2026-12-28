DG.bigpicture = PLAN([['0', 'Ask and count', 'which area? what if it is missing?', 'message-square'], ['8', 'Draw', 'many small stores, one app', 'boxes'], ['18', 'Go deep', 'area, basket, picking, wrong stock', 'layers'], ['35', 'Harder questions', 'rain, new year, medicine', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(446, 'App to area service, catalogue and orders. Orders go to stock, picking and riders. Moves feed refill', {
  app: [56, 50, 'smartphone', 'app'], area: [200, 50, 'map-pin', 'area', 'cell → store', 'mbox', 100], cat: [344, 50, 'zap', 'products', 'cache', 'chan'],
  ord: [56, 164, 'shopping-cart', 'orders', null, 'mbox'], stk: [200, 164, 'database', 'stock', 'the truth', 'chan'], ref: [344, 164, 'chart-line', 'refill'],
  pay: [56, 272, 'credit-card', 'payment'], pick: [200, 272, 'list-ordered', 'picking', null, 'mbox'], wh: [344, 272, 'building', 'warehouse'],
  rid: [200, 376, 'route', 'riders'], track: [56, 376, 'bell', 'messages'] },
  [['app', 'area', 1], ['app', 'ord', 3], ['stk', 'cat', 2], ['ord', 'stk', 4], ['ord', 'pay', 5], ['stk', 'pick'], ['pick', 'rid', 7], ['stk', 'ref', 8], ['ref', 'wh'], ['rid', 'track']], 'each store is a small world of its own');
DG.area = { h: 246, alt: 'Address to cell to store and minutes',
  draw(s) {
    const B = [s.box(8, 40, 110, 62, 'address', 'from the phone', 'pbox', { c: 1 }), s.box(145, 40, 110, 62, 'cell', 'about 150 m wide', 'chan', { c: 1 }), s.box(282, 40, 110, 62, 'store 12', '7 minutes', 'pbox on', { c: 1 })]; s.arrow('M120 71H141'); s.arrow('M257 71H278'); s.t(200, 24, 'while somebody waits', 'nm sm'); s.t(200, 146, 'every night, and when a road is closed', 'nm sm'); s.box(60, 160, 280, 44, 'driving time from stores to cells', null, 'chip', { c: 1 }); s.arrow('M200 158V106', 'ar dash').v.o = 0; s.t(200, 230, 'the hard work is done before', 'lb');
  } };
DG.reserve = { h: 236, alt: 'On the shelf splits into reserved and free',
  draw(s) {
    s.t(12, 26, 'milk, store 12', 'nm sm', 'start'); s.t(388, 26, '10 on the shelf', 'lb', 'end'); for (let i = 0; i < 10; i++) s.item('', 30 + i * 38, 56, i < 3 ? 'hot' : 'ready', 30); s.wire('M14 80V88H122V80'); s.wire('M128 80V88H388V80'); s.t(68, 108, '3 reserved', 'nm sm'); s.t(258, 108, '7 can be sold', 'nm sm'); [['order', 'reserved + 1'], ['bag is packed', 'reserved − 1, shelf − 1'], ['not paid in time', 'reserved − 1']].forEach(([a, b], i) => { const y = 144 + i * 26; s.t(168, y, a, 'lb', 'end'); s.t(184, y, b, 'mono', 'start'); }); s.t(200, 226, '', 'lb');
  } };
DG.pick = { h: 236, alt: 'Where ten minutes go',
  draw(s) {
    const P = [['order', 1, 'ready'], ['pick', 2, ''], ['pack', 1, ''], ['ride', 5, 'hot'], ['spare', 1, 'done']]; let x = 14; P.forEach(([t, m, c]) => { s.bar(x, 48, m * 37.2 - 4, 30, c); s.t(x + m * 18.6 - 2, 100, t, 'nm sm'); s.t(x + m * 18.6 - 2, 40, m + (m > 1 ? ' min' : ''), 'lb'); x += m * 37.2; }); s.wire('M52 126H200', 'ready'); s.t(210, 131, 'the rider is called here', 'lb', 'start'); s.t(200, 178, 'half of the time is the road', 'nm sm'); s.t(200, 202, 'so the place of the store', 'lb'); s.t(200, 220, 'matters more than any code', 'lb');
  } };
DG.wrong = { h: 230, alt: 'Overwriting a number loses the reason, a movement keeps it',
  draw(s) {
    [['overwrite', ['5 → 3', 'who? why?', 'nobody knows'], 'err', 100], ['write a movement', ['−2, counted, order 7', 'the sum is the stock', 'you can ask later'], 'ok', 300]].forEach(([t, L, c, x]) => { s.box(x - 94, 12, 188, 134, null, null, 'pbox ' + c); s.t(x, 38, t, 'nm sm'); L.forEach((l, i) => s.t(x, 72 + i * 26, l, i ? 'lb' : 'mono')); }); s.t(200, 182, 'the same idea as a bank account:', 'nm sm'); s.t(200, 204, 'never change history, add to it', 'nm sm');
  } };
DG.refill = { h: 220, alt: 'Target amount: sales until the next truck plus reserve, minus what is there',
  draw(s) {
    s.t(12, 28, 'milk for tomorrow', 'nm sm', 'start'); [['sold until the truck after', 120, 'ready'], ['reserve', 34, 'hot'], ['on the shelf now', 40, 'mut']].forEach(([t, v, c], i) => { const y = 44 + i * 36; s.t(190, y + 14, t, 'lb', 'end'); s.bar(200, y, v * 1.2, 18, c); s.t(206 + v * 1.2, y + 14, v, 'mono', 'start'); }); s.t(200, 172, '120 + 34 = 154, but it keeps two days: 120', 'nm sm'); s.t(200, 198, '120 − 40 = order 80', 'nm');
  } };
