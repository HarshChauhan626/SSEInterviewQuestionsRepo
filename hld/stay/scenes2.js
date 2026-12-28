SC.saga = {
  h: 404, alt: 'A conductor leads a booking through four steps. If one says no, it goes back. If it crashes, it goes on from the saved step',
  params: [{ k: 'x', label: 'What happens?', opts: ['all goes well', 'the hotel says no', 'a crash'], def: 'the hotel says no' }],
  build(s) {
    const x = s.p.x, C = s.node(84, 62, 'workflow', 'conductor', null, 'mbox', 108, 70), J = s.box(196, 27, 192, 70, 'saved', null, 'chan'), jt = s.t(292, 78, 'b_5: step 0', 'mono'), Y = [122, 178, 234, 290], F = ['reserve money', 'confirm room', 'take money', 'write “booked”'], K = ['free money', 'cancel room', 'no way back', 'must succeed'], B = Y.map((y, i) => s.box(12, y, 200, 46, null, null, 'pbox')), T = Y.map((y, i) => s.t(28, y + 28, F[i], 'nm sm', 'start')), U = Y.map((y, i) => s.box(232, y, 156, 46, null, null, i < 2 ? 'pbox' : 'chip')), V = Y.map((y, i) => s.t(310, y + 28, K[i], i < 2 ? 'nm sm' : 'lb')), foot = s.t(200, 380, '', 'big');
    LINK(s, C, J, 'ar');
    const save = (n, at) => { s.txt(jt, 'b_5: step ' + n, at); s.pop(jt, at); }, doit = (i, at) => { s.cls(B[i], 'pbox on', at); s.pop(B[i], at, 1.04); s.cls(B[i], 'pbox ok', at + .6); save(i + 1, at + .7); };
    s.step('Four services must agree: money, hotel, money again, our own booking. No database can do all this in one step. So one part conducts.', null, () => { s.pop(C, .1); B.forEach((b, i) => s.pop(b, .3 + i * .1, 1.04)); s.w(1); });
    s.step('For each step, the way back is planned before. The money is only reserved at first, because freeing it costs nothing.', "undo: 'free money'", () => { doit(0, .1); s.pop(U[0], .5, 1.04); s.w(1.2); });
    if (x === 'the hotel says no') {
      s.step('The hotel answers: no, this room has just been sold at the reception.', null, () => { s.cls(B[1], 'pbox on', .1); s.cls(B[1], 'pbox err', .7); s.shake(B[1], .7); s.w(1.2); });
      s.step('The conductor turns around and writes this down first. It undoes what has been done, from the last step to the first.', "s.going = 'back'", () => { s.txt(jt, 'b_5: back, 1', .1); s.pop(jt, .1); s.cls(U[0], 'pbox on', .6); s.pop(U[0], .6, 1.04); s.cls(U[0], 'pbox ok', 1.1); s.cls(B[0], 'pbox', 1.1); s.txt(jt, 'b_5: back, 0', 1.2); s.w(1.5); });
      s.step('The nights are given back, the guest gets a clear message, and no money has moved.', null, () => { s.txt(jt, 'b_5: failed', .2); s.txt(foot, 'half done is never the end', .4); s.w(.9); }); return;
    }
    if (x === 'a crash') {
      s.step('The hotel has confirmed. But before the conductor writes that down, its server dies.', null, () => { s.cls(B[1], 'pbox on', .1); s.cls(C, 'mbox err', .6); s.shake(C, .7); s.w(1.2); });
      s.step('Another server finds the booking: step 1, not touched for a minute. It takes over.', 'await store.load(id)', () => { s.cls(C, 'mbox ok', .2); s.pop(C, .2); s.pop(jt, .5); s.w(.9); });
      s.step('It does not know whether the hotel was asked. So it asks again with the same number. The hotel recognises it: already confirmed.', '`${id}:${s.step}`', () => { s.pop(B[1], .1, 1.04); s.cls(B[1], 'pbox ok', .6); save(2, .7); s.txt(foot, 'same number, same answer', .8); s.w(1.2); });
      s.step('Then it goes on as if nothing had happened. The guest has only waited a little longer.', null, () => { doit(2, .1); doit(3, 1); s.w(2); }); return;
    }
    s.step('The hotel confirms. From here, cancelling could cost money, but it is still possible.', null, () => { doit(1, .1); s.w(1.1); });
    s.step('Now the money is taken. This is the decision. After it, there is no going back, only forward.', 'last: true', () => { doit(2, .1); s.pop(U[2], .5, 1.04); s.txt(foot, 'the point of no return', .8); s.w(1.2); });
    s.step('The last step only writes in our own database. If it fails, it is tried again until it works. It must never undo the payment.', "name: 'write booked'", () => { doit(3, .1); s.txt(foot, 'booked', .8); s.pop(foot, .8); s.w(1.2); });
  }
};

SC.news = {
  h: 372, alt: 'The booking and its message are written together. A helper sends the message later',
  build(s) {
    const S = s.node(56, 70, 'server', 'booking', null, 'mbox', 92, 66), D = s.box(130, 24, 258, 116, 'database', null, 'chan'), R = [s.box(142, 58, 236, 32, null, null, 'pbox'), s.box(142, 98, 236, 32, null, null, 'pbox')], rt = [s.t(154, 79, 'bookings: b_5 paying', 'mono', 'start'), s.t(154, 119, 'outbox: empty', 'mono', 'start')], H = s.node(200, 206, 'inbox', 'helper', null, 'mbox', 88, 66), O = [['mail', 'mail'], ['search', 'search index'], ['chart-line', 'statistics']].map(([ic, t], i) => s.node(66 + i * 134, 308, ic, t, null, 'chip', 108, 62)), foot = s.t(200, 362, '', 'nm');
    s.step('The booking is final. Now three others must hear of it: the mail, the search index and the statistics.', null, () => { s.pop(O, .1); s.w(.7); });
    s.step('The simple way: write the booking, then send a message. If the server dies exactly in between, nobody ever hears of it. The guest gets no mail.', null, () => { s.pkt([104, 60], [140, 74], '', 'val', .4, .1); s.txt(rt[0], 'bookings: b_5 booked', .5); s.cls(S, 'mbox err', .9); s.shake(S, 1); s.txt(foot, 'booked, but nobody knows', 1.2); s.w(1.5); });
    s.step('Better: the message is a row in the same database. Both are written in one transaction, so there are both or none.', 'INSERT INTO outbox', () => { s.cls(S, 'mbox', .05); s.txt(foot, '', .05); s.pop(R[0], .3, 1.03); s.txt(rt[1], 'outbox: b_5 booked', .4); s.pop(R[1], .4, 1.03); s.cls(R, 'pbox ok', .6); s.w(1.1); });
    s.step('A helper reads the outbox and sends the message on. Each of the three takes it in its own time.', 'SKIP LOCKED', () => { s.pkt([200, 134], [200, 172], 'b_5', 'ready', .4, .1); O.forEach((o, i) => GO(s, H, o, 'b_5', 'done', .5, .7 + i * .15)); s.w(1.7); });
    s.step('Only then does it tick the row. If it dies before, it sends the same message again. So each reader must notice what it already has.', 'SET sent = true', () => { s.txt(rt[1], 'outbox: b_5 sent', .3); s.pop(R[1], .3, 1.03); s.cls(O, 'chip ok', .5); s.txt(foot, 'perhaps twice, but never lost', .7); s.w(1.1); });
  }
};

SC.cancel = {
  h: 384, alt: 'A guest cancels twice by mistake. The nights go back once and the money goes back once',
  params: [{ k: 'd', label: 'Days before arrival', opts: [10, 3, 0], def: 10 }],
  build(s) {
    const d = s.p.d, pct = d === 10 ? 100 : d === 3 ? 50 : 0, back = 12900 * pct / 100, A = s.node(56, 66, 'user', 'Asha', null, 'pbox', 88, 66), K = s.box(128, 28, 260, 76, 'booking b_5', null, 'donebox'), kt = s.t(258, 84, 'booked, ₹12,900', 'mono'), N = [0, 1, 2].map(i => s.box(24 + i * 122, 140, 108, 60, ['Fri', 'Sat', 'Sun'][i], null, 'donebox', { c: 1 })), nt = [0, 1, 2].map(i => s.t(78 + i * 122, 191, 'sold', 'lb')), full = s.bar(24, 248, 352, 18, 'done', 352), bl = s.t(24, 238, 'her money', 'lb', 'start'), bn = s.t(376, 238, '₹12,900 paid', 'mono', 'end'), msg = s.t(200, 304, '', 'nm sm'), foot = s.t(200, 362, '', 'big');
    s.step(`Asha cannot travel. It is ${d ? d + ' days' : 'the day'} ${d ? 'before' : 'of'} the arrival. The rules were shown when she booked, and they are stored with the booking.`, null, () => { s.pop(kt, .2); s.txt(msg, ['full refund until 7 days before'][0], .4); s.w(.8); });
    s.step('She presses “cancel”. The booking changes from booked to cancelled, but only if it is still booked.', "AND state = 'booked'", () => { s.pkt([102, 66], [128, 66], 'x', 'val', .4, .1); s.txt(kt, 'cancelled', .5); s.pop(kt, .5); s.cls(K, 'chip', .5); s.w(1); });
    s.step('In the same step, all three nights are free again. Somebody else can book them at once.', 'SET sold = sold - 1', () => { N.forEach((n, i) => { s.cls(n, 'chan', .1 + i * .2); s.txt(nt[i], 'free', .1 + i * .2); s.pop(nt[i], .1 + i * .2); }); s.w(1); });
    s.step(pct ? `The refund is a message in the outbox. It takes days at the bank, so the screen says so: ₹${back.toLocaleString('en-US')} are on the way.` : 'On the last day nothing is paid back. The room is still free for others, and the screen says clearly why there is no money.', "'refund'", () => { s.wd(full, 352 * pct / 100, .6, .2); s.txt(bn, `₹${back.toLocaleString('en-US')} back`, .7); s.txt(msg, pct + ' percent goes back', .5); s.w(1.2); });
    s.step('Her finger was nervous and pressed twice. The second time, no row is in the state “booked”. So nothing happens twice.', 'only once', () => { s.pkt([102, 66], [128, 66], 'x', 'err', .4, .1); s.shake(K, .6); s.txt(foot, 'one booking, one way back', .8); s.w(1.2); });
  }
};
const STN = { app: [56, 50, 'smartphone', 'app'], srch: [200, 50, 'search', 'search', 'index', 'chan'], sup: [344, 50, 'building', 'suppliers', 'others'], pr: [344, 162, 'coins', 'prices', 'Redis', 'mbox'], bk: [200, 162, 'workflow', 'booking', 'conductor', 'mbox', 96], pay: [56, 162, 'credit-card', 'payment'], db: [200, 274, 'database', 'database', 'nights, bookings', 'chan', 116], job: [56, 274, 'timer', 'end old holds', null, 'pbox', 100], log: [344, 274, 'list-ordered', 'log', null, 'chan'], msg: [344, 374, 'mail', 'mail, tickets', null, 'pbox', 100] };
SC.grow = GROW('The booking drawing grows from three boxes to ten', STN, [
  { cap: 'Three boxes: app, booking, database. For one hotel this is enough, and the most important part is already here.', add: ['app', 'bk', 'db'], link: [['app', 'bk'], ['bk', 'db']], go: [['app', 'bk', 'book'], ['bk', 'db', 'nights']], foot: 'start with what must be right' },
  { cap: 'Problem: for each booking there are a hundred searches, with words, places and dates. They get their own index.', add: ['srch'], link: [['app', 'srch']], go: [['app', 'srch', 'Goa?', 'ready'], ['srch', 'app', '40', 'done']], foot: 'searching never touches the bookings' },
  { cap: 'Problem: paying takes minutes. So the nights are held, and a job ends old holds.', add: ['pay', 'job'], link: [['bk', 'pay'], ['job', 'db']], go: [['bk', 'pay', 'reserve'], ['job', 'db', 'free', 'ready']], foot: 'held is not sold' },
  { cap: 'Problem: many rooms belong to other companies. Their computers are slow, so prices are kept in Redis and asked again before booking.', add: ['sup', 'pr'], link: [['pr', 'sup'], ['bk', 'pr']], go: [['pr', 'sup', '?', 'ready'], ['sup', 'pr', '₹', 'done']], foot: 'show quickly, check before money' },
  { cap: 'Problem: others want to know about each booking. The message is written together with the booking, and sent through a log.', add: ['log', 'msg'], link: [['db', 'log'], ['log', 'msg']], go: [['db', 'log', 'b_5', 'done'], ['log', 'msg', 'b_5', 'done']], foot: 'mail, index and statistics listen' }]);
SC.fails = FAILS('A part of the booking system fails, and searching, booking and an old booking keep working or stop', { srch: [60, 50, 'search', 'search', null, 'chan', 100], bk: [204, 50, 'workflow', 'booking', null, 'mbox', 100], sup: [344, 50, 'building', 'supplier', null, 'pbox', 96], pay: [60, 164, 'credit-card', 'payment', null, 'pbox', 100], db: [204, 164, 'database', 'database', null, 'chan', 100], cp: [344, 164, 'database', 'its copy', null, 'chan', 96] },
  [['srch', 'bk', 'dash'], ['bk', 'sup'], ['bk', 'pay'], ['bk', 'db'], ['db', 'cp']], ['search for a hotel', 'book a room', 'show my booking'], {
  'the payment service': [
    { cap: 'Nobody knows whether the money was reserved. So we do not say “failed”. The booking stays at “paying”, and the nights stay held.', dead: ['pay'], rows: ['works', 'waits', 'works'], foot: '“I do not know” is a real answer' },
    { cap: 'The conductor asks again with the same number, first after seconds, then after minutes. The guest sees: “We will write to you.”', hot: ['bk'], rows: ['works', 'waits', 'works'], foot: 'the same number, so never twice' },
    { cap: 'Payment is back, and every open booking goes on from its saved step. If it takes too long, free everything and say sorry.', back: ['pay'], go: [['bk', 'pay', 'again?']], rows: ['works', 'works', 'works'], foot: 'set a limit, for example 30 minutes' }],
  'the database': [
    { cap: 'No night can be held, so nobody can book. Searching goes on, because the index is a separate copy.', dead: ['db'], rows: ['works', 'stops', 'stops'], foot: 'no booking without the truth' },
    { cap: 'The copy takes over. Each booking is only confirmed when the copy has it too, so no booking is lost.', back: ['cp'], rows: ['works', 'works', 'works'], foot: '120 bookings a second: waiting is fine' }],
  'one supplier': [
    { cap: 'Company C does not answer. Its prices are shown from memory, marked as “from”. All other hotels are not affected.', dead: ['sup'], rows: ['works', 'only small', 'works'], foot: 'one of many, not all' },
    { cap: 'After many errors we stop asking C for a minute. Otherwise all our requests would wait for a computer that does not answer.', hot: ['bk'], rows: ['works', 'only small', 'works'], foot: 'this is called a circuit breaker' },
    { cap: 'One careful question after a minute. C answers, and its rooms can be booked again.', back: ['sup'], go: [['bk', 'sup', '?', 'ready']], rows: ['works', 'works', 'works'], foot: 'try with one, not with all' }],
  'the search index': [
    { cap: 'Nobody can search. But links from mails, old bookings and the pages of hotels still work.', dead: ['srch'], rows: ['stops', 'works', 'works'], foot: 'separate things fail separately' },
    { cap: 'The index is only a copy. It can be built again from the database. Keep a second one ready, because building takes hours.', back: ['srch'], rows: ['works', 'works', 'works'], foot: 'nothing lives only in the index' }] });
