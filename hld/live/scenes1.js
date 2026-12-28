SC.play = {
  h: 400, alt: 'A camera, an encoder and an origin feed CDN servers in three cities, which feed many phones',
  params: [{ k: 'x', label: 'What happens?', opts: ['a normal ball', 'a wicket falls', 'a slow phone', 'all go home'], def: 'a normal ball' }],
  build(s) {
    const x = s.p.x, C = s.node(50, 50, 'video', 'camera', null, 'chip', 80, 62), E = s.node(158, 50, 'layers', 'encoder', null, 'mbox', 84, 62), O = s.node(270, 50, 'server', 'origin', null, 'chan', 84, 62), H = s.node(360, 50, 'globe', 'home', null, 'pbox', 62, 62), D = ['Delhi', 'Mumbai', 'Chennai'].map((t, i) => s.node(70 + i * 130, 160, 'cloud', t, null, 'chan', 92, 62)), P = [], foot = s.t(200, 382, '', 'big'), msg = s.t(200, 348, '', 'nm sm'), org = s.t(394, 104, '', 'lb', 'end');
    LINK(s, C, E); LINK(s, E, O); D.forEach(d => { LINK(s, O, d, 'dash'); }); D.forEach((d, i) => { for (let k = 0; k < 10; k++) P.push(s.tok('', 70 + i * 130 - 44 + (k % 5) * 22, 236 + (k / 5 | 0) * 26, 'ready', 8)); }); const first = P.filter((_, i) => i % 10 < 4), late = P.filter((_, i) => i % 10 >= 4); s.hide(late);
    const down = (l, c, at) => { D.forEach((d, i) => { GO(s, O, d, l, c, .5, at); }); D.forEach((d, i) => s.pkt([d.cx, 192], [d.cx, 226], l, c, .4, at + .5)); };
    s.step('The match is cut into pieces of four seconds. Each piece goes from the camera to the CDN in many cities, and from there to the phones.', null, () => { GO(s, C, E, '1', 'val', .4, .1); GO(s, E, O, '1', 'val', .4, .6); down('1', 'val', 1.1); s.cls(first, 'run', 2); s.w(2.3); });
    if (x === 'a normal ball') {
      s.step('Four seconds later, the next piece. Every phone asks for it, but only once per city does the question reach the origin.', null, () => { GO(s, C, E, '2', 'val', .4, .1); GO(s, E, O, '2', 'val', .4, .6); down('2', 'val', 1.1); s.txt(org, '3 questions', 1.2); s.w(2.2); });
      s.step('That is why it works for 25 million people. The origin has the same work for twelve phones as for a whole country.', null, () => { s.show(late, .1); s.cls(late, 'run', .4); s.txt(foot, 'one file, copied close to everyone', .5); s.w(.9); });
    } else if (x === 'a wicket falls') {
      s.step('A wicket! A message goes to millions of phones: “The captain is coming to bat.” Within a minute, the number of viewers doubles.', null, () => { s.txt(msg, 'message sent', .1); late.forEach((t, i) => s.show(t, .3 + (i % 6) * .12)); s.w(1.3); });
      s.step('They all want the same piece. It is already in every city, so the origin does not even notice.', null, () => { D.forEach(d => s.pkt([d.cx, 192], [d.cx, 226], '2', 'val', .4, .2)); s.cls(late, 'run', .7); s.txt(org, 'still 3 questions', .5); s.w(1.2); });
      s.step('The hard part is the login and “may this person watch?”, because that answer is different for everyone. These servers were started before the match.', null, () => { s.txt(msg, 'login, subscription, playlist', .1); s.txt(foot, 'same for all is easy, personal is hard', .6); s.w(1); });
    } else if (x === 'a slow phone') {
      const q = P[12];
      s.step('One phone sits in a train. The last piece took five seconds to load, but it only holds four seconds of cricket.', null, () => { s.cls(q, 'block', .1); s.pop(q, .2); s.txt(msg, 'too slow for 720p', .3); s.w(.9); });
      s.step('The phone decides for itself. For the next piece it asks for the small version. The picture is less sharp, but it does not stop.', null, () => { s.pkt([200, 192], [q.v.x, 228], '240p', 'hot', .5, .2); s.cls(q, 'run', .9); s.txt(msg, 'next piece: 240p', .3); s.w(1.3); });
      s.step('No server has to know. When the train leaves the tunnel, the phone goes up again, one step at a time.', null, () => { s.txt(msg, '240p → 480p → 720p', .2); s.txt(foot, 'the player is the clever part', .6); s.w(1); });
    } else {
      s.step('The star of the team is out. Millions press “back” in the same second, and land on the home page.', null, () => { P.forEach((t, i) => { if (i % 10 < 4) { s.mv(t, 344 + (i % 3) * 16, 104 + (i % 4) * 12, .7, .1 + (i % 7) * .05); s.fade(t, 0, .2, .9 + (i % 7) * .05); } }); s.cls(H, 'pbox err', 1); s.shake(H, 1); s.w(1.6); });
      s.step('A normal home page is made for each person: what you like, where you stopped. That is ten times more work than the match itself.', null, () => { s.txt(msg, 'suggestions, history, banners …', .1); s.w(.8); });
      s.step('So for these minutes, everybody gets the same simple home page from the CDN. Suggestions come back when it is quiet.', null, () => { s.cls(H, 'pbox ok', .2); s.pop(H, .2); s.txt(foot, 'plan for the end, not only for the start', .6); s.w(1); });
    }
  }
};

SC.segments = {
  h: 376, alt: 'A video as a table of pieces: time to the right, quality upwards. The player picks one cell in each column',
  build(s) {
    const g = s.grid(62, 44, 4, 8, 38, { cls: 'ready' }), R = ['1080p', '720p', '480p', '240p'], L = R.map((t, i) => s.t(54, 68 + i * 41, t, 'lb', 'end')), T = Array.from({ length: 8 }, (_, i) => s.t(81 + i * 41, 226, i * 4 + ' s', 'lb')), pick = [2, 1, 1, 0, 2, 3, 3, 2], me = s.tok('', ...g.at(2, 0), 'run', 9), sp = [5, 6, 6, 9, 3, .9, 1.2, 4], C = sp.map((v, i) => s.col(81 + i * 41, 310, 22, 0, v < 2 ? 'err' : 'run')), cl = s.t(12, 262, 'speed of the network', 'lb', 'start'), foot = s.t(200, 358, '', 'big'), msg = s.t(200, 24, '', 'nm sm'); s.hide([me, cl]);
    s.step('A live match has no end, so we cannot send it as one file. We cut it into pieces of four seconds.', null, () => { for (let c = 0; c < 8; c++) g.set(0, c, .9, .2, .1 + c * .1); s.txt(msg, 'time →', .2); s.w(1.1); });
    s.step('The encoder makes every piece four times: from very sharp to very small. All four begin at the same moment.', null, () => { [1, 2, 3].forEach(r => { for (let c = 0; c < 8; c++) g.set(r, c, .9 - r * .2, .2, .1 + (r - 1) * .25 + c * .03); }); s.txt(msg, 'the same four seconds, four sizes', .3); s.w(1.2); });
    s.step('The player reads a small list with the names of the newest pieces. It begins in the middle.', null, () => { s.txt(msg, '', .1); s.show(me, .2); s.pop(me, .4); g.set(2, 0, 1, .2, .4); s.w(.8); });
    s.step('For each new piece, it looks at how fast the last ones arrived. The network is good, so it goes up.', null, () => { s.show(cl, .1); [0, 1, 2, 3].forEach(i => s.ht(C[i], sp[i] * 5, .3, .1 + i * .4)); [1, 2, 3].forEach(i => s.mv(me, ...g.at(pick[i], i), .3, .2 + i * .4)); s.w(1.9); });
    s.step('Now the bus drives through a tunnel. The player goes down at once. A small picture is better than a wheel that turns.', null, () => { [4, 5, 6].forEach((i, k) => { s.ht(C[i], sp[i] * 5, .3, .1 + k * .4); s.mv(me, ...g.at(pick[i], i), .3, .2 + k * .4); }); s.w(1.6); });
    s.step('Behind the tunnel it goes up again, but carefully. Going down is fast, going up is slow. So the picture does not jump up and down.', null, () => { s.ht(C[7], 20, .3, .1); s.mv(me, ...g.at(2, 7), .4, .3); s.txt(foot, 'down at once, up one step', .7); s.w(1.1); });
  }
};

SC.cdn = {
  h: 384, alt: 'Nine phones ask for the same piece. Three city servers pass on one question each, the shield passes on only one',
  build(s) {
    const O = s.node(200, 40, 'server', 'origin', null, 'chan', 92, 58), M = s.node(200, 138, 'shield-check', 'middle', null, 'chan', 92, 58), E = [66, 200, 334].map((x, i) => s.node(x, 236, 'cloud', ['Delhi', 'Mumbai', 'Chennai'][i], null, 'chan', 100, 58)), P = [], n = [[s.t(292, 44, '', 'nm', 'start')], [s.t(292, 142, '', 'nm', 'start')]].flat(), foot = s.t(200, 368, '', 'big'); LINK(s, M, O, 'dash'); E.forEach(e => LINK(s, e, M, 'dash')); E.forEach(e => [-34, 0, 34].forEach(d => { s.wire(`M${e.cx + d} 296V268`, 'dash'); P.push(s.tok('', e.cx + d, 306, 'ready', 10)); })); const m2 = s.t(200, 342, '', 'nm sm');
    s.step('Nine phones stand for 25 million. Piece 7 is new. Nobody has it yet, except the origin.', null, () => { P.forEach((p, i) => s.pop(p, i * .04)); s.cls(O, 'chan on', .4); s.w(.8); });
    s.step('All nine ask at the same moment. In Delhi, three questions arrive together. The server sends only one of them on, and lets the others wait a moment.', null, () => { P.forEach((p, i) => s.pkt([p.v.x, 300], [p.v.x, 268], '7?', 'ready', .35, .1 + (i % 3) * .08)); E.forEach(e => { s.cls(e, 'chan warn', .5); GO(s, e, M, '7?', 'val', .5, .8); }); s.txt(m2, '9 questions become 3', .9); s.w(1.6); });
    s.step('The server in the middle does the same with the three cities. The origin gets exactly one question.', null, () => { s.cls(M, 'chan warn', .1); GO(s, M, O, '7?', 'val', .5, .3); s.txt(n[0], '1 question', .8); s.txt(n[1], '3 questions', .5); s.txt(m2, '3 become 1', .5); s.w(1.2); });
    s.step('The answer goes down, and everybody on the way keeps a copy.', null, () => { GO(s, O, M, '7', 'done', .4, .1); s.cls(M, 'chan ok', .5); E.forEach(e => { GO(s, M, e, '7', 'done', .4, .6); s.cls(e, 'chan ok', 1); }); P.forEach(p => { s.pkt([p.v.x, 268], [p.v.x, 298], '7', 'done', .3, 1.1); s.cls(p, 'done', 1.4); }); s.w(1.7); });
    s.step('If ten more phones come in Delhi, they get the copy. More viewers do not mean more work for the origin.', null, () => { [32, 66, 100].forEach((x, i) => s.pkt([x, 268], [x, 298], '7', 'done', .3, .1 + i * .15)); s.txt(foot, 'the origin sees files, not people', .4); s.w(.9); });
    s.step('A piece never changes, so a copy is always right. Only the small list is new every four seconds. It may be one or two seconds old, not more.', null, () => { s.txt(m2, 'piece: keep it. List: 1 second', .2); s.w(.8); });
  }
};
