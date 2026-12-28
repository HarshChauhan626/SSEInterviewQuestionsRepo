DG.bigpicture = PLAN([['0', 'Ask and count', 'who changes them? how fast?', 'message-square'], ['8', 'Draw', 'one place to edit, many copies', 'boxes'], ['18', 'Go deep', 'local checks, percent, bad values', 'layers'], ['35', 'Harder questions', 'phones, experiments, old flags', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(446, 'People edit flags on the left. The change goes through database and publisher to all servers', {
  ppl: [56, 50, 'user', 'developer'], ui: [200, 50, 'monitor', 'website', 'rights, reasons', 'mbox', 104], db: [344, 50, 'database', 'flags', 'history', 'chan'],
  pub: [344, 164, 'git-branch', 'publisher', null, 'mbox'], st: [200, 164, 'hard-drive', 'storage', 'a file', 'chan'], gw: [344, 272, 'network', 'open lines', null, 'mbox'],
  a: [200, 272, 'server', 'services', 'with memory', 'pbox on'], ph: [56, 272, 'smartphone', 'phones'], mon: [200, 376, 'chart-line', 'errors'], gd: [344, 376, 'shield-check', 'guard', null, 'mbox'] },
  [['ppl', 'ui', 1], ['ui', 'db', 2], ['db', 'pub', 3], ['pub', 'st', 4], ['pub', 'gw', 5], ['gw', 'a', 6], ['a', 'ph'], ['a', 'mon', 7], ['mon', 'gd', 8], ['st', 'a']], 'no user request ever crosses the top half');
DG.local = { h: 236, alt: 'What travels: thirty questions per page, or one change per hour',
  draw(s) {
    [['questions travel', '30 for each page', 'user data leaves the service', 'err', 100], ['rules travel', 'one for each change', 'user data stays inside', 'ok', 300]].forEach(([a, b, d, c, x]) => { s.box(x - 94, 12, 188, 120, null, null, 'pbox ' + c); s.t(x, 42, a, 'nm'); s.t(x, 76, b, 'nm sm'); s.t(x, 106, d, 'lb'); }); s.t(200, 172, '2,000 flags × 500 bytes = 1 MB', 'mono'); s.t(200, 206, 'small enough for every server', 'nm sm');
  } };
DG.rollout = { h: 226, alt: 'From name and user number to a place to a decision',
  draw(s) {
    const B = [s.box(8, 34, 116, 60, 'flag + user', '“checkout:7”', 'pbox', { c: 1 }), s.box(150, 34, 100, 60, 'hash', 'a big number', 'chan', { c: 1 }), s.box(276, 34, 116, 60, 'place 46', 'the last 2 digits', 'pbox on', { c: 1 })]; s.arrow('M126 64H146'); s.arrow('M252 64H272'); [['10 %', '46 < 10', 'no'], ['50 %', '46 < 50', 'yes'], ['100 %', '46 < 100', 'yes']].forEach(([a, b, c], i) => { const y = 128 + i * 26; s.t(104, y, a, 'nm sm', 'start'); s.t(174, y, b, 'mono', 'start'); s.t(278, y, c, c === 'yes' ? 'val' : 'lb', 'start'); }); s.t(200, 214, '', 'lb');
  } };
DG.spread = { h: 224, alt: 'Push alone, ask alone, or both',
  draw(s) {
    s.t(170, 28, 'normal', 'lb'); s.t(262, 28, 'line broken', 'lb'); s.t(352, 28, 'load', 'lb'); [['only push', '1 s', 'never', 'low', 0], ['only ask, 30 s', '15 s', '30 s', 'steady', 0], ['both', '1 s', '30 s', 'low', 1]].forEach(([a, b, c, d, o], i) => { const y = 44 + i * 48; s.box(8, y, 384, 40, null, null, o ? 'pbox on' : 'pbox'); s.t(20, y + 25, a, 'nm sm', 'start'); s.t(170, y + 25, b, 'mono'); s.t(262, y + 25, c, 'mono'); s.t(352, y + 25, d, 'lb'); }); s.t(200, 210, 'time until a server has the new rule', 'nm sm');
  } };
DG.bad = { h: 214, alt: 'Steps of a rollout with a waiting time between them',
  draw(s) {
    [1, 5, 25, 50, 100].forEach((p, i) => { const x = 44 + i * 78; s.col(x, 126, 44, 10 + p * .9, i ? 'ready' : 'run'); s.t(x, 146, p + ' %', 'mono'); if (i < 4) s.arrow(`M${x + 26} 160H${x + 52}`); }); s.t(200, 184, 'before each arrow: 1,000 requests, and compare', 'nm sm'); s.t(200, 204, 'back is always one step: to 0', 'lb');
  } };
DG.down = { h: 238, alt: 'Which default is the careful one',
  draw(s) {
    s.t(12, 26, 'if we know nothing, then …', 'nm sm', 'start'); [['new checkout', 'off', 'the old one works'], ['fraud check', 'on', 'safety first'], ['advert on the page', 'off', 'nobody misses it'], ['limit of requests', '1,000', 'a value that has worked']].forEach(([a, b, c], i) => { const y = 40 + i * 42; s.box(8, y, 384, 36, null, null, 'pbox'); s.t(20, y + 23, a, 'nm sm', 'start'); s.t(196, y + 23, b, 'val'); s.t(380, y + 23, c, 'lb', 'end'); }); s.t(200, 226, 'not always “off”', 'nm sm');
  } };
