SC.kitchens = {
  h: 392, alt: 'The map is divided into cells. The cell of the customer knows its kitchens. Closed and busy ones fall out, the rest is sorted',
  build(s) {
    const g = 40, X0 = 14, Y0 = 34, cell = (c, r) => [X0 + c * g + g / 2, Y0 + r * g + g / 2], C = []; for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) C.push(s.box(X0 + c * g + 1, Y0 + r * g + 1, g - 2, g - 2, null, null, 'lane', { r: 5 }));
    const me = s.tok('me', ...cell(1, 2), 'run', 13), K = [['A', 0, 1], ['B', 2, 2], ['C', 1, 0], ['D', 3, 3], ['E', 3, 0]].map(([n, c, r]) => s.tok(n, ...cell(c, r), 'ready', 12)), T = s.box(194, 34, 194, 160, 'kitchens for my cell', null, 'chan'), rows = [['A Dosa', '20 min'], ['B Biryani', '31 min'], ['C Rolls', 'closed'], ['D Thali', 'too busy']], R = rows.map(([a, b], i) => s.hide([s.t(208, 82 + i * 30, a, 'nm sm', 'start'), s.t(376, 82 + i * 30, b, 'mono', 'end')])), msg = s.t(200, 232, '', 'nm sm'), O = [0, 1].map(i => s.hide([s.box(60, 252 + i * 42, 280, 34, null, null, 'pbox ok'), s.t(76, 274 + i * 42, ['1  Dosa Corner', '2  Biryani House'][i], 'nm sm', 'start'), s.t(326, 274 + i * 42, ['★ 4.6, 20 min', '★ 4.4, 31 min'][i], 'mono', 'end')])), foot = s.t(200, 370, '', 'big');
    s.step('A hungry person opens the app. Which kitchens bring food here? Riders move all day. Kitchens do not, and that makes it much easier.', null, () => { s.pop(me, .1); K.forEach((k, i) => s.pop(k, .3 + i * .1)); s.w(1); });
    s.step('For each cell of the map, the list of kitchens is ready. It was calculated when a kitchen opened or changed its area. So one lookup is enough.', 'WHERE s.cell = $1', () => { s.cls(C[9], 'lane on', .1); R.forEach((r, i) => s.show(r, .4 + i * .15)); s.cls(K[4], 'idle', .5); s.txt(msg, 'E is across the river: not in the list', .8); s.w(1.3); });
    s.step('Now the things that change by the minute. C opens in the evening. D has too many orders and has pressed “pause”.', 'AND NOT k.busy', () => { s.txt(msg, '', .05); [2, 3].forEach(i => { s.cls(K[i], 'idle', .2); s.fade(R[i], .35, .3, .2 + (i - 2) * .3); }); s.w(1); });
    s.step('What is left is sorted. The stars help, and every minute of waiting costs points. Old favourites can be moved up as well.', 'ORDER BY', () => { O.forEach((o, i) => s.show(o, .1 + i * .3)); s.w(.9); });
    s.step('The first 20 go to the phone. Whoever types “dosa” gets the same list, filtered by a search index for words.', 'LIMIT 20', () => { s.txt(msg, 'near, open, not busy, then good', .1); s.txt(foot, 'prepare what does not move', .4); s.w(.8); });
  }
};
SC.trip = {
  h: 392, alt: 'A taxi trip goes through its states. The price is fixed in the beginning and checked at the end',
  params: [{ k: 'x', label: 'What happens?', opts: ['a normal trip', 'a long detour', 'no signal at the end'], def: 'a normal trip' }],
  build(s) {
    const x = s.p.x, N = ['coming', 'waiting', 'riding', 'ended', 'paid'], X = i => 42 + i * 79, B = N.map((n, i) => s.box(X(i) - 36, 32, 72, 40, n, null, 'pbox', { c: 1, r: 10 })); N.slice(1).forEach((_, i) => s.wire(`M${X(i) + 37} 52H${X(i + 1) - 38}`)); const road = s.wire('M40 190H360', 'pipe'), det = s.hide(s.wire('M180 190V130H290V190', 'pipe')), a = s.t(40, 218, 'pickup', 'lb'), b = s.t(360, 218, 'goal', 'lb'), car = s.tok('car', 40, 190, 'run', 15), F = s.box(60, 240, 280, 48, null, null, 'chip'), f = s.t(200, 270, 'offer: ₹180 for 9 km', 'nm'), msg = s.t(200, 318, '', 'nm sm'), foot = s.t(200, 370, '', 'big');
    const st = (i, at) => { if (i) s.cls(B[i - 1], 'pbox ok', at); s.cls(B[i], 'pbox on', at); s.pop(B[i], at, 1.06); };
    s.step('The passenger has seen the price before booking: ₹180. The driver is coming. The trip has a row in the database, with a state.', null, () => { st(0, .1); s.pop(f, .4); s.w(.9); });
    s.step('The driver arrives and waits. The passenger tells a code of four digits, so that nobody gets into the wrong car. Only then does the trip begin.', null, () => { st(1, .1); s.txt(msg, 'code 4 7 1 2', .5); st(2, 1.1); s.txt(msg, '', 1.3); s.w(1.5); });
    if (x === 'a long detour') {
      s.step('A road is closed, and the way becomes 13.5 instead of 9 kilometres. The positions in the log show it.', null, () => { s.show(det, .1); s.via(car, [[180, 190], [180, 130], [290, 130], [290, 190], [360, 190]], .35, .3); s.txt(msg, 'driven: 13.5 km, planned: 9 km', 1.5); s.w(2.2); });
      s.step('That is more than a fifth longer. So the rule from the offer applies: ₹270. The passenger sees the reason and can complain with one tap.', 'offer_paise::numeric', () => { st(3, .1); s.txt(f, '180 × 13.5 ÷ 9 = ₹270', .3); s.cls(F, 'parkbox on', .3); s.txt(foot, 'explain it, or do not charge it', .8); s.w(1.2); });
    } else if (x === 'no signal at the end') {
      s.step('In a garage under the house, the phone of the driver has no network. He presses “end”, and nothing arrives.', null, () => { s.mv(car, 360, 190, 1, .1); s.cls(car, 'block', 1.1); s.txt(msg, 'stored on the phone, with its time', 1.2); s.w(1.6); });
      s.step('Outside, the phone sends it again and again. The first one ends the trip. The others change nothing, because it is not “riding” any more.', "state = 'riding'", () => { st(3, .3); s.cls(car, 'done', .3); s.txt(msg, 'sent three times, ended once', .6); s.txt(foot, 'the phone may repeat itself', .8); s.w(1.2); });
    } else {
      s.step('On the way, the positions go to the map and into the log, as before. The database only hears about changes of the state.', null, () => { s.mv(car, 360, 190, 1.4, .1); s.w(1.7); });
      s.step('At the goal the trip ends, once. It was 9.4 kilometres, nearly as planned, so the price stays ₹180.', 'THEN offer_paise', () => { st(3, .1); s.cls(car, 'done', .2); s.txt(msg, '9.4 km: less than a fifth more', .4); s.w(.9); });
    }
    s.step('The payment gets a key made of the trip. So even after a crash, there is one trip and one payment. The driver is paid later, in one sum.', "'trip:'", () => { st(4, .1); s.cls(B[4], 'pbox ok', .6); s.txt(msg, 'key: trip:t_1', .3); s.txt(foot, 'one trip, one payment', .7); s.w(1.1); });
  }
};
