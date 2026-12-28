SC.play = {
  h: 396, alt: 'An order travels from the phone to a small store, is picked, packed and brought home within ten minutes',
  params: [{ k: 'x', label: 'What happens?', opts: ['all goes well', 'milk is missing', 'too many orders'], def: 'all goes well' }],
  build(s) {
    const x = s.p.x, U = s.node(48, 56, 'smartphone', 'Asha', null, 'chip', 78, 64), S = s.box(104, 14, 190, 190, 'store 12', null, 'chan'), it = [['milk', '3'], ['bread', '8'], ['eggs', '5']].map(([n, q], i) => ({ n: s.t(122, 66 + i * 44, n, 'nm sm', 'start'), q: s.t(276, 66 + i * 44, q, 'val', 'end'), b: s.bar(122, 74 + i * 44, 154, 6, 'ready', 154) })), R = s.node(346, 56, 'route', 'rider', null, 'mbox', 78, 64), H = s.node(346, 160, 'map-pin', 'door', null, 'chip', 78, 64), msg = s.t(200, 322, '', 'nm sm'), foot = s.t(200, 376, '', 'big'), T = s.bar(20, 268, 0, 16, 'run', 360), tm = s.t(20, 258, 'minutes', 'lb', 'start'), n = s.t(380, 258, '0 of 10', 'mono', 'end'); s.wire('M89 56H100', 'ar'); s.wire('M296 56H304', 'ar'); s.wire('M346 90V124', 'ar');
    const time = (a, b, d, at) => { s.wd(T, b * 36, d, at); s.count(n, a, b, d, at, v => Math.round(v) + ' of 10'); }, take = (i, q, at) => { s.txt(it[i].q, q, at); s.pop(it[i].q, at); s.wd(it[i].b, 154 * q / 8, .3, at); }; [3, 8, 5].forEach((q, i) => { it[i].b.v.w = 154 * q / 8; });
    s.step('A small store, two kilometres from Asha. No customers walk around in it. Everything in the app is only what is on these shelves.', null, () => { s.pop(S, .1, 1.04); s.w(.6); });
    if (x === 'too many orders') {
      s.step('It rains, and everybody orders at once. The five people in the store can pack 40 orders in ten minutes. Now 60 are waiting.', null, () => { s.cls(S, 'chan err', .3); s.txt(msg, '60 waiting, room for 40', .3); s.w(.9); });
      s.step('Promising “10 minutes” would be a lie. The app now says 18 minutes, before people pay.', null, () => { GO(s, S, U, '18 min', 'hot', .6, .1); s.cls(S, 'chan warn', .7); s.w(1.1); });
      s.step('If that is not enough, the area of the store gets smaller. Streets at the edge see “not now”. Better a few no’s than everybody late.', null, () => { s.cls(H, 'chip err', .3); s.txt(msg, 'smaller area for one hour', .3); s.txt(foot, 'the promise follows the work', .7); s.w(1.1); }); return;
    }
    s.step('Asha orders milk, bread and eggs. All three are reserved in one step, so nobody else can take them.', null, () => { GO(s, U, S, '3', 'val', .4, .1); take(0, 2, .7); take(1, 7, .9); take(2, 4, 1.1); time(0, 1, .8, .5); s.w(1.6); });
    if (x === 'milk is missing') {
      s.step('The picker walks to the milk. The system says that there are two left. The shelf is empty.', null, () => { time(1, 3, .8, .1); s.cls(it[0].b, 'err', .8); s.shake(it[0].n, .8); s.txt(msg, 'the shelf is right, always', .9); s.w(1.4); });
      s.step('The picker presses “not there”. The number is corrected to zero, and at once nobody can order milk here any more.', null, () => { take(0, 0, .2); time(3, 4, .4, .3); s.w(.9); });
      s.step('Asha gets another brand if she agreed to that before, or her money back for the milk. The rest leaves on time.', null, () => { s.cls(R, 'mbox on', .1); GO(s, R, H, '2 bags', 'val', .7, .3); time(4, 9, .8, .2); s.cls(H, 'chip ok', 1.1); s.txt(foot, 'one missing thing does not stop the order', 1.1); s.w(1.6); });
    } else {
      s.step('A picker gets the list, sorted by the way through the store. Two minutes later the bag is packed.', null, () => { it.forEach((o, i) => { s.cls(o.b, 'done', .2 + i * .25); }); time(1, 3, .8, .1); s.txt(msg, 'picked in 2 minutes', .9); s.w(1.3); });
      s.step('The rider was called while the bag was being packed, not afterwards. That saves two minutes.', null, () => { s.cls(R, 'mbox on', .1); s.pop(R, .1); s.pkt([296, 56], [304, 56], 'bag', 'val', .3, .4); time(3, 4, .4, .3); s.w(.9); });
      s.step('Six minutes on the road. Most of the time is the way, so the store must be close. Good software only wins the small rest.', null, () => { GO(s, R, H, 'bag', 'val', .8, .1); time(4, 9, .9, .1); s.cls(H, 'chip ok', 1); s.txt(foot, 'close by, and no lost minute', 1); s.w(1.4); });
    }
  }
};

SC.area = {
  h: 384, alt: 'A map of cells. Each cell knows its store. Rivers and busy hours change the borders',
  build(s) {
    const g = s.grid(12, 40, 6, 9, 38, { cls: 'ready' }), A = [], B = [], st = [[2, 2], [3, 6]], own = (r, c) => c < 4.5 + (r > 3 ? -.6 : 0) ? 'A' : 'B', S = st.map(([r, c], i) => s.tok('AB'[i], ...g.at(r, c), i ? 'vio' : 'run', 15)), me = s.tok('?', 40, 340, 'block', 12), msg = s.t(200, 310, '', 'nm sm'), foot = s.t(200, 366, '', 'big'), riv = s.wire('M12 170C110 150 160 196 208 176S300 150 382 176', 'vio'), C = s.drawable(s.over(s.wire(`M${g.at(2, 2)}m-88 0a88 88 0 1 0 176 0a88 88 0 1 0 -176 0`, 'dash ')), 1); s.over(riv); s.hide([riv, C, me]);
    for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) (own(r, c) === 'A' ? A : B).push([r, c]);
    s.step('Two small stores in one part of the city. An address comes in. Which store delivers there in ten minutes?', null, () => { S.forEach((t, i) => s.pop(t, i * .2)); s.w(.6); });
    s.step('The first idea is a circle around each store. But two kilometres through the air can be six kilometres by road.', null, () => { s.show(C, .1); s.txt(msg, '2 km in a straight line', .3); s.w(.8); });
    s.step('There is a river, for example, and only one bridge. The circle promises ten minutes to people who will wait thirty.', null, () => { s.show(riv, .1); s.txt(msg, 'the bridge is far away', .3); s.cls(riv, 'bad', .5); s.w(.9); });
    s.step('So divide the map into small cells. A job calculates the real driving time from each store to each cell, and notes the best store.', null, () => { s.fade(C, 0, .2, .1); s.cls(riv, 'vio', .1); A.forEach(([r, c], i) => { const near = r < 4; s.cls(g.cell(r, c), near ? 'run' : 'idle', 0); g.set(r, c, near ? .55 : .12, .2, .2 + i * .02); }); B.forEach(([r, c], i) => { s.cls(g.cell(r, c), 'vio', 0); g.set(r, c, .55, .2, .4 + i * .02); }); s.txt(msg, 'cell → store, calculated before', .5); s.w(1.5); });
    s.step('Now a request is one lookup. Address to cell, cell to store. No map is needed while somebody waits.', 'GET /v1/store', () => { s.show(me, .1); s.mv(me, ...g.at(1, 3), .7, .2); s.pop(me, 1); s.txt(msg, 'cell 1·3 → store A, 7 minutes', 1); s.w(1.4); });
    s.step('Store A is overloaded. For one hour, its outer cells are given away or switched off. Changing a border means changing rows, not code.', null, () => { A.filter(([r, c]) => r < 4 && (c === 4 || c === 0 || r === 0)).forEach(([r, c], i) => { s.cls(g.cell(r, c), c === 4 ? 'vio' : 'idle', .2); g.set(r, c, c === 4 ? .55 : .12, .3, .2 + i * .03); }); s.txt(msg, 'store A: smaller until 19:00', .3); s.txt(foot, 'the area is data', .7); s.w(1.1); });
  }
};

SC.reserve = {
  h: 368, alt: 'Two baskets take locks in different order and block each other. Sorted order solves it',
  build(s) {
    const I = [['bread', 100], ['milk', 200], ['eggs', 300]].map(([t, x]) => s.box(x - 44, 118, 88, 62, t, null, 'chan')), q = [8, 5, 1].map((v, i) => s.t(100 + i * 100, 166, v, 'val')), A = s.node(100, 44, 'shopping-cart', 'Asha', null, 'pbox', 92, 62), R = s.node(300, 250, 'shopping-cart', 'Ravi', null, 'pbox', 92, 62), k = [s.tok('A', 100, 104, 'run', 11), s.tok('R', 200, 196, 'vio', 11), s.tok('R', 100, 196, 'vio', 11), s.tok('A', 200, 104, 'run', 11)], msg = s.t(200, 316, '', 'nm sm'), foot = s.t(200, 350, '', 'big'), la = s.t(156, 48, '', 'mono', 'start'), lr = s.t(244, 254, '', 'mono', 'end'); s.hide(k);
    s.step('A basket has several things. Asha wants bread and milk, Ravi wants milk and bread. The last eggs come later.', null, () => { s.txt(la, 'bread, milk', .2); s.txt(lr, 'milk, bread', .4); s.w(.8); });
    s.step('Each program locks one row after the other. Asha has the bread, Ravi has the milk.', null, () => { s.show(k[0], .2); s.pop(k[0], .3); s.show(k[1], .5); s.pop(k[1], .6); s.w(1); });
    s.step('Now each of them waits for the row that the other one has. Nobody gives up. That is a deadlock.', null, () => { s.cls([A, R], 'pbox err', .4); s.shake(A, .4); s.shake(R, .5); s.txt(msg, 'both wait for ever', .6); s.w(1.1); });
    s.step('The solution is almost silly: everybody takes the rows in the same order, for example by number. Then Ravi also begins with the bread, and waits right there.', 'ORDER BY s.product_id', () => { s.txt(msg, 'always bread first, then milk', .2); s.txt(lr, 'bread, milk', .2); s.fade(k[1], 0, .2, .1); s.cls([A, R], 'pbox', .1); s.show(k[3], .6); s.pop(k[3], .7); s.cls(A, 'pbox ok', .9); s.txt(q[0], 7, .9); s.txt(q[1], 4, .9); s.w(1.3); });
    s.step('A moment later, Asha is done, and Ravi gets both. Two baskets, one after the other, in a few milliseconds.', null, () => { s.fade([k[0], k[3]], 0, .2, .1); s.show([k[2], k[1]], .3); s.cls(R, 'pbox ok', .6); s.txt(q[0], 6, .6); s.txt(q[1], 3, .6); s.w(1); });
    s.step('And if one thing is missing? Meera wants milk and two eggs, but there is one egg. Then nothing is reserved, and she is asked first.', 'all or nothing', () => { s.fade([k[1], k[2]], 0, .2, .1); s.cls(R, 'pbox', .1); s.cls(I[2], 'chan err', .4); s.shake(I[2], .4); s.txt(msg, '2 eggs wanted, 1 there: ask Meera', .5); s.txt(foot, 'all or nothing', .8); s.w(1.2); });
  }
};
