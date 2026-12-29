SC.play = {
  h: 392, alt: 'Asha posts. The post is copied into the lists of her followers, or a star is read later. Ravi opens his list',
  params: [{ k: 'x', label: 'Who posts?', opts: ['Asha, 3 followers', 'a star, 50 million'], def: 'Asha, 3 followers' }],
  build(s) {
    const star = s.p.x !== 'Asha, 3 followers', A = s.node(56, 62, star ? 'sparkles' : 'user', star ? 'star' : 'Asha', null, 'pbox', 88, 66), P = s.node(200, 62, 'database', 'posts', null, 'chan', 92, 66), H = s.node(340, 62, 'workflow', 'helper', null, 'mbox', 92, 66), X = [66, 200, 334], N = ['Ravi', 'Tara', 'Omar'], L = X.map((x, i) => s.box(x - 58, 138, 116, 108, null, null, 'lane')), LN = X.map((x, i) => s.t(x, 164, N[i] + '’s list', 'nm sm')), old = X.map((x, i) => [0, 1].map(k => s.item(['71', '64', '70', '66', '69', '58'][i * 2 + k], x, 196 + k * 26, 'idle', 60))), nw = X.map(x => s.hide(s.item('90', x, 196, 'val', 60))), R = s.node(66, 304, 'smartphone', 'Ravi', null, 'chip', 84, 62), msg = s.t(250, 292, '', 'nm sm'), m2 = s.t(250, 314, '', 'lb'), foot = s.t(200, 374, '', 'big');
    s.step('Each person has a finished list with the numbers of posts. Opening the app only means: read my list.', null, () => { L.forEach((l, i) => s.pop(l, i * .1, 1.04)); s.w(.8); });
    s.step(star ? 'A star writes a post. It is stored once, as number 90.' : 'Asha writes a post. It is stored once, as number 90, and she can go on at once.', null, () => { s.cls(A, 'pbox on', .1); GO(s, A, P, '90', 'val', .5, .2); s.cls(P, 'chan on', .7); s.w(1.1); });
    if (!star) {
      s.step('In the background, a helper asks who follows Asha. Three people. It puts the number 90 on top of their three lists.', null, () => { GO(s, P, H, '90', 'val', .5, .1); s.cls(H, 'mbox on', .6); X.forEach((x, i) => { s.pkt([326, 98], [x, 170], '90', 'val', .5, .8 + i * .2); s.fade(old[i][1], 0, .2, 1.2 + i * .2); s.mv(old[i][0], x, 222, .25, 1.2 + i * .2); s.show(nw[i], 1.4 + i * .2); }); s.w(2.3); });
      s.step('Ravi opens the app. His list is ready: one read, and there is Asha on top. The words and the photo are added at the end.', null, () => { s.cls(H, 'mbox', .1); s.cls(L[0], 'lane on', .2); s.pkt([66, 246], [66, 272], '90, 71', 'done', .5, .4); s.cls(R, 'chip ok', .9); s.txt(msg, 'one read, a few milliseconds', .9); s.txt(foot, 'work when writing, rest when reading', 1.1); s.w(1.5); });
      return;
    }
    s.step('The helper asks how many follow this star: 50 million. Fifty million lists would need minutes, and most of these people are asleep. So it does nothing.', null, () => { GO(s, P, H, '90', 'val', .5, .1); s.cls(H, 'mbox warn', .6); s.txt(msg, '50,000,000 lists? No.', .7); s.w(1.3); });
    s.step('Ravi opens the app. He reads his list. In the same moment, the newest posts of the few stars that he follows are read.', null, () => { s.txt(msg, '', .05); s.cls(H, 'mbox', .05); s.cls(L[0], 'lane on', .1); s.pkt([66, 246], [66, 272], '71, 64', 'ready', .5, .3); s.pkt([200, 96], [110, 292], '90', 'val', .7, .3); s.w(1.3); });
    s.step('Both are put together, newest first. Ravi sees no difference. The star was written once, and not 50 million times.', null, () => { s.cls(R, 'chip ok', .2); s.txt(msg, '90, 71, 64', .3); s.txt(m2, 'his list and one star', .3); s.txt(foot, 'few writers are read later', .7); s.w(1); });
  }
};
SC.fan = {
  h: 384, alt: 'A new post is spread in portions of a thousand followers. A crash in the middle goes on from the last portion',
  build(s) {
    const P = s.node(56, 58, 'list-ordered', 'log', null, 'chan', 84, 64), H = [s.node(170, 58, 'workflow', 'helper 1', null, 'mbox', 92, 64), s.node(290, 58, 'workflow', 'helper 2', null, 'mbox', 92, 64)], B = Array.from({ length: 10 }, (_, i) => s.box(14 + (i % 5) * 76, 128 + (i / 5 | 0) * 50, 68, 42, null, null, 'lane')), T = Array.from({ length: 10 }, (_, i) => s.t(48 + (i % 5) * 76, 154 + (i / 5 | 0) * 50, (i + 1) + ',000', 'lb')), last = s.t(200, 254, 'last: 0', 'mono'), msg = s.t(200, 292, '', 'nm sm'), foot = s.t(200, 366, '', 'big');
    s.step('Asha’s cousin has 10,000 followers. The post is in the log, and one helper takes it.', null, () => { GO(s, P, H[0], '90', 'val', .5, .1); s.cls(H[0], 'mbox on', .6); s.w(1); });
    s.step('It takes 1,000 people at a time and writes the number 90 into their lists. After each portion it knows where it is.', 'activeFollowers(post.author, last, 1000)', () => { [0, 1, 2, 3].forEach(i => { s.cls(B[i], 'donebox', .1 + i * .3); s.pop(B[i], .1 + i * .3, 1.05); s.txt(last, `last: ${i + 1},000`, .2 + i * .3); }); s.w(1.6); });
    s.step('The helper crashes. The log has not heard “done” from it, so another helper gets the same post again.', null, () => { s.cls(H[0], 'mbox err', .1); s.shake(H[0], .2); s.pkt([56, 106], [290, 106], '90', 'val', .7, .8); s.cls(H[1], 'mbox on', 1.5); s.txt(last, 'last: 0', 1.5); s.w(1.8); });
    s.step('It begins at the first person. The lists that have 90 already do not change, because a number can only be in a list once.', 'last = people.at(-1)', () => { B.forEach((b, i) => { s.cls(b, 'donebox', .1 + i * .15); s.pop(b, .1 + i * .15, 1.05); s.txt(last, `last: ${i + 1},000`, .15 + i * .15); }); s.w(1.9); });
    s.step('People who have not opened the app for a month are left out. Their list is built when they come back. That saves most of the work.', 'activeFollowers', () => { [2, 5, 6, 9].forEach((i, k) => { s.cls(B[i], 'lane', .1 + k * .12); s.txt(T[i], 'away', .1 + k * .12); }); s.txt(msg, 'no list for people who do not look', .7); s.txt(foot, 'in portions, twice is harmless', .9); s.w(1.3); });
  }
};
SC.stars = {
  h: 380, alt: 'Three sorted lists are merged. In each step the newest of the first numbers is taken',
  build(s) {
    const D = [['my list', [90, 70, 20]], ['star A', [80, 70, 10]], ['star B', [85]]], y = i => 58 + i * 52, I = D.map(([n, l], i) => { s.t(14, y(i) + 5, n, 'nm sm', 'start'); return l.map((v, k) => s.item(v, 138 + k * 68, y(i), i ? 'vio' : 'ready', 56)); }), out = s.box(14, 226, 372, 66, 'my screen', null, 'chan'), foot = s.t(200, 362, '', 'big'), msg = s.t(200, 318, '', 'nm sm');
    s.step('Ravi follows 300 people, and two of them are stars. So there are three lists. Each one is sorted, newest on the left.', null, () => { I.flat().forEach((o, i) => s.pop(o, i * .07)); s.w(1); });
    s.step('Look only at the first number of each list: 90, 80, 85. The newest one goes to the screen.', 'l[at[i]] > lists[best][at[best]]', () => { [I[0][0], I[1][0], I[2][0]].forEach(o => s.pop(o, .1)); s.cls(I[0][0], 'val', .4); s.mv(I[0][0], 56, 270, .5, .6); s.w(1.3); });
    s.step('Again: 70, 80, 85. And again: 70, 80. We never have to sort everything.', null, () => { s.cls(I[2][0], 'val', .1); s.mv(I[2][0], 128, 270, .5, .2); s.cls(I[1][0], 'val', .9); s.mv(I[1][0], 200, 270, .5, 1); s.w(1.7); });
    s.step('Number 70 is in two lists. Somebody became a star last week. It is shown once.', 'out.at(-1) !== id', () => { s.cls(I[0][1], 'val', .1); s.mv(I[0][1], 272, 270, .5, .2); s.shake(I[1][1], .8); s.cls(I[1][1], 'err', .8); s.w(1.3); });
    s.step('Twenty numbers are enough for one screen. Even 21 lists are merged in a small part of a millisecond. The lists of the stars are in memory, because everybody reads them.', null, () => { s.cls(I[0][2], 'val', .1); s.mv(I[0][2], 344, 270, .5, .2); s.txt(msg, 'a few stars, read by everybody', .6); s.txt(foot, 'small lists first, then merge', .8); s.w(1.2); });
  }
};
SC.page = {
  h: 380, alt: 'While Ravi reads, new posts arrive. Page two by counting shows posts again. Page two by the last number does not',
  params: [{ k: 'x', label: 'How to ask for page 2', opts: ['skip 4', 'after 96'], def: 'skip 4' }],
  build(s) {
    const c = s.p.x === 'after 96', x = i => 32 + i * 48, F = [99, 98, 97, 96, 95, 94, 93, 92], I = F.map((v, i) => s.item(v, x(i), 76, 'idle', 42)), N = [101, 100].map((v, i) => s.hide(s.item(v, x(i), 76, 'vio', 42))), s1 = s.box(24, 148, 160, 124, 'page 1', null, 'chip'), s2 = s.box(216, 148, 160, 124, 'page 2', null, 'chip'), p1 = s.t(104, 218, '', 'nm'), p2 = s.t(296, 218, '', 'nm'), q = s.t(200, 34, '', 'mono'), msg = s.t(200, 304, '', 'nm sm'), foot = s.t(200, 362, '', 'big');
    s.step('Ravi sees page one, with four posts: 99, 98, 97 and 96.', null, () => { s.txt(q, 'give me the first 4', .1); I.slice(0, 4).forEach((o, i) => { s.cls(o, 'done', .2 + i * .1); s.pop(o, .2 + i * .1); }); s.txt(p1, '99 98 97 96', .7); s.w(1.1); });
    s.step('While he reads, two friends post something. Everything moves two places to the right.', null, () => { I.forEach((o, i) => { if (i < 6) s.mv(o, x(i + 2), 76, .4, .1); else s.fade(o, 0, .2, .1); }); s.show(N, .5); N.forEach(o => s.pop(o, .5)); s.w(1.1); });
    if (!c) {
      s.step('The app asks: skip 4, then give me 4. But the first four are now other ones.', null, () => { s.txt(q, 'skip 4, give me 4', .1); [2, 3, 4, 5].forEach((i, k) => s.pop(I[i], .4 + k * .1)); [2, 3, 4, 5].forEach(i => s.cls(I[i], i < 4 ? 'err' : 'val', .4)); s.txt(p2, '97 96 95 94', .8); s.w(1.3); });
      s.step('97 and 96 appear a second time. And the database had to walk over all skipped rows. On page 100 that is a long way.', null, () => { s.cls(s2, 'chip err', .1); s.shake(s2, .2); s.txt(msg, 'two posts shown twice', .3); s.txt(foot, 'counting breaks when the list moves', .6); s.w(1.1); });
    } else {
      s.step('The app asks: give me four that are older than 96. It does not matter how many new ones arrived.', 'WHERE p.id < $2', () => { s.txt(q, 'older than 96, give me 4', .1); I.slice(4, 6).forEach((o, k) => { s.cls(o, 'val', .4); s.pop(o, .4 + k * .1); }); s.txt(p2, '95 94 93 92', .8); s.cls(s2, 'chip ok', .8); s.w(1.3); });
      s.step('Nothing twice, nothing missing. And the index jumps straight to 96, on page 2 and on page 200.', 'ORDER BY p.id DESC', () => { s.txt(msg, 'the new ones wait for “pull to refresh”', .2); s.txt(foot, 'remember where, not how many', .5); s.w(.9); });
    }
  }
};
