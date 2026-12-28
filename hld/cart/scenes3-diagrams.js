DG.bigpicture = PLAN([['0', 'Ask and count', 'which rules? who pays for it?', 'message-square'], ['8', 'Draw', 'cart, prices, coupons, order', 'boxes'], ['18', 'Go deep', 'merging, prices, limits, returns', 'layers'], ['35', 'Harder questions', 'families, cashback, a sale', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(446, 'App to cart service, which asks prices, coupons and stock. The order checks everything again', {
  app: [56, 50, 'smartphone', 'app'], cart: [200, 50, 'shopping-cart', 'cart', 'what, how many', 'mbox', 108], st: [344, 50, 'zap', 'cart store', null, 'chan'],
  calc: [200, 164, 'sigma', 'total', 'calculates', 'pbox on'], pr: [344, 164, 'coins', 'prices', null, 'chan'], cu: [56, 164, 'sparkles', 'coupon rules', null, 'chan', 100],
  ord: [200, 272, 'server', 'order', 'checks again', 'mbox'], use: [56, 272, 'database', 'coupon uses', 'the truth', 'chan', 100], sk: [344, 272, 'boxes', 'stock', null, 'chan'],
  pay: [200, 376, 'credit-card', 'payment'], ev: [344, 376, 'inbox', 'events', null, 'chan'] },
  [['app', 'cart', 1], ['cart', 'st', 2], ['cart', 'calc', 3], ['pr', 'calc'], ['cu', 'calc', 4], ['calc', 'ord', 5], ['ord', 'use', 6], ['ord', 'sk', 7], ['ord', 'pay', 8], ['pay', 'ev']], 'above: may be old. Below: must be right');
DG.merge = { h: 230, alt: 'Where the cart of a guest and of a user is stored',
  draw(s) {
    [['guest', ['in the store,', 'under a random number', 'that the phone keeps'], 'gone after 30 days', 'pbox', 100], ['logged in', ['in the store,', 'under the user number', 'on all devices'], 'stays', 'pbox on', 300]].forEach(([t, L, f, c, x]) => { s.t(x, 26, t, 'nm sm'); s.box(x - 94, 40, 188, 108, null, null, c); L.forEach((l, i) => s.t(x, 70 + i * 28, l, 'lb')); s.t(x, 170, f, 'nm sm'); }); s.arrow('M178 165H266', 'ar on'); s.t(200, 212, 'log in: merge once, then the guest cart is empty', 'lb');
  } };
DG.price = { h: 228, alt: 'Look up, compare, copy',
  draw(s) {
    [['cart open', 'look up', 'may change at any time', 'chan'], ['order button', 'compare', 'seen = now ?', 'pbox on'], ['order', 'copy', 'never changes again', 'pbox ok']].forEach(([a, b, d, c], i) => { const x = 70 + i * 130; s.box(x - 58, 40, 116, 84, null, null, c); s.t(x, 28, a, 'nm sm'); s.t(x, 76, b, 'nm'); if (i < 2) s.arrow(`M${x + 60} 82H${x + 70}`); s.t(x, 146, d.split(' ').slice(0, 2).join(' '), 'lb'); s.t(x, 164, d.split(' ').slice(2).join(' '), 'lb'); }); s.t(200, 206, 'three moments, three ways to handle a price', 'nm sm');
  } };
DG.limit = { h: 236, alt: 'States of a coupon use: held, used, back',
  draw(s) {
    s.box(16, 78, 104, 48, 'held', null, 'pbox warn', { c: 1 }); s.box(276, 26, 104, 48, 'used', null, 'pbox ok', { c: 1 }); s.box(276, 130, 104, 48, 'back', null, 'pbox', { c: 1 }); s.arrow('M124 92L270 54'); s.arrow('M124 112L270 150'); s.t(190, 58, 'paid', 'lb'); s.t(178, 152, 'not paid', 'lb'); s.arrow('M328 76V126', 'ar dash'); s.t(318, 105, 'cancelled', 'lb', 'end'); s.t(200, 208, 'the same three states as a held phone or seat', 'nm sm');
  } };
DG.split = { h: 224, alt: 'Three ways to refund the cap',
  draw(s) {
    [['full price', '249.00', 'she earns money with returns', 'err'], ['take back the whole coupon', '149.00', 'she is angry', 'err'], ['her part of the coupon', '224.02', 'fair, and the sum fits', 'ok']].forEach(([a, b, c, k], i) => { const y = 8 + i * 58; s.box(8, y, 384, 50, null, null, 'pbox ' + k); s.t(22, y + 22, a, 'nm sm', 'start'); s.t(22, y + 41, c, 'lb', 'start'); s.t(378, y + 31, b, 'val', 'end'); }); s.t(200, 206, 'how much for the cap?', 'nm sm');
  } };
DG.viral = { h: 240, alt: 'Four walls around a coupon',
  draw(s) {
    [['who', 'new customers, once', 'by phone and card'], ['how often', '5,000 uses', 'in the UPDATE'], ['how much', '5 lakh rupees', 'in the UPDATE'], ['how long', 'until Sunday, 23:59', 'server time']].forEach(([a, b, c], i) => { const y = 8 + i * 50; s.box(8, y, 384, 43, null, null, i === 2 ? 'pbox on' : 'pbox'); s.t(22, y + 27, a, 'nm sm', 'start'); s.t(108, y + 27, b, 'nm sm', 'start'); s.t(378, y + 27, c, 'lb', 'end'); }); s.t(200, 228, 'most people forget the third one', 'nm sm');
  } };
