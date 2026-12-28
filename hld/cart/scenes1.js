SC.play = {
  h: 400, alt: 'A cart with three items, a coupon and a total, and the check when ordering',
  params: [{ k: 'x', label: 'What happens?', opts: ['all goes well', 'the price changed', 'the coupon is gone', 'she adds a second one'], def: 'all goes well' }],
  build(s) {
    const x = s.p.x, I = [['shirt', '499'], ['cap', '249'], ['socks', '249']], C = s.box(8, 14, 236, 236, 'cart of Asha', null, 'pbox'), it = I.map(([n, p], i) => [s.t(24, 68 + i * 34, n, 'nm sm', 'start'), s.t(228, 68 + i * 34, p, 'mono', 'end')]), cl = [s.t(24, 180, '', 'nm sm', 'start'), s.t(228, 180, '', 'mono', 'end')], ln = s.over(s.wire('M24 200H228')), tl = s.t(24, 228, 'total', 'nm', 'start'), tot = s.t(228, 230, '997', 'nm', 'end'), P = s.node(324, 56, 'coins', 'prices', null, 'mbox', 104, 64), K = s.node(324, 136, 'sparkles', 'coupons', null, 'mbox', 104, 64), S = s.node(324, 216, 'boxes', 'stock', null, 'mbox', 104, 64), B = s.box(8, 268, 236, 40, 'order', null, 'chip', { c: 1 }), msg = s.t(200, 338, '', 'nm sm'), foot = s.t(200, 384, '', 'big'); [56, 136, 216].forEach(y => s.wire(`M246 ${y}H268`, 'dash'));
    const ok = (n, at) => { s.cls(n, 'mbox ok', at); s.pop(n, at); };
    s.step('Three things in the cart. The cart itself only knows what and how many. The prices are looked up each time.', null, () => { it.forEach((q, i) => s.pop(q, i * .1)); s.pkt([270, 56], [230, 90], '499', 'ready', .4, .5); s.w(1.1); });
    s.step('She types DIWALI. The rule says: 100 off, if the cart is worth at least 500. It is.', null, () => { s.pkt([246, 136], [270, 136], '?', 'ready', .3, .1); s.cls(K, 'mbox on', .5); s.txt(cl[0], 'DIWALI', .7); s.txt(cl[1], '−100', .7); s.cls(cl[1], 'val', .7); s.txt(tot, '897', .9); s.pop(tot, .9); s.w(1.3); });
    if (x === 'she adds a second one') {
      s.step('She has another code: TWENTY, 20 percent off. Two big coupons together are not allowed.', null, () => { s.cls(K, 'mbox warn', .3); s.shake(K, .3); s.txt(msg, 'DIWALI 100, or TWENTY 150 at most', .4); s.w(.9); });
      s.step('So the system takes the better one for her: 20 percent of 997 would be 199, but the rule says 150 at most. That is more than 100.', null, () => { s.txt(cl[0], 'TWENTY', .2); s.txt(cl[1], '−150', .2); s.txt(tot, '847', .4); s.pop(tot, .4); s.txt(foot, 'the best allowed coupon, by itself', .7); s.w(1.1); }); return;
    }
    s.step('She presses “order”. Now everything is checked once more: price, coupon, stock. The cart was only a wish list.', null, () => { s.cls(B, 'chip on', .1); [P, K, S].forEach((n, i) => { const bad = (x === 'the price changed' && i === 0) || (x === 'the coupon is gone' && i === 1); if (bad) { s.cls(n, 'mbox err', .4 + i * .25); s.shake(n, .4 + i * .25); } else ok(n, .4 + i * .25); }); s.w(1.4); });
    if (x === 'the price changed') { s.step('The shirt costs 549 since ten minutes. She has seen 897, and now it would be 947. So the order stops here.', null, () => { s.txt(it[0][1], '549', .2); s.pop(it[0][1], .2); s.txt(tot, '947', .5); s.cls(B, 'chip err', .5); s.txt(msg, 'seen 897, now 947', .5); s.w(1); });
      s.step('She sees the new price and decides again. Nobody pays an amount that was never on the screen.', null, () => { s.txt(foot, 'no surprise on the bill', .3); s.w(.7); });
    } else if (x === 'the coupon is gone') { s.step('A minute ago, somebody else took the last DIWALI. That is why we count uses only when ordering, and not when somebody types the code.', null, () => { s.txt(cl[1], '0', .2); s.txt(tot, '997', .4); s.cls(B, 'chip err', .4); s.txt(msg, 'DIWALI is used up', .4); s.w(1); });
      s.step('We say it clearly and offer the next best coupon. The things in her cart stay where they are.', null, () => { s.txt(foot, 'typed is not used', .3); s.w(.7); });
    } else s.step('All three say yes. Prices and discount are copied into the order. From now on, nobody can change them.', null, () => { s.cls(B, 'chip ok', .1); s.txt(msg, 'order 71: 897 rupees', .2); s.txt(foot, 'cart: a wish. Order: a promise', .5); s.w(.9); });
  }
};

SC.merge = {
  h: 372, alt: 'A guest cart and an account cart are merged. The larger number counts, not the sum',
  build(s) {
    const G = s.box(8, 34, 184, 112, 'phone, as a guest', null, 'pbox'), A = s.box(208, 34, 184, 112, 'account, last week', null, 'chan'), g = [['milk', '3'], ['book', '1']], a = [['shoes', '1'], ['milk', '2']], tg = g.map(([n, c], i) => [s.t(24, 88 + i * 30, n, 'nm sm', 'start'), s.t(176, 88 + i * 30, c, 'val', 'end')]), ta = a.map(([n, c], i) => [s.t(224, 88 + i * 30, n, 'nm sm', 'start'), s.t(376, 88 + i * 30, c, 'val', 'end')]), M = s.box(98, 178, 204, 124, 'one cart', null, 'pbox on'), tm = [0, 1, 2].map(i => [s.t(114, 230 + i * 28, '', 'nm sm', 'start'), s.t(286, 230 + i * 28, '', 'val', 'end')]), msg = s.t(200, 326, '', 'nm sm'), foot = s.t(200, 358, '', 'big'); s.hide(M); const set = (i, n, c, at) => { s.txt(tm[i][0], n, at); s.txt(tm[i][1], c, at); s.pop(tm[i], at); };
    s.step('Asha puts milk and a book into the cart, without being logged in. In her account, there is still something from last week.', null, () => { s.pop(G, .1, 1.04); s.pop(A, .5, 1.04); s.w(1); });
    s.step('Now she logs in. Throwing one of the carts away would be bad. She sees an empty cart and goes away.', null, () => { s.fade([G, ...tg.flat()], .3, .3, .2); s.shake(G, .3); s.fade([G, ...tg.flat()], 1, .3, 1); s.w(1.4); });
    s.step('So we put both together. Shoes and book are easy, they are only in one of them.', 'out.set(g.id', () => { s.show(M, .1); set(0, 'shoes', '1', .4); set(2, 'book', '1', .7); s.w(1.1); });
    s.step('Milk is in both: 2 and 3. Do we add? Then she would have 5, although she never wanted 5. We take the larger number.', 'Math.max(a.count, g.count)', () => { s.cls([tg[0][1], ta[1][1]], 'val', .1); s.pop([tg[0][1], ta[1][1]], .2); set(1, 'milk', '3', .7); s.txt(msg, '3, not 2 + 3', .8); s.w(1.2); });
    s.step('This has another advantage. If the app sends the guest cart twice, because the network was bad, nothing changes the second time.', null, () => { s.flow([[100, 148], [160, 200]], 'again', 'hot', .5, .1); s.pop(tm[1], .8); s.txt(msg, 'once or twice: the same result', .7); s.w(1.2); });
    s.step('With a sum, the milk would grow with each try: 5, 8, 11. Choose operations that you can repeat.', null, () => { s.txt(msg, 'sum: 5, 8, 11 …', .1); s.txt(foot, 'merge so that repeating is harmless', .4); s.w(.8); });
  }
};

SC.price = {
  h: 368, alt: 'The cart stores product and count. The price comes from the price service and is compared when ordering',
  build(s) {
    const C = s.box(8, 34, 150, 92, 'cart', null, 'chan'), ct = [s.t(24, 92, 'shirt', 'nm sm', 'start'), s.t(142, 92, '× 2', 'mono', 'end')], P = s.box(242, 34, 150, 92, 'price list', null, 'mbox'), pt = [s.t(258, 92, 'shirt', 'nm sm', 'start'), s.t(376, 92, '499', 'val', 'end')], S = s.box(104, 164, 192, 92, 'on her screen', null, 'pbox'), st = [s.t(120, 214, '2 × 499', 'mono', 'start'), s.t(280, 240, '998', 'nm', 'end')], old = s.t(142, 116, '', 'lb', 'end'), msg = s.t(200, 292, '', 'nm sm'), foot = s.t(200, 350, '', 'big'), m2 = s.t(200, 318, '', 'mono'); s.wire('M84 128L150 160', 'ar'); s.wire('M316 128L250 160', 'ar');
    s.step('What belongs into the cart? The product and how many. The price comes from the price list, each time the cart is opened.', null, () => { s.pop(C, .1, 1.04); s.pop(P, .3, 1.04); s.pop(S, .6, 1.04); s.w(1); });
    s.step('If we had stored the price in the cart, it would still be the one from last week. Carts lie around for months.', null, () => { s.txt(old, '399 last week', .2); s.shake(old, .3); s.txt(msg, 'a stored price gets old', .3); s.w(.9); });
    s.step('Only one use for the old price: “This has become 100 more expensive.” That is a friendly hint, not a promise.', '"notes"', () => { s.txt(msg, 'was 399, is now 499', .2); s.w(.7); });
    s.step('She reads the screen for five minutes. Meanwhile, the price changes. Her screen does not know that.', null, () => { s.txt(old, '', .1); s.txt(msg, '', .1); s.txt(pt[1], '549', .4); s.pop(pt[1], .4); s.cls(P, 'mbox warn', .4); s.w(.9); });
    s.step('She presses “order”. The app also sends the total that she has seen: 998. The server calculates again: 1,098. Not equal, so stop.', '"total": 89800}', () => { s.cls(S, 'pbox warn', .1); s.txt(m2, 'seen 998, now 1,098', .3); s.cls(S, 'pbox err', .8); s.shake(S, .8); s.txt(msg, 'price_changed', .8); s.w(1.3); });
    s.step('After her yes, the price is copied into the order. The order is a photo, the cart is a window.', null, () => { s.cls(S, 'pbox ok', .4); s.txt(st[0], '2 × 549', .1); s.txt(st[1], '1,098', .1); s.txt(m2, '', .1); s.txt(msg, 'order 71: 2 × 549, for ever', .4); s.txt(foot, 'look it up in the cart, copy it into the order', .7); s.w(1); });
  }
};
