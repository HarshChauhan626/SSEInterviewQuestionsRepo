DG.bigpicture = PLAN([['0', 'Ask and count', 'own money, or between banks?', 'message-square'], ['8', 'Draw', 'payments, ledger, bank', 'boxes'], ['18', 'Go deep', 'entries, locks, no answer', 'layers'], ['35', 'Harder questions', 'refunds, a big shop, fraud', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(446, 'App to payment service, ledger in the middle, UPI and banks on the right, checks below', {
  app: [56, 50, 'smartphone', 'app'], pay: [200, 50, 'server', 'payments', 'states', 'mbox'], upi: [344, 50, 'network', 'UPI, banks'],
  risk: [56, 164, 'shield-check', 'risk check', null, 'mbox'], led: [200, 164, 'database', 'ledger', 'the truth', 'pbox on'], ask: [344, 164, 'refresh-cw', 'ask again', null, 'mbox'],
  out: [200, 272, 'inbox', 'events', null, 'chan'], file: [344, 272, 'file-text', 'bank file'], msg: [56, 272, 'bell', 'messages'], rec: [344, 376, 'scale', 'compare', null, 'mbox'], ppl: [200, 376, 'users', 'finance team', null, 'pbox', 104] },
  [['app', 'pay', 1], ['pay', 'risk', 2], ['pay', 'led', 3], ['pay', 'upi', 4], ['ask', 'upi', 5], ['led', 'out', 6], ['out', 'msg'], ['file', 'rec', 7], ['rec', 'ppl', 8]], 'only the ledger knows who has how much');
DG.ledger = { h: 246, alt: 'Three examples: paying, topping up, a fee',
  draw(s) {
    [['Asha pays the shop', [['Asha', '−250'], ['shop', '+250']]], ['Asha tops up', [['bank', '−400'], ['Asha', '+400']]], ['shop pays a fee', [['shop', '−250'], ['bank', '+245'], ['our fees', '+5']]]].forEach(([t, r], i) => { const x = 70 + i * 130; s.box(x - 62, 14, 124, 158, null, null, i === 0 ? 'pbox on' : 'pbox'); s.t(x, 38, t.split(' ').slice(0, 2).join(' '), 'nm sm'); s.t(x, 56, t.split(' ').slice(2).join(' '), 'nm sm'); r.forEach(([a, b], k) => { s.t(x - 50, 90 + k * 26, a, 'lb', 'start'); s.t(x + 50, 90 + k * 26, b, 'mono', 'end'); }); }); s.t(200, 204, 'each box adds up to zero', 'nm sm'); s.t(200, 228, 'also our own profit is just an account', 'lb');
  } };
DG.order = { h: 224, alt: 'Which accounts are busy and what to do',
  draw(s) {
    [['a person', 'one payment a minute', 'lock the row', 'done'], ['a shop', 'some a second', 'lock the row', 'done'], ['a huge shop', '2,000 a second', 'split into 16 parts', 'block'], ['our fees', 'every payment', 'collect, book each minute', 'block']].forEach(([a, b, c, k], i) => { const y = 30 + i * 40; s.tok('', 16, y - 5, k, 6); s.t(32, y, a, 'nm sm', 'start'); s.t(124, y, b, 'lb', 'start'); s.t(388, y, c, 'nm sm', 'end'); }); s.t(200, 206, 'only split accounts that receive', 'nm sm');
  } };
DG.twice = { h: 226, alt: 'What the service does with a key',
  draw(s) {
    [['key is new', 'book it, store the answer', 'pbox ok'], ['key exists, same content', 'send the stored answer', 'pbox on'], ['key exists, still running', '“please wait”, do not start again', 'pbox warn'], ['key exists, other content', 'refuse', 'pbox err']].forEach(([a, b, c], i) => { const y = 8 + i * 48; s.box(8, y, 384, 42, null, null, c); s.t(22, y + 26, a, 'nm sm', 'start'); s.t(378, y + 26, b, 'lb', 'end'); }); s.t(200, 216, '', 'lb');
  } };
DG.pending = { h: 250, alt: 'States of a payment: created, pending, success, failed, reversed',
  draw(s) {
    const B = [['created', 62, 40, 'pbox'], ['pending', 62, 128, 'pbox warn'], ['success', 244, 84, 'pbox ok'], ['failed', 244, 172, 'pbox err']]; B.forEach(([n, x, y, c]) => s.box(x - 50, y - 21, 100, 42, n, null, c, { c: 1 })); s.arrow('M62 63V103'); s.arrow('M114 120L190 92'); s.arrow('M114 138L190 164'); s.t(306, 80, 'end, only', 'lb', 'start'); s.t(306, 97, 'refund after it', 'lb', 'start'); s.t(306, 168, 'end, money', 'lb', 'start'); s.t(306, 185, 'goes back', 'lb', 'start'); s.t(150, 88, 'yes', 'lb'); s.t(150, 170, 'no', 'lb'); s.t(200, 232, 'from “pending” only facts lead away, never time', 'nm sm');
  } };
DG.recon = { h: 238, alt: 'The four results of the comparison and what to do',
  draw(s) {
    [['both, same amount', '99.99 %', 'done', 'done'], ['both, we were pending', 'some', 'set to success', 'done'], ['only we have it', 'few', 'wait a day, then ask', 'block'], ['only the bank has it', 'few', 'book it or send back', 'err'], ['amounts differ', 'very few', 'a person looks', 'err']].forEach(([a, b, c, k], i) => { const y = 28 + i * 38; s.tok('', 16, y - 5, k, 6); s.t(32, y, a, 'nm sm', 'start'); s.t(226, y, b, 'mono', 'middle'); s.t(388, y, c, 'lb', 'end'); }); s.t(200, 226, 'the shares are examples', 'lb');
  } };
