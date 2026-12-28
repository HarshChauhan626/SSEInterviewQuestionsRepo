SC.play = {
  h: 396, alt: 'A payment from the wallet of Asha to a shop, with two entries that add up to zero',
  params: [{ k: 'x', label: 'What happens?', opts: ['all goes well', 'too little money', 'pressed twice', 'the bank is silent'], def: 'all goes well' }],
  build(s) {
    const x = s.p.x, A = s.node(58, 58, 'user', 'Asha', '400', 'pbox', 92, 84), W = s.node(200, 58, 'server', 'wallet', null, 'mbox', 92, 68), S = s.node(342, 58, 'building', 'shop', '0', 'pbox', 92, 84), L = s.box(20, 132, 360, 146, 'ledger', null, 'chan'), rows = [0, 1].map(i => [s.t(40, 184 + i * 34, '', 'nm sm', 'start'), s.t(360, 184 + i * 34, '', 'mono', 'end')]), sum = [s.t(40, 262, '', 'lb', 'start'), s.t(360, 262, '', 'val', 'end')], st = s.t(200, 312, '', 'nm'), foot = s.t(200, 374, '', 'big'), msg = s.t(200, 340, '', 'lb'); LINK(s, A, W); LINK(s, W, S);
    const book = at => { s.txt(rows[0][0], 'Asha', at); s.txt(rows[0][1], '−250', at); s.txt(rows[1][0], 'shop', at + .2); s.txt(rows[1][1], '+250', at + .2); s.txt(sum[0], 'together', at + .4); s.txt(sum[1], '0', at + .4); s.pop(sum[1], at + .4); };
    s.step('Asha has 400 rupees in her wallet. She pays 250 in a shop.', null, () => { s.pop(A, .1); GO(s, A, W, '250', 'val', .6, .4); s.w(1.3); });
    if (x === 'too little money') {
      s.step('Wait, let us say she already spent 200 this morning. There are only 200 left. The database looks at the balance in the same step in which it takes the money.', null, () => { s.txt(A.s, '200', .1); s.pop(A.s, .1); s.txt(rows[0][0], 'Asha', .6); s.txt(rows[0][1], '200 − 250 = −50 ?', .6); s.w(1); });
      s.step('Below zero is forbidden by a rule in the table. Everything is undone, also the parts that have already worked. No entry is left.', null, () => { s.cls(L, 'chan err', .2); s.shake(L, .2); s.txt(rows[0][0], '', .7); s.txt(rows[0][1], '', .7); s.cls(L, 'chan', .9); s.txt(st, 'not enough money', .7); s.txt(foot, 'all of it, or nothing', .8); s.w(1.2); }); return;
    }
    if (x === 'the bank is silent') {
      s.step('This time the shop has an account at another bank, and the money goes through UPI. We take 250 from Asha and ask the bank.', null, () => { s.txt(rows[0][0], 'Asha', .1); s.txt(rows[0][1], '−250', .1); s.txt(rows[1][0], 'on the way', .3); s.txt(rows[1][1], '+250', .3); s.txt(sum[0], 'together', .5); s.txt(sum[1], '0', .5); s.txt(A.s, '150', .3); GO(s, W, S, '250', 'val', .6, .6); s.w(1.4); });
      s.step('No answer. Has the shop got the money, or not? We do not know. So we do not say “failed” and we do not say “success”.', null, () => { s.cls(S, 'pbox warn', .2); s.txt(S.s, '?', .2); s.txt(st, 'pending', .3); s.pop(st, .3); s.w(.9); });
      s.step('We ask again, with the same number, until there is an answer. The 250 wait on an account of their own, where everybody can see them.', null, () => { s.pkt([246, 50], [296, 50], '?', 'ready', .4, .1); s.pkt([296, 66], [246, 66], 'yes', 'done', .4, .7); s.cls(S, 'pbox ok', 1.1); s.txt(S.s, '250', 1.1); s.txt(rows[1][0], 'shop', 1.1); s.txt(st, 'success', 1.2); s.txt(foot, 'not knowing is a state too', 1.3); s.w(1.7); }); return;
    }
    s.step('One step in the database writes two lines: minus 250 for Asha, plus 250 for the shop. Together they are zero.', null, () => { book(.1); s.w(.9); });
    s.step('Both balances change in the same step. There is no moment in which the money is gone here and not yet there.', null, () => { s.txt(A.s, '150', .1); s.txt(S.s, '250', .1); s.pop([A, S], .1); s.cls([A, S], 'pbox ok', .1); s.txt(st, 'success', .4); s.w(.8); });
    if (x === 'pressed twice') {
      s.step('The network was slow, and Asha did not see the answer. She presses “pay” again. The app sends the same number as before: 7f3a.', null, () => { s.cls([A, S], 'pbox', .1); s.txt(st, '', .1); GO(s, A, W, '7f3a', 'hot', .6, .2); s.w(1.1); });
      s.step('The number is already in the table. So nothing is booked, and she gets the old answer: paid. One press or five, the same result.', null, () => { s.cls(W, 'mbox on', .1); GO(s, W, A, 'paid', 'done', .6, .3); s.cls(A, 'pbox ok', .9); s.txt(st, 'success, once', .9); s.txt(foot, 'the number makes it safe to try again', 1); s.w(1.4); });
    } else s.step('Nothing is ever changed or deleted here. If the shop gives money back tomorrow, that will be two new lines.', null, () => { s.txt(foot, 'money moves, it never appears', .2); s.w(.7); });
  }
};

SC.ledger = {
  h: 392, alt: 'A balance that is overwritten loses its history. Two entries for each payment always add up to zero',
  build(s) {
    const N = ['Asha', 'shop', 'bank'], X = [70, 200, 330], C = N.map((n, i) => s.box(X[i] - 58, 30, 116, 58, n, null, 'pbox')), b = X.map((x, i) => s.t(x + 44, 74, ['400', '0', '−400'][i], 'val', 'end')), E = [[['+400', 0], ['−400', 2], 'top up'], [['−250', 0], ['+250', 1], 'pays'], [['+50', 0], ['−50', 1], 'refund'], [['−230', 1], ['+230', 2], 'shop cash out']], y = i => 136 + i * 38, rb = E.map((_, i) => s.box(8, y(i) - 18, 384, 32, null, null, 'lane')), rt = E.map((e, i) => [s.t(X[e[0][1]] + 44, y(i) + 3, e[0][0], 'mono', 'end'), s.t(X[e[1][1]] + 44, y(i) + 3, e[1][0], 'mono', 'end')]), rn = E.map((e, i) => s.t(16, y(i) + 3, e[2], 'lb', 'start')), msg = s.t(200, 304, '', 'nm sm'), foot = s.t(200, 374, '', 'big'), m2 = s.t(200, 332, '', 'mono'); E.forEach((_, i) => s.hide([rb[i], ...rt[i], rn[i]])); const row = (i, at) => { s.show([rb[i], ...rt[i], rn[i]], at); s.pop(rt[i], at + .2); };
    s.step('Three accounts. “Bank” is our money at the real bank. It is minus 400, because Asha has given us 400 and we owe them to her.', null, () => { row(0, .3); s.w(.9); });
    s.step('She pays 250. Two entries: minus for her, plus for the shop. Each row adds up to zero, always.', "-25000", () => { row(1, .1); s.txt(b[0], '150', .4); s.txt(b[1], '250', .4); s.txt(msg, '−250 + 250 = 0', .5); s.w(1); });
    s.step('One thing was broken, and the shop gives back 50. We do not touch the old row. We add a new one.', null, () => { row(2, .1); s.txt(b[0], '200', .4); s.txt(b[1], '200', .4); s.txt(msg, 'a refund is a new payment', .5); s.w(1); });
    s.step('Now the shop wants 230 on its real bank account. But there are only 200. The rule in the table stops it.', 'CHECK refuses', () => { s.show([rb[3], ...rt[3], rn[3]], .1); s.cls(rb[3], 'lane err', .3); s.shake(rb[3], .3); s.fade([rb[3], ...rt[3], rn[3]], .25, .3, .8); s.txt(msg, '200 − 230 < 0: refused', .4); s.w(1.2); });
    s.step('The sum of all balances is zero, at every moment. If it is not, we know within a minute that something is wrong, and not after a year.', null, () => { s.pop(b, .2); s.txt(m2, '200 + 200 − 400 = 0', .3); s.txt(msg, '', .1); s.txt(foot, 'mistakes cannot hide', .6); s.w(1); });
    s.step('With only one number for each account, you would see 200 and could not say why. Here, every rupee has a row.', null, () => { rb.slice(0, 3).forEach((r, i) => s.cls(r, 'lane on', .1 + i * .15)); s.txt(foot, 'the entries are the truth, the balance is a copy', .5); s.w(.9); });
  }
};

SC.order = {
  h: 372, alt: 'Two payments from one wallet at the same moment must wait for each other. A big shop is split into several accounts',
  build(s) {
    const W = s.box(140, 30, 120, 70, 'wallet', null, 'chan'), b = s.t(200, 82, '400', 'huge'), P = [s.node(56, 66, 'smartphone', 'phone', '300', 'pbox', 84, 80), s.node(344, 66, 'monitor', 'laptop', '300', 'pbox', 84, 80)], r = [s.t(56, 126, '', 'mono'), s.t(344, 126, '', 'mono')], msg = s.t(200, 160, '', 'nm sm'), key = s.icon(200, 124, 'lock', 22), Q = Array.from({ length: 8 }, (_, i) => s.tok('', 36 + i * 24, 236, 'ready', 9)), shop = s.box(250, 206, 130, 60, 'big shop', null, 'pbox'), sub = [0, 1, 2, 3].map(i => s.box(250 + (i % 2) * 68, 206 + (i / 2 | 0) * 34, 62, 28, null, null, 'pbox')), st = sub.map((o, i) => s.t(o.cx, o.cy + 5, 'part ' + (i + 1), 'lb')), m2 = s.t(200, 300, '', 'nm sm'), foot = s.t(200, 354, '', 'big'); s.hide([key, ...Q, shop, ...sub, ...st]); LINK(s, P[0], W); LINK(s, P[1], W);
    s.step('Asha has 400. At the same moment, 300 are paid with her phone and 300 with her laptop.', null, () => { s.pop(P, .2); s.w(.7); });
    s.step('If both read the balance first, both see 400 and both say “that is enough”. In the end, the wallet has minus 200.', null, () => { s.txt(r[0], '400 is enough', .2); s.txt(r[1], '400 is enough', .3); s.txt(b, '−200', .8); s.cls(W, 'chan err', .8); s.shake(W, .8); s.w(1.3); });
    s.step('So the first one locks the row of the wallet. The other one has to wait, for a few milliseconds.', null, () => { s.txt(b, '400', .1); s.cls(W, 'chan on', .1); s.txt(r[0], 'has the lock', .2); s.txt(r[1], 'waits', .3); s.show(key, .2); s.cls(P[1], 'pbox warn', .3); s.w(.9); });
    s.step('Then it is the turn of the second one. It sees 100, and that is not enough.', 'CHECK (balance >= 0', () => { s.txt(b, '100', .1); s.cls(P[0], 'pbox ok', .1); s.txt(r[0], 'paid', .1); s.txt(r[1], 'too little', .7); s.cls(P[1], 'pbox err', .7); s.shake(P[1], .7); s.txt(msg, 'one wallet: one after the other', .8); s.w(1.3); });
    s.step('For one person, this is perfect. But a big shop gets 2,000 payments a second. All of them wait for the same row.', null, () => { s.fade(key, 0, .2, .1); s.show([...Q, shop], .1); Q.forEach((q, i) => s.pop(q, .3 + i * .05)); s.cls(shop, 'pbox err', .8); s.txt(m2, 'everybody wants the same lock', .8); s.w(1.2); });
    s.step('So the shop gets several accounts inside, and each payment takes one by chance. When it wants to know its balance, we add them up.', null, () => { s.fade(shop, 0, .2, .1); s.show([...sub, ...st], .3); Q.forEach((q, i) => { s.mv(q, sub[i % 4].cx, sub[i % 4].cy, .4, .5 + i * .06); s.fade(q, 0, .15, .9 + i * .06); }); s.cls(sub, 'pbox ok', 1.3); s.txt(m2, 'four rows, four locks', .6); s.txt(foot, 'taking money: strict. Getting money: spread', 1); s.w(1.6); });
  }
};
