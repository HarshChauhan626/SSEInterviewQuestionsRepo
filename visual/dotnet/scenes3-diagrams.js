/* Still diagrams for the .NET guide */
const FOOT = (s, y, t) => s.t(200, y, t, 'nm sm');
/* two columns: bad and good */
const TWO = (s, h, a, b, ca = 'err', cb = 'ok') => { [[a, 8, ca], [b, 206, cb]].forEach(([[t, rows], x, c]) => { s.box(x, 8, 186, h, null, null, 'pbox ' + c); s.t(x + 93, 32, t, 'nm'); rows.forEach((r, i) => s.t(x + 93, 60 + i * 22, r, i === rows.length - 1 ? 'nm sm' : 'lb')); }); };

DG.bigpicture = { h: 440, alt: 'A request travels through ASP.NET Core, your code, EF Core and the pool to the database, on top of the runtime',
  draw(s) {
    s.node(48, 54, 'smartphone', 'request', null, 'chip', 76, 66); const B = [['Part 4', 'ASP.NET Core', 'middleware, services', 'mbox', 150], ['Part 3', 'your C#', 'LINQ, collections', 'pbox on', 250], ['Part 5', 'getting data', 'EF Core, Dapper', 'chan', 350]];
    B.forEach(([p, t, u, c, x], i) => { s.box(104, 14 + i * 84, 196, 68, t, u, c); s.t(290, 34 + i * 84, p, 'lb', 'end'); if (i) s.wire(`M202 ${82 + (i - 1) * 84}V${98 + (i - 1) * 84}`, 'ar'); }); s.wire('M86 54H100', 'ar'); s.node(350, 216, 'database', 'SQL', null, 'chip', 76, 66); s.wire('M300 216H308', 'ar');
    s.box(8, 276, 384, 66, 'The runtime', 'memory, garbage collector, JIT compiler', 'pbox'); s.t(384, 296, 'Part 1', 'lb', 'end'); s.box(8, 350, 188, 54, 'Threads', 'async, await', 'pbox'); s.t(188, 370, 'Part 2', 'lb', 'end'); s.box(204, 350, 188, 54, 'Performance', 'what makes it slow', 'parkbox'); s.t(384, 370, 'Part 6', 'lb', 'end'); FOOT(s, 430, 'one request, and everything it touches');
  } };

DG.jit = { h: 210, alt: 'Three ways to machine code: normal, ReadyToRun and Native AOT',
  draw(s) {
    [['Normal', 'compiled while running', 'slow start, very fast later', 'pbox on'], ['ReadyToRun', 'partly compiled before', 'quicker start, larger files', 'pbox'], ['Native AOT', 'all compiled before', 'starts at once, no reflection tricks', 'pbox']].forEach(([a, b, c, k], i) => { s.box(8, 8 + i * 56, 384, 48, null, null, k); s.t(20, 37 + i * 56, a, 'nm', 'start'); s.t(128, 28 + i * 56, b, 'lb', 'start'); s.t(128, 46 + i * 56, c, 'lb', 'start'); }); FOOT(s, 196, 'a web server that runs for days is fine with the first');
  } };

DG.memory = { h: 250, alt: 'When to use a struct, a class or a record',
  draw(s) {
    [['struct', 'a small value', 'point, money, date', 'copied', 'done'], ['class', 'a thing with a life', 'order, service', 'shared', 'vio'], ['record', 'data to compare', 'message, key, DTO', 'shared, equal by value', 'run']].forEach(([a, b, c, d, k], i) => { const y = 8 + i * 72; s.box(8, y, 384, 62, null, null, 'pbox'); s.item(a, 50, y + 31, k, 66); s.t(96, y + 26, b, 'nm sm', 'start'); s.t(96, y + 46, c, 'lb', 'start'); s.t(384, y + 36, d, 'lb', 'end'); }); FOOT(s, 240, 'a small struct of up to about 16 bytes is cheap to copy');
  } };

DG.boxing = { h: 226, alt: 'A number of 4 bytes grows to a boxed object of 24 bytes',
  draw(s) {
    s.t(12, 26, 'an int', 'nm', 'start'); s.box(12, 38, 60, 40, '4', null, 'donebox', { c: 1 }); s.t(84, 63, '4 bytes', 'lb', 'start'); s.t(12, 112, 'the same int in a box', 'nm', 'start'); [['header', 8, 'parkbox'], ['type', 8, 'parkbox'], ['value', 4, 'donebox'], ['', 4, 'chip']].forEach(([t, n, c], i) => s.box([12, 122, 232, 292][i], 124, [108, 108, 58, 58][i], 40, t, null, c, { c: 1, r: 4 })); s.t(360, 149, '24', 'val', 'start'); s.t(12, 184, 'plus 8 bytes for the address in the list: 32', 'lb', 'start'); FOOT(s, 214, 'the packing is larger than the content');
  } };

DG.gc = { h: 244, alt: 'Fridge, cupboard and cellar as generations with different cleaning intervals',
  draw(s) {
    [['0', 'very often', 'under 1 ms', 'chan', 130], ['1', 'sometimes', 'a buffer in between', 'mbox', 130], ['2', 'rarely', 'can take long', 'donebox', 130]].forEach(([g, a, b, c], i) => { const x = 8 + i * 131; s.box(x, 8, 122, 104, 'Gen ' + g, null, c); s.t(x + 61, 66, a, 'nm sm'); s.t(x + 61, 90, b, 'lb'); if (i) s.arrow(`M${x - 9} 60H${x - 1}`, 'ar'); }); s.box(8, 128, 384, 72, null, null, 'pbox warn'); s.t(200, 156, 'Bad: objects that live a bit too long', 'nm sm'); s.t(200, 180, 'they reach generation 2 and die there', 'lb'); FOOT(s, 230, 'die young or live for ever, both are cheap');
  } };

DG.await = { h: 250, alt: 'A cook who starts the oven and does other work until it rings',
  draw(s) {
    s.node(60, 60, 'user', 'thread', 'the cook', 'pbox on', 96, 84); s.node(200, 60, 'timer', 'query', 'the oven', 'parkbox', 96, 84); s.node(340, 60, 'bell', 'finished', 'it rings', 'donebox', 96, 84); s.arrow('M108 60H150', 'ar'); s.arrow('M248 60H290', 'ar'); s.arrow('M60 104V146', 'ar on'); s.box(8, 150, 250, 48, 'cuts vegetables for other tables', null, 'pbox', { c: 1 }); s.arrow('M340 104V174H262', 'ar on'); s.t(300, 164, 'any cook', 'lb'); FOOT(s, 232, 'await means: do not stand in front of the oven');
  } };

DG.deadlock = { h: 250, alt: 'Which kinds of apps can deadlock with .Result',
  draw(s) {
    [['WPF, WinForms, MAUI', 'deadlock', 'pbox err'], ['old ASP.NET (4.x)', 'deadlock', 'pbox err'], ['ASP.NET Core', 'blocks a thread', 'pbox warn'], ['console app', 'blocks a thread', 'pbox warn']].forEach(([a, b, c], i) => { s.box(8, 34 + i * 46, 384, 38, null, null, c); s.t(22, 58 + i * 46, a, 'nm sm', 'start'); s.t(378, 58 + i * 46, b, 'lb', 'end'); }); s.t(22, 22, 'app', 'lb', 'start'); s.t(378, 22, 'what .Result does', 'lb', 'end'); FOOT(s, 240, 'it is wrong in all four');
  } };

DG.whenall = { h: 214, alt: 'Which calls may run together',
  draw(s) { TWO(s, 160, ['Not together', ['the second needs', 'the first', 'or: one DbContext', 'for both', 'one by one']], ['Together', ['three services,', 'no one needs', 'the others', '', 'Task.WhenAll']], 'warn'); FOOT(s, 200, 'does B need the answer of A?'); } };

DG.cancel = { h: 236, alt: 'One token is passed from the request down to the database',
  draw(s) {
    ['browser closes', 'ASP.NET Core', 'your service', 'EF Core', 'SQL Server'].forEach((t, i) => { s.box(60, 8 + i * 40, 200, 32, t, null, ['parkbox', 'mbox', 'pbox', 'chan', 'chip'][i], { c: 1, r: 8 }); if (i) s.arrow(`M282 ${24 + (i - 1) * 40}V${20 + i * 40}`, 'ar warn'); }); s.t(296, 64, 'ct', 'mono', 'start'); s.t(296, 104, 'ct', 'mono', 'start'); s.t(296, 144, 'ct', 'mono', 'start'); FOOT(s, 226, 'one missing ct, and the chain is broken there');
  } };

DG.channel = { h: 220, alt: 'A channel in memory compared with a message broker',
  draw(s) { TWO(s, 164, ['Never lose it?', ['Kafka, RabbitMQ,', 'Azure Service Bus', 'survives a crash', 'other servers can help', 'message broker']], ['Good enough?', ['inside of one app', 'very fast', 'gone after a restart', 'nothing to install', 'Channel<T>']], 'on', 'on'); FOOT(s, 206, 'both are queues, for different promises'); } };

DG.race = { h: 250, alt: 'Which tool protects shared data',
  draw(s) {
    [['one number', 'Interlocked'], ['some lines of code', 'lock'], ['lines with an await', 'SemaphoreSlim'], ['a dictionary', 'ConcurrentDictionary'], ['nothing shared', 'no tool needed']].forEach(([a, b], i) => { const y = 24 + i * 42; s.box(8, y - 16, 170, 34, a, null, 'pbox', { c: 1, r: 8 }); s.arrow(`M180 ${y}H212`, 'ar'); s.box(216, y - 16, 176, 34, b, null, i === 4 ? 'donebox' : 'mbox', { c: 1, r: 8 }); }); FOOT(s, 238, 'the last line is the best one');
  } };

DG.deferred = { h: 224, alt: 'LINQ methods that only plan and methods that run',
  draw(s) { [['Only plan', ['Where', 'Select', 'OrderBy', 'Take, Skip'], 8, 'chan'], ['Run now', ['ToList', 'Count, Any', 'First, Single', 'foreach'], 206, 'donebox']].forEach(([t, r, x, c]) => { s.box(x, 8, 186, 160, null, null, c); s.t(x + 93, 34, t, 'nm'); r.forEach((q, i) => s.t(x + 93, 66 + i * 26, q, 'mono')); }); FOOT(s, 206, 'a recipe on the left, a meal on the right'); } };

DG.iqueryable = { h: 236, alt: 'Where the line between database and app is',
  draw(s) {
    s.wire('M200 14V186', 'dash'); s.t(100, 24, 'in the database', 'nm sm'); s.t(300, 24, 'in your app', 'nm sm'); [['Where', 100, 'chan'], ['OrderBy', 100, 'chan'], ['Take', 100, 'chan']].forEach(([t, x, c], i) => s.box(x - 70, 40 + i * 48, 140, 38, t, null, c, { c: 1, r: 8 })); s.box(230, 88, 140, 38, 'ToListAsync', null, 'pbox on', { c: 1, r: 8 }); s.box(230, 136, 140, 38, 'own methods', null, 'pbox', { c: 1, r: 8 }); s.arrow('M172 154C196 154 204 107 226 107', 'ar on'); FOOT(s, 218, 'ToListAsync is the border: filter before it');
  } };

DG.dictionary = { h: 240, alt: 'Which collection for which job',
  draw(s) {
    [['by position', 'List', 'done'], ['by key', 'Dictionary', 'run'], ['is it in there?', 'HashSet', 'run'], ['sorted by key', 'SortedDictionary', 'ready'], ['many threads', 'ConcurrentDictionary', 'vio']].forEach(([a, b, c], i) => { const y = 24 + i * 40; s.t(150, y + 5, a, 'nm sm', 'end'); s.arrow(`M160 ${y}H190`, 'ar'); s.item(b, 292, y, c, 190); }); FOOT(s, 228, 'searching a List with 10,000 entries in a loop is slow');
  } };

DG.pipeline = { h: 262, alt: 'The usual order of middleware from outside to inside',
  draw(s) {
    [['errors', 'catches everything below'], ['HTTPS, static files', 'may answer at once'], ['routing', 'which endpoint is it?'], ['authentication', 'who are you?'], ['authorization', 'may you do this?'], ['endpoint', 'your code']].forEach(([a, b], i) => { s.box(8 + i * 12, 8 + i * 37, 384 - i * 24, 32, null, null, i === 5 ? 'donebox' : 'mbox', { r: 8 }); s.t(22 + i * 12, 29 + i * 37, a, 'nm sm', 'start'); s.t(380 - i * 12, 29 + i * 37, b, 'lb', 'end'); }); FOOT(s, 252, 'first who you are, then what you may do');
  } };

DG.lifetimes = { h: 236, alt: 'A hotel: the building, the room for one stay, and the paper cup',
  draw(s) {
    [['building', 'Singleton', 'the hotel itself', 'config, cache', 'run'], ['key-round', 'Scoped', 'your room key', 'DbContext', 'ready'], ['coins', 'Transient', 'a paper cup', 'small helpers', 'vio']].forEach(([ic, a, b, c, k], i) => { const x = 8 + i * 131; s.box(x, 8, 122, 172, null, null, 'pbox'); s.icon(x + 61, 38, ic, 28); s.t(x + 61, 78, a, 'nm'); s.t(x + 61, 104, b, 'lb'); s.item(c, x + 61, 146, k, 108); }); FOOT(s, 220, 'one for all, one for your stay, one for each use');
  } };

DG.captive = { h: 210, alt: 'Who may use whom: long-lived services must not hold short-lived ones',
  draw(s) {
    const T = ['Singleton', 'Scoped', 'Transient']; s.t(12, 24, 'may it hold …', 'lb', 'start'); T.forEach((t, i) => { s.t(178 + i * 84, 24, t, 'lb'); s.t(12, 62 + i * 42, t, 'nm sm', 'start'); }); [['yes', 'no', 'careful'], ['yes', 'yes', 'yes'], ['yes', 'yes', 'yes']].forEach((r, j) => r.forEach((v, i) => s.item(v, 178 + i * 84, 57 + j * 42, v === 'no' ? 'err' : v === 'yes' ? 'done' : 'hot', 70))); FOOT(s, 198, 'never hold something that should die before you');
  } };

DG.jwt = { h: 230, alt: 'A session is looked up, a token is checked',
  draw(s) {
    [['Session', 'a cloakroom ticket', 'server looks it up', 'can end at any time', 8, 'chan'], ['JWT', 'a stamped pass', 'server checks the stamp', 'valid until it expires', 206, 'pbox on']].forEach(([t, a, b, c, x, k]) => { s.box(x, 8, 186, 168, null, null, k); s.t(x + 93, 34, t, 'nm'); s.icon(x + 93, 68, t === 'JWT' ? 'shield-check' : 'key-round', 30); s.t(x + 93, 108, a, 'nm sm'); s.t(x + 93, 132, b, 'lb'); s.t(x + 93, 156, c, 'lb'); }); FOOT(s, 212, 'a token saves the lookup, and loses the off switch');
  } };

DG.reader = { h: 264, alt: 'Layers of data access: your code, EF Core or Dapper, ADO.NET, provider, database',
  draw(s) {
    s.box(8, 8, 384, 40, 'your code', null, 'pbox on', { c: 1 }); s.box(8, 58, 188, 44, 'EF Core', null, 'chan', { c: 1 }); s.box(204, 58, 188, 44, 'Dapper', null, 'chan', { c: 1 }); s.box(8, 112, 384, 44, 'ADO.NET: connection, command, reader', null, 'mbox', { c: 1 }); [['SqlClient', 'SQL Server'], ['Npgsql', 'PostgreSQL'], ['MySqlConnector', 'MySQL']].forEach(([a, b], i) => s.box([8, 124, 240][i], 166, [110, 110, 152][i], 58, a, b, 'chip', { c: 1 })); FOOT(s, 252, 'whatever you use on top, ADO.NET is below');
  } };

DG.pool = { h: 232, alt: 'Enough connections: 20 are plenty for many requests with short queries',
  draw(s) {
    s.t(200, 26, 'how many connections do you really use?', 'nm sm'); [['requests a second', '1,000', 'pbox'], ['seconds each one is held', '0.005', 'pbox'], ['connections in use', '5', 'donebox']].forEach(([a, b, c], i) => { const x = 8 + i * 134; s.box(x, 48, 116, 76, null, null, c); s.t(x + 58, 88, b, 'val'); if (i) s.t(x - 9, 92, i === 1 ? '×' : '=', 'nm'); a.length > 18 ? (s.t(x + 58, 146, 'seconds each', 'lb'), s.t(x + 58, 164, 'one is held', 'lb')) : (s.t(x + 58, 146, a.split(' ')[0], 'lb'), s.t(x + 58, 164, a.split(' ').slice(1).join(' '), 'lb')); }); FOOT(s, 212, 'hold it for 0.5 s, and you need 500');
  } };

DG.params = { h: 226, alt: 'A letter with a gap for the name, and a letter that somebody else may finish',
  draw(s) {
    s.box(8, 8, 186, 160, null, null, 'pbox err'); s.t(101, 34, 'Glued', 'nm'); s.icon(101, 70, 'file-text', 32); s.t(101, 112, 'the visitor writes', 'lb'); s.t(101, 130, 'into your order', 'lb'); s.t(101, 156, 'text is a command', 'nm sm'); s.box(206, 8, 186, 160, null, null, 'pbox ok'); s.t(299, 34, 'Parameter', 'nm'); s.icon(299, 70, 'mail', 32); s.t(299, 112, 'the visitor gives', 'lb'); s.t(299, 130, 'a sealed envelope', 'lb'); s.t(299, 156, 'text stays text', 'nm sm'); FOOT(s, 210, 'escaping quotes by hand is not enough');
  } };

DG.mapping = { h: 246, alt: 'Choosing between EF Core, Dapper and ADO.NET',
  draw(s) {
    [['save orders, forms, normal lists', 'EF Core', 'run'], ['a report with five JOINs', 'Dapper', 'ready'], ['the one query that must be fastest', 'Dapper', 'ready'], ['read a million rows as a stream', 'ADO.NET', 'vio'], ['load a million rows', 'bulk copy', 'vio']].forEach(([a, b, c], i) => { const y = 26 + i * 40; s.t(12, y + 5, a, 'nm sm', 'start'); s.item(b, 342, y, c, 92); }); FOOT(s, 236, 'start with EF Core, change what you have measured');
  } };

DG.tracking = { h: 220, alt: 'The states of an entity and the SQL they lead to',
  draw(s) { [['Added', 'INSERT', 'pbox on'], ['Modified', 'UPDATE', 'pbox warn'], ['Deleted', 'DELETE', 'pbox err'], ['Unchanged', 'nothing', 'pbox']].forEach(([a, b, c], i) => { const y = 26 + i * 42; s.box(20, y - 17, 140, 34, a, null, c, { c: 1, r: 17 }); s.arrow(`M164 ${y}H226`, 'ar'); s.box(232, y - 17, 148, 34, b, null, 'chip', { c: 1, r: 8 }); }); FOOT(s, 208, 'the state decides which SQL is written'); } };

DG.nplus1 = { h: 226, alt: 'Shopping once for each item or once with a list',
  draw(s) {
    s.t(12, 26, 'a trip for each item', 'nm sm', 'start'); [0, 1, 2, 3, 4, 5].forEach(i => { s.icon(36 + i * 64, 58, 'shopping-cart', 24); s.arrow(`M${20 + i * 64} 84H${52 + i * 64}`, 'ar warn'); }); s.t(12, 128, 'one trip with a list', 'nm sm', 'start'); s.icon(36, 160, 'shopping-cart', 26); s.arrow('M56 160H110', 'ar on'); s.words(['tea', 'salt', 'rice', 'soap', 'milk'], 248, 160, { cls: 'done' }); FOOT(s, 212, 'the shop is fast, the way there is long');
  } };

DG.cartesian = { h: 224, alt: 'Rows for one, two and three included lists of ten entries',
  draw(s) {
    s.t(12, 24, 'lists with 10 entries each', 'lb', 'start'); [['1', '10', 14, 'done'], ['2', '100', 70, 'hot'], ['3', '1,000', 270, 'err']].forEach(([n, v, w, c], i) => { const y = 44 + i * 44; s.t(20, y + 14, n, 'nm', 'start'); s.bar(44, y, w, 20, { done: 'done', hot: 'block', err: 'err' }[c]); s.t(54 + w, y + 15, v + ' rows', 'nm sm', 'start'); }); s.t(12, 190, 'split into queries: 1 + 10 + 10 + 10 = 31 rows', 'nm sm', 'start'); FOOT(s, 214, 'for each single order');
  } };

DG.conflict = { h: 232, alt: 'Optimistic and pessimistic locking',
  draw(s) {
    [['Optimistic', 'check when saving', 'nobody waits', 'conflicts are rare:', 'forms, products', 8, 'pbox on'], ['Pessimistic', 'lock when reading', 'others wait', 'conflicts are normal:', 'the last seat', 206, 'pbox warn']].forEach(([a, b, c, d, e, x, k]) => { s.box(x, 8, 186, 172, null, null, k); s.t(x + 93, 34, a, 'nm'); s.icon(x + 93, 64, k.endsWith('on') ? 'git-branch' : 'lock', 26); s.t(x + 93, 100, b, 'nm sm'); s.t(x + 93, 122, c, 'lb'); s.t(x + 93, 146, d, 'lb'); s.t(x + 93, 164, e, 'lb'); }); FOOT(s, 216, 'EF Core does the left one for you');
  } };

DG.transaction = { h: 236, alt: 'What belongs into a transaction and what does not',
  draw(s) { TWO(s, 176, ['Not inside', ['send the mail', 'call the payment', 'wait for a user', 'make a PDF', 'before or after']], ['Inside', ['save the order', 'reduce the stock', 'write “send mail”', 'into a table', 'only SQL, short']]); FOOT(s, 220, 'a mail cannot be rolled back'); } };

DG.paging = { h: 226, alt: 'Counting pages in a book from the start, or opening it at the bookmark',
  draw(s) {
    s.node(100, 62, 'book-open', 'OFFSET', 'count every page', 'pbox warn', 170, 88); s.node(300, 62, 'map-pin', 'Keyset', 'open at the bookmark', 'pbox on', 170, 88); s.t(100, 136, 'can jump to page 500', 'lb'); s.t(100, 156, 'fine for small tables', 'lb'); s.t(300, 136, 'only next and back', 'lb'); s.t(300, 156, 'fine for endless lists', 'lb'); FOOT(s, 206, 'needs an index on what you sort by');
  } };

DG.bulk = { h: 226, alt: 'Which way for how many rows',
  draw(s) { [['1 to some hundred', 'SaveChanges', 'done'], ['same change for many', 'ExecuteUpdate', 'run'], ['delete many', 'ExecuteDelete', 'run'], ['insert many thousands', 'SqlBulkCopy', 'vio']].forEach(([a, b, c], i) => { const y = 28 + i * 42; s.t(180, y + 5, a, 'nm sm', 'end'); s.arrow(`M190 ${y}H224`, 'ar'); s.item(b, 310, y, c, 150); }); FOOT(s, 208, 'move the work to the data, not the data to the work'); } };

DG.strings = { h: 214, alt: 'Memory for joining strings grows with the square of the number of pieces',
  draw(s) { s.plot(40, 24, 330, 130, x => x * x, { x0: 0, x1: 1, y0: 0, y1: 1.05 }); s.wire('M40 154L370 146', 'on'); s.t(300, 60, '+=', 'nm', 'end'); s.t(250, 140, 'StringBuilder', 'nm sm'); s.t(205, 178, 'number of pieces', 'lb'); s.t(46, 18, 'memory', 'lb', 'start'); FOOT(s, 204, 'twice as many pieces, four times the memory'); } };

DG.span = { h: 210, alt: 'Copying a page or putting a frame on it',
  draw(s) {
    s.t(100, 24, 'string: a photocopy', 'nm sm'); s.icon(60, 72, 'file-text', 40); s.arrow('M86 72H120', 'ar warn'); s.icon(146, 72, 'file-text', 40); s.t(100, 122, 'new paper each time', 'lb'); s.t(300, 24, 'span: a frame', 'nm sm'); s.icon(300, 72, 'file-text', 40); s.arrow('M280 62H320V86H280Z', 'on'); s.t(300, 122, 'the same paper', 'lb'); s.wire('M200 14V140', 'dash'); FOOT(s, 176, 'also for arrays, and for memory from ArrayPool');
  } };

DG.stampede = { h: 250, alt: 'Two levels of cache in front of the database',
  draw(s) {
    [['zap', 'memory', 'in this server', 'under 1 µs', 'pbox on'], ['database', 'Redis', 'for all servers', 'about 1 ms', 'chan'], ['hard-drive', 'SQL', 'the truth', '5 ms and more', 'chip']].forEach(([ic, a, b, c, k], i) => { const x = 66 + i * 134; s.node(x, 56, ic, a, b, k, 112, 88); s.t(x, 122, c, 'nm sm'); if (i) s.arrow(`M${x - 76} 56H${x - 60}`, 'ar'); }); s.box(8, 146, 256, 48, 'HybridCache looks after both', null, 'donebox', { c: 1 }); s.t(200, 216, 'rough values, for orientation', 'lb'); FOOT(s, 240, 'ask the nearest one first');
  } };

DG.httpclient = { h: 230, alt: 'Three ways to use HttpClient',
  draw(s) { [['new for each request', 'runs out of ports', 'pbox err'], ['one static for ever', 'misses new addresses', 'pbox warn'], ['from the factory', 'both solved', 'pbox ok']].forEach(([a, b, c], i) => { s.box(8, 8 + i * 60, 384, 50, null, null, c); s.t(24, 38 + i * 60, a, 'nm', 'start'); s.t(378, 38 + i * 60, b, 'lb', 'end'); }); FOOT(s, 214, 'static with PooledConnectionLifetime works too'); } };

DG.breaker = { h: 262, alt: 'The layers of the standard resilience handler with their defaults',
  draw(s) { [['rate limiter', '1,000 at the same time'], ['total time', '30 s with all tries'], ['retry', '3 times, waits longer each time'], ['circuit breaker', 'opens at 10% errors, 5 s'], ['one try', '10 s'], ['the call', '']].forEach(([a, b], i) => { s.box(8 + i * 10, 8 + i * 37, 384 - i * 20, 32, null, null, i === 5 ? 'donebox' : i === 3 ? 'pbox on' : 'mbox', { r: 8 }); s.t(22 + i * 10, 29 + i * 37, a, 'nm sm', 'start'); s.t(380 - i * 10, 29 + i * 37, b, 'lb', 'end'); }); FOOT(s, 252, 'defaults, from outside to inside'); } };

DG.leak = { h: 220, alt: 'Three roots that keep objects alive',
  draw(s) { [['static field', 'a list that only grows'], ['static event', 'nobody unsubscribed'], ['timer', 'never disposed'], ['singleton', 'holds a scoped service']].forEach(([a, b], i) => { const y = 26 + i * 42; s.box(8, y - 17, 130, 34, a, null, 'mbox', { c: 1, r: 8 }); s.arrow(`M140 ${y}H176`, 'bad'); s.t(186, y + 5, b, 'nm sm', 'start'); }); FOOT(s, 206, 'as long as an arrow points to it, it stays'); } };
