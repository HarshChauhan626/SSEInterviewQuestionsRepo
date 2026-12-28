SC.play = {
  h: 392, alt: 'Ten people want three phones. A gate lets some in, a counter gives out holds, payment turns them into orders',
  params: [{ k: 'x', label: 'What happens?', opts: ['all goes well', 'two want the last', 'nobody pays', 'a bot arrives'], def: 'all goes well' }],
  build(s) {
    const x = s.p.x, P = Array.from({ length: 10 }, (_, i) => s.tok(i + 1, 30 + (i % 5) * 34, 52 + (i / 5 | 0) * 38, 'ready', 14)); s.t(98, 22, 'people', 'nm sm');
    const G = s.node(264, 70, 'filter', 'gate', null, 'mbox', 78, 66), C = s.box(316, 24, 76, 92, null, null, 'chan'), ct = s.t(354, 48, 'left', 'lb'), n = s.t(354, 90, x === 'two want the last' ? '1' : '3', 'huge'), H = s.box(8, 150, 186, 104, 'held, not paid', null, 'parkbox'), O = s.box(206, 150, 186, 104, 'sold', null, 'donebox'), msg = s.t(200, 296, '', 'nm sm'), foot = s.t(200, 366, '', 'big'), hs = i => [46 + i * 54, 214], os = i => [244 + i * 54, 214];
    s.wire('M190 70H222', 'ar'); s.step(x === 'two want the last' ? 'One phone is left, and the crowd is still there.' : 'Three phones for a very low price, and ten people. In real life it is ten thousand phones and five million people.', null, () => { P.forEach((p, i) => s.pop(p, i * .05)); s.pop(n, .5); s.w(.9); });
    if (x === 'two want the last') {
      s.step('Person 4 and person 7 press “buy” in the same thousandth of a second.', null, () => { s.mv(P[3], 246, 122, .5, .1); s.mv(P[6], 282, 122, .5, .1); s.cls([P[3], P[6]], 'run', .1); s.w(.9); });
      s.step('The counter does “check and take one” as a single action. So one of them is first, and only that one gets it.', null, () => { s.mv(P[6], ...hs(0), .5, .2); s.cls(P[6], 'block', .3); s.txt(n, '0', .3); s.pop(n, .3); s.cls(P[3], 'err', .8); s.shake(P[3], .8); s.w(1.3); });
      s.step('Person 4 reads “sold out” at once, and not after typing in the card number.', null, () => { s.mv(P[3], 132, 52, .5, .1); s.cls(P[3], 'idle', .5); s.txt(msg, '4: sold out', .1); s.txt(foot, 'one phone, one yes', .5); s.w(1); }); return;
    }
    if (x === 'a bot arrives') {
      const b = Array.from({ length: 5 }, (_, i) => s.tok('9', 200 - i * 26, 122, 'vio', 12)); s.hide(b);
      s.step('Person 9 is a program. It sends five requests in one second, all for the same account.', null, () => { s.cls(P[8], 'vio', .1); b.forEach((t, i) => s.show(t, .3 + i * .1)); s.w(1.1); });
      s.step('The gate remembers who is already in. The first request counts. The other four are thrown away, and cost almost nothing.', null, () => { s.cls(G, 'mbox on', .1); s.mv(b[0], ...hs(0), .6, .2); s.cls(b[0], 'block', .6); s.txt(n, '2', .6); b.slice(1).forEach((t, i) => { s.cls(t, 'err', .5 + i * .1); s.fade(t, 0, .3, .9 + i * .1); }); s.w(1.6); });
      s.step('A thousand bots with a thousand accounts are harder. So the place in the line is drawn by lot, and being faster does not help.', null, () => { s.mv(P[1], ...hs(1), .5, .2); s.mv(P[5], ...hs(2), .5, .5); s.cls([P[1], P[5]], 'block', .8); s.txt(n, '0', .9); s.txt(foot, 'speed must not decide', .9); s.w(1.3); }); return;
    }
    s.step('The gate lets in five people. The others wait and see their place in the line. The shop behind the gate stays calm.', null, () => { s.cls(G, 'mbox on', .1); [0, 1, 2, 3, 4].forEach(i => { s.cls(P[i], 'run', .2 + i * .1); s.pop(P[i], .2 + i * .1); }); s.cls(P.slice(5), 'idle', .5); s.w(1.1); });
    s.step('The first three get a phone for ten minutes. It is held, but not yet sold. The other two read “sold out” at once.', null, () => { [0, 1, 2].forEach(i => { s.mv(P[i], ...hs(i), .5, .1 + i * .3); s.cls(P[i], 'block', .3 + i * .3); s.txt(n, 2 - i, .4 + i * .3); }); s.cls([P[3], P[4]], 'err', 1.1); s.w(1.5); });
    if (x === 'nobody pays') {
      s.step('Person 1 pays. Persons 2 and 3 close the app. Ten minutes pass.', null, () => { s.mv(P[0], ...os(0), .5, .1); s.cls(P[0], 'done', .4); s.txt(msg, '10 minutes later', .8); s.w(1.3); });
      s.step('Their two phones go back. The counter shows two again, and the gate lets in the next ones.', null, () => { [1, 2].forEach(i => { s.mv(P[i], 64 + (i - 1) * 34, 52, .5, .1); s.cls(P[i], 'idle', .4); }); s.txt(n, '2', .4); s.pop(n, .4); [5, 6].forEach(i => { s.mv(P[i], ...hs(i - 5), .5, .9); s.cls(P[i], 'block', 1.2); }); s.txt(n, '0', 1.4); s.txt(foot, 'a phone in a dead cart is not sold', 1.4); s.w(1.7); });
    } else {
      s.step('All three pay in time. Held becomes sold, and an order is written for each of them.', null, () => { [0, 1, 2].forEach(i => { s.mv(P[i], ...os(i), .5, .1 + i * .25); s.cls(P[i], 'done', .4 + i * .25); }); s.w(1.2); });
      s.step('Now everybody in the line gets the same message together. Nobody waits for something that is gone.', null, () => { s.cls([...P.slice(3)], 'idle', .1); s.txt(msg, 'sold out. Thank you for waiting', .1); s.txt(foot, 'three phones, three orders', .5); s.w(.9); });
    }
  }
};

SC.start = {
  h: 356, alt: 'Requests per second around the opening. A high spike shrinks when pages come from the CDN and clicks are spread',
  build(s) {
    const base = 236, X = i => 38 + i * 36, a = [18, 22, 26, 30, 186, 120, 60, 36, 28, 22], b = [2, 2, 3, 3, 96, 62, 30, 16, 10, 8], c = [2, 2, 3, 3, 42, 44, 40, 38, 24, 12], C = a.map((_, i) => s.col(X(i), base, 24, 0, i < 4 ? 'ready' : 'run')), cap = s.wire('M14 176H386', 'bad'), cl = s.t(20, 168, 'what the shop can do', 'lb', 'start'), lab = s.t(200, 26, 'requests to our servers, each second', 'nm sm'), foot = s.t(200, 334, '', 'big'), n = s.t(200, 292, '', 'nm sm'); s.wire(`M14 ${base}H386`); s.t(X(4), base + 20, '12:00:00', 'lb'); s.t(X(9) - 6, base + 20, '+5 s', 'lb'); s.over(cap);
    const all = (v, d, at) => C.forEach((o, i) => s.ht(o, v[i], d, at));
    s.step('Ten minutes before the sale, people already press “refresh”. Every page comes from our servers.', null, () => { C.slice(0, 4).forEach((o, i) => s.ht(o, a[i], .4, i * .1)); s.w(.9); });
    s.step('At twelve o’clock all of them press at once. The bar goes far above the red line. The shop is down before the first phone is sold.', null, () => { C.slice(4).forEach((o, i) => s.ht(o, a[i + 4], .4, .1 + i * .1)); s.cls([C[4]], 'err', .5); s.shake(C[4], .6); s.txt(n, 'adding servers now takes minutes', .8); s.w(1.3); });
    s.step('First, the page. It is the same for everybody, so the CDN can deliver it. Our servers only see the real clicks.', null, () => { s.txt(n, ''); all(b, .6, .2); s.txt(lab, 'without pages and pictures', .2); s.w(1.1); });
    s.step('Still too high. So the app does not send all clicks in the same second. It adds a random wait of up to four seconds.', null, () => { all(c, .7, .2); s.cls(C[4], 'run', .6); s.txt(lab, 'and with a random wait', .2); s.w(1.2); });
    s.step('Now the whole crowd passes below the line. Nobody loses a chance, because the place in the line is drawn by lot anyway.', null, () => { s.pop(cl, .1); s.txt(foot, 'move the crowd, do not fight it', .3); s.w(.8); });
    s.step('One more thing: the countdown uses the time of our server, not of the phone. A phone with a wrong clock would open too early.', null, () => { s.txt(n, 'open = server time, never from a copy', .1); s.w(.7); });
  }
};

SC.queue = {
  h: 372, alt: 'A waiting room gives each person a place by lot and lets in as many as the shop can serve',
  build(s) {
    const R = s.box(8, 36, 250, 116, 'waiting room', null, 'parkbox'), S = s.box(274, 36, 118, 116, 'shop', null, 'room'), T = Array.from({ length: 10 }, (_, i) => s.tok('', 36 + (i % 5) * 48, 86 + (i / 5 | 0) * 40, 'ready', 15)), num = [7, 2, 9, 4, 1, 10, 5, 3, 8, 6], at = k => num.indexOf(k), sp = i => [304 + (i % 2) * 56, 86 + (i / 2 | 0) * 40], bar = s.bar(20, 208, 0, 18, 'done', 360), bl = s.t(20, 198, 'phones given out', 'lb', 'start'), bn = s.t(380, 198, '', 'mono', 'end'), msg = s.t(200, 268, '', 'nm sm'), m2 = s.t(200, 292, '', 'lb'), foot = s.t(200, 350, '', 'big');
    s.step('Everybody who is here at twelve o’clock gets a ticket. No number yet.', null, () => { T.forEach((t, i) => s.pop(t, i * .05)); s.w(.8); });
    s.step('Then the numbers are mixed. A fast connection or a program does not give a better place. Whoever comes later goes to the end.', null, () => { T.forEach((t, i) => { s.txt(t, num[i], .1 + i * .06); s.pop(t, .1 + i * .06); }); s.txt(foot, 'a lottery, not a race', .8); s.w(1.2); });
    s.step('The shop can serve four people at the same time. So the gate lets in numbers one to four, and gives each a pass for five minutes.', 'your_turn', () => { s.txt(foot, ''); [1, 2, 3, 4].forEach((k, i) => { s.mv(T[at(k)], ...sp(i), .5, .1 + i * .15); s.cls(T[at(k)], 'run', .3 + i * .15); }); s.w(1.2); });
    s.step('Three of them take a phone and leave. Number four only looks and goes away. The pass ends, and the next ones come in.', null, () => { [1, 2, 3].forEach((k, i) => { s.mv(T[at(k)], 40 + i * 36, 217, .5, .1 + i * .1); s.cls(T[at(k)], 'done', .4); s.fade(T[at(k)], 0, .2, .7 + i * .1); }); s.wd(bar, 108, .5, .4); s.txt(bn, '3 of 10', .8); s.fade(T[at(4)], 0, .3, .8); [5, 6, 7, 8].forEach((k, i) => { s.mv(T[at(k)], ...sp(i), .5, 1.1 + i * .1); s.cls(T[at(k)], 'run', 1.3 + i * .1); }); s.w(2); });
    s.step('The app asks for its place now and then. The answer also says how long to wait before asking again. When it is full, we make it longer.', 'ask_again_in', () => { s.txt(msg, 'number 9: about 1 minute', .1); s.txt(m2, 'ask again in 30 seconds', .4); s.w(.8); });
    s.step('When the last phone is gone, the state of the whole line changes in one place. Everybody reads “sold out” with the next question.', "sold_out", () => { s.fade([5, 6, 7, 8].map(k => T[at(k)]), 0, .3, .1); s.wd(bar, 360, .6, .1); s.txt(bn, '10 of 10', .6); s.cls([T[at(9)], T[at(10)]], 'idle', .7); s.txt(msg, 'sold out', .7); s.txt(m2, 'one flag, five million readers', .7); s.txt(foot, 'the line protects the shop', .9); s.w(1.3); });
  }
};
