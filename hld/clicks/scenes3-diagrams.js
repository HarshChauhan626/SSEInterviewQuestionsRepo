DG.bigpicture = PLAN([['0', 'Ask and count', 'who pays for what? how fresh?', 'message-square'], ['8', 'Draw', 'door, log, counter, store', 'boxes'], ['18', 'Go deep', 'minutes, a famous ad, once', 'layers'], ['35', 'Harder questions', 'top ten, views, a wrong rule', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(446, 'Click to door to log. A quick path counts minutes, an exact path counts at night', {
  app: [56, 50, 'smartphone', 'app'], door: [200, 50, 'server', 'door', 'many', 'mbox'], shop: [344, 50, 'shopping-cart', 'the shop'],
  log: [200, 164, 'inbox', 'log', 'kept 90 days', 'pbox on', 104], quick: [56, 164, 'zap', 'quick count', null, 'mbox', 96], night: [344, 164, 'clock', 'night count', null, 'mbox', 96],
  part: [56, 272, 'sigma', 'add parts', null, 'mbox'], res: [200, 272, 'database', 'minutes', null, 'chan'], bill: [344, 272, 'credit-card', 'bills'], q: [200, 376, 'chart-line', 'reports'], cap: [56, 376, 'gauge', 'budget'] },
  [['app', 'door', 1], ['door', 'shop', 2], ['door', 'log', 3], ['log', 'quick', 4], ['quick', 'part', 5], ['part', 'res', 6], ['log', 'night', 7], ['night', 'bill', 8], ['res', 'q'], ['part', 'cap']], 'left: quick. Right: exact');
DG.window = { h: 224, alt: 'How long to wait against how many are missing',
  draw(s) {
    s.t(12, 26, 'wait after the end of a minute', 'nm sm', 'start'); s.t(388, 26, 'still missing', 'nm sm', 'end'); [['5 s', 5, 90], ['30 s', 30, 22], ['5 min', 120, 5]].forEach(([a, w, m], i) => { const y = 44 + i * 42; s.t(12, y + 14, a, 'mono', 'start'); s.bar(70, y, w, 18, i === 1 ? '' : 'ready'); s.bar(388 - m, y, m, 18, 'hot'); }); s.t(200, 190, 'choose the middle, and correct the rest at night', 'nm sm'); s.t(200, 212, 'lengths are examples', 'lb');
  } };
DG.hotad = { h: 236, alt: 'Two levels of adding',
  draw(s) {
    const P = [44, 122, 200, 278, 356]; s.t(12, 24, 'level 1: every second', 'lb', 'start'); P.slice(0, 4).forEach((x, i) => s.box(x - 34, 36, 68, 44, '7#' + i, null, 'pbox on', { c: 1 })); s.box(P[4] - 34, 36, 68, 44, 'ad 3', null, 'pbox', { c: 1 }); s.t(10, 156, 'level 2:', 'lb', 'start'); s.t(10, 173, 'each minute', 'lb', 'start'); s.box(87, 136, 146, 46, 'ad 7', null, 'chan', { c: 1 }); s.box(P[4] - 34, 136, 68, 46, 'ad 3', null, 'chan', { c: 1 }); P.slice(0, 4).forEach(x => s.arrow(`M${x} 82L${160 + (x - 160) * .4} 132`)); s.arrow(`M${P[4]} 82V132`); s.t(200, 216, 'two million become four, four become one', 'nm sm');
  } };
DG.once = { h: 222, alt: 'At most once, at least once, exactly once in effect',
  draw(s) {
    [['save the position first', 'some are missing', 'at most once', 'pbox err'], ['save the result first', 'some count twice', 'at least once', 'pbox warn'], ['save both together', 'right after each crash', 'once, in effect', 'pbox ok']].forEach(([a, b, c, k], i) => { const y = 8 + i * 60; s.box(8, y, 384, 52, null, null, k); s.t(22, y + 23, a, 'nm sm', 'start'); s.t(22, y + 42, b, 'lb', 'start'); s.t(378, y + 32, c, 'nm sm', 'end'); }); s.t(200, 210, 'the log is read again, but the effect is single', 'nm sm');
  } };
DG.dedupe = { h: 214, alt: 'What is stored and what is billed',
  draw(s) {
    [['in the log', 100, 'ready', 'everything'], ['counted', 91, 'ready', 'signed, and only once'], ['to pay', 84, 'done', 'like a person']].forEach(([a, w, c, b], i) => { const y = 20 + i * 50; s.t(12, y + 14, a, 'nm sm', 'start'); s.bar(92, y, w * 1.5, 20, c, 150); s.t(388, y + 14, b, 'lb', 'end'); }); s.t(200, 180, 'show the customer all three', 'nm sm'); s.t(200, 202, 'lengths are examples', 'lb');
  } };
DG.fix = { h: 232, alt: 'Two ways to run quick and exact',
  draw(s) {
    [['two programs', ['quick one: stream', 'exact one: every night', 'the rules exist twice'], 'pbox', 100], ['one program', ['runs all the time', 'for a repair: start it', 'again on the old log'], 'pbox on', 300]].forEach(([t, L, c, x]) => { s.box(x - 94, 12, 188, 134, null, null, c); s.t(x, 38, t, 'nm sm'); L.forEach((l, i) => s.t(x, 72 + i * 26, l, 'lb')); }); s.t(100, 170, '“Lambda”', 'mono'); s.t(300, 170, '“Kappa”', 'mono'); s.t(200, 206, 'both need the complete log', 'nm sm');
  } };
