SC.play = {
  h: 384, alt: 'A click on a short link looks for the long address in memory, then in Redis, then in the database',
  params: [{ k: 'x', label: 'What happens?', opts: ['first click', 'second click', 'it goes viral', 'a wrong code'], def: 'first click' }],
  build(s) {
    const x = s.p.x, U = s.node(52, 70, 'smartphone', 'phone', null, 'chip', 80, 66), R = s.node(200, 70, 'server', 'redirect', null, 'mbox', 92, 66), M = s.box(286, 24, 106, 92, 'own memory', null, 'lane'), C = s.node(122, 206, 'zap', 'Redis', null, 'chan', 92, 66), D = s.node(278, 206, 'database', 'database', null, 'chan', 100, 66), mt = s.t(339, 78, 'empty', 'lb'), ct = s.t(122, 262, 'empty', 'lb'), dt = s.t(278, 262, 'k3Qz8Pa', 'lb'), msg = s.t(200, 306, '', 'nm sm'), foot = s.t(200, 362, '', 'big');
    LINK(s, U, R, 'dash'); LINK(s, R, M, 'dash'); LINK(s, R, C, 'dash'); LINK(s, R, D, 'dash');
    const hit = 'https://shop.in';
    if (x === 'second click') { s.txt(ct, 'k3Qz8Pa', 0); }
    if (x === 'it goes viral') { s.txt(ct, 'k3Qz8Pa', 0); s.txt(mt, 'k3Qz8Pa', 0); }
    s.step(x === 'a wrong code' ? 'Somebody tries a code that was never given out.' : 'Somebody taps a short link. The phone only knows seven characters. It asks us for the real address.', null, () => { GO(s, U, R, x === 'a wrong code' ? 'aaaaaaa' : 'k3Qz8Pa', 'val', .6, .1); s.cls(R, 'mbox on', .6); s.w(1); });
    if (x === 'first click' || x === 'a wrong code') {
      s.step('The server looks in its own memory. Nothing there. It asks Redis. Nothing there either.', null, () => { GO(s, R, M, '?', 'ready', .4, .1); s.shake(M, .5); GO(s, R, C, '?', 'ready', .5, .9); s.shake(C, 1.4); s.w(1.9); });
      if (x === 'a wrong code') {
        s.step('So the database must answer. It does not know the code: 404.', null, () => { GO(s, R, D, '?', 'ready', .5, .1); s.shake(D, .6); GO(s, D, R, 'none', 'err', .5, 1); GO(s, R, U, '404', 'err', .5, 1.6); s.w(2.2); });
        s.step('Remember the “no” as well, for one minute. Otherwise a program that tries wrong codes reaches the database each time.', null, () => { GO(s, R, C, 'none', 'err', .5, .1); s.txt(ct, 'aaaaaaa: none', .6); s.txt(mt, 'aaaaaaa: none', .7); s.txt(foot, 'a stored no is also an answer', .8); s.w(1.2); }); return;
      }
      s.step('So this one time, the database answers. It is the slowest of the three, but it always knows.', null, () => { GO(s, R, D, '?', 'ready', .5, .1); s.cls(D, 'chan on', .5); GO(s, D, R, hit, 'done', .6, .8); s.w(1.8); });
      s.step('The person is sent on at once. On the way, the address is written into both fast places.', null, () => { s.cls(D, 'chan', .1); GO(s, R, U, '302', 'done', .5, .1); GO(s, R, C, 'keep', 'ready', .5, .4); s.txt(ct, 'k3Qz8Pa', .9); s.txt(mt, 'k3Qz8Pa', 1); s.txt(foot, 'slow once, then fast', 1); s.w(1.4); });
      return;
    }
    if (x === 'second click') {
      s.step('Another server gets this click. Its own memory is empty, but Redis is shared by all servers, and it knows the code.', null, () => { GO(s, R, M, '?', 'ready', .4, .1); s.shake(M, .5); GO(s, R, C, '?', 'ready', .5, .9); s.cls(C, 'chan ok', 1.4); GO(s, C, R, hit, 'done', .6, 1.5); s.w(2.2); });
      s.step('The database has not noticed anything. Most clicks end here or earlier.', null, () => { GO(s, R, U, '302', 'done', .5, .1); s.txt(mt, 'k3Qz8Pa', .3); s.txt(foot, 'the database sleeps', .6); s.w(1.1); });
      return;
    }
    s.step('A film star shares the link. A hundred thousand people tap in the same second.', null, () => { for (let i = 0; i < 7; i++) GO(s, U, R, '', 'val', .4, .1 + i * .15); s.txt(msg, '100,000 clicks a second', .2); s.w(1.6); });
    s.step('They all want the same code. One Redis machine would be busy with one key. But each server keeps it in its own memory for five seconds.', null, () => { GO(s, R, M, '?', 'ready', .4, .1); s.cls(M, 'lane on', .5); for (let i = 0; i < 6; i++) GO(s, R, U, '', 'done', .4, .7 + i * .15); s.w(2); });
    s.step('So each server asks Redis once in five seconds, not thousands of times. More servers can stand next to each other.', null, () => { GO(s, R, C, '1', 'ready', .5, .1); GO(s, C, R, hit, 'done', .5, .7); s.txt(msg, 'Redis: 1 question per server in 5 s', .7); s.txt(foot, 'the hottest link is the easiest', .9); s.w(1.4); });
  }
};

SC.code = {
  h: 366, alt: 'The number 1,000,000 is divided by 62 again and again. Each rest becomes one character',
  build(s) {
    const n = s.t(200, 52, '1,000,000', 'huge'), sub = s.t(200, 78, 'a number from a counter', 'lb'), rows = [['1,000,000', '16,129', 2, '2'], ['16,129', '260', 9, '9'], ['260', '4', 12, 'c'], ['4', '0', 4, '4']], R = rows.map(([a, b, r], i) => { const y = 116 + i * 34; return s.hide([s.t(20, y, `${a} ÷ 62`, 'mono', 'start'), s.t(196, y, `= ${b}`, 'mono', 'start'), s.t(330, y, `rest ${r}`, 'mono', 'end')]); }), T = rows.map(([, , , c], i) => s.hide(s.item(c, 368, 111 + i * 34, 'val', 30))), sl = s.slots(83, 288, 7, 39, 32, 32), Z = [0, 1, 2].map(i => s.hide(s.item('0', 83 + i * 39, 288, 'idle', 30))), foot = s.t(200, 346, '', 'big');
    s.step('Every new link gets the next number. Now the number must become short text.', null, () => { s.pop(n, .2); s.w(.7); });
    s.step('We have 62 characters: ten digits, 26 small and 26 capital letters. Divide by 62. The rest is a number from 0 to 61, so it is one character.', 'ABC[n % 62]', () => { s.show(R[0], .1); s.show(T[0], .7); s.pop(T[0], .8); s.w(1.2); });
    s.step('Go on with what is left, until nothing is left. Rest 9 is the character 9, rest 12 is the letter c.', 'n = Math.floor(n / 62)', () => { [1, 2, 3].forEach(i => { s.show(R[i], .1 + (i - 1) * .5); s.show(T[i], .4 + (i - 1) * .5); }); s.w(1.8); });
    s.step('Read the characters from the last to the first: 4c92. Seven digits have become four characters.', null, () => { [3, 2, 1, 0].forEach((i, k) => s.mv(T[i], 200 + k * 39, 288, .5, .1 + k * .2)); s.w(1.4); });
    s.step('Zeros in front make all codes equally long: seven characters. That is enough for 3.5 trillion links.', 'padStart(7', () => { s.show(Z, .1); s.txt(foot, '62 × 62 × … seven times', .5); s.pop(foot, .6); s.w(1.1); });
  }
};

SC.block = {
  h: 376, alt: 'Three servers each take a block of a thousand numbers from one row in the database and then work alone',
  build(s) {
    const X = [72, 200, 328], D = s.box(116, 18, 168, 66, null, null, 'chan'), dt = s.t(200, 40, 'next number', 'lb'), n = s.t(200, 70, '1', 'nm'), S = X.map((x, i) => s.node(x, 168, 'server', 'server ' + 'ABC'[i], null, 'mbox', 98, 66)), bl = X.map(x => s.t(x, 224, '', 'mono')), tr = X.map(x => s.bar(x - 50, 238, 0, 12, 'done', 100)), use = X.map(x => s.t(x, 272, '', 'lb')), msg = s.t(200, 306, '', 'nm sm'), foot = s.t(200, 356, '', 'big'); S.forEach(o => LINK(s, D, o, 'dash'));
    s.step('Three servers make short links at the same time. If each counts for itself, all of them begin with 1, and two links get the same code.', null, () => { s.pop(S, .2); X.forEach((_, i) => s.txt(use[i], 'link 1', .4)); s.txt(foot, 'three times the same code', .6); s.w(1.1); });
    s.step('If they ask the database for every single link, the numbers are right. But each link waits for the same row.', null, () => { use.forEach(o => s.txt(o, '', .1)); s.txt(foot, '', .1); S.forEach((o, i) => { GO(s, o, D, '+1', 'val', .4, .1 + i * .35); s.txt(n, i + 2, .5 + i * .35); }); s.w(1.5); });
    s.step('So a server takes a thousand numbers at once. It is one UPDATE. The row is locked for a moment, so nobody can get the same block.', 'SET next_no = next_no + 1000', () => { s.txt(n, '1', .05); S.forEach((o, i) => { GO(s, o, D, '+1000', 'val', .4, .1 + i * .5); s.txt(n, (i + 1) + ',001', .5 + i * .5); s.txt(bl[i], ['1–1000', '1001–2000', '2001–3000'][i], .7 + i * .5); }); s.w(2); });
    s.step('Now each server counts alone in its memory. No waiting, no questions. The database sees one call for a thousand links.', null, () => { tr.forEach((b, i) => s.wd(b, [60, 35, 80][i], .9, .1 + i * .1)); [600, 350, 800].forEach((v, i) => s.txt(use[i], v + ' used', .9)); s.w(1.3); });
    s.step('Server B crashes. Its last 650 numbers are lost. That does not matter: there are trillions. It starts again and takes a new block.', null, () => { s.cls(S[1], 'mbox err', .1); s.shake(S[1], .2); s.txt(msg, '1351–2000 are never used', .5); s.cls(S[1], 'mbox ok', 1.1); GO(s, S[1], D, '+1000', 'val', .4, 1.2); s.txt(n, '4,001', 1.6); s.txt(bl[1], '3001–4000', 1.8); s.wd(tr[1], 0, .2, 1.8); s.txt(use[1], '0 used', 1.8); s.txt(foot, 'gaps are cheap, doubles are not', 1.9); s.w(2.3); });
  }
};

SC.guess = {
  h: 372, alt: 'Neighbouring numbers give neighbouring codes. After mixing with a secret key they look unrelated',
  build(s) {
    const rows = [['1000', '00000g8', 'JEfbFep'], ['1001', '00000g9', 'Cp3rytF'], ['1002', '00000ga', 'fFHCrOa']], N = rows.map(([a], i) => s.item(a, 58, 60 + i * 50, 'ready', 64)), M = s.node(182, 110, 'shuffle', 'mix', null, 'mbox', 78, 70), K = s.tok('key', 182, 34, 'vio', 18), O = rows.map(([, b], i) => s.item(b, 324, 60 + i * 50, 'idle', 104)), th = s.node(200, 246, 'bot', 'somebody else', null, 'chip', 118, 66), msg = s.t(200, 304, '', 'nm sm'), foot = s.t(200, 352, '', 'big'); s.hide([M, K]); s.hide(O);
    const w = rows.map((_, i) => s.wire(`M92 ${60 + i * 50}H268`, 'dash'));
    s.step('Three links in a row have the numbers 1000, 1001 and 1002. Their codes are neighbours too.', null, () => { s.show(O, .3); s.pop(O, .4); s.w(1); });
    s.step('So somebody sees 00000g8, tries 00000g9 and opens a link that was meant for another person. A small program reads them all.', null, () => { s.cls(th, 'chip err', .1); [1, 2].forEach((i, k) => { s.cls(O[i], 'err', .3 + k * .4); s.pop(O[i], .35 + k * .4); }); s.txt(foot, 'count up, read everything', .6); s.w(1.4); });
    s.step('So the number is mixed first, with a key that only we know. Two halves are stirred into each other, four times.', 'for (let round', () => { s.txt(foot, '', .1); s.cls(th, 'chip', .1); s.cls(O, 'idle', .1); s.fade(w, 0, .2, .1); s.show([M, K], .3); s.pop(M, .4); N.forEach((o, i) => s.pkt([92, 60 + i * 50], [146, 110], '', 'ready', .4, .6 + i * .2)); s.w(1.8); });
    s.step('Now three neighbours look like strangers. And no two numbers can give the same code, because every step can be undone.', 'left ^ noise', () => { rows.forEach(([, , c], i) => { s.pkt([222, 110], [270, 60 + i * 50], '', 'val', .4, .1 + i * .2); s.cls(O[i], 'val', .5 + i * .2); s.txt(O[i], c, .5 + i * .2); }); s.w(1.4); });
    s.step('Guessing is now a lottery. With 600 million links, only one try in about 5,900 finds one. And we limit wrong tries for each address.', null, () => { s.cls(th, 'chip warn', .1); s.shake(th, .3); s.txt(msg, '1 hit in about 5,900 tries', .3); s.txt(foot, 'hard to guess, but not secret', .7); s.w(1.1); });
  }
};
