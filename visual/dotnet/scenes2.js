/* .NET guide, part 2: ASP.NET Core, data from SQL, performance */
SC.pipeline = {
  h: 348, alt: 'A request passes through middleware to the endpoint and back out again',
  build(s) {
    const L = [['timing', 8, 34, 384, 252, 'mbox'], ['login', 52, 74, 296, 172, 'chan'], ['endpoint /orders', 104, 120, 192, 80, 'donebox']].map(([t, x, y, w, h, c]) => { const b = s.box(x, y, w, h, t, null, c); b.k = c; return b; });
    const r = s.tok('GET', 200, 18, 'ready', 15), foot = s.t(200, 310, '', 'big'), f2 = s.t(200, 336, '', 'lb'), on = (i, at) => s.cls(L[i], L[i].k + ' on', at), no = (i, at, c = '') => s.cls(L[i], L[i].k + c, at);
    s.step('Middleware are layers around your code. Each one gets the request, may do something, and calls the next one.', 'app.Use(async', () => { s.pop(r, .1); s.w(.6); });
    s.step('The request goes in. The timing layer starts its clock and calls `next()`.', 'Console.WriteLine("> timing")', () => { s.cls(r, 'run'); s.mv(r, 200, 54, .4); on(0, .3); s.w(.7); });
    s.step('The login layer finds the user in the header and calls `next()` as well. The endpoint makes the answer.', ['X-User', 'app.MapGet'], () => { s.mv(r, 200, 97, .4); on(1, .3); s.mv(r, 200, 176, .5, .6); on(2, 1); s.txt(foot, '200: 3 orders', 1.1); s.w(1.5); });
    s.step('The answer goes out through the same layers, in the opposite order. So timing sees the whole duration.', '< timing', () => { s.txt(r, '200'); s.cls(r, 'done'); no(2, .1); s.mv(r, 200, 224, .5); no(1, .6); s.mv(r, 200, 268, .4, .7); no(0, 1.2); s.w(1.5); });
    s.step('Now a request without a login. This layer does not call `next()`. The endpoint never sees it.', ['StatusCode = 401', 'return;'], () => { s.fade(r, 0, .1); s.txt(foot, ''); s.mv(r, 200, 18, .05, .15); s.txt(r, 'GET', .2); s.cls(r, 'ready', .2); s.fade(r, 1, .1, .25); s.mv(r, 200, 54, .35, .5); on(0, .7); s.mv(r, 200, 97, .35, 1); s.cls(L[1], 'chan err', 1.3); s.txt(r, '401', 1.4); s.cls(r, 'err', 1.4); s.shake(r, 1.4); s.mv(r, 200, 268, .5, 2); no(0, 2.5); s.txt(foot, '401: stopped at the login', 1.6); s.w(2.6); });
    s.step('That is why the order matters. A check that stands after the endpoint protects nothing.', 'await next()', () => { no(1, 0); s.txt(foot, 'errors, HTTPS, login, rights, endpoint'); s.txt(f2, 'the usual order, from outside to inside'); s.pop(foot); s.w(.6); });
  }
};

SC.lifetimes = {
  h: 352, alt: 'Singleton, scoped and transient services in two requests',
  build(s) {
    s.t(16, 50, 'Singleton', 'nm', 'start'); s.t(16, 146, 'Scoped', 'nm', 'start'); s.t(16, 246, 'Transient', 'nm', 'start'); const R = [1, 2].map((n, i) => s.box(110 + i * 144, 86, 136, 206, 'Request ' + n, null, 'room')); s.hide(R.flatMap(b => [b, b.t]));
    const one = s.hide(s.tok('1', 248, 46, 'run', 20)), sc = [['2', 0], ['5', 1]].map(([v, i]) => s.hide(s.tok(v, 178 + i * 144, 146, 'ready', 20))), tr = [['3', 0, -28], ['4', 0, 28], ['6', 1, -28], ['7', 1, 28]].map(([v, i, d]) => s.hide(s.tok(v, 178 + i * 144 + d, 246, 'vio', 18))), foot = s.t(200, 328, '', 'big');
    s.step('Three small services, each with a number. Whoever is created next gets the next number. You see who is shared.', 'class Numbered', () => { s.w(.5); });
    s.step('A singleton is created once and lives as long as the app. Everybody gets number 1.', 'AddSingleton', () => { s.show(one); s.pop(one, .2); s.w(.7); });
    s.step('Request 1 arrives. A scoped service is created once for this request. Two classes that ask for it get the same one: 2 and 2.', 'AddScoped', () => { s.show([R[0], R[0].t]); s.show(sc[0], .3); s.pop(sc[0], .5); s.txt(foot, '11  22', .6); s.w(1); });
    s.step('A transient service is new each time somebody asks: 3 and 4.', 'AddTransient', () => { s.show(tr[0]); s.show(tr[1], .3); s.txt(foot, '11  22  34', .5); s.w(.9); });
    s.step('Request 2 has its own scope: a new scoped one, 5, two new transient ones, and still the same singleton.', '{b1.Id}{b2.Id}', () => { s.show([R[1], R[1].t]); s.show(sc[1], .3); s.show([tr[2], tr[3]], .6); s.pop(one, .9); s.txt(foot, '11  55  67', .8); s.w(1.3); });
    s.step('When a request ends, its scoped and transient services are cleaned up. `DbContext` is scoped, so each request gets its own.', 'AddScoped', () => { [0, 1].forEach(i => s.fade([R[i], R[i].t, sc[i], tr[i * 2], tr[i * 2 + 1]], .15, .4, i * .5)); s.txt(foot, 'only the singleton stays'); s.w(1.2); });
  }
};

SC.captive = {
  h: 338, alt: 'A singleton holds on to a scoped service long after its request',
  build(s) {
    const P = s.box(120, 14, 160, 110, 'Prices', null, 'pbox'); s.t(200, 116, 'singleton, for ever', 'lb'); const R = [0, 1, 2].map(i => s.box(10 + i * 130, 160, 120, 100, 'Request ' + (i + 1), null, 'room')); s.hide(R.slice(1).flatMap(b => [b, b.t])); const c = s.hide(s.tok('cart', 70, 214, 'ready', 22)), foot = s.t(200, 292, '', 'big'), f2 = s.t(200, 318, '', 'lb');
    s.step('`Prices` is a singleton. It asks for a `Cart`, which is meant for one request only.', 'class Prices(Cart cart)', () => { s.show(c); s.pop(c, .3); s.w(.7); });
    s.step('Request 1 creates `Prices` and gives it its cart. The singleton keeps it in a field.', 'AddSingleton<Prices>', () => { s.mv(c, 200, 70, .6); s.cls(P, 'pbox on', .5); s.w(.9); });
    s.step('The request ends, but its cart cannot go. Request 2 and 3 now work with the cart of a stranger.', 'AddScoped<Cart>', () => { s.fade([R[0], R[0].t], .2, .3); R.slice(1).forEach((b, i) => s.show([b, b.t], .3 + i * .3)); [200, 330].forEach((x, i) => s.pkt([200, 80], [x, 214], 'cart', 'err', .6, .8 + i * .3)); s.cls(c, 'err', .8); s.cls(P, 'pbox err', .8); s.txt(foot, 'a captive dependency', 1); s.w(2.2); });
    s.step('With a `DbContext` it is worse: one context for all requests, at the same time. It is not made for that and throws errors.', 'class Prices(Cart cart)', () => { s.shake(P); s.txt(f2, '“A second operation was started on this context”', .2); s.w(.7); });
    s.step('.NET can find this at the start. In Development the check is on, and the app refuses to start.', ['ValidateScopes', 'ValidateOnBuild'], () => { s.txt(foot, 'cannot consume scoped from singleton'); s.pop(foot); s.txt(f2, ''); s.w(.7); });
    const fr = [1, 2].map(i => s.hide(s.tok('new', 70 + i * 130, 214, 'done', 20)));
    s.step('The fix: the singleton asks for a new scope when it needs one, uses the service, and gives it back.', 'CreateScope()', () => { s.fade(c, 0, .3); s.cls(P, 'pbox ok', .2); fr.forEach((o, i) => s.show(o, .3 + i * .3)); s.txt(foot, 'a fresh one, each time'); s.w(1.1); });
  }
};

SC.jwt = {
  h: 336, alt: 'A token with a signature is changed, and the server notices',
  build(s) {
    const y = 60, H = s.box(8, y, 100, 66, 'header', 'HS256', 'chan', { c: 1 }), P = s.box(116, y, 150, 66, 'who you are', 'role: user', 'pbox', { c: 1 }), S = s.box(274, y, 118, 66, 'signature', 'k3Yx…', 'donebox', { c: 1 }); s.t(200, 40, 'the token', 'lb');
    const k = s.node(66, 196, 'key-round', 'secret key', 'only the server', 'mbox', 110, 80), f = s.box(150, 166, 110, 60, 'compute', 'HMAC-SHA256', 'mbox', { c: 1 }), r = s.box(290, 166, 102, 60, '–', 'expected', 'pbox', { c: 1 }); s.wire('M121 196H148', 'ar'); s.wire('M260 196H288', 'ar'); const w = s.wire('M190 126V166', 'ar'), foot = s.t(200, 272, '', 'big'), f2 = s.t(200, 300, '', 'lb');
    s.step('After the login, the server writes down who you are and signs it with a key that only the server knows.', 'Sign(body)', () => { s.cls(f, 'mbox on', .2); s.txt(r.t, 'k3Yx…', .6); s.flow([[341, 166], [333, 126]], 'sign', 'done', .5, .7); s.pop(S, 1.2); s.cls(f, 'mbox', 1.2); s.w(1.5); });
    s.step('The browser sends the token with each request. The server computes the signature again and compares. No database is needed.', 'Sign(t[..cut])', () => { s.txt(r.t, '–'); s.cls(f, 'mbox on', .2); s.txt(r.t, 'k3Yx…', .7); s.cls(r, 'pbox ok', .8); s.txt(foot, 'equal: this is really you', .8); s.cls(f, 'mbox', .9); s.w(1.2); });
    s.step('The middle part is not encrypted. Anybody can read it. So never put a secret into it.', 'sub = "42"', () => { s.cls(P, 'pbox warn'); s.pop(P); s.txt(foot, 'signed, not secret'); s.cls(r, 'pbox'); s.w(.7); });
    s.step('Now somebody changes “user” to “admin”. But without the key they cannot make the matching signature.', 'role = "admin"', () => { s.txt(P.s, 'role: admin'); s.cls(P, 'pbox err'); s.shake(P, .1); s.txt(foot, ''); s.w(.7); });
    s.step('The server computes another value than the one in the token. Not equal, so the answer is 401.', 'Valid(fake)', () => { s.cls(f, 'mbox on'); s.txt(r.t, 'p9Qa…', .5); s.cls(r, 'pbox err', .6); s.cls(S, 'donebox err', .6); s.txt(foot, '401: signature is wrong', .7); s.pop(foot, .7); s.cls(f, 'mbox', .8); s.w(1); });
    s.step('The price: a valid token cannot be taken back before it expires. So let it live for minutes, and use a refresh token.', 'Valid(token)', () => { s.txt(foot, 'short life, for example 15 minutes'); s.txt(f2, 'in ASP.NET Core: AddAuthentication().AddJwtBearer()', .2); s.w(.6); });
  }
};

SC.reader = {
  h: 352, alt: 'A connection, a command and rows that are read one by one',
  build(s) {
    const a = s.node(52, 58, 'code', 'your code', null, 'pbox', 88, 70), p = s.node(176, 58, 'boxes', 'pool', 'connections', 'chan', 88, 78), d = s.node(340, 58, 'database', 'SQL Server', null, 'chip', 100, 70), w = s.hide(s.wire('M220 58H290', 'on'));
    s.box(180, 124, 212, 72, 'Rows that match', null, 'chip'); const rw = [120, 90, 700, 45].map((v, i) => s.hide(s.item(v, 206 + i * 53, 172, 'ready', 44))); s.box(8, 214, 384, 72, 'List in memory', null, 'donebox'); const st = s.t(20, 150, '', 'nm', 'start'), s2 = s.t(20, 172, '', 'lb', 'start'), foot = s.t(200, 318, '', 'big');
    s.step('Everything in .NET that talks to a database is built on this: ADO.NET. First you borrow an open connection.', 'OpenAsync', () => { s.txt(st, '1  SqlConnection'); s.txt(s2, 'the phone line'); s.flow([[96, 58], [132, 58]], 'open', 'val', .4); s.cls(p, 'chan on', .4); s.show(w, .6); s.w(1); });
    s.step('A command holds the SQL text, and the values separately. The value never becomes part of the text.', ['new SqlCommand', 'Parameters.Add'], () => { s.txt(st, '2  SqlCommand'); s.txt(s2, 'what you say'); s.flow([[96, 40], [176, 24], [290, 40]], '@customer', 'vio', .4, .1); s.w(1.1); });
    s.step('The database finds the rows. The reader does not fetch all of them at once. It holds a place in the stream.', 'ExecuteReaderAsync', () => { s.txt(st, '3  SqlDataReader'); s.txt(s2, 'a finger on a line'); rw.forEach((o, i) => s.show(o, .1 + i * .12)); s.pop(d, .1); s.w(.9); });
    s.step('Each `ReadAsync` moves on by one row. You take the columns out and build an object.', ['r.ReadAsync', 'r.GetInt32'], () => { rw.forEach((o, i) => { s.cls(o, 'run', i * .4); s.mv(o, 60 + i * 60, 260, .4, i * .4 + .1); s.cls(o, 'done', i * .4 + .5); }); s.w(2); });
    s.step('At the end, `await using` closes everything. The connection is not cut. It goes back into the pool for the next one.', 'await using var con', () => { s.fade(w, 0, .3); s.flow([[290, 58], [220, 58]], 'back', 'done', .5); s.cls(p, 'chan', .6); s.txt(st, ''); s.txt(s2, ''); s.txt(foot, 'Dapper and EF Core do exactly this for you', .5); s.w(1); });
  }
};

SC.pool = {
  h: 372, alt: 'Four pooled connections are reused, and a leak empties the pool',
  build(s) {
    s.box(6, 8, 388, 62, 'Requests that wait', null, 'parkbox'); const X = i => 58 + i * 95; s.box(6, 92, 388, 112, 'Pool', null, 'chan'); s.t(384, 112, 'Max Pool Size = 4 here, 100 by default', 'lb', 'end'); const c = [0, 1, 2, 3].map(i => s.box(X(i) - 40, 126, 80, 64, null, null, 'pbox')); const ct = c.map((_, i) => s.t(X(i), 182, 'free', 'lb')); s.node(200, 262, 'database', 'SQL Server', null, 'chip', 110, 64); const foot = s.t(200, 328, '', 'big'), f2 = s.t(200, 354, '', 'lb');
    const w = c.map((_, i) => s.wire(`M${X(i)} 190L${170 + i * 20} 230`, '')), r = Array.from({ length: 9 }, (_, i) => s.hide(s.tok(i + 1, 36 + (i % 9) * 40, 48, 'ready', 13)));
    const take = (k, i, at) => { s.show(r[k], at, .1); s.mv(r[k], X(i), 150, .3, at + .15); s.cls(r[k], 'run', at + .2); s.cls(c[i], 'pbox on', at + .3); s.cls(w[i], 'on', at + .3); s.txt(ct[i], 'in use', at + .3); }, back = (k, i, at) => { s.cls(r[k], 'done', at); s.fade(r[k], 0, .25, at + .1); s.cls(c[i], 'pbox', at + .1); s.cls(w[i], '', at + .1); s.txt(ct[i], 'free', at + .1); };
    s.step('Opening a real connection is slow: network, encryption, login. So .NET keeps open connections in a pool and lends them out.', 'Max Pool Size=100', () => { s.pop(c); s.w(.6); });
    s.step('A request takes one, runs its query and gives it back after a few milliseconds. `OpenAsync` often costs nearly nothing.', 'await using var con', () => { take(0, 0, 0); take(1, 1, .2); back(0, 0, 1); back(1, 1, 1.2); take(2, 0, 1.3); back(2, 0, 2.1); s.txt(foot, 'borrowed and returned', 1.4); s.w(2.5); });
    s.step('Now code that forgets to close. Each call takes a connection and never returns it.', 'CountLeaking', () => { s.txt(foot, ''); [3, 4, 5, 6].forEach((k, i) => { take(k, i, i * .35); s.cls(r[k], 'err', i * .35 + .7); s.fade(r[k], .35, .2, i * .35 + .7); s.cls(c[i], 'pbox err', i * .35 + .8); s.txt(ct[i], 'lost', i * .35 + .8); }); s.w(2.2); });
    s.step('The pool is empty. New requests wait up to 15 seconds and then fail, although the database has nothing to do.', 'new SqlConnection(cs)', () => { [7, 8].forEach((k, i) => { s.show(r[k], i * .2); s.cls(r[k], 'block', .3 + i * .2); s.shake(r[k], .5 + i * .2); }); s.txt(foot, 'Timeout … obtaining a connection', .8); s.txt(f2, '“… from the pool”: look for a missing using first', .8); s.w(1.3); });
    s.step('`await using` returns it in every case, also after an exception. Making the pool bigger only hides a leak for some hours.', 'await using var con', () => { [3, 4, 5, 6].forEach((k, i) => { s.fade(r[k], 0, .2, i * .1); s.cls(c[i], 'pbox ok', i * .1); s.cls(w[i], '', i * .1); s.txt(ct[i], 'free', i * .1); }); s.cls([r[7], r[8]], 'run', .5); s.mv(r[7], X(0), 150, .4, .5); s.mv(r[8], X(1), 150, .4, .6); [0, 1].forEach(i => { s.txt(ct[i], 'in use', .9); s.cls(c[i], 'pbox on', .9); s.cls(w[i], 'on', .9); }); s.txt(foot, 'open late, close early', .4); s.txt(f2, ''); s.w(1.3); });
  }
};

SC.params = {
  h: 344, alt: 'Input glued into SQL becomes code, a parameter stays a value',
  build(s) {
    s.t(12, 26, 'Glued together', 'nm', 'start'); const a = s.box(8, 36, 384, 74, null, null, 'pbox'), t1 = s.t(20, 62, 'SELECT * FROM Users', 'mono', 'start'), t2 = s.t(20, 90, "WHERE Name = 'meera'", 'mono', 'start'); s.t(12, 160, 'With a parameter', 'nm', 'start'); const b = s.box(8, 170, 238, 74, null, null, 'pbox'); s.t(20, 196, 'SELECT * FROM Users', 'mono', 'start'); s.t(20, 224, 'WHERE Name = @name', 'mono', 'start'); const c = s.box(262, 170, 130, 74, '@name', null, 'mbox'), cv = s.t(327, 226, 'meera', 'mono'); const n1 = s.t(388, 26, '1 user', 'val', 'end'), n2 = s.t(388, 160, '1 user', 'val', 'end'), foot = s.t(200, 288, '', 'big'), f2 = s.t(200, 316, '', 'lb');
    s.step('A search form asks for a name. With “meera”, both ways find the same user.', "WHERE Name = '\"", () => { s.pop([n1, n2]); s.w(.6); });
    s.step("Now somebody types a piece of SQL: `x' OR '1'='1`. In the glued text, it becomes part of the command.", '+ name +', () => { s.txt(t2, "WHERE Name = 'x' OR '1'='1'"); s.cls(a, 'pbox warn'); s.pop(t2); s.w(.8); });
    s.step('“1 = 1” is always true, so the database returns every user. The same trick can change or delete data.', '+ name +', () => { s.cls(a, 'pbox err'); s.shake(a); s.txt(n1, 'all 3 users', .2); s.pop(n1, .2); s.txt(foot, 'SQL injection', .2); s.w(.8); });
    s.step('A parameter travels separately. The database has already read the command when the value arrives. It is only compared.', '@name', () => { s.txt(cv, "x' OR '1'='1", .1); s.cls(c, 'mbox on', .1); s.flow([[262, 224], [180, 224]], 'value', 'vio', .5, .3); s.txt(n2, '0 users', .9); s.cls(b, 'pbox ok', .9); s.txt(foot, 'nobody has this strange name', .9); s.w(1.3); });
    s.step('And it is faster. The command text stays the same, so the database can use its stored plan again.', 'new { name }', () => { s.txt(foot, 'one text, one plan, used again'); s.txt(f2, 'EF Core does this for you, also in FromSql($"…")', .2); s.pop(foot); s.w(.7); });
  }
};

SC.mapping = {
  h: 372, alt: 'Which jobs you do yourself with ADO.NET, Dapper and EF Core',
  build(s) {
    const J = ['write the SQL', 'open, close', 'add parameters', 'read rows', 'fill objects', 'notice changes', 'write UPDATE'], C = [['ADO.NET', [1, 1, 1, 1, 1, 1, 1]], ['Dapper', [1, 0, 0, 0, 0, 1, 1]], ['EF Core', [0, 0, 0, 0, 0, 0, 0]]], cx = i => 176 + i * 84, y = j => 62 + j * 36;
    J.forEach((t, j) => s.t(12, y(j) + 5, t, 'nm sm', 'start')); C.forEach(([n], i) => s.t(cx(i), 28, n, 'nm sm')); const g = C.map(([, v], i) => v.map((u, j) => s.hide(s.item(u ? 'you' : 'library', cx(i), y(j), u ? 'hot' : 'done', 72)))), foot = s.t(200, 330, '', 'big'), f2 = s.t(200, 356, '', 'lb');
    s.step('Getting data out of a database and into objects takes seven jobs. The libraries differ in how many they do for you.', null, () => { s.w(.6); });
    s.step('ADO.NET is the ground floor. You do everything. Most control, least overhead, most code.', null, () => { g[0].forEach((o, j) => s.show(o, j * .1)); s.w(1.1); });
    s.step('Dapper adds methods to the connection. You write the SQL, and it opens, binds and fills the objects.', 'con.QueryAsync', () => { g[1].forEach((o, j) => s.show(o, j * .1)); s.txt(foot, 'you keep the SQL', .7); s.w(1.1); });
    s.step('EF Core does all of it. You write LINQ, it writes the SQL. It also notices what you change and saves it.', ['db.Orders', 'SaveChangesAsync'], () => { g[2].forEach((o, j) => s.show(o, j * .1)); s.txt(foot, 'you keep the C#', .7); s.w(1.1); });
    s.step('Many teams use both: EF Core for normal work and saving, Dapper for the few reports with difficult SQL.', 'con.QueryAsync', () => { s.txt(foot, 'they share one connection'); s.txt(f2, 'both sit on top of ADO.NET, so nobody has to choose for ever'); s.pop(foot); s.w(.6); });
  }
};

SC.tracking = {
  h: 356, alt: 'EF Core compares the entity with its snapshot and writes only the difference',
  build(s) {
    const E = s.box(10, 34, 170, 98, 'Order 42', null, 'pbox'), e1 = s.t(24, 82, 'Total: 250', 'mono', 'start'), e2 = s.t(24, 108, 'City: Pune', 'mono', 'start'), S = s.box(220, 34, 170, 98, 'Snapshot', null, 'chan'), s1 = s.t(234, 82, 'Total: 250', 'mono', 'start'), s2 = s.t(234, 108, 'City: Pune', 'mono', 'start'); s.t(95, 24, 'your object', 'lb'); s.t(305, 24, 'kept by DbContext', 'lb'); s.hide([E, E.t, e1, e2, S, S.t, s1, s2]);
    const st = s.box(130, 148, 140, 34, 'Unchanged', null, 'chip', { c: 1, r: 17 }); s.hide([st, st.t]); const N = s.box(10, 196, 170, 50, 'Order (new)', 'Added', 'pbox'); s.hide([N, N.t, N.s]); const d = s.node(326, 232, 'database', 'database', null, 'chip', 100, 64), q = s.t(200, 292, '', 'mono'), q2 = s.t(200, 316, '', 'mono'), foot = s.t(200, 344, '', 'nm sm');
    s.step('EF Core loads the order. It gives you the object, and keeps a second copy of the values for itself.', 'FindAsync(42)', () => { s.flow([[326, 200], [326, 132]], 'row', 'ready', .5); s.show([E, E.t, e1, e2], .4); s.show([S, S.t, s1, s2], .7); s.show([st, st.t], .9); s.w(1.3); });
    s.step('You change a property. No SQL yet. It is just an object in memory.', 'order!.Total = 300', () => { s.txt(e1, 'Total: 300', .1); s.cls(E, 'pbox on', .1); s.pop(e1, .1); s.w(.7); });
    s.step('You add a new order. `Add` only notes it down.', 'db.Orders.Add', () => { s.show([N, N.t, N.s]); s.cls(N, 'pbox on', .2); s.w(.6); });
    s.step('`SaveChangesAsync` compares each object with its snapshot. Total differs, City does not.', 'SaveChangesAsync', () => { s.cls([e1, s1], 'mono warn'); s.pop([e1, s1], .1); s.txt(st.t, 'Modified', .4); s.cls(st, 'chip warn', .4); s.pop([e2, s2], .5); s.w(1); });
    s.step('It writes only the difference. Both statements run in one transaction: all or nothing.', ['UPDATE Orders', 'INSERT INTO'], () => { s.txt(q, 'UPDATE … SET Total = 300'); s.txt(q2, 'INSERT INTO Orders …', .3); s.flow([[180, 220], [276, 232]], 'SQL', 'val', .5, .2); s.txt(s1, 'Total: 300', .8); s.txt(st.t, 'Unchanged', .8); s.cls(st, 'chip ok', .8); s.txt(N.s, 'Unchanged', .8); s.w(1.2); });
    s.step('For a list that is only shown, the snapshots are wasted work. `AsNoTracking` leaves them out.', 'AsNoTracking', () => { s.fade([S, S.t, s1, s2], .15, .3); s.txt(q, ''); s.txt(q2, ''); s.txt(foot, 'only reading? AsNoTracking, or Select into a small record'); s.w(.7); });
  }
};

SC.nplus1 = {
  h: 356, alt: 'One query for the list and one more for every row',
  params: [{ k: 'm', label: 'Code', opts: ['lazy loading', 'Include'], def: 'lazy loading' }, { k: 'n', label: 'Orders', opts: [3, 5, 8], def: 5 }],
  build(s) {
    const N = s.p.n, bad = s.p.m !== 'Include', a = s.node(52, 60, 'server', 'app', null, 'pbox', 84, 70), d = s.node(348, 60, 'database', 'database', null, 'chip', 84, 70); s.wire('M94 60H306'); const q = s.t(200, 118, '0', 'huge'); s.t(200, 140, 'trips to the database', 'lb'); const X = i => 32 + i * 48;
    s.box(6, 158, 388, 112, 'Orders and their customers', null, 'lane'); const o = Array.from({ length: N }, (_, i) => s.hide(s.item('#' + (i + 1), X(i), 200, 'ready', 40))), c = o.map((_, i) => s.hide(s.tok('', X(i), 242, 'done', 11))), foot = s.t(200, 306, '', 'big'), f2 = s.t(200, 334, '', 'lb'), trip = (at, l, k) => { s.flow([[94, 60], [306, 60]], l, 'val', .22, at); s.flow([[306, 78], [94, 78]], 'rows', 'ready', .22, at + .24); s.txt(q, k, at + .1); };
    s.step(`The page shows ${N} orders with the name of each customer.`, 'db.Orders.Take(5)', () => { s.w(.4); });
    s.step(bad ? 'The first query brings the orders. So far, all is well.' : 'With `Include`, EF Core writes a JOIN. Orders and customers come together.', bad ? 'db.Orders.Take(5)' : 'Include(o => o.Customer)', () => { trip(0, 'SQL', 1); o.forEach((x, i) => s.show(x, .5 + i * .04)); if (!bad) c.forEach((x, i) => s.show(x, .6 + i * .04)); s.w(1.1); });
    if (bad) s.step('In the loop, `o.Customer` is not loaded yet. So EF Core quietly asks the database. Once for each order.', 'o.Customer.Name', () => { c.forEach((x, i) => { trip(i * .5, '#' + (i + 1), i + 2); s.cls(o[i], 'hot', i * .5); s.show(x, i * .5 + .45); }); s.cls(q, 'huge', 0); s.w(N * .5 + .2); });
    s.step(bad ? `1 + ${N} = ${N + 1} trips. With 2 ms for each trip and 200 orders, this is 0.4 seconds only for waiting.` : `One trip, for ${N} or for 200 orders. Loading only the needed columns with \`Select\` is even better.`, bad ? 'foreach' : 'Select(o => new', () => { s.txt(foot, bad ? `N + 1 = ${N + 1} queries` : '1 query'); s.pop(foot); s.txt(f2, bad ? 'you do not see it in the code, only in the SQL log' : 'choose “lazy loading” to compare', .2); s.w(.6); });
  }
};

SC.cartesian = {
  h: 368, alt: 'Two included lists multiply, separate queries only add up',
  build(s) {
    const g = s.box(6, 8, 388, 246, 'One query with two JOINs', null, 'lane'), I = ['tea', 'salt', 'rice', 'soap'], P = ['card', 'cash', 'UPI'], x = i => 121 + i * 78, y = j => 100 + j * 50; const ih = I.map((t, i) => s.item(t, x(i), 58, 'ready', 58)), ph = P.map((t, j) => s.item(t, 46, y(j), 'vio', 58)), cell = I.flatMap((a, i) => P.map((b, j) => s.hide(s.item(`${a} ${b}`, x(i), y(j), 'hot', 72)))), n = s.t(384, 28, '', 'val', 'end'), foot = s.t(200, 292, '', 'big'), f2 = s.t(200, 322, '', 'lb'), f3 = s.t(200, 344, '', 'lb');
    s.step('One order has 4 items and 3 payments. You want to load both lists with it.', ['Include(o => o.Items)', 'Include(o => o.Payments)'], () => { s.pop([...ih, ...ph]); s.w(.6); });
    s.step('A result of SQL is one flat table. Two JOINs side by side combine each item with each payment.', '.Include(o => o.Items)', () => { cell.forEach((o, k) => s.show(o, k * .1)); s.w(1.5); });
    s.step('Seven things became 12 rows, and all columns of the order are repeated in each. This is a cartesian explosion.', '// 20 x 10 x 5', () => { s.txt(n, '4 × 3 = 12 rows'); s.pop(n); s.txt(foot, 'they multiply', .2); s.w(.7); });
    s.step('With 20 orders, 10 items and 5 payments, PostgreSQL returned 1,000 rows. A third list with 10 entries would make it 10,000.', '= 1,000 rows', () => { s.txt(foot, '20 × 10 × 5 = 1,000 rows'); s.shake(g); s.w(.7); });
    s.step('`AsSplitQuery` sends one query for each list. Now the numbers add up instead of multiplying.', 'AsSplitQuery', () => { cell.forEach((o, k) => s.fade(o, 0, .2, k * .04)); s.txt(g.t, 'Three queries', .5); s.txt(n, '1 + 4 + 3 = 8 rows', .6); s.pop([...ih, ...ph], .7); s.txt(foot, '20 + 200 + 100 = 320 rows', .8); s.w(1.2); });
    s.step('The price: three trips, and data can change in between. For a single list, one query is usually right.', 'AsSplitQuery', () => { s.txt(f2, 'one list: one query'); s.txt(f3, 'two or more lists: compare both', .2); s.w(.6); });
  }
};

SC.conflict = {
  h: 356, alt: 'Two people save the same product, and the version number shows the conflict',
  build(s) {
    const d = s.box(126, 8, 148, 88, 'Tea', null, 'chip'), dv = s.t(200, 62, 'stock 5', 'val'), dn = s.t(200, 84, 'version 1', 'lb'), u = (n, x) => { const b = s.box(x, 146, 176, 92, n, null, 'pbox'); return { b, x: x + 88, a: s.t(x + 88, 202, '', 'val'), v: s.t(x + 88, 226, '', 'lb') }; }, A = u('Meera', 10), B = u('Amit', 214), foot = s.t(200, 282, '', 'big'), f2 = s.t(200, 312, '', 'mono'); s.icon(160, 164, 'user', 20); s.icon(364, 164, 'user', 20);
    s.step('Meera and Amit open the same product. Both see 5 packets and version 1.', 'FindAsync(id)', () => { [A, B].forEach((o, i) => { s.pkt([200, 70], [o.x, 196], '5', 'ready', .5, i * .3); s.txt(o.a, 'stock 5', .5 + i * .3); s.txt(o.v, 'version 1', .5 + i * .3); }); s.w(1.2); });
    s.step('Both sell one. Each app now holds stock 4.', 'Stock -= 1', () => { [A, B].forEach((o, i) => { s.txt(o.a, 'stock 4', i * .2); s.pop(o.a, i * .2); }); s.w(.7); });
    s.step('Meera saves first. The UPDATE has a condition: only if the version is still 1. It is. The database raises it to 2.', 'AND Version', () => { s.txt(f2, 'WHERE Id = 7 AND Version = 1'); s.pkt([A.x, 196], [200, 70], '4', 'val', .5, .2); s.txt(dv, 'stock 4', .8); s.txt(dn, 'version 2', .8); s.cls(d, 'chip ok', .8); s.pop(d, .8); s.cls(A.b, 'pbox ok', .9); s.txt(foot, '1 row changed', .9); s.w(1.3); });
    s.step('Amit saves with the same condition. But the version is 2 now. No row fits, nothing is changed.', 'AND Version', () => { s.cls(d, 'chip'); s.pkt([B.x, 196], [240, 88], '4', 'hot', .5, .1); s.cls(d, 'chip err', .7); s.shake(d, .7); s.txt(foot, '0 rows changed', .8); s.cls(B.b, 'pbox err', .9); s.w(1.3); });
    s.step('EF Core turns “0 rows” into an exception. The app loads the new value and asks Amit, or tries again.', 'DbUpdateConcurrencyException', () => { s.cls(d, 'chip'); s.pkt([200, 70], [B.x, 196], '4', 'ready', .5, .1); s.txt(B.v, 'version 2', .7); s.cls(B.b, 'pbox warn', .7); s.txt(f2, ''); s.txt(foot, 'nobody was blocked', .7); s.w(1.1); });
    s.step('Without the version, Amit’s 4 would overwrite Meera’s 4: two sold, one counted. That is a lost update.', '[Timestamp]', () => { s.txt(foot, 'this is optimistic locking'); s.pop(foot); s.w(.6); });
  }
};

SC.transaction = {
  h: 350, alt: 'Two changes in one transaction are undone together when something fails',
  build(s) {
    const T = s.box(70, 34, 260, 146, null, null, 'room'); s.t(200, 24, 'transaction', 'lb'); const a = s.box(86, 50, 228, 50, 'Order saved', 'waiting for commit', 'pbox'), b = s.box(86, 114, 228, 50, 'Stock minus 1', 'waiting for commit', 'pbox'); s.hide([a, a.t, a.s, b, b.t, b.s]); const D = s.box(30, 206, 340, 62, 'What others can see', null, 'donebox'), dv = s.t(200, 254, 'nothing new', 'nm sm'), foot = s.t(200, 304, '', 'big'), f2 = s.t(200, 332, '', 'lb'), all = [a, a.t, a.s, b, b.t, b.s];
    s.step('Creating an order takes two steps: save the order, and reduce the stock. Only one of them would be a wrong state.', 'BeginTransactionAsync', () => { s.pop(T); s.w(.6); });
    s.step('Inside a transaction, the first change is written, but not final. Others do not see it yet.', 'db.Orders.Add', () => { s.show([a, a.t, a.s]); s.pop(a, .2); s.w(.7); });
    s.step('Then the connection breaks before the second step. The database throws the first change away too.', '// no commit', () => { s.cls(T, 'room err'); s.shake(T, .1); s.txt(foot, 'rollback', .2); s.fade([a, a.t, a.s], 0, .4, .5); s.w(1.1); });
    s.step('The execution strategy tries again. It must repeat the complete block, so everything stands inside of it.', 'strategy.ExecuteAsync', () => { s.cls(T, 'room'); s.txt(foot, 'second try'); s.fade([a, a.t, a.s], 1, .3, .2); s.fade([b, b.t, b.s], 1, .3, .6); s.w(1.1); });
    s.step('`CommitAsync` makes both final in one moment. Now everybody sees them.', 'CommitAsync', () => { all.filter(o => o === a || o === b).forEach(o => s.cls(o, 'pbox ok')); s.txt(a.s, 'final'); s.txt(b.s, 'final'); s.flow([[200, 180], [200, 236]], 'commit', 'done', .5, .1); s.txt(dv, 'order and new stock', .6); s.cls(D, 'donebox ok', .6); s.txt(foot, 'both or none', .7); s.w(1.1); });
    s.step('Keep it short. While it is open, it holds locks and a connection. Never call another service or send a mail inside.', 'BeginTransactionAsync', () => { s.txt(foot, 'no HTTP calls in here'); s.txt(f2, 'one SaveChanges alone is already a transaction', .2); s.pop(foot); s.w(.6); });
  }
};

SC.paging = {
  h: 344, alt: 'OFFSET reads past all old rows, keyset jumps to the right place',
  build(s) {
    const N = 24, X = i => 16 + i * 16, row = y => Array.from({ length: N }, (_, i) => { const b = s.box(X(i) - 6, y, 12, 30, null, null, 'chip', { r: 3 }); return b; }); s.t(12, 28, 'Skip and Take', 'nm', 'start'); s.t(12, 158, 'Where Id > last', 'nm', 'start'); const a = row(42), b = row(172), r1 = s.t(388, 28, '', 'val', 'end'), r2 = s.t(388, 158, '', 'val', 'end'), m1 = s.tok('', 16, 92, 'block', 7), m2 = s.hide(s.tok('', 200, 232, 'run', 7)); s.t(200, 118, 'a million orders, sorted by Id', 'lb'); const foot = s.t(200, 284, '', 'big'), f2 = s.t(200, 312, '', 'lb');
    s.step('A user opens a page deep in a long list: 20 orders, after 900,000 others.', 'Skip(page * 20)', () => { s.w(.5); });
    s.step('`Skip` becomes OFFSET. The database cannot jump there. It walks over all 900,000 rows and throws them away.', 'Skip(page * 20)', () => { for (let i = 0; i < 21; i++) { s.cls(a[i], 'parkbox', i * .1); } s.mv(m1, X(20), 92, 2.1); [21, 22].forEach(i => s.cls(a[i], 'donebox ok', 2.2)); s.mv(m1, X(22), 92, .2, 2.15); s.txt(r1, '40 ms', 2.3); s.pop(r1, 2.3); s.w(2.5); });
    s.step('Keyset paging remembers the last ID that was shown, and asks for the ones after it.', 'o.Id > lastId', () => { s.show(m2); s.txt(f2, 'WHERE Id > 900000 ORDER BY Id LIMIT 20'); s.w(.7); });
    s.step('The index is a tree. Three or four steps lead to the right place, whether it is page 2 or page 45,000.', 'o.Id > lastId', () => { s.mv(m2, X(21), 212, .5); [21, 22].forEach(i => s.cls(b[i], 'donebox ok', .5)); s.txt(r2, '0.4 ms', .6); s.pop(r2, .6); s.w(1); });
    s.step('Measured on PostgreSQL 16 with a million rows: 40 ms against 0.4 ms. OFFSET also shows rows twice when new ones arrive.', 'Take(20)', () => { s.txt(foot, '100 times faster on deep pages'); s.txt(f2, 'but you can only go to the next page, not to page 500'); s.pop(foot); s.w(.6); });
  }
};

SC.bulk = {
  h: 360, alt: 'Loading and saving many rows compared with one statement',
  build(s) {
    const a = s.node(62, 76, 'server', 'app', null, 'pbox', 100, 84), d = s.node(338, 76, 'database', 'database', null, 'chip', 100, 84); s.wire('M112 60H288'); s.wire('M112 96H288'); const q = s.t(200, 28, '', 'mono'), c1 = s.t(62, 146, 'objects: 0', 'lb'), c2 = s.t(338, 146, 'statements: 0', 'lb'); s.box(6, 168, 388, 104, '10,000 old orders to archive', null, 'lane'); const g = Array.from({ length: 20 }, (_, i) => s.item('', 28 + (i % 10) * 38.4, 216 + Math.floor(i / 10) * 32, 'idle', 30)), foot = s.t(200, 304, '', 'big'), f2 = s.t(200, 334, '', 'lb');
    s.step('10,000 old orders get a flag. The obvious way: load them, change them, save them.', 'Archived = true', () => { s.pop(g); s.w(.6); });
    s.step('First, all rows travel to the app. Each becomes an object, with a snapshot.', 'ToListAsync', () => { s.txt(q, 'SELECT …'); [0, 1, 2, 3].forEach(i => s.flow([[288, 60], [112, 60]], 'rows', 'hot', .4, i * .3)); s.count(c1, 0, 10000, 1.4, .1, v => 'objects: ' + Math.round(v).toLocaleString('en')); s.w(1.7); });
    s.step('Then EF Core writes one UPDATE for each row. It packs them in groups of up to 42, which still makes 239 trips.', 'SaveChangesAsync', () => { s.txt(q, 'UPDATE … × 10,000'); [0, 1, 2, 3, 4].forEach(i => s.flow([[112, 96], [288, 96]], '42', 'hot', .4, i * .28)); s.count(c2, 0, 10000, 1.6, .1, v => 'statements: ' + Math.round(v).toLocaleString('en')); g.forEach((o, i) => s.cls(o, 'done', .2 + i * .07)); s.txt(foot, '10,000 / 42 = 239 trips', 1.5); s.w(1.9); });
    s.step('`ExecuteUpdateAsync` sends one statement. Nothing is loaded. The database does it where the data lies.', 'ExecuteUpdateAsync', () => { g.forEach(o => s.cls(o, 'idle', 0)); s.txt(foot, ''); s.txt(c1, 'objects: 0'); s.txt(c2, 'statements: 0'); s.txt(q, 'UPDATE … WHERE Total < 10', .2); s.flow([[112, 96], [288, 96]], '1', 'val', .5, .3); g.forEach(o => s.cls(o, 'done', .9)); s.txt(c2, 'statements: 1', .9); s.txt(foot, '1 trip', 1); s.pop(foot, 1); s.w(1.3); });
    s.step('For many new rows there is `SqlBulkCopy`, or `COPY` in PostgreSQL. They stream rows without single INSERTs.', 'new SqlBulkCopy', () => { s.txt(q, 'bulk insert'); [0, 1, 2, 3, 4, 5, 6].forEach(i => s.flow([[112, 96], [288, 96]], '', 'val', .5, i * .1)); s.txt(foot, 'they skip the change tracker', .4); s.txt(f2, 'objects that are already loaded do not notice the change', .4); s.w(1.3); });
  }
};

SC.strings = {
  h: 348, alt: 'Each plus on a string copies everything, a builder writes into one buffer',
  build(s) {
    s.t(12, 26, 'csv += "tea;"', 'nm', 'start'); const r1 = s.t(388, 26, '', 'val', 'end'), U = 52, b = [1, 2, 3, 4, 5].map((n, i) => { const o = s.bar(16, 38 + i * 24, 0, 18, 'block'); return o; }), nt = [1, 2, 3, 4, 5].map((n, i) => s.t(24 + n * U, 52 + i * 24, '', 'lb', 'start')); s.t(12, 190, 'StringBuilder', 'nm', 'start'); const r2 = s.t(388, 190, '', 'val', 'end'); s.box(14, 202, 372, 42, null, null, 'chan'); const c = [0, 1, 2, 3, 4, 5].map(i => s.hide(s.item('tea;', 48 + i * 61, 223, 'done', 54))), foot = s.t(200, 288, '', 'big'), f2 = s.t(200, 318, '', 'lb');
    s.step('A string in .NET never changes. `+=` cannot add to it. It creates a new string and copies the old text into it.', 'csv += "tea;"', () => { s.wd(b[0], U, .3); s.wd(b[1], 2 * U, .5, .5); s.cls(b[0], 'idle', .9); s.txt(nt[0], 'garbage', .9); s.w(1.3); });
    s.step('The third time it copies three pieces, then four, then five. All older versions are garbage at once.', 'csv += "tea;"', () => { [2, 3, 4].forEach((i, k) => { s.wd(b[i], (i + 1) * U, .4, k * .5); s.cls(b[i - 1], 'idle', k * .5 + .4); s.txt(nt[i - 1], 'garbage', k * .5 + .4); }); s.w(1.7); });
    s.step('For 1,000 pieces, 4 MB were allocated, to build a text of 4,000 letters.', 'Bytes(Plus)', () => { s.txt(r1, '4,027,968 B'); s.pop(r1); s.txt(foot, 'the work grows with the square', .2); s.w(.7); });
    s.step('A `StringBuilder` has a buffer with free space. It writes the next piece behind the last one, without copying.', 'sb.Append', () => { c.forEach((o, i) => s.show(o, i * .15)); s.txt(foot, ''); s.w(1.2); });
    s.step('The same text needs 17 KB, about 240 times less. For two or three pieces, `$"{a} {b}"` is fine. It matters in loops.', 'Bytes(Builder)', () => { s.txt(r2, '16,864 B'); s.pop(r2); s.txt(foot, '4 MB against 17 KB', .2); s.txt(f2, 'or string.Join(";", parts)', .4); s.w(.8); });
  }
};

SC.span = {
  h: 346, alt: 'Split creates new strings, a span is only a window on the old one',
  build(s) {
    const L = '2026-12-30;ORD-1042;250', x = i => 16 + i * 16.7; s.t(200, 22, 'one line of a file', 'lb'); const ch = [...L].map((c, i) => { const b = s.box(x(i) - 7.6, 34, 15.2, 30, null, null, c === ';' ? 'chan' : 'chip', { r: 3 }); s.t(x(i), 54, c, 'mono'); return b; }); s.box(6, 100, 388, 96, 'Heap', null, 'lane'); const h = [['string[]', 54, 64], ['2026-12-30', 154, 92], ['ORD-1042', 260, 82], ['250', 344, 46]].map(([t, X, w]) => s.hide(s.item(t, X, 154, 'hot', w))), win = s.hide(s.over(s.wire(`M${x(20) - 9} 30H${x(22) + 9}V68H${x(20) - 9}Z`, 'on'))), foot = s.t(200, 236, '', 'big'), a = s.t(110, 284, '–', 'huge'), b = s.t(290, 284, '–', 'huge'); s.t(110, 308, 'Split, bytes per line', 'lb'); s.t(290, 308, 'Span, bytes per line', 'lb');
    s.step('A file has a million lines like this one. From each, you need only the last number.', 'var line', () => { s.pop(ch.slice(20)); s.w(.6); });
    s.step('`Split` cuts it into pieces. For each piece it creates a new string, and an array to hold them.', 'line.Split', () => { h.forEach((o, i) => s.show(o, i * .2)); s.w(1.1); });
    s.step('Two of the three strings are never used. All of it is garbage after a moment: 168 bytes for each line.', 'int.Parse(parts[2])', () => { h.slice(0, 3).forEach(o => s.cls(o, 'idle', .1)); s.txt(a, '168', .3); s.pop(a, .3); s.txt(foot, 'a million lines: 168 MB', .3); s.w(.8); });
    s.step('A span copies nothing. It is a window: a start and a length, laid over the existing text.', 'ReadOnlySpan<char>', () => { s.fade(h, 0, .2); s.txt(foot, 'start 20, length 3', .3); s.show(win, .3); s.w(.8); });
    s.step('`int.Parse` can read directly from the window. Nothing is allocated, so the garbage collector has nothing to do.', 's[(last + 1)..]', () => { ch.slice(20).forEach(o => s.cls(o, 'chip on')); s.txt(b, '0', .3); s.pop(b, .3); s.txt(foot, 'no garbage at all', .3); s.w(.8); });
    s.step('A span lives only on the stack. So it cannot be stored in a class or used across an `await`. For that there is `Memory<T>`.', 'ReadOnlySpan<char>', () => { s.txt(foot, 'use it in hot loops, not everywhere'); s.pop(foot); s.w(.6); });
  }
};

SC.stampede = {
  h: 356, alt: 'Many requests miss the cache at once and all ask the database',
  params: [{ k: 'm', label: 'Cache', opts: ['naive', 'one loads'], def: 'naive' }],
  build(s) {
    const bad = s.p.m === 'naive', N = 6, X = i => 40 + i * 64; const r = Array.from({ length: N }, (_, i) => s.tok(i + 1, X(i), 30, 'ready', 14)), C = s.box(100, 84, 200, 62, 'Cache', null, 'chan'), cv = s.t(200, 130, 'menu: expired', 'nm sm'), D = s.box(100, 212, 200, 64, 'Database', null, 'chip'), q = s.t(200, 262, '0 queries', 'val'), foot = s.t(200, 316, '', 'big'), f2 = s.t(200, 342, '', 'lb');
    s.step('The menu is in the cache for five minutes. Now it has expired, at the busiest moment of the day.', 'everybody who misses', () => { s.cls(C, 'chan warn', .1); s.pop(cv, .1); s.w(.6); });
    s.step('Six requests come at the same time. All of them find nothing in the cache.', 'TryGetValue', () => { r.forEach((o, i) => { s.mv(o, 75 + i * 50, 66, .35, i * .05); s.cls(o, 'block', .4 + i * .05); }); s.w(.9); });
    if (bad) s.step('Each one does the right thing by itself: ask the database. So the same slow query runs six times.', 'await Load()', () => { r.forEach((o, i) => { s.mv(o, 75 + i * 50, 186, .4, i * .1); s.txt(q, `${i + 1} quer${i ? 'ies' : 'y'}`, .4 + i * .1); }); s.cls(D, 'chip err', .9); s.shake(D, 1); s.w(1.5); });
    else s.step('The first one starts the query. The others find its task and wait for the same result.', 'once.GetOrAdd', () => { s.cls(r[0], 'run'); s.mv(r[0], 200, 186, .5); s.txt(q, '1 query', .5); s.cls(D, 'chip on', .5); s.txt(foot, 'five wait for number one', .5); s.w(1.1); });
    s.step(bad ? 'With 50 requests, 50 queries were counted. If the database gets slow from this, even more requests pile up: a stampede.' : 'One answer serves all. With 50 requests, one query was counted.', bad ? 'naive:' : 'shared:', () => { s.txt(cv, 'menu: fresh', .5); s.cls(C, 'chan ok', .5); s.cls(D, 'chip', .5); r.forEach((o, i) => { s.mv(o, X(i), 30, .4, .6); s.cls(o, 'done', .7); }); s.txt(foot, bad ? 'in a test: 50 requests, 50 queries' : 'in a test: 50 requests, 1 query'); s.w(1.2); });
    s.step(bad ? 'Choose “one loads” to see the fix.' : 'You do not have to write this. `HybridCache` does it, with a fast cache in memory and a shared one such as Redis behind it.', null, () => { s.pop(foot); s.txt(f2, bad ? '' : 'one loader for each server, not for all servers together'); s.w(.6); });
  }
};

SC.httpclient = {
  h: 356, alt: 'New clients leave closed connections behind, a factory reuses them',
  build(s) {
    s.node(48, 60, 'server', 'your app', null, 'pbox', 80, 70); s.node(352, 60, 'cloud', 'other API', null, 'chip', 80, 70); s.box(100, 14, 200, 92, 'Connections', null, 'lane'); const p = s.box(6, 128, 388, 96, 'Ports of your server', null, 'parkbox'), X = i => 32 + (i % 10) * 37.3, Y = i => 176 + Math.floor(i / 10) * 30, k = Array.from({ length: 20 }, (_, i) => s.hide(s.item('', X(i), Y(i), 'hot', 30))), w = [0, 1, 2].map(i => s.hide(s.over(s.wire(`M90 ${50 + i * 18}H310`, 'on')))), n = s.t(384, 148, '', 'val', 'end'), foot = s.t(200, 268, '', 'big'), f2 = s.t(200, 298, '', 'lb');
    s.step('Your API calls another API. The simple code creates a `new HttpClient()` for each request.', 'Wrong: new HttpClient()', () => { s.show(w[0], .1); s.flow([[90, 50], [310, 50]], 'GET', 'val', .5, .2); s.w(.9); });
    s.step('The client is thrown away after one call. But the system keeps the closed connection for some time, often 1 to 4 minutes.', 'Wrong: new HttpClient()', () => { s.fade(w[0], 0, .2); s.show(k[0], .2); s.txt(n, '1 in TIME_WAIT', .3); s.pop(k[0], .4); s.w(.9); });
    s.step('With 200 calls a second, thousands of dead connections pile up. At some point there is no free port left.', 'Wrong: new HttpClient()', () => { k.slice(1).forEach((o, i) => s.show(o, i * .06, .1)); s.count(n, 1, 12000, 1.3, 0, v => Math.round(v).toLocaleString('en') + ' waiting'); s.cls(p, 'parkbox err', 1.3); s.shake(p, 1.4); s.txt(foot, 'socket exhaustion', 1.4); s.w(1.9); });
    s.step('The factory keeps the part that owns the connections, the handler, and lends it to many short-lived clients.', 'AddHttpClient<Weather>', () => { k.forEach((o, i) => s.fade(o, 0, .1, i * .02)); s.cls(p, 'parkbox', .3); s.txt(n, '3 in use', .5); s.txt(foot, 'open connections are used again', .5); s.show(w, .4); [0, 1, 2, 0, 1].forEach((i, j) => s.flow([[90, 50 + i * 18], [310, 50 + i * 18]], 'GET', 'val', .35, .6 + j * .25)); s.w(2.1); });
    s.step('One static client for ever has another problem: it never notices when the address of the server changes in DNS.', 'class Weather(HttpClient http)', () => { s.txt(foot, 'handlers are renewed every 2 minutes'); s.txt(f2, 'so new addresses are found, and ports are saved', .2); s.pop(foot); s.w(.7); });
  }
};

SC.breaker = {
  h: 362, alt: 'A circuit breaker between closed, open and half-open',
  build(s) {
    const S = [['Closed', 'calls go through', 72, 60, 'donebox'], ['Open', 'fails at once', 328, 60, 'pbox'], ['Half-open', 'one test call', 200, 176, 'pbox']].map(([t, u, x, y, c]) => { const b = s.box(x - 62, y - 32, 124, 64, t, u, c, { c: 1 }); b.k = c; return b; }); s.wire('M134 48H262', 'ar'); s.t(198, 38, 'too many errors', 'lb'); s.wire('M328 92C328 140 300 176 266 176', 'ar'); s.t(352, 150, 'after 5 s', 'lb'); s.wire('M138 176C100 176 72 140 72 96', 'ar'); s.t(52, 150, 'it works', 'lb'); s.wire('M236 144L276 96', 'ar dash');
    s.box(6, 228, 388, 66, 'Calls to the payment service', null, 'lane'); const c = Array.from({ length: 10 }, (_, i) => s.hide(s.item('', 32 + i * 37.3, 274, 'done', 30))), foot = s.t(200, 330, '', 'big'), st = (i, cls, at = 0) => S.forEach((b, j) => s.cls(b, j === i ? cls : 'pbox', at));
    s.step('Normally the breaker is closed, like a switch that lets the current flow. Calls go through and are counted.', 'AddStandardResilienceHandler', () => { st(0, 'donebox ok'); [0, 1, 2].forEach(i => s.show(c[i], i * .25)); s.w(1); });
    s.step('The payment service gets into trouble. A retry helps with a single error, not when nearly every call fails.', '3 retries', () => { [3, 4, 5].forEach((i, k) => { s.show(c[i], k * .3); s.cls(c[i], 'err', k * .3); }); s.cls(S[0], 'donebox warn', .5); s.w(1.1); });
    s.step('The breaker opens. For some seconds no call goes out. Each one fails at once instead of after ten seconds.', 'circuit breaker', () => { st(1, 'pbox err'); s.pop(S[1], .1); [6, 7].forEach((i, k) => { s.show(c[i], .3 + k * .25); s.cls(c[i], 'idle', .3 + k * .25); }); s.txt(foot, 'your threads stay free, they get a rest', .4); s.w(1.1); });
    s.step('Then it lets one call through as a test.', 'BreakDuration', () => { st(2, 'pbox on'); s.pop(S[2], .1); s.show(c[8], .3); s.cls(c[8], 'hot', .3); s.txt(foot, ''); s.w(.8); });
    s.step('It works, so the breaker closes, and everything goes on. If it had failed, it would open again.', 'circuit breaker', () => { s.cls(c[8], 'done'); st(0, 'donebox ok', .3); s.pop(S[0], .4); s.show(c[9], .6); s.txt(foot, 'a retry plus a breaker, not only retries', .6); s.w(1); });
    s.step('Repeat only what is safe. A POST for a payment may have worked although the answer got lost. Repeating it pays twice.', 'DisableForUnsafeHttpMethods', () => { s.txt(foot, 'POST: only with an idempotency key'); s.pop(foot); s.w(.6); });
  }
};

SC.leak = {
  h: 350, alt: 'A static event keeps closed pages alive in memory',
  build(s) {
    const R = s.box(8, 40, 120, 170, 'Shop', null, 'mbox'); s.t(68, 82, 'static,', 'lb'); s.t(68, 98, 'lives for ever', 'lb'); s.t(68, 130, 'PriceChanged', 'mono'); const n = s.t(68, 180, '0', 'huge'); s.t(68, 200, 'listeners', 'lb'); s.box(190, 8, 202, 236, 'Heap', null, 'lane'); const y = i => 60 + i * 54, P = [0, 1, 2].map(i => { const b = s.box(208, y(i) - 22, 166, 44, 'Page ' + (i + 1), null, 'pbox'), t = s.t(362, y(i) + 5, '1 MB', 'val', 'end'), w = s.over(s.wire(`M128 126C160 126 170 ${y(i)} 204 ${y(i)}`, 'ar on')); s.hide([b, b.t, t, w]); return { b, t, w }; }), foot = s.t(200, 284, '', 'big'), f2 = s.t(200, 314, '', 'lb'), sh = (o, at) => s.show([o.b, o.b.t, o.t, o.w], at);
    s.step('A page opens and subscribes to an event. The event now holds a reference to the page, so that it can call it.', 'PriceChanged += page.Refresh', () => { sh(P[0], .1); s.txt(n, '1', .3); s.pop(P[0].b, .5); s.w(1); });
    s.step('The page is closed. No variable points to it any more. You would expect the garbage collector to remove it.', 'GC.Collect', () => { s.cls(P[0].b, 'pbox warn'); s.txt(foot, 'closed, but …', .2); s.w(.7); });
    s.step('But the event still points to it, and the event is static. For the collector, the page is in use.', 'leaked.IsAlive', () => { s.cls(P[0].w, 'bad'); s.pop(R, .1); s.cls(P[0].b, 'pbox err', .2); s.txt(foot, 'alive: True', .2); s.w(.8); });
    s.step('Each visit adds another one. Memory grows slowly, and after two days the app is restarted. This is a leak in .NET.', 'new byte[1_000_000]', () => { [1, 2].forEach((i, k) => { sh(P[i], k * .4); s.cls(P[i].b, 'pbox err', .3 + k * .4); s.cls(P[i].w, 'bad', .3 + k * .4); s.txt(n, i + 1, .2 + k * .4); }); s.txt(foot, 'garbage collection cannot help here', .9); s.w(1.3); });
    s.step('Unsubscribe when you are done. The arrow is gone, and the next collection takes the page.', 'PriceChanged -=', () => { P.forEach((o, i) => { s.fade(o.w, 0, .2, i * .2); s.txt(n, 2 - i, i * .2 + .1); s.fade([o.b, o.b.t, o.t], 0, .3, .8 + i * .1); }); s.txt(foot, 'alive: False', 1); s.w(1.5); });
    s.step('The other usual suspects: a static list or cache without a limit, timers that are not disposed, and captive services.', 'static event', () => { s.txt(foot, 'ask: who still points to it?'); s.txt(f2, 'dotnet-gcdump and dotnet-dump show the answer', .2); s.pop(foot); s.w(.6); });
  }
};
