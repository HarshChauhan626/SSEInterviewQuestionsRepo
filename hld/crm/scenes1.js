SC.play = {
  h: 392, alt: 'Two companies use the same CRM. Requests pass the API, which checks who is asking, then reach one database',
  params: [{ k: 'x', label: 'What happens?', opts: ['a new contact', 'a curious rival', 'a late ticket', 'a huge import'], def: 'a new contact' }],
  build(s) {
    const x = s.p.x, U = s.node(48, 62, 'user', 'Meera', 'company A', 'chip', 82, 78), V = s.node(48, 160, 'user', 'Kabir', 'company B', 'chip', 82, 78), A = s.node(162, 111, 'shield-check', 'API', 'who is it?', 'mbox', 88, 78), D = s.box(252, 16, 140, 196, 'one database', null, 'chan'), R = [['A Asha', 'ready'], ['B Tara', 'vio'], ['A Ravi', 'ready'], ['B John', 'vio']].map(([t, c], i) => s.item(t, 322, 62 + i * 32, c, 112)), N = [['search', 'search'], ['mail', 'mail'], ['chart-line', 'reports']].map(([i, t], k) => s.node(88 + k * 112, 290, i, t, null, 'pbox', 96, 60)), foot = s.t(200, 374, '', 'big');
    LINK(s, U, A); LINK(s, V, A); LINK(s, A, { cx: 322, cy: 111, w: 140, h: 196 }); [88, 200, 312].forEach(q => s.wire(`M322 214V236H${q}V258`, 'ar dash'));
    s.step('Many companies use the same system. Blue rows belong to company A, violet rows to company B.', null, () => { R.forEach((r, i) => s.pop(r, i * .1)); s.w(.8); });
    if (x === 'a new contact') {
      s.step('Meera saves a new contact. The API knows who she is and which company she works for.', null, () => { GO(s, U, A, 'Nina', 'val', .6, .1); s.cls(A, 'mbox on', .7); s.pop(A, .7); s.w(1.1); });
      const n = s.item('A Nina', 322, 190, 'val', 112); s.hide(n);
      s.step('The row is written with the company in it. The answer goes back at once, and Meera keeps working.', null, () => { s.pkt([206, 111], [252, 111], 'A Nina', 'val', .4, .1); s.show(n, .5); s.pop(n, .6); s.pkt([116, 100], [90, 70], 'saved', 'done', .5, 1); s.w(1.7); });
      s.step('Search, mail and reports learn about it a moment later, from a list of changes. If one of them is slow, Meera does not notice.', null, () => { N.forEach((b, i) => { s.cls(b, 'pbox on', .2 + i * .3); s.pop(b, .2 + i * .3); }); s.cls(n, 'ready', .3); s.txt(foot, 'save first, tell the others later', .8); s.w(1.3); });
    } else if (x === 'a curious rival') {
      s.step('Kabir works for company B. He changes the number in the address bar and asks for Asha, who belongs to company A.', null, () => { GO(s, V, A, 'Asha?', 'vio', .6, .1); s.pop(R[0], .8); s.w(1.2); });
      s.step('The API is not asked to be careful. The database itself only shows rows of company B to this connection.', null, () => { s.cls(A, 'mbox on', .1); s.cls([R[0], R[2]], 'idle', .3); s.fade([R[0], R[2]], .35, .3, .3); s.w(.9); });
      s.step('So the answer is “not found”. It does not say “forbidden”, because that would tell him that the row exists.', null, () => { s.pkt([130, 130], [92, 150], '404', 'err', .5, .1); s.cls(V, 'chip err', .6); s.shake(V, .7); s.txt(foot, 'not found, for him', .7); s.w(1.3); });
    } else if (x === 'a late ticket') {
      const T = s.bar(24, 236, 0, 12, 'ready', 180), l = s.t(24, 228, 'ticket 7: answer within 4 hours', 'lb', 'start');
      s.step('A customer of company A has a problem. The contract says: first answer within four working hours.', null, () => { s.pop(l); s.wd(T, 60, .6, .2); s.w(.9); });
      s.step('Three hours pass. The bar turns orange, and Meera gets a reminder.', null, () => { s.cls(T, 'hot', .5); s.wd(T, 135, .7, .1); GO(s, A, U, 'hurry', 'hot', .5, .8); s.w(1.5); });
      s.step('At four hours the ticket goes to her manager by itself. Nobody has to look at a list.', null, () => { s.wd(T, 180, .5, .1); s.cls(T, 'err', .6); s.cls(N[1], 'pbox warn', .7); s.pop(N[1], .7); s.txt(foot, 'the clock is part of the ticket', .8); s.w(1.3); });
    } else {
      const q = Array.from({ length: 7 }, (_, i) => s.tok('B', 66 + i * 34, 236, 'vio', 12)); s.hide(q);
      s.step('Kabir uploads a file with 200,000 contacts. The API answers “thank you, job 9”, and does not make him wait.', null, () => { GO(s, V, A, 'file', 'vio', .6, .1); s.pkt([130, 130], [92, 150], 'job 9', 'done', .4, .9); s.w(1.5); });
      s.step('The file is cut into small parts that wait in a line. Workers write them, a thousand rows at a time.', null, () => { q.forEach((t, i) => s.show(t, .1 + i * .08)); s.fade(q.slice(0, 2), 0, .3, 1); s.pop(D, 1.1); s.w(1.5); });
      const a = s.tok('A', 304, 236, 'ready', 12); s.hide(a);
      s.step('Meera’s small job arrives last, but company A has its own turn. It is next, not number eight.', null, () => { s.show(a, .1); s.via(a, [[304, 262], [100, 262], [100, 236]], .3, .5); s.fade(q[2], 0, .1, 1.1); s.cls(a, 'run', 1.5); s.txt(foot, 'one company cannot block the others', 1.5); s.w(1.9); });
    }
  }
};

SC.tenancy = {
  h: 366, alt: 'One table for all companies. A forgotten filter leaks rows until the database adds the filter itself',
  build(s) {
    const q = s.t(200, 32, '', 'mono'), H = ['company', 'customer', 'deal'].map((t, i) => s.t([28, 130, 270][i], 62, t, 'lb', 'start')), D = [['A', 'Asha', '40,000'], ['B', 'Tara', '95,000'], ['A', 'Ravi', '12,000'], ['B', 'John', '70,000'], ['A', 'Nina', '31,000']], B = D.map((_, i) => s.box(8, 72 + i * 42, 384, 36, null, null, 'lane')), T = D.map((r, i) => [s.tok(r[0], 44, 90 + i * 42, r[0] === 'A' ? 'ready' : 'vio', 12), s.t(130, 95 + i * 42, r[1], 'nm sm', 'start'), s.t(270, 95 + i * 42, r[2], 'mono', 'start')]), msg = s.t(200, 312, '', 'nm sm'), foot = s.t(200, 346, '', 'big');
    const own = (c, at) => D.forEach((r, i) => r[0] !== 'A' && s.cls(B[i], c, at)), mine = (c, at) => D.forEach((r, i) => r[0] === 'A' && s.cls(B[i], c, at));
    s.step('Two companies share one table. The first column says who owns the row.', null, () => { T.forEach((t, i) => s.pop(t[0], .1 + i * .1)); s.w(.9); });
    s.step('Meera works for company A. The query filters by company, so she gets three rows. All good.', null, () => { s.txt(q, "SELECT … WHERE company = A", .1); mine('lane on', .4); s.txt(msg, '3 rows for Meera', .6); s.w(1); });
    s.step('A year and 400 queries later, somebody writes a new report and forgets the filter. No test fails.', null, () => { s.txt(q, 'SELECT …', .1); own('lane err', .5); s.txt(msg, '5 rows for Meera', .5); s.w(1); });
    s.step('Now Meera reads the deals of her competitor. For a CRM, this is the worst bug there is.', null, () => { s.shake(B[1], .1); s.shake(B[3], .2); s.txt(foot, 'one forgotten line, one lawsuit', .3); s.w(.8); });
    s.step('So the rule moves into the database. Each request says once which company it is for. After that, the rows of others do not exist.', 'SET LOCAL app.tenant', () => { s.txt(q, 'SET app.tenant = A;  SELECT …', .1); own('lane', .4); [1, 3].forEach(i => s.fade([B[i], ...T[i]], .16, .4, .4)); s.txt(msg, '3 rows again', .8); s.txt(foot, 'forgetting is no longer possible', .9); s.w(1.3); });
    s.step('If the setting is missing altogether, the query fails. An error in the log is much better than a leak.', "current_setting('app.tenant')", () => { s.txt(q, 'SELECT …', .1); mine('lane', .3); [0, 2, 4].forEach(i => s.fade([B[i], ...T[i]], .16, .3, .3)); s.txt(msg, 'error: no company given', .5); s.txt(foot, 'when in doubt, show nothing', .6); s.w(1); });
  }
};

SC.fields = {
  h: 356, alt: 'New columns for every customer wish leave the table mostly empty. One JSON column with a list of definitions stays tidy',
  build(s) {
    const lab = s.t(12, 28, 'contacts', 'nm', 'start'), g = s.grid(12, 44, 5, 11, 31, { cls: 'ready' }), used = [[0, 0], [0, 1], [1, 0], [1, 1], [2, 0], [2, 1], [3, 0], [3, 1], [4, 0], [4, 1]], extra = [[0, 2], [0, 3], [1, 5], [2, 4], [3, 7], [3, 8], [4, 10], [1, 6]], msg = s.t(200, 246, '', 'nm sm'), J = ['car: Nexon', 'class: 5B', 'pet: dog', 'size: XL', ''].map((t, i) => { const o = s.item(t, 176, 59.5 + i * 34, 'val', 168); return o; }), def = s.box(12, 262, 376, 44, null, null, 'chan'), dt = s.t(200, 289, 'company 1:  car, “Car model”, text', 'mono'), foot = s.t(200, 338, '', 'big'); s.hide([...g.bg, ...J, def, dt]);
    const col = (c, at) => { for (let r = 0; r < 5; r++) s.show(g.bg[r * 11 + c], at); };
    s.step('Every contact has a name and a phone number. Two columns, all of them full.', null, () => { col(0, 0); col(1, .1); used.forEach(([r, c], i) => g.set(r, c, 1, .2, .2 + i * .04)); s.w(.9); });
    s.step('A car dealer wants “car model”. A school wants “class”. A vet wants “pet”. The first idea: a new column for each wish.', null, () => { for (let c = 2; c < 11; c++) col(c, .1 + (c - 2) * .12); extra.forEach(([r, c], i) => g.set(r, c, 1, .2, .4 + i * .12)); s.w(1.6); });
    s.step('With 5,000 customers that means thousands of columns, nearly all of them empty. PostgreSQL stops at 1,600 columns.', null, () => { s.txt(msg, 'most of this table is nothing', .1); s.txt(foot, 'and every wish needs a release', .5); s.w(.9); });
    s.step('Better: keep the columns that everybody has. Put all the others together into one JSON column.', 'custom', () => { s.txt(msg, ''); s.txt(foot, ''); for (let c = 2; c < 11; c++) for (let r = 0; r < 5; r++) s.fade(g.bg[r * 11 + c], 0, .3); extra.forEach(([r, c]) => s.fade(g.cell(r, c), 0, .3)); s.show(J.slice(0, 4), .4); s.w(1); });
    s.step('A second table says which fields each company has, with a name and a type. The screen is drawn from this list, and wrong values are refused.', 'CREATE TABLE field_defs', () => { s.show([def, dt], .1); s.pop(def, .3); s.txt(foot, 'a new field is a row, not a release', .7); s.w(1.1); });
    s.step('If a company searches by its field all day, that one field gets an index. The other thousands do not.', 'CREATE INDEX car_idx', () => { s.cls(J[0], 'hot', .2); s.pop(J[0], .2); s.txt(msg, 'index on “car”, only for company 1', .3); s.txt(foot, 'fast where it matters', .5); s.w(.9); });
  }
};
