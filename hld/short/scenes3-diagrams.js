DG.bigpicture = PLAN([['0', 'Ask and count', 'how many links, how many clicks?', 'message-square'], ['8', 'Draw', 'make a link, follow a link', 'boxes'], ['18', 'Go deep', 'the code, the cache, 301 or 302', 'layers'], ['35', 'Harder questions', 'a viral link, bad pages, own names', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(446, 'Phone to balancer, then the redirect service with Redis and copies, or the service that makes links, and a log for the clicks', SHN,
  [['app', 'bal', 1], ['bal', 'red', 2], ['red', 'rds', 3], ['red', 'cp', 4], ['db', 'cp'], ['bal', 'mk', 5], ['mk', 'chk', 6], ['mk', 'db', 7], ['red', 'log', 8], ['log', 'st']], 'following is fast, making is careful');
DG.code = { h: 262, alt: 'How many links fit into codes of five to eight characters, at 120 million new links a year',
  draw(s) {
    [['5', '916 million', '7 years', 30, 'err'], ['6', '57 billion', '470 years', 110, 'hot'], ['7', '3.5 trillion', '29,000 years', 200, 'done'], ['11', 'a Snowflake id', 'too long', 300, 'ready']].forEach(([n, a, b, w, c], i) => { const y = 16 + i * 50; s.tok(n, 30, y + 16, c === 'done' ? 'run' : 'ready', 16); s.t(60, y + 10, a, 'nm sm', 'start'); s.t(388, y + 10, b, 'lb', 'end'); s.bar(60, y + 20, w, 9, c, 328); }); s.t(200, 240, 'one more character: 62 times more room', 'nm sm');
  } };
DG.block = { h: 262, alt: 'Three ways to get numbers that are never used twice',
  draw(s) {
    [['one counter for each link', 'right, but every link asks', 'warn', 'simple start'], ['blocks of 1,000', 'right, hardly ever asks', 'ok', 'our choice'], ['time + machine + counter', 'never asks, but 11 characters', 'pbox', 'Snowflake'], ['random, then look', 'may hit a used one: try again', 'pbox', 'also fine']].forEach(([a, b, c, d], i) => { const y = 8 + i * 58; s.box(8, y, 384, 50, null, null, 'pbox ' + (c === 'pbox' ? '' : c)); s.t(22, y + 21, a, 'nm sm', 'start'); s.t(22, y + 39, b, 'lb', 'start'); s.t(378, y + 30, d, 'lb', 'end'); }); s.t(200, 254, 'all can work. Say what each one costs', 'nm sm');
  } };
DG.guess = { h: 244, alt: 'A number is split into two halves. Four rounds stir one half into the other',
  draw(s) {
    s.t(100, 24, 'left half', 'lb'); s.t(300, 24, 'right half', 'lb'); s.item('L', 100, 46, 'ready', 60); s.item('R', 300, 46, 'vio', 60); s.node(200, 104, 'key-round', 'noise', null, 'mbox', 84, 62); s.arrow('M286 62L246 88'); s.arrow('M154 104H112', 'ar on'); s.tok('+', 100, 104, 'run', 11); s.wire('M100 62V90'); s.wire('M100 118L290 164', 'ar'); s.wire('M310 62L330 120L116 164', 'ar'); s.item('R', 100, 176, 'vio', 60); s.item('new', 306, 176, 'val', 64); s.t(200, 226, 'four rounds. With the key you can go back', 'nm sm');
  } };
DG.fast = { h: 268, alt: 'Of a hundred clicks, 60 end in memory, 37 in Redis and 3 in the database. The figures are an example',
  draw(s) {
    [['100 clicks', 'phones', 372, 'chip'], ['60 end here', 'memory of the server', 300, 'pbox ok'], ['37 end here', 'Redis, shared by all', 200, 'chan'], ['3 end here', 'database', 110, 'parkbox']].forEach(([a, b, w, c], i) => { const y = 10 + i * 56; s.box(200 - w / 2, y, w, 46, null, null, c); s.t(200, y + 20, a, 'nm sm'); s.t(200, y + 37, b, 'lb'); }); s.t(200, 254, 'example figures. Few clicks reach the bottom', 'nm sm');
  } };
DG.move = { h: 250, alt: 'Comparison of 301 and 302',
  draw(s) {
    [['301', 'moved for ever', ['browser remembers', 'less work for us', 'change comes too late', 'clicks are missing'], 100, 'warn'], ['302', 'for now', ['browser asks each time', 'one more question', 'change works at once', 'every click counts'], 300, 'ok']].forEach(([n, t, L, x, c]) => { s.box(x - 94, 10, 188, 196, null, null, 'pbox ' + c); s.t(x, 48, n, 'huge'); s.t(x, 72, t, 'lb'); L.forEach((l, i) => s.t(x, 106 + i * 26, l, 'nm sm')); }); s.t(200, 234, 'we sell control, so we choose 302', 'nm sm');
  } };
DG.clicks = { h: 240, alt: 'Two paths after a click: the person at once, the statistics a minute later',
  draw(s) {
    s.node(52, 116, 'server', 'click', null, 'mbox', 80, 66); s.arrow('M96 96L142 62', 'ar on'); s.arrow('M96 136L142 170'); s.box(148, 24, 240, 62, null, null, 'pbox ok'); s.t(268, 50, 'the person: 302', 'nm sm'); s.t(268, 71, 'must be quick, must not fail', 'lb'); s.box(148, 138, 240, 62, null, null, 'chan'); s.t(268, 164, 'the statistics: a line in a log', 'nm sm'); s.t(268, 185, 'a minute later is fine', 'lb'); s.t(200, 226, 'never let the first wait for the second', 'nm sm');
  } };
