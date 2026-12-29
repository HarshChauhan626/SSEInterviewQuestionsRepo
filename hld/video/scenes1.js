SC.play = {
  h: 392, alt: 'A player loads pieces of a film. The line gets slow, and the quality goes down instead of the picture stopping',
  params: [{ k: 'x', label: 'The connection', opts: ['good', 'slow in the middle', 'slow, one quality only'], def: 'slow in the middle' }],
  build(s) {
    const x = s.p.x, Q = [1080, 720, 480, 240], y = q => 44 + Q.indexOf(q) * 34, C = s.box(12, 14, 376, 152, null, null, 'chan'), L = Q.map(q => s.t(56, y(q) + 5, q + 'p', 'lb', 'end')), G = Q.map(q => Array.from({ length: 8 }, (_, i) => s.bar(68 + i * 39, y(q) - 9, 34, 18, 'ready'))), bl = s.t(14, 206, 'stored on the phone', 'lb', 'start'), bt = s.t(386, 206, '0 s', 'mono', 'end'), B = s.bar(14, 214, 0, 18, 'done', 372), P = s.node(200, 284, 'smartphone', 'player', null, 'chip', 92, 66), sp = s.t(84, 288, 'line: fast', 'mono'), st = s.t(320, 288, '', 'nm sm'), foot = s.t(200, 374, '', 'big');
    G.flat().forEach(b => s.fade(b, .25, .01, 0));
    const take = (i, q, buf, at) => { const g = G[Q.indexOf(q)][i]; s.fade(g, 1, .1, at); s.cls(g, 'done', at); s.pkt([85 + i * 39, y(q)], [200, 250], '', 'val', .35, at); s.wd(B, buf * 12, .3, at + .3); s.txt(bt, buf + ' s', at + .35); };
    s.step('A film is cut into pieces of four seconds, and each piece exists in four qualities. The player decides for each piece which one it takes.', null, () => { G.forEach((r, i) => s.pop(r, i * .1, 1.1)); s.w(1); });
    s.step('It starts with a small one, so that the picture is there at once. The line is fast, so it goes up.', null, () => { take(0, x === 'slow, one quality only' ? 1080 : 240, 4, .1); s.txt(st, 'plays', .5); take(1, x === 'slow, one quality only' ? 1080 : 720, 12, .6); take(2, 1080, 20, 1.1); s.w(1.7); });
    if (x === 'good') { s.step('The line stays fast. Every piece comes in the best quality, and there are always some seconds in store.', null, () => { [3, 4, 5, 6, 7].forEach((i, k) => take(i, 1080, 24, .1 + k * .3)); s.txt(foot, 'some seconds in store', 1.6); s.w(1.9); }); return; }
    s.step('The train goes into a valley, and the line becomes slow. A piece in the best quality now needs longer than it plays.', null, () => { s.txt(sp, 'line: slow', .1); s.pop(sp, .1); take(3, 1080, 9, .4); s.w(1.1); });
    if (x === 'slow, one quality only') {
      s.step('This player knows only one quality. The store runs empty, and the picture stops. The circle turns.', null, () => { take(4, 1080, 0, .2); s.txt(st, 'stops', .7); s.cls(P, 'chip err', .7); s.shake(P, .8); s.txt(foot, 'sharp, but not moving', 1); s.w(1.4); }); return;
    }
    s.step('The player notices it from the last piece and takes a smaller one. The picture gets softer, but it does not stop.', null, () => { take(4, 480, 10, .1); take(5, 240, 13, .6); s.cls(P, 'chip ok', .8); s.w(1.2); });
    s.step('Behind the valley the line is fast again. First the store fills up, then the quality goes up.', null, () => { s.txt(sp, 'line: fast', .1); take(6, 480, 18, .3); take(7, 1080, 22, .9); s.txt(foot, 'softer is better than stopped', 1.2); s.w(1.5); });
  }
};
SC.parts = {
  h: 384, alt: 'A film is sent in parts. The line breaks. Afterwards only the missing parts are sent',
  build(s) {
    const U = s.node(56, 62, 'smartphone', 'Asha', null, 'pbox', 84, 66), W = s.node(200, 62, 'server', 'we', null, 'mbox', 84, 66), S = s.box(12, 150, 376, 110, 'storage', null, 'chan'), X = i => 40 + (i % 8) * 46, Y = i => 196 + (i / 8 | 0) * 34, I = Array.from({ length: 16 }, (_, i) => s.item(i + 1, X(i), Y(i), 'idle', 36)), msg = s.t(200, 292, '', 'nm sm'), foot = s.t(200, 366, '', 'big'), K = i => { s.pkt([56, 98], [X(i), Y(i) - 14], '', 'val', .35, 0); };
    s.step('Asha wants to send a film of three gigabytes. It does not go through our servers. She only asks for the addresses.', null, () => { GO(s, U, W, 'film, 3 GB', 'val', .5, .1); GO(s, W, U, '192 addresses', 'ready', .5, .8); s.w(1.5); });
    s.step('Each address is valid for one part of the film and for a short time. The parts go straight to the storage, four at once.', 'store.put(i, part)', () => { for (let i = 0; i < 9; i++) { s.pkt([56, 98], [X(i), Y(i) - 14], '', 'val', .35, .1 + i * .16); s.cls(I[i], 'done', .45 + i * .16); } s.w(2.1); });
    s.step('The train goes into a tunnel. With one large file, everything would be lost now.', null, () => { s.cls(U, 'pbox err', .1); s.shake(U, .2); s.txt(msg, 'offline', .3); s.w(.8); });
    s.step('Back again, the app asks: which parts do you have? Nine are there. Only the missing ones are sent.', 'await store.parts()', () => { s.cls(U, 'pbox', .1); s.txt(msg, '9 of 16 are there', .2); for (let i = 9; i < 16; i++) { s.pkt([56, 98], [X(i), Y(i) - 14], '', 'val', .3, .5 + (i - 9) * .14); s.cls(I[i], 'done', .8 + (i - 9) * .14); } s.w(2); });
    s.step('“Done.” The storage joins the parts, and only now do we begin to prepare the film. Asha can close the app.', 'store.finish(n)', () => { GO(s, U, W, 'done', 'done', .5, .1); s.cls(S, 'chan ok', .6); s.txt(msg, 'one file again', .7); s.txt(foot, 'large things go straight to the store', .9); s.w(1.2); });
  }
};
SC.cook = {
  h: 392, alt: 'A film is cut into pieces. Many workers change them into several qualities at the same time. One dies, its piece is done by another',
  build(s) {
    const Q = [240, 480, 1080], X = i => 104 + i * 58, Y = q => 116 + q * 44, F = s.box(76, 34, 290, 34, null, null, 'pbox'), FT = s.t(221, 22, 'the film, 20 seconds', 'nm sm'), L = Q.map((q, k) => s.t(62, Y(k) + 5, q + 'p', 'lb', 'end')), B = Q.map((q, k) => Array.from({ length: 5 }, (_, i) => s.box(X(i) - 26, Y(k) - 16, 52, 34, null, null, 'lane', { r: 8 }))), W = [70, 157, 243, 330].map((x, i) => s.node(x, 278, 'cpu', 'worker ' + (i + 1), null, 'mbox', 80, 60)), msg = s.t(200, 338, '', 'nm sm'), foot = s.t(200, 374, '', 'big'), cut = [1, 2, 3, 4].map(i => s.wire(`M${X(i) - 29} 34V68`, 'bad'));
    s.over && cut.forEach(c => s.over(c)); s.hide(cut);
    const go = (w, k, i, at) => { s.cls(W[w], 'mbox on', at); s.cls(B[k][i], 'lane on', at); s.cls(B[k][i], 'donebox', at + .6); s.pop(B[k][i], at + .6, 1.06); s.cls(W[w], 'mbox', at + .6); };
    s.step('A film of two hours, one computer, four qualities: that would take hours. So first, it is cut into pieces of four seconds.', null, () => { s.show(cut, .3); s.pop(F, .3, 1.02); s.w(1); });
    s.step('Now there are 15 small jobs, five pieces in three qualities. Many workers take one each. The small qualities come first.', 'ORDER BY quality, piece', () => { [0, 1, 2, 3].forEach(w => go(w, 0, w, .1 + w * .1)); go(0, 0, 4, .9); [1, 2, 3].forEach(w => go(w, 1, w - 1, 1 + w * .1)); s.w(2.1); });
    s.step('Worker 3 is switched off in the middle of a piece. It has only borrowed the job for two minutes.', "interval '2 minutes'", () => { s.cls(B[1][3], 'lane on', .1); s.cls(W[2], 'mbox err', .5); s.shake(W[2], .6); s.txt(msg, 'its piece is still open', .8); s.w(1.2); });
    s.step('After two minutes, another worker takes this piece. Nobody has to begin again from the start.', 'taken_till < now()', () => { s.txt(msg, '', .05); go(1, 1, 3, .1); go(3, 1, 4, .3); go(0, 2, 0, .5); go(1, 2, 1, .9); go(3, 2, 2, 1.1); go(0, 2, 3, 1.3); go(1, 2, 4, 1.7); s.w(2.6); });
    s.step('Whoever finishes the last piece notices that nothing is open any more, and sets the film to “ready”. This happens exactly once.', null, () => { s.cls(F, 'donebox', .1); s.txt(msg, '15 of 15', .1); s.txt(foot, 'small pieces, many hands', .5); s.w(.9); });
  }
};
