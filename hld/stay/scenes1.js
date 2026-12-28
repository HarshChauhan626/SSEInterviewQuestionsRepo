const NX = [58, 153, 247, 342], ND = ['Fri', 'Sat', 'Sun', 'Mon'];
SC.play = {
  h: 392, alt: 'Four nights with one room each. Guests hold nights, pay, or lose them again',
  params: [{ k: 'x', label: 'What happens?', opts: ['all goes well', 'two want Saturday', 'nobody pays', 'the hotel says no'], def: 'all goes well' }],
  build(s) {
    const x = s.p.x, N = NX.map((c, i) => s.box(c - 42, 30, 84, 92, ND[i], null, 'chan', { c: 1 })), L = NX.map(c => s.t(c, 98, 'free', 'nm sm')), A = s.node(74, 196, 'user', 'Asha', null, 'pbox', 88, 66), B = s.node(326, 196, 'user', 'Ravi', null, 'pbox', 88, 66), ta = s.t(74, 252, '', 'lb'), tb = s.t(326, 252, '', 'lb'), M = s.node(200, 196, 'credit-card', 'payment', null, 'mbox', 92, 66), msg = s.t(200, 298, '', 'nm sm'), foot = s.t(200, 366, '', 'big');
    s.hide(M); const set = (I, k, t, at) => I.forEach((i, j) => { s.cls(N[i], k, at + j * .12); s.txt(L[i], t, at + j * .12); s.pop(L[i], at + j * .12); });
    s.step('One room, four nights. A booking is not “the room”. It is the room on certain nights.', null, () => { N.forEach((n, i) => s.pop(n, i * .1)); s.w(.8); });
    s.step('Asha wants Friday to Sunday. That is two nights: Friday and Saturday. Both are free, so both are held for ten minutes.', null, () => { s.cls(A, 'pbox on', .1); GO(s, A, N[0], '1', 'val', .5, .2); GO(s, A, N[1], '2', 'val', .5, .3); set([0, 1], 'parkbox', 'held', .8); s.txt(ta, 'pay before 12:10', 1); s.w(1.4); });
    if (x === 'two want Saturday') {
      s.step('At the same moment, Ravi wants Saturday to Monday. Sunday is free. Saturday is not.', null, () => { s.cls(B, 'pbox on', .1); GO(s, B, N[1], '1', 'err', .5, .2); GO(s, B, N[2], '2', 'val', .5, .3); s.shake(N[1], .8); s.w(1.4); });
      s.step('Two nights or nothing. He does not get Sunday alone. He reads “sold out” and sees other dates, before he has paid anything.', null, () => { s.cls(B, 'pbox err', .1); s.txt(tb, 'sold out', .1); s.pop(N[2], .4); s.txt(msg, 'Sunday stays free', .5); s.txt(foot, 'all nights, or none', .7); s.w(1.1); }); return;
    }
    if (x === 'nobody pays') {
      s.step('Asha closes the app. Ten minutes pass. She has not pressed “pay”.', null, () => { s.cls(A, 'chip', .3); s.txt(ta, '12:10, time is over', .4); s.w(.9); });
      s.step('A small job finds the old hold and gives both nights back. Now Ravi can have Saturday and Sunday.', null, () => { set([0, 1], 'chan', 'free', .1); s.cls(B, 'pbox on', .8); GO(s, B, N[1], '1', 'val', .5, .9); GO(s, B, N[2], '2', 'val', .5, 1); set([1, 2], 'parkbox', 'held', 1.5); s.txt(foot, 'a hold has an end', 1.6); s.w(2.1); }); return;
    }
    s.step('She presses “pay”. From now on the ten minutes do not count any more. Her money is reserved, but not yet taken.', null, () => { s.show(M, .1); GO(s, A, M, 'pay', 'val', .5, .4); s.txt(ta, 'paying', .5); s.txt(msg, 'money: reserved', 1); s.w(1.3); });
    if (x === 'the hotel says no') {
      s.step('This room comes from another company. We ask it, and it says no: sold a second ago at the reception.', null, () => { s.cls([N[0], N[1]], 'chan err', .2); s.shake(N[0], .3); s.shake(N[1], .3); s.txt(msg, 'the hotel: no', .3); s.w(1); });
      s.step('So we go back, step by step: free the money, give up the nights, tell Asha. She has not paid a rupee.', null, () => { GO(s, M, A, 'freed', 'ready', .5, .1); s.txt(msg, 'money: freed', .6); set([0, 1], 'chan', 'closed', .7); s.txt(ta, 'sorry, not paid', 1); s.txt(foot, 'each step has a way back', 1.1); s.w(1.5); }); return;
    }
    s.step('The hotel says yes. Now the money is taken, the nights are sold, and the confirmation goes out.', null, () => { set([0, 1], 'donebox', 'sold', .2); s.txt(msg, 'money: taken', .4); s.cls(A, 'pbox ok', .6); s.txt(ta, 'booked', .6); s.txt(foot, 'hold, reserve, confirm, take', .8); s.w(1.2); });
  }
};

SC.search = {
  h: 384, alt: 'A search goes to an index that is a little old. Before booking, the database is asked',
  build(s) {
    const U = s.node(50, 70, 'smartphone', 'phone', null, 'chip', 80, 66), I = s.box(130, 24, 258, 126, 'search index', null, 'chan'), H = ['Sea View', 'Palm Inn', 'Casa Rio', 'Old Fort'].map((t, i) => s.box(142 + (i % 2) * 120, 60 + (i / 2 | 0) * 42, 114, 34, null, null, 'pbox')), ht = ['Sea View', 'Palm Inn', 'Casa Rio', 'Old Fort'].map((t, i) => s.t(199 + (i % 2) * 120, 82 + (i / 2 | 0) * 42, t, 'nm sm')), D = s.node(326, 246, 'database', 'database', null, 'chan', 104, 66), dl = s.t(326, 302, 'Palm Inn: 1 left', 'mono'), W = s.wire('M326 210V156', 'ar dash'), wl = s.t(316, 186, 'changes, seconds later', 'lb', 'end'), S = s.node(92, 246, 'server', 'booking', null, 'mbox', 96, 66), msg = s.t(92, 302, '', 'nm sm'), foot = s.t(200, 362, '', 'big');
    s.step('A guest looks for “Goa, 10 to 13 January, with a pool”. The words, the place and the dates are all in one index, made for searching.', null, () => { s.pkt([92, 70], [128, 70], '?', 'val', .5, .1); s.cls(I, 'chan on', .6); s.w(1); });
    s.step('Two hotels fit. The answer comes in a few hundredths of a second, and the database has not been asked.', null, () => { s.cls([H[0], H[3]], 'chip', .1); s.cls([H[1], H[2]], 'pbox ok', .2); s.pop([H[1], H[2]], .2, 1.06); s.pkt([128, 70], [92, 70], '2', 'done', .5, .7); s.w(1.6); });
    s.step('Somebody books the last room in Palm Inn. The database knows it at once. The index hears of it some seconds later.', null, () => { s.cls(I, 'chan', .1); s.txt(dl, 'Palm Inn: 0 left', .3); s.pop(dl, .3); s.cls(D, 'chan warn', .3); s.pop(wl, .6); s.w(1.1); });
    s.step('In between, our guest presses “book Palm Inn”. The booking does not believe the index. It asks the database.', null, () => { s.pkt([50, 106], [80, 210], 'book', 'val', .6, .1); GO(s, S, D, '1 room?', 'val', .6, .8); s.w(1.6); });
    s.step('Sorry, just sold. He sees Casa Rio instead. That happens rarely, and it is much better than two guests at one bed.', null, () => { GO(s, D, S, 'no', 'err', .5, .1); s.txt(msg, 'just sold', .6); s.cls(H[1], 'pbox err', .7); s.pop(H[2], 1, 1.06); s.txt(foot, 'the index may be old, the booking not', .9); s.w(1.5); });
  }
};

SC.nights = {
  h: 392, alt: 'Two guests lock nights in a different order and block each other. With the same order, one waits and both finish',
  build(s) {
    const N = NX.map((c, i) => s.box(c - 42, 24, 84, 78, ND[i], null, 'chan', { c: 1 })), L = NX.map(c => s.t(c, 82, '1 left', 'mono')), A = s.node(80, 188, 'user', 'Asha', null, 'pbox', 96, 66), B = s.node(320, 188, 'user', 'Ravi', null, 'pbox', 96, 66), wa = s.t(80, 244, 'Fri, Sat', 'lb'), wb = s.t(320, 244, 'Sat, Fri', 'lb'), msg = s.t(200, 292, '', 'nm sm'), foot = s.t(200, 368, '', 'big');
    s.step('Each night has its own number of free rooms. Asha and Ravi both want Friday and Saturday, and one room is left.', null, () => { L.forEach((l, i) => s.pop(l, i * .1)); s.w(.8); });
    s.step('Suppose each takes the nights one by one, in any order. Asha has locked Friday, Ravi has locked Saturday.', null, () => { GO(s, A, N[0], '1', 'val', .5, .1); GO(s, B, N[1], '1', 'vio', .5, .1); s.cls(N[0], 'chan on', .6); s.cls(N[1], 'chan warn', .6); s.w(1); });
    s.step('Now Asha waits for Saturday, and Ravi waits for Friday. Nobody can go on. This is a deadlock, and the database has to stop one of them.', null, () => { s.cls([A, B], 'pbox warn', .1); s.txt(wa, 'waits for Sat', .1); s.txt(wb, 'waits for Fri', .1); s.shake(A, .3); s.shake(B, .3); s.txt(foot, 'both wait for ever', .5); s.w(1.1); });
    s.step('The cure is an order. Everybody locks from the first night to the last. Asha is first and gets both. Ravi waits at Friday and holds nothing.', 'ORDER BY night', () => { s.txt(foot, '', .05); s.cls([A, B], 'pbox', .05); s.cls([N[0], N[1]], 'chan', .05); s.txt(wa, 'Fri, then Sat', .1); s.txt(wb, 'Fri, then Sat', .1); GO(s, A, N[0], '1', 'val', .4, .2); s.cls(N[0], 'chan on', .6); GO(s, A, N[1], '2', 'val', .4, .7); s.cls(N[1], 'chan on', 1.1); s.cls(B, 'pbox warn', 1.1); s.w(1.5); });
    s.step('Two nights wanted, two rows changed. Asha’s booking is written.', 'held + sold < total', () => { [0, 1].forEach(i => { s.txt(L[i], '0 left', .2 + i * .2); s.pop(L[i], .2 + i * .2); s.cls(N[i], 'parkbox', .2 + i * .2); }); s.cls(A, 'pbox ok', .7); s.txt(msg, 'wanted 2, changed 2', .5); s.w(1.1); });
    s.step('Then it is Ravi’s turn. Two wanted, none changed. So everything is taken back, and he sees other dates.', null, () => { GO(s, B, N[0], '1', 'err', .5, .1); s.shake(N[0], .7); s.cls(B, 'pbox err', .8); s.txt(msg, 'wanted 2, changed 0', .7); s.txt(foot, 'count the rows, then decide', .9); s.w(1.3); });
  }
};

SC.price = {
  h: 380, alt: 'Four suppliers are asked at the same time. After 800 milliseconds the answer goes out with what is there',
  build(s) {
    const S = ['our hotels', 'supplier B', 'supplier C', 'supplier D'], full = [40, 90, 246, 246], bars = S.map((n, i) => { const y = 44 + i * 44; s.t(12, y + 13, n, 'nm sm', 'start'); return s.bar(106, y, 0, 18, 'ready', 280); }), r = S.map((_, i) => s.t(380, 38 + i * 44, '', 'mono', 'end')), cut = s.wire('M288 26V214', 'bad'), cl = s.t(288, 232, '800 ms', 'lb'), msg = s.t(200, 262, '', 'nm sm'), P = s.box(60, 280, 280, 44, null, null, 'pbox'), pt = s.t(200, 307, 'prices for the guest', 'nm sm'), foot = s.t(200, 360, '', 'big'); s.over(cut); s.hide([P, pt]);
    s.step('The guest opens a hotel. The same room is sold by four companies. We ask all of them at the same moment, not one after the other.', 'suppliers.map(one)', () => { bars.forEach((b, i) => s.wd(b, 20, .3, .1 + i * .08)); s.w(.8); });
    s.step('Two are quick. The others are still thinking.', null, () => { s.wd(bars[0], full[0], .2, .1); s.cls(bars[0], 'done', .35); s.txt(r[0], '₹4,300', .35); s.wd(bars[1], full[1], .5, .1); s.cls(bars[1], 'done', .65); s.txt(r[1], '₹4,200', .65); [2, 3].forEach(i => s.wd(bars[i], 120, .7, .1)); s.w(1.1); });
    s.step('After 800 milliseconds we stop waiting. A guest does not wait four seconds because one computer somewhere is slow.', 'AbortSignal.timeout(wait)', () => { [2, 3].forEach(i => { s.wd(bars[i], 182, .8, .1); s.cls(bars[i], 'hot', .95); }); s.pop(cl, .95); s.w(1.3); });
    s.step('For C we still have a price from ten minutes ago. We show it as “from”, not as a promise. D has nothing, so D is missing today.', 'cache.get(s.name + room)', () => { s.txt(r[2], '₹4,100 old', .2); s.pop(r[2], .3); s.txt(r[3], '–', .4); s.show([P, pt], .5); s.w(1); });
    s.step('When the guest chooses C, we ask C once more, and only then hold the room. If the price has changed, he sees it before he pays.', null, () => { s.txt(msg, 'ask C again', .1); s.cls(bars[2], '', .2); s.txt(r[2], '₹4,150 now', .8); s.pop(r[2], .8); s.txt(pt, 'was ₹4,100, now ₹4,150. Go on?', .9); s.cls(P, 'pbox on', .9); s.txt(foot, 'show quickly, check before money', 1.1); s.w(1.5); });
  }
};
