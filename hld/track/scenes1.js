SC.play = {
  h: 396, alt: 'A map with a kitchen, a rider and a home. The order gets a rider, who brings the food while the customer watches',
  params: [{ k: 'x', label: 'What happens?', opts: ['all goes well', 'a tunnel', 'the rider says no'], def: 'all goes well' }],
  build(s) {
    const x = s.p.x, M = s.box(8, 14, 384, 210, null, null, 'chan'), rd = s.over(s.wire('M30 60H140V130H250V60H370M140 130V200H330V130H250', '')), K = s.tok('K', 140, 130, 'block', 14), H = s.tok('H', 330, 200, 'done', 14), r1 = s.tok('1', 40, 60, 'ready', 12), r2 = s.tok('2', 250, 70, 'vio', 12), P = s.node(62, 292, 'smartphone', 'Asha', null, 'pbox', 82, 64), n = s.t(236, 292, '', 'huge'), nl = s.t(236, 314, '', 'lb'), msg = s.t(200, 250, '', 'nm sm'), foot = s.t(200, 376, '', 'big'); const go = (r, pts, d, at) => { pts.forEach((p, i) => s.mv(r, ...p, d, at + i * d, linear)); };
    s.step('K is the kitchen, H is Asha’s home. Two riders are near. Every four seconds, each phone sends its position.', null, () => { [r1, r2].forEach((r, i) => s.pop(r, .2 + i * .2)); s.txt(n, '25 min', .5); s.txt(nl, 'until it is there', .5); s.w(.9); });
    let R = r1;
    if (x === 'the rider says no') {
      s.step('Rider 1 is nearest and gets the question. For 30 seconds nobody else can ask rider 1. The answer is no.', null, () => { s.cls(r1, 'run', .1); s.pop(r1, .1); s.cls(r1, 'err', .9); s.shake(r1, .9); s.w(1.4); });
      s.step('So rider 2 is asked at once. The food is still cooking, and Asha does not notice anything.', null, () => { s.cls(r1, 'idle', .1); s.cls(r2, 'run', .2); s.pop(r2, .2); s.txt(msg, 'rider 2: yes', .6); s.w(1); }); R = r2;
    } else s.step('The food will be ready in eight minutes. Rider 1 needs five. So rider 1 is asked now, and not when the food is getting cold.', null, () => { s.cls(r1, 'run', .2); s.pop(r1, .2); s.txt(msg, 'rider 1: yes', .7); s.w(1.1); });
    s.step('The rider drives to the kitchen. Asha sees the point move. The app draws the way between two positions by itself.', null, () => { go(R, R === r1 ? [[140, 60], [140, 102]] : [[250, 130], [168, 130]], .7, .1); s.count(n, 25, 14, 1.4, .1, v => Math.round(v) + ' min'); s.txt(msg, 'food is ready', 1.3); s.w(1.7); });
    if (x === 'a tunnel') {
      s.step('Halfway home, the phone loses the network. No position for a whole minute.', null, () => { go(R, [[140, 160], [140, 200], [200, 200]], .4, .1); s.cls(R, 'idle', 1.3); s.txt(msg, 'last seen 60 seconds ago', 1.3); s.w(1.6); });
      s.step('The app does not guess a way. It keeps the last point and says so. The order goes on, because it does not depend on the point.', null, () => { s.pop(msg, .1); s.count(n, 14, 7, .4, .1, v => Math.round(v) + ' min'); s.w(.8); });
      s.step('Behind the tunnel, the phone sends all stored positions. The point catches up, and the food arrives.', null, () => { s.cls(R, 'run', .1); go(R, [[250, 200], [302, 200]], .5, .1); s.cls(R, 'done', 1.1); s.count(n, 7, 0, 1, .1, v => Math.round(v) + ' min'); s.txt(msg, 'delivered', 1.1); s.txt(foot, 'the order and the point are two things', 1.1); s.w(1.5); });
    } else {
      s.step('Now the food is on its way. The time gets shorter with each position, but it does not jump.', null, () => { go(R, [[140, 160], [140, 200], [230, 200]], .5, .1); s.count(n, 14, 5, 1.4, .1, v => Math.round(v) + ' min'); s.txt(msg, 'on the way', .1); s.w(1.7); });
      s.step('Delivered. From now on, nobody may see where the rider is. The positions only belong to the time of the order.', null, () => { go(R, [[302, 200]], .6, .1); s.cls(R, 'done', .8); s.count(n, 5, 0, .6, .1, v => Math.round(v) + ' min'); s.txt(msg, 'delivered', .8); s.txt(foot, 'the point disappears', .9); s.w(1.3); });
    }
  }
};

SC.pings = {
  h: 372, alt: 'Positions arrive every four seconds. One place keeps the newest, a log keeps all',
  build(s) {
    const pt = Array.from({ length: 9 }, (_, i) => [30 + i * 42, 60 + Math.round(18 * Math.sin(i * 1.1))]), D = pt.map(p => s.tok('', ...p, 'idle', 5)), r = s.tok('3', ...pt[0], 'run', 13), N = s.box(8, 118, 170, 76, 'newest', null, 'chan'), nt = s.t(93, 172, '', 'mono'), L = s.box(196, 118, 196, 76, 'log', null, 'chan'), it = Array.from({ length: 7 }, (_, i) => s.item(String(i + 1), 218 + i * 25.5, 168, 'ready', 22)), DB = s.box(8, 214, 384, 52, 'orders database', null, 'chip'), dt = s.t(376, 246, '', 'mono', 'end'), msg = s.t(200, 304, '', 'nm sm'), foot = s.t(200, 354, '', 'big'); s.hide([...D, ...it]);
    const step = (i, at) => { s.mv(r, ...pt[i], .3, at, linear); s.show(D[i - 1], at + .1); s.txt(nt, `18:04:${String(i * 4).padStart(2, '0')}`, at + .3); s.pop(nt, at + .3); };
    s.step('A rider moves through the city. Every four seconds, the phone sends where it is.', null, () => { [1, 2].forEach((i, k) => step(i, .1 + k * .5)); s.txt(nt, '', 0); s.w(1.3); });
    s.step('100,000 riders make 25,000 positions a second. If each one were a write into the orders database, nothing else would fit.', null, () => { step(3, .1); s.pkt([200, 90], [200, 224], '25,000', 'hot', .5, .3); s.cls(DB, 'chip err', .8); s.shake(DB, .8); s.txt(dt, '25,000 writes / s', .8); s.w(1.3); });
    s.step('But who needs them? The map only wants the newest one. So we keep one place for each rider and write over it.', 'GEOADD north', () => { s.cls(DB, 'chip', .1); s.txt(dt, 'no positions here', .1); s.cls(N, 'chan on', .2); [4, 5].forEach((i, k) => step(i, .3 + k * .5)); s.w(1.5); });
    s.step('If it is lost, nothing bad happens. Four seconds later there is a new one. So it may live in memory.', null, () => { s.txt(nt, '', .1); s.cls(N, 'chan err', .1); s.shake(N, .1); step(6, .8); s.cls(N, 'chan on', 1.1); s.txt(msg, 'old after 4 seconds', .8); s.w(1.5); });
    s.step('Others want all of them, but later: what did the rider really drive, how long does this street take at six? They go into a log, in big packets.', null, () => { s.cls(N, 'chan', .1); s.cls(L, 'chan on', .1); it.forEach((o, i) => s.show(o, .2 + i * .1)); s.txt(msg, 'the log: pay, disputes, learning', .4); s.w(1.2); });
    s.step('One stream, two uses. Ask of each: does somebody wait for it, and what happens if it is lost?', null, () => { s.cls(L, 'chan', .1); step(7, .1); step(8, .6); s.txt(foot, 'newest in memory, all in a log', .4); s.w(1.2); });
  }
};

SC.nearby = {
  h: 380, alt: 'A map of cells. Only the cell of the kitchen and its neighbours are searched',
  build(s) {
    const g = s.grid(24, 36, 6, 9, 36, { cls: 'ready' }), K = [2, 3], P = [[2, 4, 8, -6], [1, 2, -9, 7], [3, 3, 9, 9], [0, 7, 0, 5], [5, 8, -5, 0], [5, 1, 6, -4], [0, 0, 4, 4], [4, 6, -8, 8], [3, 5, -14, 3]], R = P.map(([r, c, a, b], i) => { const [x, y] = g.at(r, c); return s.tok(i + 1, x + a, y + b, 'idle', 10); }), k = s.tok('K', ...g.at(...K), 'block', 14), n = s.t(200, 306, '', 'nm sm'), foot = s.t(200, 362, '', 'big'), B = Object.values({ a: s.box(24 + 2 * 39 - 2, 36 + 1 * 39 - 2, 3 * 39 + 1, 3 * 39 + 1, null, null, 'room', { r: 8 }) }); s.over(B[0]); s.hide(B);
    const near = (r, c) => Math.abs(r - K[0]) <= 1 && Math.abs(c - K[1]) <= 1;
    s.step('The kitchen K needs a rider. There are 100,000 of them in the country, and nine on this map.', null, () => { R.forEach((r, i) => s.pop(r, i * .05)); s.pop(k, .5); s.w(.9); });
    s.step('Calculating the distance to all of them for each order is a waste. Most are in other cities.', null, () => { R.forEach((r, i) => s.cls(r, 'err', .1 + i * .07)); s.txt(n, '100,000 distances for one order', .3); s.w(1); });
    s.step('So the map has cells. Each rider is listed under the cell that he or she is in, and changes the list when crossing a border.', null, () => { s.cls(R, 'idle', .1); s.txt(n, 'cell 2·4 → rider 1', .3); g.set(2, 4, .8, .3, .3); s.w(.9); });
    s.step('The kitchen only looks into its own cell and the eight cells around it. Three riders are left, and only for them we calculate a distance.', null, () => { for (let r = 0; r < 6; r++) for (let c = 0; c < 9; c++) if (near(r, c)) g.set(r, c, .5, .2, .1); s.show(B, .2); P.forEach(([r, c], i) => { if (near(r, c)) { s.cls(R[i], 'run', .5); s.pop(R[i], .5); } }); s.txt(n, '3 distances', .5); s.w(1.1); });
    s.step('Why the neighbours too? Look at rider 1. A different cell, but closer than anyone else. Without the neighbours we would never see this rider.', null, () => { s.pop(R[0], .2, 1.5); s.txt(n, 'just behind the border', .3); s.w(.8); });
    s.step('If nobody is free, take the next ring of cells. In the centre of a city use small cells, in a village large ones.', null, () => { for (let r = 0; r < 5; r++) for (let c = 1; c < 6; c++) if (!near(r, c)) g.set(r, c, .22, .3, .2); s.cls([R[8]], 'run', .5); s.txt(n, 'next ring: rider 9', .5); s.txt(foot, 'look near first, then further', .7); s.w(1.1); });
  }
};
