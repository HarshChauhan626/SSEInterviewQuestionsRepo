DG.bigpicture = PLAN([['0', 'Ask and count', 'how often? who may see it?', 'message-square'], ['8', 'Draw', 'phones, stream, map, matching', 'boxes'], ['18', 'Go deep', 'positions, nearby, the right moment', 'layers'], ['35', 'Harder questions', 'rain, fake positions, batteries', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(446, 'Rider app to position service. Newest to Redis, all to the log. Matching and tracking read them', {
  rid: [56, 50, 'smartphone', 'rider app'], pos: [200, 50, 'server', 'positions', null, 'mbox'], red: [344, 50, 'zap', 'newest', 'memory', 'chan'],
  ord: [56, 164, 'shopping-cart', 'orders', 'database', 'chan'], mat: [200, 164, 'workflow', 'matching', 'by zone', 'mbox'], log: [344, 164, 'inbox', 'event log', null, 'chan'],
  ch: [200, 272, 'list-ordered', 'channels', 'by order', 'chan'], eta: [344, 272, 'clock', 'arrival time', null, 'mbox', 100], gw: [200, 376, 'network', 'connections', null, 'mbox', 100], cus: [56, 376, 'user', 'customer'], his: [344, 376, 'chart-line', 'history'] },
  [['rid', 'pos', 1], ['pos', 'red', 2], ['red', 'mat', 4], ['mat', 'ord', 5], ['mat', 'rid', 6], ['red', 'log', 3], ['log', 'eta'], ['eta', 'ch', 7], ['ch', 'gw', 8], ['gw', 'cus'], ['eta', 'his']], 'positions never touch the orders database');
DG.pings = { h: 246, alt: 'Who needs which positions and how fresh',
  draw(s) {
    [['map of the customer', 'newest', '4 s old', 'run'], ['finding a rider', 'newest', '10 s old', 'run'], ['pay for kilometres', 'all', 'tonight', 'ready'], ['learn the traffic', 'all', 'tomorrow', 'ready'], ['a complaint', 'all, one order', '30 days', 'ready']].forEach(([a, b, c, k], i) => { const y = 32 + i * 38; s.tok('', 18, y - 5, k, 6); s.t(34, y, a, 'nm sm', 'start'); s.t(236, y, b, 'lb', 'start'); s.t(388, y, c, 'mono', 'end'); }); s.t(200, 230, 'yellow: memory. Blue: log', 'nm sm');
  } };
DG.nearby = { h: 250, alt: 'Cells of different size for city and village',
  draw(s) {
    s.t(100, 24, 'city centre', 'nm sm'); s.t(300, 24, 'village', 'nm sm'); s.grid(22, 36, 4, 4, 36, { cls: 'ready' }); s.box(224, 36, 74, 74, null, null, 'lane', { r: 5 }); s.box(301, 36, 74, 74, null, null, 'lane', { r: 5 }); s.box(224, 113, 74, 74, null, null, 'lane', { r: 5 }); s.box(301, 113, 74, 74, null, null, 'lane', { r: 5 }); [[38, 52], [80, 60], [116, 50], [160, 58], [46, 96], [90, 90], [128, 100], [44, 140], [82, 128], [120, 136], [158, 130], [60, 172], [140, 168]].forEach(([x, y]) => s.tok('', x, y, 'run', 6)); [[250, 60], [340, 150]].forEach(([x, y]) => s.tok('', x, y, 'run', 6)); s.t(200, 212, 'a cell is good if it holds some riders,', 'nm sm'); s.t(200, 232, 'not zero and not a thousand', 'nm sm');
  } };
DG.assign = { h: 236, alt: 'States of a rider: free, asked, busy, off',
  draw(s) {
    const B = [['off', 46, 'pbox'], ['free', 148, 'pbox ok'], ['asked', 250, 'pbox on'], ['busy', 352, 'pbox warn']]; B.forEach(([n, x, c]) => s.box(x - 38, 60, 76, 46, n, null, c, { c: 1 })); s.arrow('M86 83H106'); s.arrow('M188 83H208'); s.arrow('M290 83H310'); s.arrow('M240 58C222 24 176 24 158 56'); s.arrow('M350 110C330 160 170 160 150 110'); s.t(199, 24, 'no, or 30 seconds', 'lb'); s.t(250, 168, 'delivered', 'lb'); s.t(200, 200, 'each arrow is one UPDATE with a condition,', 'nm sm'); s.t(200, 220, 'so two zones cannot win together', 'nm sm');
  } };
DG.push = { h: 236, alt: 'Three ways to get news to the phone',
  draw(s) {
    [['ask again and again', 'simple, every 5 s, many empty answers', 'pbox'], ['stream from the server (SSE)', 'one direction, plain HTTP', 'pbox'], ['WebSocket', 'both directions, one open line', 'pbox on']].forEach(([a, b, c], i) => { const y = 10 + i * 62; s.box(8, y, 384, 54, null, null, c); s.t(22, y + 23, a, 'nm sm', 'start'); s.t(22, y + 42, b, 'lb', 'start'); }); s.t(200, 220, 'all three need the channel behind them', 'nm sm');
  } };
DG.eta = { h: 224, alt: 'Exact number or a range',
  draw(s) {
    [['“21 minutes”', 'sounds exact, is often wrong', 'err', 100], ['“18 to 23 minutes”', 'honest, and still useful', 'ok', 300]].forEach(([a, b, c, x]) => { s.box(x - 94, 16, 188, 86, null, null, 'pbox ' + c); s.t(x, 52, a, 'nm'); s.t(x, 80, b, 'lb'); }); s.t(200, 140, 'before the order: a range', 'nm sm'); s.t(200, 164, 'food on the way: one number', 'nm sm'); s.t(200, 188, 'last 300 metres: “arriving now”', 'nm sm'); 
  } };
