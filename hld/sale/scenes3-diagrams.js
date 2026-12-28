DG.bigpicture = PLAN([['0', 'Ask and count', 'how many phones, how many people?', 'message-square'], ['8', 'Draw', 'gate, counter, holds, orders', 'boxes'], ['18', 'Go deep', 'the first second, the last phone', 'layers'], ['35', 'Harder questions', 'bots, a crash, ten cities', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(444, 'App to CDN and gate, then sale service with Redis and database, then payment', {
  app: [56, 50, 'smartphone', 'app'], cdn: [200, 50, 'globe', 'CDN'], gate: [56, 160, 'filter', 'waiting room', null, 'mbox', 100], sale: [200, 160, 'server', 'sale service', null, 'mbox', 100],
  red: [344, 160, 'zap', 'Redis', 'counter', 'chan'], db: [200, 270, 'database', 'database', 'holds', 'chan'], job: [344, 270, 'timer', 'give back'], pay: [56, 270, 'credit-card', 'payment'], ord: [200, 372, 'box', 'orders'], msg: [344, 372, 'bell', 'messages'] },
  [['app', 'cdn', 1], ['app', 'gate', 2], ['gate', 'sale', 3], ['sale', 'red', 4], ['sale', 'db', 5], ['pay', 'db', 6], ['job', 'db', 7], ['db', 'ord', 8], ['ord', 'msg']], 'each box sees fewer people than the one before');
DG.start = { h: 262, alt: 'Which part of the page comes from where',
  draw(s) {
    [['page, pictures, price', 'CDN', 'the same for all, 60 seconds old is fine', 'ready', 360], ['when does it open?', 'CDN', 'server time in the answer', 'ready', 360], ['give me a ticket', 'waiting room', 'one short write', 'run', 150], ['take a phone', 'sale service', 'only with a pass', 'block', 14]].forEach(([a, b, c, k, w], i) => { const y = 14 + i * 52; s.t(12, y + 12, a, 'nm sm', 'start'); s.t(388, y + 12, b, 'lb', 'end'); s.bar(12, y + 22, w, 9, k === 'block' ? 'hot' : k === 'run' ? '' : 'ready', 376); }); s.t(200, 244, 'long bar: many requests, simple answer', 'nm sm');
  } };
DG.queue = { h: 250, alt: 'With and without a waiting room',
  draw(s) {
    s.t(100, 24, 'without', 'nm sm'); s.t(300, 24, 'with', 'nm sm'); s.box(8, 38, 184, 150, null, null, 'pbox err'); s.box(208, 38, 184, 150, null, null, 'pbox ok'); for (let i = 0; i < 12; i++) s.tok('', 34 + (i % 4) * 28, 66 + (i / 4 | 0) * 30, 'ready', 9); s.node(160, 96, 'server', 'shop', null, 'pbox err', 52, 60); for (let i = 0; i < 8; i++) s.tok('', 226 + (i % 2) * 24, 60 + (i / 2 | 0) * 27, 'ready', 9); s.wire('M282 50V150', 'pipe'); [0, 1].forEach(i => s.tok('', 304, 84 + i * 28, 'run', 9)); s.node(356, 96, 'server', 'shop', null, 'pbox ok', 56, 60); s.t(100, 172, 'everybody gets errors', 'lb'); s.t(300, 172, 'most wait, some buy', 'lb'); s.t(200, 226, 'waiting is honest, an error page is not', 'nm sm');
  } };
DG.stock = { h: 250, alt: 'Three ways to take the last phone',
  draw(s) {
    [['read, then write', 'sells twice', 'err', 'never'], ['UPDATE with a condition', 'correct, one lock for all', 'ok', 'up to some thousand a second'], ['script in Redis', 'correct, in memory', 'on', 'far more, for one phone model']].forEach(([a, b, c, d], i) => { const y = 10 + i * 68; s.box(8, y, 384, 58, null, null, 'pbox ' + c); s.t(22, y + 24, a, 'nm sm', 'start'); s.t(22, y + 44, b, 'lb', 'start'); s.t(378, y + 44, d, 'lb', 'end'); }); s.t(200, 234, 'numbers 2 and 3 work together', 'nm sm');
  } };
DG.hold = { h: 246, alt: 'State diagram of a hold: held, sold, expired',
  draw(s) {
    const B = { held: s.box(24, 84, 104, 48, 'held', null, 'pbox warn', { c: 1 }), sold: s.box(272, 28, 104, 48, 'sold', null, 'pbox ok', { c: 1 }), exp: s.box(272, 140, 104, 48, 'expired', null, 'pbox', { c: 1 }) }; s.arrow('M132 98L266 58'); s.arrow('M132 118L266 158'); s.arrow('M324 136V82', 'ar dash'); s.t(192, 62, 'paid', 'lb'); s.t(192, 162, '10 minutes', 'lb'); s.t(334, 112, 'late, one free', 'lb', 'end').v.x = 314; s.t(200, 226, 'paid but none free: send the money back', 'nm sm');
  } };
DG.truth = { h: 230, alt: 'Two kinds of mistakes and which one is acceptable',
  draw(s) {
    [['said yes, no phone there', ['angry customer', 'cancelled order', 'bad news about us'], 'err', 100], ['said no, one was there', ['sold a minute later', 'to the next person', ''], 'ok', 300]].forEach(([t, L, c, x]) => { s.box(x - 94, 12, 188, 138, null, null, 'pbox ' + c); s.t(x, 38, t, 'nm sm'); L.forEach((l, i) => s.t(x, 72 + i * 26, l, 'lb')); }); s.t(200, 182, 'choose the design', 'nm sm'); s.t(200, 204, 'in which only the right one can happen', 'nm sm');
  } };
