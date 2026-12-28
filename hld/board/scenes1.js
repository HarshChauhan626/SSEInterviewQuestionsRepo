SC.play = {
  h: 396, alt: 'A table of players sorted by points. After a six, rows change their places',
  params: [{ k: 'x', label: 'What happens?', opts: ['a six', 'a tie', 'where am I?', 'the match ends'], def: 'a six' }],
  build(s) {
    const x = s.p.x, y = i => 40 + i * 42, D = [['Asha', 212], ['Ravi', 208], ['Meera', x === 'a tie' ? 206 : 203], ['Kabir', 190], ['Tara', 171]], B = D.map((_, i) => s.box(56, y(i) - 17, 236, 36, null, null, 'pbox')), N = D.map(([n], i) => s.t(72, y(i) + 6, n, 'nm sm', 'start')), P = D.map(([, p], i) => s.t(276, y(i) + 6, p, 'val', 'end')), pl = D.map((_, i) => s.t(34, y(i) + 6, i + 1, 'nm')), E = s.node(346, 74, 'target', 'match', null, 'mbox', 80, 64), me = s.box(56, 262, 236, 40, null, null, 'pbox on'), mt = [s.t(72, 287, 'you', 'nm sm', 'start'), s.t(276, 287, '', 'val', 'end'), s.t(28, 287, '', 'lb')], msg = s.t(200, 328, '', 'nm sm'), foot = s.t(200, 376, '', 'big'), dots = s.t(174, 250, '…', 'nm'); s.hide([me, ...mt, dots]);
    const row = (i, k, at) => { s.mv(B[i], null, y(k) + 1, .6, at); s.mv(N[i], null, y(k) + 6, .6, at); s.mv(P[i], null, y(k) + 6, .6, at); };
    s.step('Five players, sorted by points. In a real contest there are five million, and all of them look at the table at the same time.', null, () => { B.forEach((b, i) => s.pop(b, i * .08, 1.05)); s.w(.8); });
    if (x === 'a six' || x === 'a tie') {
      const six = x === 'a six';
      s.step(six ? 'A six! The batsman is in the team of Meera, and he is her captain. That gives her twelve points.' : 'A boundary. Meera gets two points and now has 208, exactly like Ravi.', null, () => { s.cls(E, 'mbox on', .1); s.pop(E, .1); s.pkt([306, 74], [292, y(2)], six ? '+12' : '+2', 'val', .5, .4); s.txt(P[2], six ? 215 : 208, 1); s.pop(P[2], 1); s.cls(B[2], 'pbox on', 1); s.w(1.4); });
      if (six) { s.step('She passes Ravi and Asha. The places are not stored. They follow from the order of the points.', null, () => { row(0, 1, .1); row(1, 2, .1); row(2, 0, .1); s.w(.9); });
        s.step('But the same batsman is in the teams of three million others. One ball changes three million rows at once. That is the hard part of this question.', null, () => { s.cls([B[0], B[3]], 'pbox warn', .2); s.txt(P[0], 218, .3); s.txt(P[3], 196, .3); row(2, 1, .7); row(0, 0, .7); s.txt(foot, 'one event, three million changes', .8); s.w(1.5); });
      } else { s.step('Who is higher? “By chance” is a bad answer, because the table would jump. And in the end there is a prize for one place only.', null, () => { s.cls([B[1], B[2]], 'pbox warn', .1); s.shake(B[1], .2); s.shake(B[2], .2); s.txt(msg, '208 = 208', .3); s.w(.9); });
        s.step('So there is a second rule, and it was written down before the match: who joined earlier is higher. Meera was first.', null, () => { row(1, 2, .1); row(2, 1, .1); s.cls(B[2], 'pbox ok', .7); s.cls(B[1], 'pbox', .7); s.txt(msg, 'Meera 10:02, Ravi 11:40', .3); s.txt(foot, 'decide ties before the match', .8); s.w(1.2); }); }
    } else if (x === 'where am I?') {
      s.step('The first ten are the same for everybody. Your own place is only interesting for you: 1,204,331.', null, () => { s.show([me, ...mt, dots], .2); s.txt(mt[1], 611 - 440, .2); s.txt(mt[2], '1.2 M', .2); s.pop(me, .4, 1.05); s.w(1); });
      s.step('Counting everybody who is better takes too long if five million people ask. But we know how many have 172 points, 173, 174 … Adding up these numbers gives your place.', null, () => { s.txt(msg, 'place = 1 + all with more points', .2); s.w(.9); });
      s.step('Next to it, you see who is just above and just below you. That is more fun than the first ten, whom you will never reach.', null, () => { s.txt(foot, 'the top for all, the middle for you', .3); s.w(.8); });
    } else {
      s.step('The last ball. No points can change any more. But now everybody looks, because there are prizes.', null, () => { s.cls(E, 'mbox ok', .2); s.txt(msg, 'preliminary', .3); s.w(.8); });
      s.step('We wait. Sometimes a run is corrected ten minutes later. So first the points are checked and fixed.', null, () => { s.shake(P[1], .2); s.txt(P[1], 209, .5); s.pop(P[1], .5); s.txt(msg, 'corrected: Ravi 209', .5); s.w(1); });
      s.step('Then all points are calculated once more from the events, places and prizes are written into the database, and nobody can change them.', null, () => { s.cls(B, 'pbox ok', .1); s.txt(msg, 'final', .4); s.txt(foot, 'live for the fun, final for the prizes', .7); s.w(1); });
    }
  }
};

SC.sorted = {
  h: 388, alt: 'A list with express lanes. Finding a place needs a few jumps instead of counting all rows',
  build(s) {
    const V = [98, 91, 87, 80, 76, 71, 64, 58, 52, 45], X = i => 30 + i * 37.5, L = [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9], [0, 2, 4, 6, 8], [0, 4, 8]], Y = [196, 146, 96], lane = L.map((l, k) => s.wire(`M${X(0)} ${Y[k]}H${X(9)}`, k ? 'dash' : '')), N = L.map((l, k) => l.map(i => s.item(V[i], X(i), Y[k], 'idle', 30))), dn = L.slice(1).map((l, k) => l.map(i => s.wire(`M${X(i)} ${Y[k + 1]}V${Y[k]}`, ''))), me = s.tok('', X(0), 60, 'run', 9), msg = s.t(200, 262, '', 'nm sm'), n = s.t(200, 304, '', 'huge'), nl = s.t(200, 326, '', 'lb'), foot = s.t(200, 370, '', 'big'), sk = s.t(200, 230, '', 'mono'); s.hide([...N[1], ...N[2], lane[1], lane[2], ...dn.flat(), me]);
    s.step('Ten scores, sorted. What place does the player with 58 points have?', null, () => { N[0].forEach((o, i) => s.pop(o, i * .05)); s.cls(N[0][7], 'val', .7); s.w(1); });
    s.step('Simple: begin on the left and count. Eight steps. With a million players it is on average half a million steps, for each question.', null, () => { for (let i = 0; i < 7; i++) s.cls(N[0][i], 'hot', .1 + i * .12); s.count(n, 0, 8, .9, .1); s.txt(nl, 'steps', .1); s.w(1.2); });
    s.step('A trick: put a faster lane on top that only stops at every second score. And another one that stops at every fourth.', null, () => { s.cls(N[0].filter((_, i) => i !== 7), 'idle', .1); s.show([lane[1], ...N[1], ...dn[0]], .2); s.show([lane[2], ...N[2], ...dn[1]], .6); s.txt(n, '', .1); s.txt(nl, '', .1); s.w(1); });
    s.step('Now start at the top. 76 is still higher than 58, so ride on. 52 would be too far. Go down one lane.', 'ZREVRANK', () => { s.show(me, .1); s.mv(me, X(0), Y[2] - 24, .2, .1); s.mv(me, X(4), Y[2] - 24, .5, .5); s.cls(N[2][1], 'val', .9); s.mv(me, X(4), Y[1] - 24, .3, 1.2); s.txt(sk, '4 skipped', 1); s.w(1.6); });
    s.step('Here 64 is fine, then down again, and one step to 58. Each jump knows how many it has skipped: 4 + 2 + 1. So the place is 8.', null, () => { s.mv(me, X(6), Y[1] - 24, .4, .1); s.cls(N[1][3], 'val', .5); s.mv(me, X(6), Y[0] - 24, .3, .7); s.mv(me, X(7), Y[0] - 24, .3, 1.1); s.txt(sk, '4 + 2 + 1 = 7 are better', 1.2); s.txt(n, '3', 1.2); s.txt(nl, 'jumps instead of 8 steps', 1.2); s.w(1.6); });
    s.step('With a million players, about 30 jumps are enough. That is how a sorted set in Redis works. We measured 170,000 such questions a second.', null, () => { s.txt(msg, 'twice as many players: one or two more', .2); s.txt(foot, 'sorted at every moment, not when asked', .6); s.w(.9); });
  }
};

SC.event = {
  h: 380, alt: 'One six changes three million scores. Writing them one by one takes seconds, calculating all again takes milliseconds',
  build(s) {
    const E = s.node(56, 54, 'target', 'a six', null, 'mbox', 84, 64), g = s.grid(112, 26, 6, 12, 19, { gap: 4, cls: 'run' }), hit = (r, c) => (r * 3 + c * 7) % 5 < 3, lab = [s.t(12, 208, 'one Redis: 5 million writes', 'nm sm', 'start'), s.t(12, 258, 'calculate all again', 'nm sm', 'start')], b = [s.bar(12, 218, 0, 14, 'hot', 300), s.bar(12, 268, 0, 14, 'done', 300)], v = [s.t(388, 230, '', 'mono', 'end'), s.t(388, 280, '', 'mono', 'end')], W = s.box(112, 176, 272, 2, null, null, 'chip'), msg = s.t(200, 316, '', 'nm sm'), foot = s.t(200, 362, '', 'big'); s.hide([W, ...lab, ...b]);
    s.step('A normal game: one player gets points, one score changes. A sorted set is perfect for that.', null, () => { s.pkt([98, 54], g.at(1, 2), '+6', 'val', .5, .2); g.set(1, 2, 1, .2, .7); s.w(1.1); });
    s.step('Fantasy cricket is different. The batsman is in three million teams. One ball, and all these scores are wrong.', null, () => { for (let r = 0; r < 6; r++) for (let c = 0; c < 12; c++) if (hit(r, c)) g.set(r, c, 1, .15, .1 + (r + c) * .05); else if (r === 1 && c === 2) g.set(r, c, .06, .1, .1); s.txt(msg, '60 of 100 teams have him', .5); s.w(1.2); });
    s.step('Shall we write three million new scores into Redis? A million took 2.5 seconds on our machine. The next ball comes before we are finished.', null, () => { s.show([lab[0], b[0]], .1); s.wd(b[0], 300, 1.6, .3); s.count(v[0], 0, 12.5, 1.6, .3, q => q.toFixed(1) + ' s'); s.w(2.1); });
    s.step('Turn it around. There are only 22 players on the field. Their points are 22 numbers. A team is a list of eleven of them.', 'func score', () => { for (let r = 0; r < 6; r++) for (let c = 0; c < 12; c++) g.set(r, c, .06, .2, .1); s.txt(msg, 'team = the points of 11 players, added up', .2); s.w(.8); });
    s.step('All teams stand in memory. After each ball, we calculate all five million again, from the beginning. One core needs 54 milliseconds.', null, () => { s.show([lab[1], b[1]], .1); for (let r = 0; r < 6; r++) for (let c = 0; c < 12; c++) g.set(r, c, hit(r, c) ? 1 : .4, .1, .3 + r * .03); s.wd(b[1], 1.6, .1, .4); s.txt(v[1], '0.05 s', .5); s.pop(v[1], .5); s.w(1); });
    s.step('And if a run is corrected later, nothing has to be subtracted. Change the 22 numbers and calculate again. The result cannot drift away.', null, () => { s.txt(msg, 'corrections cost nothing', .2); s.txt(foot, 'calculate again instead of changing', .6); s.w(.9); });
  }
};
