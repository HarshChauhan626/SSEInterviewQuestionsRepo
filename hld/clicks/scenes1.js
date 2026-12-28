SC.play = {
  h: 396, alt: 'A click goes to a small service, into a log, and is counted into minutes',
  params: [{ k: 'x', label: 'What happens?', opts: ['a normal click', 'the same click twice', 'a bot', 'the counter crashes'], def: 'a normal click' }],
  build(s) {
    const x = s.p.x, P = s.node(48, 56, 'smartphone', 'Asha', null, 'pbox', 80, 64), D = s.node(164, 56, 'server', 'door', null, 'mbox', 80, 64), Sh = s.node(344, 56, 'shopping-cart', 'the shop', null, 'chip', 92, 64), L = s.box(8, 132, 384, 56, 'log', null, 'chan'), it = [1, 2, 3].map(i => s.item(i, 70 + (i - 1) * 40, 165, 'ready', 32)), C = s.node(56, 250, 'sigma', 'counter', null, 'mbox', 92, 66), T = s.box(130, 214, 262, 72, null, null, 'chan'), tt = [s.t(146, 240, '20:15', 'mono', 'start'), s.t(146, 268, 'ad 7', 'nm sm', 'start')], n = s.t(376, 262, '1,203', 'huge', 'end'), msg = s.t(200, 320, '', 'nm sm'), foot = s.t(200, 374, '', 'big'); LINK(s, P, D); s.wire('M206 56H294', 'dash'); s.wire('M164 90V128', 'ar'); s.wire('M56 190V213', 'ar'); s.wire('M104 250H126', 'ar'); s.cls(it, 'idle', 0);
    const nw = s.item(4, 190, 165, x === 'a bot' ? 'vio' : 'val', 32); s.hide(nw);
    s.step(x === 'a bot' ? 'A program clicks on an advert, forty times in a minute, to cost a rival money.' : 'Asha taps on an advert for a phone. She wants to see the shop, not to wait for our statistics.', null, () => { s.pop(P, .1); GO(s, P, D, 'click', x === 'a bot' ? 'vio' : 'val', .5, .4); s.w(1.1); });
    s.step('The door only does two things: write one line into the log, and send her on to the shop. That takes a few milliseconds.', null, () => { s.pkt([164, 88], [190, 158], '4', x === 'a bot' ? 'vio' : 'val', .4, .1); s.show(nw, .5); s.pkt([206, 56], [296, 56], 'go', 'done', .5, .3); s.cls(Sh, 'chip ok', .9); s.w(1.3); });
    if (x === 'the same click twice') {
      const d = s.item(4, 230, 165, 'hot', 32); s.hide(d);
      s.step('The network was shaky, and her phone sends the same click again. It has the same number, 4. The log takes everything, it does not think.', null, () => { GO(s, P, D, 'click', 'hot', .4, .1); s.show(d, .7); s.w(1.1); });
      s.step('The counter thinks. It remembers the numbers of the last hour. The first 4 counts, the second one is thrown away.', null, () => { s.cls(nw, 'done', .1); s.txt(n, '1,204', .3); s.pop(n, .3); s.cls(d, 'err', .6); s.shake(d, .6); s.txt(foot, 'collect everything, count once', .9); s.w(1.3); }); return;
    }
    if (x === 'a bot') {
      s.step('We count it. But forty clicks in a minute from one device are not a person. So they are marked: seen, but not to be paid for.', null, () => { s.txt(n, '1,243', .2); s.pop(n, .2); s.txt(msg, 'clicks 1,243, to pay 1,203', .5); s.w(1); });
      s.step('We keep both numbers. The customer sees what was removed and why. If the rule was wrong, we can count again from the log.', null, () => { s.txt(foot, 'mark it, do not delete it', .3); s.pop(msg, .2); s.w(.8); }); return;
    }
    s.step('A little later, the counter reads the line and adds one to the minute 20:15.', null, () => { s.cls(nw, 'done', .3); s.pkt([190, 178], [70, 220], '+1', 'val', .5, .1); s.txt(n, '1,204', .9); s.pop(n, .9); s.w(1.3); });
    if (x === 'the counter crashes') {
      s.step('Then the counter dies. For the clicks, this does not matter. They still go into the log, and Asha still gets to the shop.', null, () => { s.cls(C, 'mbox err', .1); s.shake(C, .1); const q = [5, 6].map((k, i) => s.item(k, 230 + i * 40, 165, 'val', 32)); s.hide(q); q.forEach((o, i) => s.show(o, .5 + i * .3)); s.txt(msg, 'two clicks wait in the log', 1); s.w(1.4); });
      s.step('A new counter starts, reads how far the old one had come, and goes on from there. Nothing is lost, and nothing is counted twice.', null, () => { s.cls(C, 'mbox ok', .2); s.txt(n, '1,206', .8); s.pop(n, .8); s.txt(msg, 'go on after number 4', .3); s.txt(foot, 'the log remembers, the counter may die', .9); s.w(1.3); });
    } else s.step('Some seconds behind is fine. Nobody looks at an advert report with a stopwatch. But in the evening, the number must be right, because it is money.', null, () => { s.txt(foot, 'answer at once, count later, bill exactly', .3); s.w(.8); });
  }
};

SC.window = {
  h: 384, alt: 'Clicks are sorted into minutes by the time they happened. A waiting time lets late clicks arrive',
  build(s) {
    const X = t => 20 + t * 2.9, B = [0, 1].map(m => s.box(X(m * 60) + 1, 44, 172, 92, m ? '20:16' : '20:15', null, 'lane')), C = [[5, 'a'], [20, 'b'], [68, 'c'], [57, 'd'], [82, 'e'], [44, 'f'], [95, 'g'], [35, 'h']], T = C.map(([t, l]) => s.tok(l, 40, 184, 'ready', 11)), wl = s.over(s.wire('M20 76V146', 'warn')), wt = s.t(20, 160, '', 'lb'), n = [0, 1].map(m => s.t(X(m * 60) + 160, 62, '', 'val', 'end')), al = s.t(12, 218, 'they arrive in this order', 'lb', 'start'), msg = s.t(200, 262, '', 'nm sm'), m2 = s.t(200, 290, '', 'lb'), foot = s.t(200, 366, '', 'big'), R = s.box(110, 306, 180, 36, null, null, 'chan'), rt = s.t(200, 329, '20:15 → 4 clicks', 'mono'); s.hide([wl, wt, R, rt]); C.forEach(([t], i) => { T[i].v.x = 34 + i * 47; });
    const put = (i, at) => s.mv(T[i], X(C[i][0]), 104, .5, at);
    s.step('Eight clicks in the order in which they reach us. The advertiser wants to know: how many in each minute?', null, () => { T.forEach((t, i) => s.pop(t, i * .06)); s.w(.9); });
    s.step('Each click brings its own time. a and b happened in the first minute, c in the second one.', 'Math.floor(at / 60)', () => { [0, 1, 2].forEach((i, k) => put(i, .1 + k * .4)); s.txt(n[0], '2', .8); s.txt(n[1], '1', 1.3); s.w(1.5); });
    s.step('Now d comes. It arrives after c, but it happened before: at 20:15:57. The phone was slow. If we had closed the minute already, d would be lost.', null, () => { put(3, .2); s.cls(T[3], 'block', .2); s.txt(n[0], '3', .7); s.pop(n[0], .7); s.txt(msg, 'arrival is not the same as time', .5); s.w(1.2); });
    s.step('So we wait. The line shows how far we are sure: the newest click, minus 30 seconds. A minute is finished only when the line has passed its end.', 'this.wait', () => { s.show([wl, wt], .1); s.txt(wt, 'sure until here', .1); [[4, .3], [5, .8]].forEach(([i, t]) => put(i, t)); s.mv(wl, X(52) - 20, null, .5, .3); s.mv(wt, X(52), null, .5, .3); s.txt(n[1], '2', .8); s.txt(n[0], '4', 1.3); s.txt(msg, '', .1); s.w(1.6); });
    s.step('g happened at second 95. The line moves to 65, over the border. The first minute is finished: four clicks.', 'finished()', () => { put(6, .1); s.mv(wl, X(65) - 20, null, .5, .5); s.mv(wt, X(65), null, .5, .5); s.txt(n[1], '3', .6); s.cls(B[0], 'lane on', 1); s.show([R, rt], 1.1); s.w(1.5); });
    s.step('And h? It is from second 35 and comes very late. It is not lost. It stands in the log, and tonight we count everything once more.', 'this.late.push', () => { s.cls(T[7], 'err', .1); s.shake(T[7], .2); s.txt(msg, 'too late for now, right tonight', .3); s.txt(m2, 'wait longer: more complete, but later', .5); s.w(1.1); });
  }
};

SC.hotad = {
  h: 372, alt: 'One famous advert fills a single queue. Spread over several keys, all counters work, and a second step adds up',
  build(s) {
    const X = i => 62 + i * 92, base = 206, C = [0, 1, 2, 3].map(i => s.col(X(i), base, 54, 0, 'ready')), H = [0, 1, 2, 3].map(i => s.col(X(i), base, 54, 0, 'run')), nm = [0, 1, 2, 3].map(i => s.t(X(i), base + 22, 'counter ' + (i + 1), 'lb')), cap = s.over(s.wire('M20 110H380', 'bad')), cl = s.t(380, 102, 'a counter can do this much', 'lb', 'end'), leg = s.t(20, 34, '', 'nm sm', 'start'), keys = [0, 1, 2, 3].map(i => s.t(X(i), base + 44, '', 'mono')), sum = s.box(120, 272, 160, 40, null, null, 'chan'), st = s.t(200, 297, '', 'nm'), foot = s.t(200, 354, '', 'big'); s.hide([sum]); const base4 = [26, 30, 24, 28];
    s.step('The log is divided into queues, and each counter reads one of them. The name of the advert decides which queue. So one advert is always counted in one place.', null, () => { C.forEach((c, i) => s.ht(c, base4[i], .4, .1 + i * .1)); keys.forEach((k, i) => s.txt(k, ['ad 7', 'ad 3', 'ad 5', 'ad 8'][i], .3)); s.w(1); });
    s.step('In the last over, one advert is shown to everybody: number 7. Two million people tap on it.', null, () => { s.txt(leg, 'ad 7: 2,000,000 clicks', .1); s.mv(H[0], null, base - 26, .01, 0); s.ht(H[0], 142, .9, .2); s.cls(H[0], 'err', .9); s.shake(H[0], 1.1); s.w(1.6); });
    s.step('Counter 1 falls behind, and with it every other advert in this queue. The others have nothing to do. More counters do not help.', null, () => { s.pop([C[1], C[2], C[3]], .2, 1.06); s.txt(st, '', .1); s.w(.9); });
    s.step('So a famous advert gets several keys: 7#0, 7#1, 7#2, 7#3. The number of the click decides which one.', 'return fmt.Sprintf', () => { s.ht(H[0], 36, .7, .2); s.cls(H[0], 'run', .5); [1, 2, 3].forEach(i => { s.mv(H[i], null, base - base4[i], .01, .05); s.ht(H[i], 36, .7, .2); }); keys.forEach((k, i) => s.txt(k, '7#' + i, .3)); s.w(1.1); });
    s.step('Now each of them knows a part. A second, small step adds up four numbers each minute. That is no work at all.', null, () => { s.show(sum, .1); [0, 1, 2, 3].forEach(i => s.pkt([X(i), 258], [200, 280], '½ M', 'val', .4, .2 + i * .1)); s.txt(st, 'ad 7: 2 million', .9); s.pop(st, .9); s.w(1.3); });
    s.step('We tried it with 100,000 clicks, 8 queues and 40 percent for one advert. The longest queue went from 47,000 down to 15,000.', 'hot[ad]', () => { s.txt(leg, 'only for famous ones, decided by a list', .2); s.txt(foot, 'divide the famous one, then add up', .5); s.w(.9); });
  }
};
