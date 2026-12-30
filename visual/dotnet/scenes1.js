/* .NET guide, part 1: runtime, async, LINQ */
const TH = (s, x, y, w, name, h = 84) => { const b = s.box(x, y, w, h, name, null, 'save'); s.icon(x + w - 18, y + 18, 'cpu', 18); b.st = s.t(x + w / 2, y + h - 10, 'free', 'lb'); return b; };

SC.threads = {
  h: 384, alt: 'Requests handled by two threads that either wait or go on with other work',
  params: [{ k: 'how', label: 'The code uses', opts: ['await', 'blocking'], def: 'await' }, { k: 'n', label: 'Requests', opts: [4, 6, 8], def: 6 }],
  build(s) {
    const N = s.p.n, A = s.p.how === 'await', Q = 1.7, px = i => 34 + i * 47;
    s.box(6, 6, 388, 60, 'Requests', null, 'chan'); const T = [TH(s, 24, 84, 168, 'Thread 1'), TH(s, 208, 84, 168, 'Thread 2')];
    s.box(6, 184, 388, 66, 'Database is working on', null, 'parkbox'); s.box(6, 266, 388, 60, 'Answered', null, 'donebox'); const nd = s.t(384, 286, '0', 'val', 'end'), foot = s.t(200, 356, '', 'big');
    const r = Array.from({ length: N }, (_, i) => s.tok(i + 1, px(i), 46, 'ready', 12)); s.hide(r);
    s.step(`${N} requests arrive. Each one needs the database for 300 ms. The server has only two threads.`, 'SetMaxThreads', () => { r.forEach((o, i) => s.fade(o, 1, .15, i * .08)); s.w(N * .08 + .4); });
    s.step(A ? 'With `await`, a thread sends the query and leaves. During the wait it serves the next request.' : 'A blocking call keeps its thread for the whole wait. The thread does nothing, but nobody else can use it.', A ? 'await Task.Delay(300)' : 'Thread.Sleep(300)', () => {
      const free = [0, 0], jobs = r.map((_, i) => ({ i, at: 0, p: 1 })); let dn = 0, end = 0;
      while (jobs.length) {
        const k = free[0] <= free[1] ? 0 : 1; jobs.sort((a, b) => Math.max(a.at, free[k]) - Math.max(b.at, free[k]) || a.p - b.p || a.i - b.i); const j = jobs.shift(), t = Math.max(j.at, free[k]) + .02, o = r[j.i], cx = T[k].cx;
        s.mv(o, cx, 128, .25, t); s.cls(o, 'run', t); s.cls(T[k], 'save on', t + .1);
        if (A && j.p === 1) { s.txt(T[k].st, 'sends query ' + (j.i + 1), t + .1); s.mv(o, px(j.i), 226, .25, t + .5); s.cls(o, 'block', t + .5); s.cls(T[k], 'save', t + .6); s.txt(T[k].st, 'free', t + .6); free[k] = t + .62; jobs.push({ i: j.i, at: t + .75 + Q, p: 2 }); }
        else if (A) { s.txt(T[k].st, 'finishes ' + (j.i + 1), t + .1); s.mv(o, px(j.i), 306, .25, t + .4); s.cls(o, 'done', t + .4); s.cls(T[k], 'save', t + .5); s.txt(T[k].st, 'free', t + .5); s.txt(nd, ++dn, t + .6); free[k] = t + .52; end = t + .7; }
        else { s.cls(o, 'block', t + .4); s.cls(T[k], 'save warn', t + .4); s.txt(T[k].st, 'waits for the database', t + .4); s.mv(o, px(j.i), 306, .25, t + .4 + Q); s.cls(o, 'done', t + .4 + Q); s.cls(T[k], 'save', t + .5 + Q); s.txt(T[k].st, 'free', t + .5 + Q); s.txt(nd, ++dn, t + .6 + Q); free[k] = t + .52 + Q; end = Math.max(end, t + .7 + Q); }
      } s.w(end + .1);
    });
    s.step(A ? `All ${N} are answered after about 300 ms. The measured time for 6 was 315 ms. Now choose “blocking”.` : `Two at a time, so ${N} requests need ${N / 2} rounds: about ${N / 2 * 300} ms. For 6, 901 ms were measured. The fix is not more threads. It is \`await\`.`, A ? 'Time(Awaiting)' : 'Time(Block)', () => { s.txt(foot, A ? 'about 300 ms' : `about ${N / 2 * 300} ms`); s.pop(foot); s.w(.5); });
  }
};

SC.jit = {
  h: 330, alt: 'C# is compiled to IL, then twice to machine code',
  build(s) {
    const a = s.node(50, 62, 'file-text', 'C#', 'you write it', 'pbox', 84, 78), b = s.node(200, 62, 'box', 'IL', 'app.dll', 'chan', 84, 78), j = s.node(350, 62, 'wrench', 'JIT', 'compiler', 'mbox', 84, 78);
    s.wire('M92 62H158', 'ar'); s.wire('M242 62H308', 'ar'); s.t(125, 50, 'build', 'lb'); s.t(275, 50, 'first call', 'lb');
    const q = s.box(16, 150, 176, 70, 'Quick code', 'made fast, runs slower', 'pbox'), f = s.box(208, 150, 176, 70, 'Fast code', 'made slowly, runs fast', 'donebox'); s.hide([q, f, q.t, q.s, f.t, f.s]);
    s.t(80, 262, 'calls of Sum', 'lb'); const c = s.t(80, 292, '0', 'huge'), m = s.t(270, 262, 'time for one call', 'lb'), v = s.t(270, 292, '–', 'huge'), foot = s.t(200, 320, '', 'nm sm');
    s.step('`dotnet build` does not make machine code. It makes IL, a neutral language, which works on Windows, Linux and Mac.', 'static int Sum', () => { s.pop(a); s.flow([[92, 62], [158, 62]], 'IL', 'ready', .6, .3); s.pop(b, .9); s.w(1.3); });
    s.step('At the first call, the JIT compiler turns the IL of this one method into machine code. That costs time, once.', 'Micro(1)', () => { s.flow([[242, 62], [308, 62]], 'Sum', 'ready', .5); s.cls(j, 'mbox on', .5); s.show([q, q.t, q.s], 1); s.flow([[350, 101], [104, 150]], 'code', 'vio', .5, .9); s.txt(c, '1', 1.4); s.txt(v, '92 µs', 1.4); s.pop(v, 1.4); s.cls(j, 'mbox', 1.5); s.w(1.8); });
    s.step('This first version is made in a hurry, so that the app starts quickly. .NET counts how often it is called.', 'for (var i = 0; i < 40', () => { s.count(c, 1, 30, 1.4, 0, x => Math.round(x)); s.cls(q, 'pbox on', 0); s.w(1.6); });
    s.step('After 30 calls the method is “hot”. In the background, the JIT compiles it again, now with all its tricks.', 'Thread.Sleep(500)', () => { s.cls(j, 'mbox on'); s.pop(j, .1); s.show([f, f.t, f.s], .9); s.flow([[350, 101], [296, 150]], 'code', 'val', .5, .8); s.cls(j, 'mbox', 1.4); s.cls(q, 'pbox', 1.4); s.cls(f, 'donebox ok', 1.4); s.w(1.6); });
    s.step('New calls use the fast version: 1.3 µs instead of 92. That is why the first requests after a deployment are the slowest.', 'later {later:F2}', () => { s.count(c, 30, 1000, .8, 0, x => Math.round(x)); s.txt(v, '1.3 µs', .4); s.pop(v, .4); s.txt(foot, 'this is called tiered compilation', .6); s.w(1.1); });
  }
};

SC.memory = {
  h: 330, alt: 'Copying a struct copies the value, copying a class copies the reference',
  build(s) {
    s.box(6, 8, 176, 278, 'Stack', null, 'lane'); s.box(218, 8, 176, 278, 'Heap', null, 'chip');
    const row = (n, y, v, c) => { const b = s.box(18, y, 152, 46, null, null, c); b.n = s.t(32, y + 28, n, 'nm', 'start'); b.vt = s.t(156, y + 28, v, 'val', 'end'); s.hide([b, b.n, b.vt]); return b; }, sh = (b, at = 0) => s.show([b, b.n, b.vt], at);
    const a = row('a', 44, 'X = 1', 'pbox'), b = row('b', 98, 'X = 1', 'pbox'), c = row('c', 172, 'address', 'chan'), d = row('d', 226, 'address', 'chan'); const cl = s.hide(s.t(94, 163, 'class', 'lb'));
    const o = s.box(238, 168, 136, 74, 'PointClass', null, 'mbox'), ov = s.t(306, 224, 'X = 1', 'val'); s.hide([o, o.t, ov]); const w1 = s.over(s.wire('M170 195H234', 'ar on')), w2 = s.over(s.wire('M170 249C200 249 210 226 234 222', 'ar on')); s.hide([w1, w2]); const foot = s.t(200, 316, '', 'big');
    s.step('`a` is a struct, a value type. As a local variable, its value lies directly in the stack.', 'new PointStruct', () => { sh(a); s.pop(a, .4); s.w(.9); });
    s.step('`b = a` copies the whole value. Now there are two of them.', 'var b = a', () => { sh(b, .1); s.pkt([140, 66], [140, 120], 'X = 1', 'val', .5, .1); s.w(.9); });
    s.step('Changing `b` does not touch `a`. It is like a photocopy: writing on it leaves the original clean.', 'b.X = 9', () => { s.txt(b.vt, 'X = 9', .1); s.cls(b, 'pbox on', .1); s.pop(b, .1); s.txt(foot, 'a.X is still 1', .4); s.w(.8); });
    s.step('`c` is a class. The object lies on the heap, and the variable holds only its address.', 'new PointClass', () => { s.txt(foot, ''); s.show(cl); s.show([o, o.t, ov], .1); sh(c, .4); s.show(w1, .6); s.w(1.1); });
    s.step('`d = c` copies the address, not the object. Both now point to the same thing.', 'var d = c', () => { sh(d, .1); s.show(w2, .4); s.w(.9); });
    s.step('Change it through `d`, and `c` sees it too. This is the most common surprise when objects are passed to methods.', 'd.X = 9', () => { s.txt(ov, 'X = 9', .3); s.cls(o, 'mbox on', .3); s.pop(o, .3); s.txt(foot, 'c.X is now 9 as well', .6); s.w(1); });
  }
};

SC.boxing = {
  h: 330, alt: 'Numbers packed into boxes on the heap, and numbers lying next to each other',
  build(s) {
    s.t(12, 24, 'ArrayList, a list of object', 'nm', 'start'); s.t(12, 190, 'List<int>', 'nm', 'start');
    const n = [7, 3, 9, 4, 1], x = i => 54 + i * 73, up = s.slots(54, 54, 5, 73, 44, 30), bx = n.map((v, i) => { const b = s.box(x(i) - 28, 96, 56, 56, null, null, 'parkbox'); const h = s.t(x(i), 112, 'object', 'lb'), t = s.t(x(i), 140, v, 'val'); const w = s.wire(`M${x(i)} 66V94`, 'ar'); s.hide([b, h, t, w]); return [b, h, t, w]; });
    const ref = n.map((_, i) => s.hide(s.tok('', x(i), 54, 'block', 6))), dn = s.slots(54, 222, 5, 40, 38, 32), it = n.map((v, i) => s.hide(s.item(v, 54 + i * 40, 222, 'done', 32))); const foot = s.t(200, 312, '', 'big'), m1 = s.t(388, 24, '', 'val', 'end'), m2 = s.t(388, 190, '', 'val', 'end');
    s.step('An `int` is four bytes. The old `ArrayList` stores `object`, and an object must live on the heap.', 'new ArrayList', () => { s.pop(up); s.w(.6); });
    s.step('So .NET packs the number into a new object. This is called boxing. The list only keeps the address of the box.', 'list.Add(i)', () => { s.show(bx[0], .2); s.show(ref[0], .6); s.pop(bx[0][0], .6); s.w(1.1); });
    s.step('It happens again for each number. A thousand numbers become a thousand small objects, and all must be cleaned up later.', 'void Boxed', () => { bx.slice(1).forEach((q, i) => { s.show(q, i * .25); s.show(ref[i + 1], .15 + i * .25); }); s.txt(m1, '32,056 B', 1.2); s.w(1.5); });
    s.step('`List<int>` knows its type. The numbers lie next to each other, without any boxes.', 'new List<int>', () => { it.forEach((o, i) => s.show(o, i * .12)); s.txt(m2, '4,056 B', .8); s.w(1.1); });
    s.step('Measured for 1,000 numbers: 8 times less memory. The CPU also reads neighbours faster than things that are spread out.', 'Bytes(Generic)', () => { s.pop([m1, m2]); s.txt(foot, '32 KB against 4 KB'); s.pop(foot, .2); s.w(.8); });
  }
};

SC.gc = {
  h: 390, alt: 'Objects survive collections and move from generation 0 to 1 to 2',
  build(s) {
    const z = [['Generation 0', 'new objects', 'chan', 8], ['Generation 1', 'survived once', 'mbox', 106], ['Generation 2', 'live long', 'donebox', 204]].map(([t, u, c, y]) => { const b = s.box(8, y, 384, 88, t, null, c); s.t(384, y + 20, u, 'lb', 'end'); return b; });
    s.box(8, 302, 384, 48, 'Large objects', null, 'parkbox'); s.t(384, 330, '85,000 bytes and more', 'lb', 'end'); const foot = s.t(200, 376, '', 'big'), X = i => 34 + i * 48, L = [1, 4, 6];
    const mk1 = () => Array.from({ length: 8 }, (_, i) => s.hide(s.tok('', X(i), 66, 'ready', 13)));
    const a = mk1(), b = mk1(), big = s.hide(s.item('photo', 168, 330, 'hot', 56));
    s.step('Every `new` puts an object into generation 0. That is very fast: just move a pointer forward.', 'new byte[1000]', () => { a.forEach((o, i) => s.show(o, i * .12)); s.w(1.3); });
    s.step('When it is full, the garbage collector looks which objects somebody still uses. It starts from variables and static fields.', 'GC.Collect(0)', () => { s.cls(z[0], 'chan warn'); L.forEach((i, k) => { s.cls(a[i], 'run', .3 + k * .2); s.pop(a[i], .3 + k * .2); }); s.txt(foot, 'yellow = still in use', .3); s.w(1.2); });
    s.step('The rest is simply forgotten. The survivors move to generation 1, and generation 0 is empty again.', '// 1', () => { a.forEach((o, i) => { if (!L.includes(i)) s.fade(o, 0, .3, 0); }); L.forEach((i, k) => s.mv(a[i], X(k), 164, .5, .3 + k * .1)); s.cls(z[0], 'chan', .5); s.txt(foot, 'cleaned: 5 of 8', .2); s.w(1.1); });
    s.step('It fills up again. Most objects in a web app live only for one request, so nearly all of them die here, cheaply.', 'GC.Collect(1)', () => { b.forEach((o, i) => s.show(o, i * .08)); s.cls(b[3], 'run', .9); b.forEach((o, i) => { if (i !== 3) s.fade(o, 0, .3, 1.2); }); s.mv(b[3], X(3), 164, .5, 1.5); s.txt(foot, '', 0); s.w(2.1); });
    s.step('Whoever survives generation 1 too lands in generation 2. This part is checked rarely, because a full check costs the most.', '// 2', () => { s.fade(a[4], 0, .3); [a[1], a[6]].forEach((o, k) => { s.mv(o, X(k), 262, .5, .3); s.cls(o, 'done', .7); }); s.txt(foot, 'long life: caches, singletons', .5); s.w(1.1); });
    s.step('A large array skips all this and is only cleaned with generation 2. Many short-lived large arrays are therefore expensive.', 'new byte[85_000]', () => { s.show(big, .1); s.pop(big, .3); s.txt(foot, 'rent large arrays from ArrayPool', .4); s.w(.9); });
  }
};

SC.await = {
  h: 348, alt: 'A method pauses at await, saves a bookmark, and continues later on some thread',
  build(s) {
    s.t(12, 22, 'GetOrder', 'nm', 'start'); const P = [['before await', 'runs at once'], ['await LoadRow()', 'nothing runs here'], ['after await', 'runs later']].map(([a, b], i) => s.box(8, 32 + i * 60, 190, 52, a, b, i === 1 ? 'parkbox' : 'pbox'));
    const h = s.box(216, 32, 176, 78, 'Bookmark', null, 'chan'), l1 = s.t(228, 74, 'position: –', 'mono', 'start'), l2 = s.t(228, 96, 'variables: –', 'mono', 'start'), db = s.node(304, 172, 'database', 'database', null, 'chip', 110, 66);
    s.box(8, 226, 384, 74, 'Threads', null, 'lane'); const t1 = s.tok('T1', 120, 266, 'run', 16), t5 = s.tok('T5', 200, 266, 'idle', 16), ot = s.t(300, 271, '', 'lb'), foot = s.t(200, 332, '', 'big');
    s.step('The compiler cuts an `async` method into pieces at each `await`. Thread 1 starts the first piece like any other method.', '1 before await', () => { s.mv(t1, 176, 58, .5, .1); s.cls(P[0], 'pbox on', .5); s.w(.9); });
    s.step('At `await`, the query goes out. The answer is not there yet, so the method writes a bookmark: where it was, and its variables.', 'await LoadRow()', () => { s.cls(P[0], 'pbox'); s.mv(t1, 176, 118, .4); s.flow([[198, 118], [250, 172]], 'query', 'hot', .5, .4); s.txt(l1, 'position: 2', .8); s.txt(l2, 'variables: ok', .8); s.cls(h, 'chan on', .8); s.pop(h, .8); s.w(1.3); });
    s.step('Then thread 1 **leaves**. The caller gets a `Task`, a promise for later, and goes on.'.replace(/\*\*/g, ''), '2 caller goes on', () => { s.cls(h, 'chan'); s.mv(t1, 120, 266, .5); s.txt(ot, 'T1 serves others', .5); s.txt(foot, 'no thread is waiting', .6); s.pop(foot, .6); s.w(1.1); });
    s.step('The database answers. A free thread of the pool takes the bookmark. Here it is thread 5, not thread 1.', 'await LoadRow()', () => { s.txt(foot, ''); s.cls(t5, 'run', .4); s.flow([[250, 172], [198, 118]], 'tea', 'done', .5); s.mv(t5, 176, 178, .6, .6); s.txt(l1, 'position: 3', .6); s.w(1.4); });
    s.step('It runs the last piece and completes the `Task`. Whoever awaits it goes on in the same way.', '3 after await', () => { s.cls(P[2], 'pbox on'); s.pop(P[2]); s.txt(foot, 'before: thread 1, after: thread 5', .3); s.mv(t5, 200, 266, .4, 1); s.cls(P[2], 'donebox ok', 1); s.w(1.5); });
  }
};

SC.deadlock = {
  h: 336, alt: 'The UI thread waits for a task that itself needs the UI thread',
  build(s) {
    const ui = s.box(12, 40, 166, 112, 'The one UI thread', null, 'save'), us = s.t(95, 132, 'runs Button_Click', 'lb'), tk = s.box(222, 40, 166, 112, 'LoadAsync', null, 'save'), ts = s.t(305, 132, '', 'lb'); const g = s.tok('UI', 95, 92, 'run', 18), k = s.tok('task', 305, 92, 'idle', 18);
    const w1 = s.hide(s.wire('M178 72H218', 'ar warn')), w2 = s.hide(s.wire('M222 118H182', 'ar warn')); s.box(12, 186, 376, 60, 'Line in front of the UI thread', null, 'chan'); const c = s.hide(s.item('continue LoadAsync', 200, 230, 'hot', 160)), foot = s.t(200, 282, '', 'big'), f2 = s.t(200, 308, '', 'lb');
    s.step('Desktop apps and the old ASP.NET let only one thread at a time work on a window or a request.', 'void Button_Click', () => { s.pop(ui); s.w(.6); });
    s.step('`.Result` starts the task and blocks this thread until the result is there.', 'LoadAsync().Result', () => { s.cls(k, 'run', .1); s.txt(ts, 'waits 100 ms', .1); s.show(w1, .3); s.cls(g, 'block', .5); s.cls(ui, 'save warn', .5); s.txt(us, 'blocked by .Result', .5); s.w(1); });
    s.step('The 100 ms are over. The rest of `LoadAsync` wants to continue where it began: on the UI thread. So it queues up there.', 'return "done"', () => { s.cls(k, 'block', .1); s.txt(ts, 'needs the UI thread', .1); s.show(c, .4); s.show(w2, .4); s.pop(c, .6); s.w(1.1); });
    s.step('The thread waits for the task. The task waits for the thread. Nobody ever moves, and the window freezes.', 'LoadAsync().Result', () => { s.cls(ui, 'save err'); s.cls(tk, 'save err'); s.cls([w1, w2], 'bad'); s.shake(ui, .2); s.shake(tk, .2); s.txt(foot, 'deadlock', .3); s.pop(foot, .3); s.w(.9); });
    s.step('With `await`, the thread is free during the wait. It takes the rest from its line and finishes it.', 'await LoadAsync()', () => { s.fade([w1, w2], 0, .2); s.cls(ui, 'save'); s.cls(tk, 'save'); s.cls(g, 'run'); s.txt(us, 'free'); s.txt(foot, 'async all the way'); s.mv(c, 95, 60, .5, .4); s.fade(c, 0, .2, 1); s.cls(k, 'done', 1.1); s.txt(ts, 'done', 1.1); s.txt(f2, 'ASP.NET Core has no such line, but .Result still blocks threads', .8); s.w(1.5); });
  }
};

SC.whenall = {
  h: 316, alt: 'Three calls one after another take 600 ms, together 300 ms',
  build(s) {
    const X = t => 78 + t * .5, D = [['user', 300, 'run'], ['orders', 200, 'ready'], ['points', 100, 'vio']]; s.t(12, 24, 'One by one', 'nm', 'start'); s.t(12, 164, 'Together', 'nm', 'start');
    [0, 200, 400, 600].forEach(t => { s.wire(`M${X(t)} 32V122`, 'dash'); s.wire(`M${X(t)} 172V262`, 'dash'); s.t(X(t), 280, t + '', 'lb'); }); D.forEach(([n], i) => { s.t(70, 52 + i * 28, n, 'lb', 'end'); s.t(70, 192 + i * 28, n, 'lb', 'end'); });
    let at0 = 0; const a = D.map(([, d, c], i) => { const b = s.bar(X(at0), 40 + i * 28, 0, 16, c); at0 += d; return b; }), b = D.map(([, d, c], i) => s.bar(X(0), 180 + i * 28, 0, 16, c)), r1 = s.t(388, 24, '', 'val', 'end'), r2 = s.t(388, 164, '', 'val', 'end'), foot = s.t(200, 306, 'time in milliseconds', 'lb');
    s.step('A page needs three answers from other services. This code awaits the first one before it even starts the second.', 'await Call("user", 300)', () => { s.wd(a[0], 150, 1.2); s.w(1.3); });
    s.step('Then the second, then the third. The times add up: 300 + 200 + 100.', 'await Call("orders", 200)', () => { s.wd(a[1], 100, .8); s.wd(a[2], 50, .4, .85); s.txt(r1, '606 ms', 1.3); s.pop(r1, 1.3); s.w(1.5); });
    s.step('Now all three calls start first. A call begins when you call the method, not when you await it.', 'var user = Call', () => { b.forEach((o, i) => s.wd(o, 20, .3, i * .1)); s.w(.7); });
    s.step('`Task.WhenAll` waits for all of them. The total is the time of the slowest one.', 'Task.WhenAll', () => { s.wd(b[2], 50, .3); s.wd(b[1], 100, .7); s.wd(b[0], 150, 1.1); s.txt(r2, '300 ms', 1.2); s.pop(r2, 1.2); s.w(1.5); });
    s.step('This works only if the calls do not need each other. And never do it with one EF Core `DbContext`: it can do one thing at a time.', 'Task.WhenAll', () => { s.pop([r1, r2]); s.w(.6); });
  }
};

SC.cancel = {
  h: 320, alt: 'A cancelled request stops the report after three months',
  build(s) {
    const u = s.node(50, 56, 'user', 'user', null, 'pbox', 80, 70), a = s.node(200, 56, 'server', 'API', null, 'pbox', 80, 70), d = s.node(350, 56, 'database', 'database', null, 'chip', 80, 70), w1 = s.wire('M90 56H160', 'on'), w2 = s.wire('M240 56H310', ''); const X = i => 34 + (i % 6) * 66, Y = i => 152 + Math.floor(i / 6) * 48;
    s.box(8, 118, 384, 110, null, null, 'lane'); const m = Array.from({ length: 12 }, (_, i) => s.item(i + 1, X(i), Y(i), 'idle', 44)), foot = s.t(200, 262, '', 'big'), f2 = s.t(200, 290, '', 'lb'); const q = (i, at) => { s.cls(m[i], 'run', at); s.flow([[240, 56], [310, 56]], '', 'hot', .25, at); s.cls(m[i], 'done', at + .45); };
    s.step('Somebody asks for a report over twelve months. The API needs one query for each month.', 'month <= 12', () => { q(0, .2); q(1, .7); s.w(1.3); });
    s.step('The user gets impatient and closes the page. Nobody will read the answer.', 'cts.CancelAfter', () => { q(2, 0); s.cls(w1, 'bad', .3); s.cls(u, 'pbox err', .3); s.shake(u, .3); s.w(.9); });
    s.step('ASP.NET Core notices this and cancels the token of the request. The token is just a flag that everybody can look at.', 'cts.Token', () => { s.flow([[90, 80], [160, 80]], 'cancel', 'err', .6); s.cls(a, 'pbox warn', .6); s.pop(a, .6); s.w(1); });
    s.step('The next database call sees the flag, stops and throws `OperationCanceledException`. Nine queries are saved.', 'OperationCanceledException', () => { s.flow([[240, 80], [310, 80]], 'cancel', 'err', .5); s.cls(m[3], 'err', .4); s.txt(foot, 'stopped after 3 of 12', .6); s.pop(foot, .6); s.w(1); });
    s.step('Without the token, the server goes on for nobody. So pass it on into every call, down to the database.', 'Task.Delay(100, ct)', () => { m.slice(3).forEach((o, i) => s.cls(o, 'hot', i * .12)); s.txt(foot, 'without a token: 9 useless queries'); s.txt(f2, 'nothing stops by itself, somebody has to look at the token', .6); s.w(1.4); });
  }
};

SC.channel = {
  h: 320, alt: 'A producer fills a channel with three places and waits when it is full',
  build(s) {
    const p = s.node(54, 70, 'server', 'web request', null, 'pbox', 96, 74), c = s.node(346, 70, 'mail', 'mail worker', null, 'mbox', 96, 74), B = s.box(118, 40, 164, 60, null, null, 'chan'), sx = i => 252 - i * 52; s.slots(148, 70, 3, 52, 40, 34); s.t(200, 30, 'channel, 3 places', 'lb');
    s.box(8, 160, 384, 60, 'Sent', null, 'donebox'); const foot = s.t(200, 256, '', 'big'), f2 = s.t(200, 284, '', 'lb'), it = Array.from({ length: 5 }, (_, i) => s.hide(s.item(i + 1, 54, 132, 'ready', 32))), D = i => 100 + i * 56;
    s.step('A request must send mails, but the user should not wait for them. So the mails go into a channel, a queue in memory.', 'CreateBounded', () => { s.pop(B); s.w(.6); });
    s.step('The web side writes and goes on at once. Three mails fit.', 'Writer.WriteAsync', () => { [0, 1, 2].forEach(i => { s.show(it[i], i * .3); s.mv(it[i], sx(i), 70, .4, i * .3 + .1); }); s.w(1.3); });
    s.step('The fourth finds no place. `WriteAsync` waits, without blocking a thread. This is backpressure: the fast side is slowed down.', '// waits if full', () => { s.show(it[3]); s.cls(it[3], 'hot', .3); s.cls(p, 'pbox warn', .3); s.shake(it[3], .3); s.txt(foot, 'full: please wait', .4); s.w(.9); });
    s.step('The worker takes the oldest mail. A place is free, and the fourth one moves in.', 'Reader.ReadAllAsync', () => { s.mv(it[0], 346, 132, .4); s.cls(it[0], 'run', .1); s.mv(it[1], sx(0), 70, .3, .3); s.mv(it[2], sx(1), 70, .3, .4); s.mv(it[3], sx(2), 70, .4, .6); s.cls(it[3], 'ready', .6); s.cls(p, 'pbox', .7); s.txt(foot, '', .6); s.mv(it[0], D(0), 196, .4, 1); s.cls(it[0], 'done', 1.2); s.w(1.5); });
    s.step('So both work at their own speed. An unlimited channel would grow until the memory is full when the worker is slow.', 'CreateBounded', () => { [1, 2, 3].forEach((i, k) => { s.mv(it[i], 346, 132, .35, k * .5); s.cls(it[i], 'run', k * .5); s.mv(it[i], D(i), 196, .35, k * .5 + .5); s.cls(it[i], 'done', k * .5 + .7); }); s.txt(foot, 'in memory: lost when the app stops', 1.4); s.txt(f2, 'if a mail must never be lost, use a real queue', 1.4); s.w(2); });
  }
};

SC.race = {
  h: 336, alt: 'Two threads read the same number and one update is lost',
  build(s) {
    const m = s.box(130, 8, 140, 66, null, null, 'chan'); s.t(200, 28, 'plain, in memory', 'lb'); const v = s.t(200, 60, '5', 'huge'); const q = (n, x) => { const b = s.box(x, 112, 176, 112, 'Thread ' + n, null, 'save'); return { b, x: x + 88, r: s.t(x + 88, 184, '–', 'huge'), a: s.t(x + 88, 212, '', 'lb') }; }, A = q(1, 10), B = q(2, 214), foot = s.t(200, 262, '', 'big');
    const lk = s.box(140, 280, 120, 36, 'lock: free', null, 'lock ok', { c: 1, r: 18 }); s.hide([lk, lk.t]);
    const rd = (o, x, at = 0) => { s.pkt([200, 60], [o.x, 172], x, 'val', .5, at); s.txt(o.r, x, at + .5); s.txt(o.a, 'read', at); }, wr = (o, x, at = 0) => { s.pkt([o.x, 172], [200, 60], x, 'hot', .5, at); s.txt(v, x, at + .5); s.pop(v, at + .5); s.txt(o.a, 'write', at); };
    s.step('`plain++` looks like one action. The CPU does three: read the number, add one, write it back.', 'plain++', () => { s.pop(v); s.w(.6); });
    s.step('Thread 1 reads 5. Before it writes, thread 2 reads too. It also sees 5.', 'plain++', () => { rd(A, '5'); rd(B, '5', .6); s.txt(foot, 'both hold 5', 1.2); s.w(1.5); });
    s.step('Both add one and write 6. Two updates, but the number went up by one.', 'plain++', () => { s.txt(A.r, '6'); s.txt(B.r, '6', .1); wr(A, '6', .3); wr(B, '6', 1); s.cls(m, 'chan err', 1.6); s.txt(foot, 'one update is lost', 1.6); s.w(1.9); });
    s.step('In a test with a million updates, 994,678 were left. The number changes from run to run, which makes such bugs hard to find.', 'plain  {plain:N0}', () => { s.txt(v, '994,678'); s.pop(v); s.txt(foot, 'expected 1,000,000', .2); s.w(.8); });
    s.step('`Interlocked.Increment` does all three as one step that nobody can interrupt. For a single number, this is enough.', 'Interlocked.Increment', () => { s.cls(m, 'chan on'); s.txt(v, '5'); s.txt(foot, ''); [A, B].forEach(o => { s.txt(o.r, '+1'); s.txt(o.a, 'one step'); }); s.pkt([A.x, 172], [200, 60], '+1', 'val', .4, .2); s.txt(v, '6', .6); s.pop(v, .6); s.pkt([B.x, 172], [200, 60], '+1', 'val', .4, .8); s.txt(v, '7', 1.2); s.pop(v, 1.2); s.w(1.6); });
    s.step('A `lock` lets one thread at a time into several lines of code. The second one waits outside until the first is done.', 'lock (gate) locked++', () => { s.show([lk, lk.t]); s.txt(lk.t, 'lock: taken', .4); s.cls(lk, 'lock err', .4); s.txt(A.a, 'inside', .4); s.txt(B.a, 'waits', .4); s.cls(B.b, 'save warn', .4); s.cls(A.b, 'save on', .4); s.txt(foot, 'keep it short: others are waiting', .6); s.w(1.1); });
  }
};

SC.deferred = {
  h: 340, alt: 'Numbers are pulled one by one through Where and Select',
  build(s) {
    const P = [10, 60, 30, 80, 90], X = i => 46 + i * 77; s.box(6, 8, 388, 60, 'prices', null, 'chan'); const it = P.map((p, i) => s.item(p, X(i), 48, 'ready', 40)); s.hide(it[4]);
    const a = s.box(90, 92, 220, 50, 'Where: p > 50', null, 'pbox', { c: 1 }), b = s.box(90, 160, 220, 50, 'Select: p * 2', null, 'pbox', { c: 1 }); s.wire('M200 68V92', 'ar'); s.wire('M200 142V160', 'ar'); s.wire('M200 210V232', 'ar'); const fe = s.box(6, 234, 388, 58, 'foreach', null, 'donebox'), foot = s.t(200, 322, '', 'big');
    const cp = P.map((p, i) => s.hide(s.item(p, X(i), 48, 'run', 40))), one = (i, at) => { const ok = P[i] > 50, o = cp[i]; s.fade(o, 1, .05, at); s.mv(o, 340, 117, .35, at + .05); s.cls(a, 'pbox on', at + .3); if (!ok) { s.cls(o, 'err', at + .45); s.fade(o, 0, .2, at + .6); s.cls(a, 'pbox', at + .7); return at + .75; } s.cls(a, 'pbox', at + .5); s.mv(o, 340, 185, .3, at + .5); s.cls(b, 'pbox on', at + .7); s.txt(o, P[i] * 2, at + .8); s.cls(b, 'pbox', at + 1); s.mv(o, X(i), 270, .35, at + 1); s.cls(o, 'done', at + 1.2); return at + 1.4; };
    s.step('This line only writes down a plan: filter, then double. Nothing has run. This is called deferred execution.', 'var big = prices', () => { s.pop([a, b]); s.txt(foot, 'a plan, no result'); s.w(.7); });
    s.step('Then another price joins the list. It will be part of the result, as the plan has not been carried out yet.', 'prices.Add(90)', () => { s.show(it[4]); s.pop(it[4], .3); s.txt(foot, '', 0); s.w(.7); });
    s.step('`foreach` asks for the first result. It pulls 10 through, which is thrown away, and then 60, which passes.', 'foreach (var p in big)', () => { s.cls(fe, 'donebox ok'); const t = one(0, .1); s.w(one(1, t) + .05); });
    s.step('One number goes all the way before the next one starts. There is no list in between, so a million rows need no memory.', 'foreach (var p in big)', () => { let t = one(2, 0); t = one(3, t); s.w(one(4, t) + .05); });
    s.step('`Count()` runs the complete plan again. If it is a database query, that is a second query. `ToList()` runs once and keeps the result.', ['big.Count()', 'big.ToList()'], () => { s.cls([a, b], 'pbox warn'); s.pop([a, b]); s.txt(foot, 'each use runs it again'); s.pop(foot, .2); s.w(.8); });
  }
};

SC.iqueryable = {
  h: 340, alt: 'With IEnumerable all rows travel to the app, with IQueryable only the matching ones',
  build(s) {
    s.box(6, 8, 150, 250, 'Your app', null, 'pbox'); s.box(268, 8, 126, 250, 'Database', null, 'chip'); const T = [120, 900, 80, 40, 700, 60, 210, 90], pos = i => [296 + (i % 2) * 58, 68 + Math.floor(i / 2) * 42], ap = i => [46 + (i % 2) * 66, 68 + Math.floor(i / 2) * 42];
    T.forEach((v, i) => s.item(v, ...pos(i), 'idle', 46)); const cp = T.map((v, i) => s.hide(s.item(v, ...pos(i), 'hot', 46))), ql = s.t(212, 26, '', 'mono'), q2 = s.t(212, 44, '', 'mono'), foot = s.t(200, 288, '', 'big'), n = s.t(200, 318, '', 'lb');
    s.step('A table holds eight orders. You want those above 500. In C#, both versions look nearly the same.', 'o.Total > 500', () => { s.w(.5); });
    s.step('As `IEnumerable`, your filter is a piece of C#. The database cannot run it. So it sends every row.', 'IEnumerable<Order> all', () => { s.txt(ql, 'SELECT *'); cp.forEach((o, i) => { s.show(o, i * .12, .1); s.mv(o, ...ap(i), .6, i * .12 + .1); }); s.txt(foot, '8 rows travel', 1); s.w(1.7); });
    s.step('Only then the app throws six of them away. With a million orders, this brings the server down.', '// SELECT ... FROM Orders, no WHERE', () => { cp.forEach((o, i) => { if (T[i] <= 500) s.fade(o, .12, .3, .1); else s.cls(o, 'run', .1); }); s.txt(n, 'time, network and memory wasted', .3); s.w(.8); });
    s.step('`IQueryable` does not hold code, but a description of it. EF Core reads this description and writes SQL from it.', 'await db.Orders', () => { s.fade(cp, 0, .2); s.txt(ql, 'SELECT …', .3); s.txt(q2, 'Total > 500', .3); s.txt(foot, '', 0); s.txt(n, ''); s.pop(q2, .4); s.w(.9); });
    const g = T.map((v, i) => v > 500 ? s.hide(s.item(v, ...pos(i), 'run', 46)) : null);
    s.step('The database filters, with an index if there is one. Two rows travel.', '// SELECT TOP(20)', () => { let k = 0; g.forEach((o, i) => { if (o) { s.show(o, k * .2, .1); s.mv(o, ...ap(k++), .6, k * .2); } }); s.txt(foot, '2 rows travel', 1); s.pop(foot, 1); s.w(1.3); });
    s.step('The limit: only what has a match in SQL can be translated. Your own method cannot, and EF Core throws an exception.', 'IsBig(o)', () => { s.txt(q2, 'IsBig(o) ?'); s.shake(q2, .1); s.txt(foot, 'could not be translated'); s.w(.8); });
  }
};

SC.dictionary = {
  h: 344, alt: 'A key is turned into a number that says in which bucket the entry lies',
  build(s) {
    const y = i => 46 + i * 48, B = [0, 1, 2, 3, 4].map(i => { s.t(196, y(i) + 5, i, 'lb', 'end'); return s.box(206, y(i) - 19, 186, 38, null, null, 'chan'); }); s.t(298, 18, 'buckets', 'lb');
    const k = s.hide(s.item('TEA', 52, 60, 'run', 52)), h = s.box(16, 108, 150, 56, 'GetHashCode', null, 'mbox', { c: 1 }), n = s.t(91, 196, '', 'mono'), r = s.t(91, 222, '', 'val'), foot = s.t(200, 308, '', 'big');
    const e = [['TEA 40', 3], ['SALT 12', 1], ['RICE 7', 3]].map(([t, b], i) => s.hide(s.item(t, i === 2 ? 344 : 252, y(b), 'ready', 80)));
    s.step('You store 40 packets under the key TEA. The dictionary first asks the key for a number, its hash code.', 'stock[tea] = 40', () => { s.show(k); s.mv(k, 91, 90, .4, .2); s.cls(h, 'mbox on', .6); s.txt(n, '8,213', .8); s.pop(n, .8); s.w(1.1); });
    s.step('The number divided by the number of buckets leaves a rest. The rest is the bucket: 8,213 by 5 leaves 3.', 'stock[tea] = 40', () => { s.txt(r, '8213 % 5 = 3'); s.pop(r); s.cls(B[3], 'chan on', .4); s.show(e[0], .5); s.pop(e[0], .6); s.w(1); });
    s.step('Reading goes the same way: compute, jump to bucket 3, done. It takes the same time with 10 or 10 million entries.', 'stock[new Sku', () => { s.flow([[166, 136], [212, 190]], 'TEA', 'val', .5); s.cls(e[0], 'run', .5); s.pop(e[0], .5); s.txt(foot, 'no searching', .6); s.w(1); });
    s.step('SALT lands in bucket 1. RICE also gives 3: a collision. Both lie in one bucket, and `Equals` decides which one you meant.', 'record Sku', () => { s.cls(e[0], 'ready'); s.cls(B[3], 'chan'); s.txt(k, 'RICE'); s.txt(n, '4,408'); s.txt(r, '4408 % 5 = 3'); s.show(e[1], .1); s.show(e[2], .4); s.cls(B[3], 'chan warn', .5); s.txt(foot, 'same bucket, then Equals', .6); s.w(1.1); });
    s.step('A class without its own `GetHashCode` gives a different number for each object. Same text, other bucket: not found.', 'bad.ContainsKey', () => { s.cls(B[3], 'chan'); s.txt(k, 'TEA'); s.txt(n, '6,120'); s.txt(r, 'bucket 0'); s.flow([[166, 136], [212, 46]], 'TEA', 'err', .5, .2); s.cls(B[0], 'chan err', .7); s.shake(B[0], .7); s.txt(foot, 'use a record as key', .8); s.w(1.3); });
  }
};
