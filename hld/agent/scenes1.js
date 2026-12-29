SC.play = {
  h: 400, alt: 'An agent works on a refund: the model suggests, our code acts, everything is written into a diary, a person approves',
  params: [{ k: 'x', label: 'What happens?', opts: ['all goes well', 'a crash', 'somebody says no'], def: 'all goes well' }],
  build(s) {
    const x = s.p.x, M = s.node(56, 58, 'brain', 'model', null, 'pbox', 86, 66), W = s.node(200, 58, 'bot', 'worker', null, 'mbox', 92, 66), T = s.node(344, 58, 'wrench', 'tools', null, 'pbox', 86, 66), D = s.box(12, 124, 376, 168, 'diary of run r_5', null, 'chan'), ln = ['1  goal: customer 81, broken lamp', '2  model: look for the order', '3  orders.find: lamp, ₹1,299', '4  model: pay back ₹1,299', '5  a person says yes', '6  money.refund: done'].map((t, i) => s.hide(s.t(30, 168 + i * 21, t, 'mono', 'start'))), foot = s.t(200, 382, '', 'big'), msg = s.t(200, 322, '', 'nm sm');
    const add = (i, at) => { s.show(ln[i], at); s.pop(ln[i], at, 1.03); };
    s.step('A customer writes: my lamp arrived broken. An agent shall solve it. The goal is the first line of its diary.', null, () => { add(0, .3); s.w(.8); });
    s.step('The worker asks the model: what next? The model cannot do anything by itself. It only answers: please look for the order.', null, () => { GO(s, W, M, '?', 'ready', .5, .1); s.cls(M, 'pbox on', .6); GO(s, M, W, 'order?', 'val', .5, .9); s.cls(M, 'pbox', 1.4); add(1, 1.5); s.w(1.8); });
    s.step('The worker does it, with a tool that we have built. The result goes into the diary.', null, () => { GO(s, W, T, 'find 81', 'val', .5, .1); GO(s, T, W, 'lamp', 'done', .5, .8); add(2, 1.4); s.w(1.7); });
    if (x === 'a crash') {
      s.step('Then the worker dies. Its memory is gone. The diary is in the database and still there.', null, () => { s.cls(W, 'mbox err', .1); s.shake(W, .2); s.w(.9); });
      s.step('Another worker reads the three lines and knows as much as the first one. It does not ask the model again for what is already written.', null, () => { s.cls(W, 'mbox ok', .3); s.pop(W, .3); ln.slice(0, 3).forEach((l, i) => s.pop(l, .5 + i * .2, 1.03)); s.txt(msg, 'it goes on at line 4', 1.2); s.w(1.5); });
    }
    s.step('Next question, with everything so far. The model wants to pay back ₹1,299. That is real money, so our code stops here and asks a person.', null, () => { GO(s, W, M, '?', 'ready', .4, .1); GO(s, M, W, 'refund', 'val', .4, .7); add(3, 1.2); s.cls(W, 'mbox warn', 1.3); s.txt(msg, 'waits for a person, without a worker', 1.4); s.w(1.8); });
    if (x === 'somebody says no') { s.step('Tara from the support looks at it and says no: send a new lamp instead. The answer goes into the diary, and the model plans again.', null, () => { s.txt(ln[4], '5  a person says no: send a new one', 0); add(4, .1); s.cls(W, 'mbox', .3); s.txt(msg, '', .3); GO(s, W, M, '?', 'ready', .5, .5); s.txt(ln[5], '6  model: order a new lamp', 0); add(5, 1.2); s.txt(foot, 'a no is also useful news', 1.3); s.w(1.7); }); return; }
    s.step('Tara from the support says yes, two hours later. The run wakes up, and the money is paid back, once.', null, () => { s.txt(msg, '', .1); add(4, .1); s.cls(W, 'mbox on', .3); GO(s, W, T, 'refund', 'val', .5, .5); GO(s, T, W, 'done', 'done', .5, 1.2); add(5, 1.8); s.cls(W, 'mbox ok', 1.8); s.txt(foot, 'the model suggests, the code acts', 2); s.w(2.3); });
  }
};
SC.loop = {
  h: 384, alt: 'The loop of an agent with two limits, steps and money. Without limits it goes round for ever',
  params: [{ k: 'x', label: 'The tool', opts: ['answers', 'is broken'], def: 'is broken' }],
  build(s) {
    const ok = s.p.x === 'answers', A = s.node(74, 70, 'brain', 'ask model', null, 'pbox', 100, 66), B = s.node(326, 70, 'wrench', 'use tool', null, 'pbox', 100, 66), C = s.node(200, 176, 'file-text', 'write down', null, 'chan', 104, 66), k = s.t(14, 256, 'steps', 'lb', 'start'), kb = s.bar(62, 246, 0, 14, 'ready', 230), kt = s.t(388, 257, '0 of 20', 'mono', 'end'), m = s.t(14, 288, 'money', 'lb', 'start'), mb = s.bar(62, 278, 0, 14, 'hot', 230), mt = s.t(388, 289, '₹0 of 50', 'mono', 'end'), foot = s.t(200, 366, '', 'big'), msg = s.t(200, 328, '', 'nm sm');
    s.wire('M126 70H273', 'ar'); s.wire('M300 104L252 146', 'ar'); s.wire('M148 146L100 104', 'ar');
    const lap = (n, r, at) => { GO(s, A, B, 'try', 'val', .3, at); GO(s, B, C, ok ? 'result' : 'error', ok ? 'done' : 'err', .3, at + .3); GO(s, C, A, '', 'ready', .3, at + .6); s.wd(kb, n * 11.5, .2, at + .8); s.txt(kt, n + ' of 20', at + .8); s.wd(mb, r * 4.6, .2, at + .8); s.txt(mt, `₹${r} of 50`, at + .8); };
    s.step('An agent is a loop: ask the model, do what it wants, write the result down, ask again.', null, () => { lap(1, 1, .1); s.w(1.2); });
    if (ok) { s.step('The tool answers. After three rounds, the model does not want another tool. It has its answer, and the loop ends.', '!say.tool', () => { lap(2, 2, .1); lap(3, 4, 1.1); s.cls(A, 'pbox ok', 2.1); s.txt(msg, 'done after 3 of 20 steps', 2.1); s.txt(foot, 'no more wishes: finished', 2.2); s.w(2.5); }); return; }
    s.step('This time the tool is broken. The model reads “error” and does what many people do: it tries the same again.', null, () => { s.cls(B, 'pbox err', .1); lap(2, 3, .1); lap(3, 6, 1.1); s.w(2.2); });
    s.step('And again. Each round costs more than the one before, because the whole talk is sent each time.', null, () => { lap(8, 18, .1); lap(13, 33, 1.1); s.w(2.2); });
    s.step('Our code counts, not the model. At 50 rupees it is over, although there are steps left. The run stops with a clear reason.', "why: 'too expensive'", () => { lap(17, 50, .1); s.cls([A, C], 'pbox err', 1); s.txt(msg, 'stopped: too expensive', 1.1); s.txt(foot, 'every loop needs a limit', 1.3); s.w(1.6); });
  }
};
SC.diary = {
  h: 392, alt: 'After a crash the program runs again from the start. Steps in the diary give their old result, only the missing one is done',
  build(s) {
    const N = ['find order', 'ask model', 'send mail'], Y = i => 52 + i * 54, P = N.map((n, i) => s.box(12, Y(i) - 20, 150, 42, null, null, 'pbox')), pt = N.map((n, i) => s.t(87, Y(i) + 6, n, 'nm sm')), D = s.box(222, 14, 166, 180, 'diary', null, 'chan'), R = ['lamp, ₹1,299', '“Sorry for …”', 'sent'].map((t, i) => s.hide(s.item(t, 305, Y(i) + 14, 'ready', 140))), c = s.t(87, 224, 'cost: ₹0', 'mono'), w = s.node(200, 268, 'bot', 'worker', null, 'mbox', 96, 64), foot = s.t(200, 376, '', 'big'), msg = s.t(200, 328, '', 'nm sm');
    s.step('Three steps. Each result is written down before the program goes on. The model answer cost two rupees.', 'await append({ name, result })', () => { [0, 1].forEach(i => { s.cls(P[i], 'pbox on', .1 + i * .8); s.pkt([164, Y(i)], [230, Y(i) + 10], '', 'val', .3, .4 + i * .8); s.show(R[i], .7 + i * .8); s.cls(P[i], 'pbox ok', .7 + i * .8); }); s.txt(c, 'cost: ₹2', 1.4); s.w(1.8); });
    s.step('Before the mail, the worker dies. Everything in its memory is lost.', null, () => { s.cls(w, 'mbox err', .1); s.shake(w, .2); s.cls(P, 'pbox', .5); s.w(.9); });
    s.step('A new worker starts the same program from the top. “Find order”? It is in the diary. So nothing is done, the old result is used.', 'if (old)', () => { s.cls(w, 'mbox on', .1); s.pop(w, .1); s.pkt([230, Y(0) + 10], [164, Y(0)], '', 'ready', .4, .4); s.pop(R[0], .4, 1.05); s.cls(P[0], 'pbox ok', .8); s.w(1.1); });
    s.step('“Ask model”? Also there. That is important, because the model could say something else the second time, and it costs money.', 'return old.result', () => { s.pkt([230, Y(1) + 10], [164, Y(1)], '', 'ready', .4, .1); s.pop(R[1], .1, 1.05); s.cls(P[1], 'pbox ok', .5); s.txt(msg, 'still ₹2', .5); s.w(.9); });
    s.step('“Send mail” is missing in the diary. Only this step is really done now.', null, () => { s.cls(P[2], 'pbox on', .1); s.pkt([164, Y(2)], [230, Y(2) + 10], '', 'val', .3, .5); s.show(R[2], .8); s.cls(P[2], 'pbox ok', .8); s.txt(foot, 'run again, but do nothing twice', 1); s.w(1.3); });
  }
};
SC.lease = {
  h: 384, alt: 'Worker A borrows a run and hangs. After a minute worker B takes it. A wakes up and may not write any more',
  build(s) {
    const A = s.node(60, 66, 'bot', 'worker A', null, 'mbox', 96, 66), B = s.node(340, 66, 'bot', 'worker B', null, 'mbox', 96, 66), R = s.box(130, 128, 140, 84, 'run r_5', null, 'chan'), o = s.t(200, 178, 'nobody', 'nm'), o2 = s.t(200, 198, '', 'lb'), b = s.bar(60, 238, 0, 14, 'hot', 280), bl = s.t(200, 272, '', 'lb'), D = [0, 1, 2, 3].map(i => s.hide(s.item(i + 1, 140 + i * 40, 304, 'ready', 32))), dl = s.t(20, 308, 'diary', 'lb', 'start'), foot = s.t(200, 366, '', 'big');
    s.step('Worker A borrows the run, for one minute. It writes line 1. While it works, it asks for more time every 20 seconds.', "interval '60 seconds'", () => { GO(s, A, R, 'mine', 'val', .4, .1); s.txt(o, 'A', .5); s.wd(b, 280, .3, .5); s.txt(bl, 'one minute left', .5); s.show(D[0], 1); s.pop(D[0], 1); s.w(1.4); });
    s.step('Then A hangs. It is not dead, it just does not move. Nobody can see the difference from outside. The time runs out.', null, () => { s.cls(A, 'mbox warn', .1); s.wd(b, 0, 1, .2); s.txt(bl, 'time is over', 1.2); s.w(1.5); });
    s.step('Worker B looks for open runs, finds this one, reads the diary and goes on with line 2.', 'owned_till < now()', () => { GO(s, B, R, 'mine', 'val', .4, .1); s.txt(o, 'B', .5); s.pop(o, .5); s.wd(b, 280, .3, .5); s.txt(bl, 'one minute left', .5); s.cls(B, 'mbox on', .5); s.show(D[1], 1); s.pop(D[1], 1); s.w(1.4); });
    s.step('Now A wakes up. It believes that it still owns the run and wants to write as well.', null, () => { s.cls(A, 'mbox on', .1); GO(s, A, R, 'line 3', 'err', .5, .4); s.shake(R, .9); s.w(1.3); });
    s.step('The database checks the owner in the same moment as it writes. A is not the owner, so nothing is written. A stops at once.', 'AND owner = $1', () => { s.cls(A, 'mbox err', .1); s.txt(o2, 'only B may write', .3); s.show(D[2], .7); s.cls(D[2], 'done', .7); s.txt(foot, 'borrowed, never owned', .9); s.w(1.2); });
  }
};
