SC.play = {
  h: 392, alt: 'One server sends a file with four pieces to six computers. Alone it needs 24 turns. If the computers give pieces to each other, it goes much faster',
  params: [{ k: 'x', label: 'Who sends?', opts: ['only the server', 'everybody'], def: 'everybody' }],
  build(s) {
    const all = s.p.x === 'everybody', S = s.node(200, 48, 'server', 'server', null, 'mbox', 92, 64), X = i => 70 + (i % 3) * 130, Y = i => 150 + (i / 3 | 0) * 94, N = Array.from({ length: 6 }, (_, i) => s.box(X(i) - 52, Y(i) - 32, 104, 72, null, null, 'pbox')), nm = N.map((_, i) => s.t(X(i), Y(i) - 10, 'ABCDEF'[i], 'nm sm')), P = N.map((_, i) => [0, 1, 2, 3].map(k => s.tok(k + 1, X(i) - 33 + k * 22, Y(i) + 18, 'idle', 9))), t = s.t(34, 52, 'turn 0', 'mono', 'start'), msg = s.t(200, 316, '', 'nm sm'), foot = s.t(200, 376, '', 'big');
    const snd = (a, b, k, at) => { const f = a < 0 ? [200, 80] : [X(a), Y(a)]; s.pkt(f, [X(b), Y(b) + 4], k + 1, a < 0 ? 'val' : 'vio', .4, at); s.cls(P[b][k], 'done', at + .4); }, full = (i, at) => s.cls(N[i], 'pbox ok', at);
    s.step('A file, cut into four pieces. Six computers want it. In each turn, everybody can send one piece.', null, () => { s.pop(S, .1); N.forEach((n, i) => s.pop(n, .2 + i * .07, 1.05)); s.w(1); });
    if (!all) {
      s.step('The server sends one piece after the other. The six computers can only wait.', null, () => { [0, 1, 2, 3, 4, 5].forEach(i => { snd(-1, i, 0, .1 + i * .3); s.txt(t, 'turn ' + (i + 1), .3 + i * .3); }); s.w(2.2); });
      s.step('After 12 turns, everybody has half of it. After 24 turns, it is done. With a million computers, it would be four million turns.', null, () => { [1, 2, 3].forEach(k => N.forEach((_, i) => { const at = .1 + ((k - 1) * 6 + i) * .11; s.cls(P[i][k], 'done', at); s.txt(t, 'turn ' + (k * 6 + i + 1), at); if (k === 3) full(i, at); })); s.txt(msg, '24 turns', 2.1); s.txt(foot, 'more people, longer line', 2.2); s.w(2.5); }); return;
    }
    s.step('In the first turn, only the server has something. But it sends a different piece to each one, not the same.', null, () => { snd(-1, 0, 0, .1); s.txt(t, 'turn 1', .5); snd(-1, 1, 1, .8); snd(0, 2, 0, .8); s.txt(t, 'turn 2', 1.2); s.w(1.5); });
    s.step('Whoever has a piece gives it on. In turn three, four pieces are on their way at the same time.', null, () => { snd(-1, 3, 2, .1); snd(0, 4, 0, .1); snd(1, 5, 1, .1); snd(2, 1, 0, .1); s.txt(t, 'turn 3', .5); s.w(.9); });
    s.step('Each turn, more computers can help. In turn four, six are sending: the server and five others.', null, () => { snd(-1, 0, 3, .1); snd(3, 1, 2, .1); snd(1, 2, 1, .1); snd(4, 3, 0, .1); snd(5, 4, 1, .1); snd(2, 5, 0, .1); s.txt(t, 'turn 4', .5); snd(-1, 2, 3, .8); snd(1, 0, 1, .8); snd(0, 1, 3, .8); snd(3, 4, 2, .8); snd(4, 3, 1, .8); full(1, 1.3); s.txt(t, 'turn 5', 1.2); s.w(1.6); });
    s.step('After seven turns everybody has everything. More people would hardly make it longer, because each of them also helps.', null, () => { snd(1, 0, 2, .1); snd(-1, 5, 2, .1); snd(3, 2, 2, .1); snd(0, 3, 3, .1); snd(2, 4, 3, .1); s.txt(t, 'turn 6', .5); snd(1, 5, 3, .8); s.txt(t, 'turn 7', 1.2); [0, 2, 3, 4, 5].forEach(i => full(i, 1.3)); s.txt(msg, '7 turns instead of 24', 1.3); s.txt(foot, 'more people, more helpers', 1.5); s.w(1.8); });
  }
};
SC.check = {
  h: 392, alt: 'A stranger sends a block. Its fingerprint is joined with two others up to the root, and compared with the known one',
  params: [{ k: 'x', label: 'The stranger sends', opts: ['the real block', 'a changed block'], def: 'a changed block' }],
  build(s) {
    const ok = s.p.x === 'the real block', L = [55, 152, 248, 345], F = L.map((x, i) => s.item('h' + (i + 1), x, 214, i === 2 ? 'idle' : 'ready', 60)), M = [103, 296].map((x, i) => s.item(i ? 'h34' : 'h12', x, 144, i ? 'idle' : 'ready', 66)), R = s.item('root', 200, 76, 'idle', 80), K = s.box(262, 20, 126, 40, null, null, 'chan'), kt = s.t(325, 45, 'known: 9c1f', 'mono'), rt = s.t(200, 46, '', 'mono'), B = s.box(200, 252, 96, 44, null, null, 'chip'), bt = s.t(248, 279, 'block 3', 'nm sm'), Z = s.node(56, 290, 'user', 'stranger', null, 'pbox', 88, 62), msg = s.t(248, 326, '', 'nm sm'), foot = s.t(200, 376, '', 'big'); s.hide([B, bt]);
    ['M55 200L95 158', 'M152 200L112 158', 'M248 200L288 158', 'M345 200L305 158', 'M103 130L180 90', 'M296 130L220 90'].forEach(d => s.wire(d));
    s.step('We know only one thing for sure: the fingerprint of the whole file. It came with the small torrent file, from a source that we trust.', null, () => { s.pop(K, .1, 1.05); s.pop(kt, .1); s.w(.8); });
    s.step('A stranger sends block 3, and with it two fingerprints: h4 and h12. We do not trust any of this yet.', null, () => { s.pkt([100, 290], [200, 274], '', ok ? 'val' : 'err', .5, .1); s.show([B, bt], .6); s.pop(F[3], .8); s.pop(M[0], 1); s.w(1.3); });
    s.step('We calculate the fingerprint of the block ourselves, join it with h4, then join the result with h12.', 'sha(h, other)', () => { s.cls(F[2], 'val', .1); s.pop(F[2], .1); s.cls(M[1], 'val', .6); s.pop(M[1], .6); s.cls(R, 'val', 1.1); s.pop(R, 1.1); s.txt(rt, ok ? '9c1f' : '51b2', 1.2); s.w(1.5); });
    if (ok) s.step('The result is the known one. So the block is real, no matter who sent it. We store it and offer it to others.', 'h.equals(wanted)', () => { s.cls([F[2], M[1], R], 'done', .1); s.cls(B, 'donebox', .3); s.txt(msg, 'real', .3); s.txt(foot, 'trust the number, not the person', .6); s.w(1); });
    else s.step('The result is another one. A single changed bit is enough. We throw the block away and ask somebody else. After some bad blocks, we stop talking to this stranger.', 'h.equals(wanted)', () => { s.cls([F[2], M[1], R], 'err', .1); s.shake(R, .2); s.cls(B, 'chan err', .4); s.txt(msg, 'thrown away', .4); s.cls(Z, 'pbox err', .7); s.txt(foot, 'trust the number, not the person', .9); s.w(1.2); });
  }
};
SC.find = {
  h: 384, alt: 'Looking for the number 9c among many computers. Each answer brings us closer, in three rounds',
  build(s) {
    const pts = [[40, 60, '1f'], [96, 118, 'f0'], [60, 196, '4a'], [150, 58, 'c4'], [178, 156, 'e3'], [140, 236, '58'], [246, 86, 'a5'], [262, 206, 'b1'], [318, 60, '62'], [322, 138, '9a'], [360, 196, '9e'], [214, 262, '35']], N = pts.map(([x, y, t]) => s.tok(t, x, y, 'idle', 15)), msg = s.t(200, 312, '', 'nm sm'), foot = s.t(200, 366, '', 'big'), key = s.t(388, 26, 'looking for 9c', 'mono', 'end'), me = s.t(40, 34, 'me', 'lb');
    const line = (a, b, at, c = 'ar on') => { const w = s.hide(s.wire(`M${pts[a][0]} ${pts[a][1]}L${pts[b][0]} ${pts[b][1]}`, c)); s.show(w, at); s.cls(N[b], 'ready', at + .1); s.pop(N[b], at + .1); };
    s.step('No tracker, no list of all computers. The number of our file is 9c. The computers whose own numbers are closest to 9c keep the list of helpers.', null, () => { s.cls(N[0], 'run', .1); s.pop(key, .4); s.w(1); });
    s.step('I know only a few computers. I ask the ones that are closest to 9c among them. They do not know the answer either, but they know closer ones.', 'far(a, key) - far(b, key)', () => { line(0, 1, .1); line(0, 3, .3); line(0, 4, .5); s.txt(msg, 'round 1', .1); s.w(1.1); });
    s.step('I ask those. In each round, the distance becomes at most half as large. That is why it goes so fast.', 'asked.has(n)', () => { line(3, 6, .1); line(4, 7, .3); s.txt(msg, 'round 2', .1); s.w(1); });
    s.step('Round three: 9a and 9e. Nobody is closer. These two know who has our file at the moment.', null, () => { line(6, 9, .1); line(7, 10, .3); s.cls([N[9], N[10]], 'done', .8); s.txt(msg, 'round 3', .1); s.w(1.2); });
    s.step('In our test with 20,000 computers, seven rounds and about 20 questions were enough. And I also enter myself there, so that others find me.', null, () => { s.pkt([322, 138], [40, 60], '5 helpers', 'done', .8, .1); s.txt(msg, '20,000 computers, 7 rounds', .5); s.txt(foot, 'everybody knows a few, together all', .9); s.w(1.3); });
  }
};
