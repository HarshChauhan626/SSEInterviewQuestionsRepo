DG.bigpicture = PLAN([['0', 'Ask and count', 'who uses it? how many companies?', 'message-square'], ['8', 'Draw', 'calls, tables, boxes', 'boxes'], ['18', 'Go deep', 'keep companies apart, fields, access', 'layers'], ['35', 'Harder questions', 'one huge customer, reports, moving out', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(444, 'Browser to API to database. Changes flow to search, reports and workers', {
  web: [56, 50, 'monitor', 'web, app'], api: [200, 50, 'shield-check', 'API', null, 'mbox'], cache: [344, 50, 'zap', 'cache', null, 'chan'],
  db: [200, 160, 'database', 'database', 'the truth', 'chan'], file: [56, 160, 'hard-drive', 'files'], q: [344, 160, 'list-ordered', 'jobs', null, 'chan'],
  log: [200, 270, 'inbox', 'changes', null, 'chan'], wk: [344, 270, 'settings', 'workers', null, 'mbox'],
  se: [56, 366, 'search', 'search'], rep: [200, 366, 'chart-line', 'reports'], out: [344, 366, 'mail', 'e-mail'] },
  [['web', 'api', 1], ['api', 'cache', 2], ['api', 'db', 3], ['web', 'file', 4], ['api', 'q'], ['q', 'wk', 5], ['db', 'log', 6], ['log', 'se'], ['log', 'rep'], ['wk', 'out']], 'left alone: what users wait for');
DG.tenancy = { h: 300, alt: 'Three ways to keep companies apart: shared tables, own schema, own database',
  draw(s) {
    [['shared tables', 'one more company costs nothing', 'most customers', 'pbox on', .1, .3], ['own schema each', 'changes run once per company', 'rarely worth it', 'pbox', .45, .6], ['own database each', 'strongest wall, most work', 'the few biggest', 'pbox', .95, 1]].forEach(([a, b, d, c, cost, wall], i) => { const y = 10 + i * 82; s.box(8, y, 384, 72, null, null, c); s.t(22, y + 27, a, 'nm sm', 'start'); s.t(22, y + 50, b, 'lb', 'start'); s.t(252, y + 27, d, 'lb', 'start'); s.t(252, y + 50, 'work', 'lb', 'start'); s.bar(290, y + 40, cost * 88, 10, 'hot', 88); }); s.t(200, 282, 'start on top, move single customers down', 'nm sm');
  } };
DG.fields = { h: 260, alt: 'A definition row creates an input field on the screen and a value in the custom column',
  draw(s) {
    s.box(8, 14, 180, 92, 'definition', null, 'chan'); s.t(22, 62, 'key: car_model', 'mono', 'start'); s.t(22, 84, 'type: text', 'mono', 'start'); s.box(212, 14, 180, 92, 'screen', null, 'pbox'); s.t(226, 58, 'Car model', 'lb', 'start'); s.item('Nexon', 268, 80, '', 84); s.box(110, 142, 180, 76, 'contact 81', null, 'pbox on'); s.t(200, 198, 'car_model: Nexon', 'mono'); s.arrow('M190 58H208'); s.arrow('M302 108C300 128 280 132 264 140'); s.t(200, 246, 'one row describes, one value stores', 'nm sm');
  } };
DG.access = { h: 262, alt: 'Four sources of access: owner, manager, share, role',
  draw(s) {
    [['owner', 'it is my deal', 'user'], ['below me', 'I lead this team', 'users'], ['shared', 'somebody added me', 'key-round'], ['role', 'support reads all', 'shield-check']].forEach(([a, b, i], k) => { const x = 8 + (k % 2) * 196, y = 10 + (k / 2 | 0) * 84; s.box(x, y, 188, 74, null, null, k ? 'pbox' : 'pbox on'); s.icon(x + 28, y + 37, i, 24); s.t(x + 54, y + 33, a, 'nm sm', 'start'); s.t(x + 54, y + 53, b, 'lb', 'start'); }); s.t(200, 206, 'one yes is enough', 'nm sm'); s.t(200, 230, 'and all four stay inside one company', 'lb');
  } };
DG.sla = { h: 236, alt: 'States of a ticket. The clock runs in open and stands still in waiting',
  draw(s) {
    const B = [['open', 66, 'pbox on', 'clock runs'], ['waiting', 200, 'pbox', 'clock stands still'], ['solved', 334, 'pbox ok', 'clock ends']]; B.forEach(([n, x, c, t]) => { s.box(x - 50, 58, 100, 48, n, null, c, { c: 1 }); s.t(x, 132, t, 'lb'); }); s.arrow('M118 72H146'); s.arrow('M148 94H120'); s.t(133, 48, 'ask', 'lb'); s.t(133, 118, '', 'lb'); s.arrow('M66 56C90 8 300 8 330 54'); s.t(200, 184, 'store “90 minutes left” while it stands still,', 'nm sm'); s.t(200, 204, 'and “due at 15:30” while it runs', 'nm sm');
  } };
DG.noisy = { h: 262, alt: 'Limits for calls, database time and background jobs, each per company',
  draw(s) {
    [['calls', '100 a second for each company', '429, please slow down', 'gauge'], ['database', 'stop a query after 10 seconds', 'use the reports instead', 'timer'], ['jobs', 'one turn for each company', 'long jobs take longer', 'list-ordered']].forEach(([a, b, c, i], k) => { const y = 10 + k * 72; s.box(8, y, 384, 62, null, null, 'pbox'); s.icon(36, y + 31, i, 24); s.t(64, y + 26, a, 'nm sm', 'start'); s.t(64, y + 46, c, 'lb', 'start'); s.t(378, y + 26, b, 'lb', 'end'); }); s.t(200, 246, 'every limit counts per company', 'nm sm');
  } };
