DG.card = { h: 262, alt: 'Who sees the number of the card: only the card company and the bank',
  draw(s) {
    const n = (x, y, i, t, k) => s.node(x, y, i, t, null, k, 96, 64); n(60, 50, 'smartphone', 'Asha', 'pbox'); n(200, 50, 'credit-card', 'card company', 'pbox warn'); n(340, 50, 'landmark', 'her bank', 'pbox warn'); n(60, 170, 'shopping-cart', 'shop', 'pbox ok'); n(200, 170, 'server', 'we', 'pbox ok'); s.arrow('M112 50H147'); s.arrow('M252 50H287'); s.arrow('M200 86V133'); s.arrow('M147 170H112'); s.t(208, 114, 'token', 'lb', 'start'); s.t(130, 158, 'token', 'lb'); s.t(270, 118, 'number of the card', 'lb', 'start'); s.t(318, 166, 'orange: sees it', 'lb'); s.t(318, 188, 'green: never', 'lb'); s.t(200, 242, 'what you do not have cannot be stolen', 'nm sm');
  } };
DG.risk = { h: 226, alt: 'Two mistakes of a fraud check: stopping an honest person, and letting a thief pass',
  draw(s) {
    [['stops an honest one', ['stands at the till', 'pays with another app', 'never comes back'], 'warn', 100], ['lets a thief pass', ['money is gone', 'we may have to pay', 'trust is gone'], 'err', 300]].forEach(([t, L, c, x]) => { s.box(x - 94, 12, 188, 138, null, null, 'pbox ' + c); s.t(x, 40, t, 'nm sm'); L.forEach((l, i) => s.t(x, 72 + i * 26, l, 'lb')); }); s.t(200, 182, 'both cost something', 'nm sm'); s.t(200, 204, '“ask back” makes both smaller', 'nm sm');
  } };
