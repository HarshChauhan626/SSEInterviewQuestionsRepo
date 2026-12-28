SC.access = {
  h: 392, alt: 'A tree of people. Each one sees their own records and everything below them',
  build(s) {
    const P = { head: [200, 44], north: [104, 126], south: [296, 126], meera: [56, 208], ravi: [152, 208], john: [248, 208], tara: [344, 208] }, W = [['head', 'north'], ['head', 'south'], ['north', 'meera'], ['north', 'ravi'], ['south', 'john'], ['south', 'tara']].map(([a, b]) => s.wire(`M${P[a]}L${P[b]}`)), B = {}; for (const k in P) B[k] = s.box(P[k][0] - 42, P[k][1] - 18, 84, 36, k, null, 'pbox', { c: 1 });
    const K = ['meera', 'ravi', 'john', 'tara'], R = K.map((k, i) => [s.tok(i * 2 + 1, P[k][0] - 17, 266, 'idle', 13), s.tok(i * 2 + 2, P[k][0] + 17, 266, 'idle', 13)]), path = s.t(200, 318, '', 'mono'), foot = s.t(200, 368, '', 'big'); s.t(200, 298, 'deals', 'lb');
    s.step('A sales team is a tree. The numbers are deals, and each one belongs to one person.', null, () => { Object.values(B).forEach((b, i) => s.pop(b, i * .07)); s.w(.8); });
    s.step('Meera sees her own deals. That is a simple filter: owner is me.', null, () => { s.cls(B.meera, 'pbox on', .1); s.cls(R[0], 'run', .4); s.pop(R[0], .4); s.w(.9); });
    s.step('Her manager North sees the deals of everybody below: Meera and Ravi. But how does the database know who is below?', null, () => { s.cls(B.meera, 'pbox', .1); s.cls(B.north, 'pbox on', .1); s.cls([W[2], W[3]], 'on', .3); s.cls([...R[0], ...R[1]], 'run', .7); s.w(1.1); });
    s.step('Walking down the tree for each request is slow. So each person stores the whole way from the top, like a folder on a computer.', "'/1/2/5/'", () => { s.txt(path, 'meera = /head/north/meera/', .3); s.pop(path, .3); s.w(.8); });
    s.step('Then “everybody below North” is one question: which ways start like this? An index answers it.', "LIKE '/1/2/%'", () => { s.txt(path, 'starts with /head/north/', .1); s.txt(foot, 'one filter instead of a walk', .5); s.w(.9); });
    s.step('Sometimes Tara helps with one deal of Meera. That is not a place in the tree. It is one extra row: deal 1 is shared with Tara.', null, () => { s.cls([...R[0], ...R[1]], 'idle', .1); s.cls(B.north, 'pbox', .1); s.cls([W[2], W[3]], '', .1); s.cls(B.tara, 'pbox on', .2); s.cls([...R[3]], 'run', .4); s.cls(R[0][0], 'block', .7); s.pop(R[0][0], .7); s.txt(path, 'share: deal 1, tara, may read', .7); s.txt(foot, 'the tree for the rule, rows for exceptions', .9); s.w(1.3); });
  }
};

SC.sla = {
  h: 358, alt: 'A four hour clock for a ticket. It stops at night and while the customer is asked',
  build(s) {
    const X0 = 14, K = 372 / 18, x = h => X0 + h * K, day = [s.box(x(0), 60, 9 * K - 3, 58, null, null, 'lane'), s.box(x(9), 60, 9 * K, 58, null, null, 'lane')]; s.t(x(4.4), 48, 'Monday', 'nm sm'); s.t(x(13.5), 48, 'Tuesday', 'nm sm');
    [[0, '9'], [9, '18|9'], [18, '18']].forEach(([h, t]) => s.t(Math.min(382, Math.max(20, x(h))), 136, t.replace('|', '  '), 'lb')); s.t(x(4.5), 136, '13:30', 'lb'); s.t(x(13.5), 136, '13:30', 'lb');
    const a = s.bar(x(8), 80, 0, 18, 'run'), b = s.bar(x(9), 80, 0, 18, 'run'), p = s.bar(x(10.5), 80, 0, 18, 'mut'), c = s.bar(x(14), 80, 0, 18, 'run'), left = s.t(200, 194, '4:00', 'huge'), lt = s.t(200, 216, 'working hours left', 'lb'), due = s.t(200, 254, '', 'nm'), foot = s.t(200, 338, '', 'big'), n = s.t(200, 286, '', 'mono');
    s.step('The contract says: a first solution within four working hours. The office is open from 9 to 18.', null, () => { s.pop(left, .2); s.w(.6); });
    s.step('A ticket arrives on Monday at 17:00. One hour later, the office closes. One hour is used.', null, () => { s.wd(a, K, .6, .2); s.count(left, 240, 180, .6, .2, v => `${v / 60 | 0}:${String(Math.round(v) % 60).padStart(2, '0')}`); s.txt(due, 'due: Tuesday 12:00', .8); s.w(1.1); });
    s.step('The night does not count. On Tuesday at 9:00 the clock runs again. At 10:30 Meera has a question for the customer.', null, () => { s.wd(b, 1.5 * K, .7, .2); s.count(left, 180, 90, .7, .2, v => `${v / 60 | 0}:${String(Math.round(v) % 60).padStart(2, '0')}`); s.w(1.2); });
    s.step('While we wait for the customer, the clock stops. There is no due time now, only the 90 minutes that are left.', "due_at = NULL", () => { s.wd(p, 3.5 * K, .8, .2); s.txt(due, 'due: none, waiting for customer', .2); s.cls(p, 'mut'); s.w(1.1); });
    s.step('At 14:00 the customer answers. New due time: 14:00 plus 90 minutes. It is calculated once and stored.', 'due_at = add_work_minutes', () => { s.txt(due, 'due: Tuesday 15:30', .3); s.pop(due, .3); s.wd(c, .75 * K, .5, .6); s.count(left, 90, 45, .5, .6, v => `0:${String(Math.round(v)).padStart(2, '0')}`); s.w(1.3); });
    s.step('Every minute, one small query asks: which due times have passed? It does not have to look at millions of tickets, only at the front of an index.', 'WHERE due_at < now()', () => { s.wd(c, 1.5 * K, .5, .1); s.count(left, 45, 0, .5, .1, v => `0:${String(Math.round(v)).padStart(2, '0')}`); s.cls(c, 'err', .7); s.txt(n, 'due_at < now()  →  ticket 7', .8); s.txt(foot, 'late: tell the manager', .9); s.w(1.3); });
  }
};

SC.noisy = {
  h: 330, alt: 'In one line, a small job waits behind a big import. With one line per company, both get their turn',
  build(s) {
    const lab = s.t(12, 30, 'one line for all', 'nm', 'start'), W = s.node(346, 104, 'settings', 'worker', null, 'mbox', 84, 66), B = Array.from({ length: 8 }, (_, i) => s.tok('B', 262 - i * 31, 104, 'vio', 13)), a = s.tok('A', 262 - 8 * 31 + 4, 104, 'ready', 13), n = s.t(200, 272, '', 'nm sm'), foot = s.t(200, 308, '', 'big'), L = [s.box(8, 144, 280, 40, null, null, 'chan'), s.box(8, 194, 280, 40, null, null, 'chan')], T = [s.t(300, 169, 'company A', 'lb', 'start'), s.t(300, 219, 'company B', 'lb', 'start')]; s.hide([...L, ...T]);
    s.step('Company B imports a big file. Eight parts wait for the worker. Then company A wants to send one single e-mail.', null, () => { B.forEach((b, i) => s.pop(b, i * .05)); s.pop(a, .6); s.w(1); });
    s.step('With one line for everybody, A waits until all of B is done. To A, our product looks broken.', null, () => { for (let k = 0; k < 4; k++) { s.mv(B[k], 346, 104, .25, k * .35); s.fade(B[k], 0, .1, k * .35 + .25); B.slice(k + 1).forEach((b, i) => s.mv(b, 262 - i * 31, null, .2, k * .35 + .08)); s.mv(a, 262 - (7 - k) * 31, null, .2, k * .35 + .08); } s.txt(n, 'A waits for 8 parts of B', .4); s.txt(foot, 'who shouts loudest gets everything', .9); s.w(1.7); });
    s.step('Now each company gets its own line.', 'SELECT tenant_id FROM turns', () => { s.txt(lab, 'one line for each'); s.txt(n, ''); s.txt(foot, ''); s.show([...L, ...T], .1); s.mv(a, 262, 164, .5, .3); B.slice(4).forEach((b, i) => s.mv(b, 262 - i * 31, 214, .5, .3)); s.w(1); });
    s.step('The worker takes one part from each line in turn: B, then A, then B again. The rule is: who has waited longest for a turn?', 'ORDER BY last_turn', () => { s.mv(B[5], 262, 214, .2, .3); s.mv(B[6], 231, 214, .2, .3); s.mv(B[7], 200, 214, .2, .3); [[B[4], 0], [a, .6], [B[5], 1.2]].forEach(([o, t]) => { s.mv(o, 346, 104, .4, .1 + t); s.fade(o, 0, .1, .5 + t); }); s.w(2); });
    s.step('A waited for one part instead of eight. And B hardly noticed: one part later in a long import.', null, () => { s.txt(n, 'A waits for 1 part of B', .1); s.txt(foot, 'fair is not the same as first come', .4); s.pop(n, .1); s.w(.8); });
  }
};
