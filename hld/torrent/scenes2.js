SC.pick = {
  h: 384, alt: 'Four computers have different pieces. Piece 4 exists only once. It is fetched first, before its owner leaves',
  params: [{ k: 'x', label: 'Which piece first?', opts: ['in order', 'the rarest'], def: 'the rarest' }],
  build(s) {
    const rare = s.p.x === 'the rarest', H = [[1, 1, 1, 1], [1, 1, 1, 0], [1, 1, 0, 0]], Y = i => 52 + i * 52, N = H.map((_, i) => s.t(18, Y(i) + 5, 'ABC'[i], 'nm', 'start')), G = H.map((r, i) => r.map((v, k) => s.item(k + 1, 86 + k * 58, Y(i), v ? 'ready' : 'idle', 48))), me = s.t(18, 233, 'me', 'nm', 'start'), M = [0, 1, 2, 3].map(k => s.item(k + 1, 86 + k * 58, 228, 'idle', 48)), C = [0, 1, 2, 3].map(k => s.t(86 + k * 58, 192, ['3×', '3×', '2×', '1×'][k], 'mono')), msg = s.t(200, 288, '', 'nm sm'), foot = s.t(200, 366, '', 'big'), stA = s.t(330, 57, 'has all', 'lb', 'start'); H.forEach((r, i) => r.forEach((v, k) => { if (!v) s.fade(G[i][k], .25, .01, 0); }));
    s.step('Three computers have pieces, and I have none. Everybody has piece 1. Only A has piece 4.', null, () => { C.forEach((c, k) => s.pop(c, .1 + k * .12)); s.w(.9); });
    const get = (k, from, at) => { s.pkt([86 + k * 58, Y(from) + 16], [86 + k * 58, 212], '', 'val', .45, at); s.cls(M[k], 'done', at + .45); };
    if (!rare) {
      s.step('I begin in order: 1, then 2, then 3. All the others do the same. So nobody asks for piece 4.', null, () => { get(0, 2, .1); get(1, 2, .6); get(2, 1, 1.1); s.w(1.7); });
      s.step('A switches the computer off. Piece 4 is gone, and nobody can ever finish.', null, () => { G[0].forEach(g => s.fade(g, .12, .3, .1)); s.cls(G[0], 'err', .1); s.txt(stA, 'gone', .1); s.txt(C[3], '0×', .4); s.cls(M[3], 'err', .7); s.shake(M[3], .7); s.txt(msg, 'three of four, for ever', .8); s.txt(foot, 'order is comfortable and dangerous', 1); s.w(1.3); }); return;
    }
    s.step('So I ask for the rarest piece first: number 4, from A. Now it exists twice.', 'Math.min(...can.map(count))', () => { get(3, 0, .1); s.txt(C[3], '2×', .7); s.pop(C[3], .7); s.w(1.1); });
    s.step('A leaves. That is no problem any more, because I have number 4 and can give it to the others.', null, () => { G[0].forEach(g => s.fade(g, .12, .3, .1)); s.txt(stA, 'gone', .1); ['2×', '2×', '1×', '1×'].forEach((t, k) => s.txt(C[k], t, .4)); s.w(.9); });
    s.step('Next is piece 3, which has become rare. Then the rest. Everybody follows this rule, and the pieces spread evenly, without a boss.', 'rare[Math.floor', () => { get(2, 1, .1); get(0, 2, .6); get(1, 1, 1.1); s.txt(msg, 'in the test with 300: 73 rounds, not 447', 1.6); s.txt(foot, 'save first what could disappear', 1.7); s.w(2); });
  }
};
SC.trade = {
  h: 392, alt: 'I give pieces to the three who gave me most, and to one by chance. A computer that never gives gets little',
  build(s) {
    const D = [['B', 9], ['C', 7], ['D', 5], ['E', 1], ['F', 0], ['G', 0]], me = s.node(70, 172, 'user', 'me', null, 'mbox', 84, 66), Y = i => 34 + i * 48, N = D.map(([t], i) => s.box(232, Y(i) - 18, 156, 38, null, null, 'chip')), nt = D.map(([t], i) => s.t(248, Y(i) + 6, t, 'nm sm', 'start')), b = D.map(([, v], i) => s.bar(274, Y(i) - 6, 0, 13, 'done', 100)), W = D.map((_, i) => s.hide(s.wire(`M116 172L228 ${Y(i)}`, 'ar on'))), msg = s.t(70, 236, '', 'nm sm'), foot = s.t(200, 376, '', 'big'), m2 = s.t(200, 334, '', 'nm sm');
    s.step('Six others want pieces from me. My line can serve four of them well. Whom do I choose?', null, () => { N.forEach((n, i) => s.pop(n, .1 + i * .07, 1.04)); s.w(.9); });
    s.step('I look at the last 20 seconds: how much did each of them give me? The bars show it.', 'b.gaveMe - a.gaveMe', () => { D.forEach(([, v], i) => s.wd(b[i], v * 11, .4, .1 + i * .08)); s.w(1); });
    s.step('The three best get pieces from me. So it is worth giving. Whoever gives much, gets much, without any police.', 'slice(0, 3)', () => { [0, 1, 2].forEach(i => { s.show(W[i], .1 + i * .2); s.cls(N[i], 'chip ok', .1 + i * .2); }); s.w(1); });
    s.step('But G is new. It has nothing yet and could never give. So there is a fourth place, by chance. Every 30 seconds it goes to another one.', 'round % 3 === 0', () => { s.show(W[5], .2); s.cls(N[5], 'parkbox on', .2); s.pop(N[5], .2, 1.05); s.txt(m2, 'the lucky place: G', .3); s.w(1); });
    s.step('G has got its first pieces and gives them on. Soon it is among the best. E only takes and gives nearly nothing. It stays slow.', null, () => { s.wd(b[5], 88, .6, .1); s.cls(N[5], 'chip ok', .7); s.fade(W[2], 0, .2, .7); s.cls(N[2], 'chip', .7); s.cls(N[3], 'chan err', .9); s.txt(m2, '', .3); s.txt(foot, 'give, and you get', 1); s.w(1.3); });
  }
};
SC.door = {
  h: 392, alt: 'Two computers behind routers cannot reach each other. With the help of a third, both knock at the same time',
  build(s) {
    const A = s.node(48, 70, 'monitor', 'Asha', null, 'pbox', 78, 64), RA = s.node(140, 180, 'network', 'router', null, 'mbox', 80, 62), RB = s.node(260, 180, 'network', 'router', null, 'mbox', 80, 62), B = s.node(352, 70, 'monitor', 'Ravi', null, 'pbox', 78, 64), C = s.node(200, 62, 'globe', 'helper', null, 'chan', 84, 64), da = s.t(140, 232, 'door: closed', 'lb'), db = s.t(260, 232, 'door: closed', 'lb'), msg = s.t(200, 286, '', 'nm sm'), foot = s.t(200, 376, '', 'big'); LINK(s, A, RA, 'dash'); LINK(s, B, RB, 'dash');
    s.step('At home, a router stands between the computer and the internet. It lets answers in, but no strangers. That is good for safety and bad for us.', null, () => { s.pop([RA, RB], .1); s.w(.8); });
    s.step('Asha wants to reach Ravi. His router has never heard of her and throws the message away. The other way round it is the same.', null, () => { GO(s, A, RA, 'hello', 'val', .4, .1); GO(s, RA, RB, 'hello', 'err', .4, .6); s.shake(RB, 1); s.cls(RB, 'mbox err', 1); s.w(1.4); });
    s.step('Both can talk to a third computer that everybody can reach. It tells each of them under which address the other one appears outside.', null, () => { s.cls(RB, 'mbox', .1); GO(s, C, A, 'Ravi: 103.5:51413', 'vio', .6, .1); GO(s, C, B, 'Asha: 49.36:6881', 'vio', .6, .4); s.w(1.3); });
    s.step('Now both send at the same moment. When Asha’s message leaves, her router opens a door for answers from Ravi. His router does the same for her.', null, () => { GO(s, A, RA, '', 'val', .3, .1); GO(s, B, RB, '', 'val', .3, .1); s.txt(da, 'lets Ravi in', .5); s.txt(db, 'lets Asha in', .5); s.cls([RA, RB], 'mbox ok', .5); s.w(1); });
    s.step('The messages meet, and each one looks like an answer. From now on they talk directly, and the helper is no longer needed.', null, () => { GO(s, RA, RB, 'hello', 'done', .4, .1); GO(s, RB, RA, 'hello', 'done', .4, .6); s.cls([A, B], 'pbox ok', 1.1); s.txt(msg, 'works with most routers, not with all', 1.1); s.txt(foot, 'both knock at the same time', 1.3); s.w(1.5); });
  }
};
const TNN = { mak: [56, 50, 'user', 'publisher'], web: [200, 50, 'globe', 'website', 'small file', 'pbox'], sd: [344, 50, 'server', 'our server', 'has all', 'mbox', 96], trk: [56, 170, 'server', 'tracker', 'who is here?', 'mbox', 96], me: [200, 170, 'monitor', 'me', 'pieces', 'chan'], p1: [344, 170, 'monitor', 'Asha', 'pieces', 'pbox'], dht: [56, 290, 'network', 'DHT', 'no boss', 'chan'], p2: [200, 290, 'monitor', 'Ravi', 'pieces', 'pbox'], p3: [344, 290, 'monitor', 'Tara', 'pieces', 'pbox'], hlp: [56, 384, 'route', 'helper', null, 'pbox'] };
SC.grow = GROW('The drawing of BitTorrent grows from two boxes to ten', TNN, [
  { cap: 'Two boxes: a server has a large file, and I want it. This is a normal download. For ten people it is the best solution.', add: ['sd', 'me'], link: [['sd', 'me']], go: [['sd', 'me', 'file']], foot: 'begin with what is simple' },
  { cap: 'Problem: a million people want it on the same day. So the file is cut, and all who have pieces give them on.', add: ['p1', 'p2', 'p3'], link: [['me', 'p1'], ['me', 'p2'], ['p1', 'p3'], ['p2', 'p3'], ['sd', 'p1']], go: [['sd', 'p1', '7'], ['p1', 'me', '7', 'done'], ['me', 'p2', '3', 'done']], foot: 'who takes, also gives' },
  { cap: 'Problem: these are strangers. A small file with fingerprints comes from a website that we trust.', add: ['mak', 'web'], link: [['mak', 'web'], ['web', 'me']], go: [['mak', 'web', 'fingerprints'], ['web', 'me', '160 KB', 'ready']], foot: 'small and trusted, large and checked' },
  { cap: 'Problem: how do I find the others? A tracker keeps a list of who is here. It never sees the file.', add: ['trk'], link: [['me', 'trk']], go: [['me', 'trk', 'who?', 'ready'], ['trk', 'me', '50 names', 'done']], foot: 'a notice board, nothing more' },
  { cap: 'Problem: if the tracker is gone, nobody finds anybody. So the computers keep the lists themselves, each one a small part.', add: ['dht'], link: [['me', 'dht']], go: [['me', 'dht', '9c?', 'ready'], ['dht', 'me', 'helpers', 'done']], foot: 'no single point any more' },
  { cap: 'Problem: many are behind a router at home. A helper that both can reach brings them together.', add: ['hlp'], link: [['dht', 'hlp', 'dash']], go: [['dht', 'hlp', '', 'ready']], foot: 'only for the first hello' }]);
SC.fails = FAILS('A part of the swarm fails, and going on, finding others and finishing keep working or stop', { trk: [60, 50, 'server', 'tracker', null, 'mbox'], me: [204, 50, 'monitor', 'me', null, 'chan'], sd: [344, 50, 'server', 'our server', null, 'mbox', 98], dht: [60, 164, 'network', 'DHT', null, 'chan'], p1: [204, 164, 'monitor', 'Asha', null, 'pbox'], p2: [344, 164, 'monitor', 'Ravi', null, 'pbox'] },
  [['trk', 'me'], ['sd', 'me'], ['dht', 'me'], ['me', 'p1'], ['p1', 'p2'], ['sd', 'p2']], ['get more pieces', 'new people join', 'finish the file'], {
  'the tracker': [
    { cap: 'The tracker is gone. Those who know each other simply go on.', dead: ['trk'], rows: ['works', 'slower', 'works'], foot: 'it was only the notice board' },
    { cap: 'New people ask the DHT, or a second tracker from the list. And everybody tells the others whom they know.', hot: ['dht'], go: [['dht', 'me', 'helpers', 'done']], rows: ['works', 'works', 'works'], foot: 'three ways to find somebody' }],
  'our server': [
    { cap: 'Our server with the whole file is gone. Is every piece somewhere else? Because of “rarest first”, nearly always yes.', dead: ['sd'], rows: ['works', 'works', 'works'], foot: 'after the first hour it is not needed' },
    { cap: 'In the first minutes it would be bad. If one piece exists nowhere, all stop at 99 percent.', hot: ['me', 'p1', 'p2'], rows: ['works', 'works', 'maybe'], foot: 'so stay until the pieces have spread' },
    { cap: 'The server is back and gives out the missing piece once. That is enough for everybody.', back: ['sd'], go: [['sd', 'me', '7'], ['me', 'p1', '7', 'done']], rows: ['works', 'works', 'works'], foot: 'one copy heals all' }],
  'a helper': [
    { cap: 'Asha closes her laptop in the middle of a piece. The part that came is not enough to check it.', dead: ['p1'], rows: ['slower', 'works', 'works'], foot: 'one piece, not the whole file' },
    { cap: 'I ask somebody else for this piece. This happens all the time and is normal here.', hot: ['me'], rows: ['works', 'works', 'works'], foot: 'built for people who leave' }],
  'the honesty': [
    { cap: 'Asha sends changed blocks, on purpose or because her disk is broken. The fingerprints do not fit.', dead: ['p1'], rows: ['slower', 'works', 'works'], foot: 'found before it is stored' },
    { cap: 'The blocks are thrown away. After a few of them, I do not talk to her any more and get them elsewhere.', hot: ['me'], rows: ['works', 'works', 'works'], foot: 'a liar costs time, not safety' }] });
