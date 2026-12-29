SC.near = {
  h: 392, alt: 'Viewers ask the nearest edge. The first miss goes to a middle cache and then to our storage. Later viewers are served near them',
  build(s) {
    const S = s.node(200, 48, 'hard-drive', 'our storage', null, 'chan', 104, 62), M = s.node(200, 142, 'server', 'middle', null, 'mbox', 92, 60), E = [90, 310].map((x, i) => s.node(x, 220, 'globe', ['Delhi', 'Chennai'][i], null, 'pbox', 92, 62)), V = [0, 1].map(k => Array.from({ length: 4 }, (_, i) => s.tok('', [90, 310][k] - 48 + i * 32, 292, 'ready', 11))), c = s.t(326, 52, 'read: 0', 'mono'), msg = s.t(200, 330, '', 'nm sm'), foot = s.t(200, 374, '', 'big');
    LINK(s, S, M, 'dash'); E.forEach(e => LINK(s, M, e, 'dash'));
    s.step('Our storage is in one place. The viewers are everywhere. In between there are edge servers, near the people.', null, () => { s.pop(E, .2); s.w(.8); });
    s.step('The first viewer in Delhi wants piece 1. Delhi does not have it, the middle does not have it. So it comes from our storage, once.', null, () => { s.cls(V[0][0], 'run', .1); s.pkt([42, 280], [90, 252], '1?', 'ready', .3, .1); GO(s, E[0], M, '1?', 'ready', .35, .5); GO(s, M, S, '1?', 'ready', .3, .9); GO(s, S, M, '1', 'val', .3, 1.3); GO(s, M, E[0], '1', 'val', .35, 1.7); s.txt(c, 'read: 1', 1.3); s.cls(E[0], 'pbox ok', 2.1); s.cls(V[0][0], 'done', 2.3); s.w(2.6); });
    s.step('The next thousand viewers in Delhi get it from Delhi. That is a short way, and we notice nothing.', null, () => { V[0].slice(1).forEach((t, i) => { s.pkt([90, 252], [74 + i * 32, 280], '', 'done', .25, .1 + i * .15); s.cls(t, 'done', .35 + i * .15); }); s.w(1); });
    s.step('Chennai asks for the first time. Now the middle already has the piece. Our storage is still at one read.', null, () => { GO(s, E[1], M, '1?', 'ready', .35, .1); GO(s, M, E[1], '1', 'val', .35, .6); s.cls(E[1], 'pbox ok', 1); V[1].forEach((t, i) => s.cls(t, 'done', 1.1 + i * .1)); s.w(1.6); });
    s.step('We know which film starts tonight. So it is sent to the edges at night, when the lines are empty. At eight o’clock there is not even a first miss.', null, () => { E.forEach((e, i) => GO(s, M, e, 'tonight', 'vio', .5, .1 + i * .2)); s.txt(msg, 'filled at 4 in the morning', .7); s.txt(foot, 'the film is there before the viewers', 1); s.w(1.4); });
  }
};
SC.key = {
  h: 384, alt: 'The film is encrypted in the CDN. The key comes separately, for this device, after checking the plan',
  params: [{ k: 'x', label: 'Who presses play?', opts: ['Asha, on her TV', 'a third screen', 'a copied link'], def: 'Asha, on her TV' }],
  build(s) {
    const x = s.p.x, U = s.node(56, 70, 'monitor', x === 'a copied link' ? 'stranger' : x === 'a third screen' ? 'tablet' : 'TV', null, 'chip', 88, 66), P = s.node(200, 70, 'server', 'play', null, 'mbox', 88, 66), K = s.node(344, 70, 'key-round', 'keys', null, 'pbox', 88, 66), C = s.node(200, 196, 'globe', 'CDN', null, 'chan', 92, 66), lk = s.item('locked', 200, 252, 'err', 74), scr = s.t(200, 126, x === 'a third screen' ? 'screens: 2 of 2' : 'screens: 0 of 2', 'mono'), msg = s.t(200, 300, '', 'nm sm'), foot = s.t(200, 366, '', 'big');
    if (x === 'a copied link') {
      s.step('A stranger has copied the address of the film from the browser of a friend.', null, () => { GO(s, U, C, 'address', 'err', .6, .1); s.w(.9); });
      s.step('The CDN checks the signature. This address ended an hour ago. And even with a valid one, he would only get locked pieces, because the key is given to a device and not to an address.', 'now > till', () => { s.cls(C, 'chan err', .1); s.shake(C, .2); s.pop(lk, .5); s.txt(msg, 'too late, and still locked', .6); s.txt(foot, 'two locks, not one', .9); s.w(1.3); }); return;
    }
    s.step('Play. Our server asks four things: who is it, which plan, which country, and how many screens are playing?', null, () => { GO(s, U, P, 'play', 'val', .5, .1); s.cls(P, 'mbox on', .6); s.pop(scr, .7); s.w(1.1); });
    if (x === 'a third screen') { s.step('Two screens of this account were seen in the last 90 seconds. So the answer is no, with a clear text: “Stop another device first.”', null, () => { s.cls(P, 'mbox err', .1); s.shake(P, .2); GO(s, P, U, '429', 'err', .5, .5); s.txt(msg, 'the phone and the TV are playing', .6); s.w(1.3); }); s.step('If the TV is switched off, it stops telling us “I am playing”. After 90 seconds its place is free.', null, () => { s.txt(scr, 'screens: 1 of 2', .4); s.pop(scr, .4); s.cls(P, 'mbox ok', .5); s.txt(foot, 'a place ends by itself', .7); s.w(1.1); }); return; }
    s.step('All fine. The TV gets a list of the pieces, with a signature that is valid for some hours.', null, () => { s.txt(scr, 'screens: 1 of 2', .1); GO(s, P, U, 'list', 'ready', .5, .2); s.w(.9); });
    s.step('The pieces come from the CDN. They are locked. Whoever steals them has nothing.', null, () => { GO(s, C, U, 'pieces', 'err', .7, .1); s.pop(lk, .3); s.w(1); });
    s.step('The key comes from another server, packed for this TV only. The film is unlocked in a protected part of the device, and not even the app can read it.', null, () => { s.pkt([344, 36], [56, 36], 'key', 'vio', .8, .1); s.cls(K, 'pbox on', .1); s.cls(U, 'chip ok', 1); s.txt(foot, 'pieces for all, keys for one', 1.1); s.w(1.5); });
  }
};
SC.resume = {
  h: 372, alt: 'Phone and TV report their position. An old message arrives late and must not win',
  build(s) {
    const T = s.node(64, 62, 'monitor', 'TV', null, 'chip', 84, 64), P = s.node(64, 178, 'smartphone', 'phone', null, 'chip', 84, 64), D = s.box(222, 84, 166, 92, 'watched', null, 'chan'), v = s.t(305, 136, 'nothing', 'nm'), v2 = s.t(305, 158, '', 'lb'), film = s.bar(20, 256, 0, 16, 'done', 360), fl = s.t(20, 246, 'the film', 'lb', 'start'), foot = s.t(200, 350, '', 'big'), msg = s.t(200, 302, '', 'nm sm');
    s.step('While the film plays, the TV sends its position every 30 seconds. That is all we need for “continue watching”.', null, () => { s.pkt([108, 62], [220, 116], '21:30', 'val', .5, .1); s.txt(v, 'minute 21', .7); s.txt(v2, 'said at 20:00', .7); s.wd(film, 126, .5, .7); s.w(1.3); });
    s.step('The TV loses its connection. The film plays on from the store, up to minute 25. The message cannot be sent and waits.', null, () => { s.cls(T, 'chip warn', .1); s.shake(T, .2); s.txt(msg, 'waiting on the TV: minute 25, at 20:10', .4); s.w(1); });
    s.step('At nine, Ravi begins again on his phone, because he fell asleep. Now minute 5 is right.', null, () => { s.pkt([108, 178], [220, 144], '5:00', 'val', .5, .1); s.txt(v, 'minute 5', .7); s.txt(v2, 'said at 21:00', .7); s.wd(film, 30, .4, .7); s.w(1.2); });
    s.step('Then the TV is online again and sends its old message: minute 25. It arrives last. But it is older than what we have.', 'EXCLUDED.told_at > watched.told_at', () => { s.cls(T, 'chip', .1); s.pkt([108, 62], [220, 116], '25:00', 'err', .5, .2); s.shake(D, .8); s.pop(v, .9); s.w(1.3); });
    s.step('So we compare when it happened, not when it arrived. Minute 5 stays.', null, () => { s.txt(msg, '20:10 is before 21:00', .1); s.txt(foot, 'the newest event wins, not the last mail', .4); s.w(.8); });
  }
};
const VN = { cre: [56, 50, 'user', 'creator'], up: [200, 50, 'server', 'uploads', null, 'mbox'], raw: [344, 50, 'hard-drive', 'storage', 'originals', 'chan'], db: [56, 162, 'database', 'database', 'films, plans', 'chan', 100], log: [200, 162, 'list-ordered', 'jobs', null, 'chan'], enc: [344, 162, 'cpu', 'workers', 'cut, change', 'mbox'], play: [56, 274, 'server', 'play', 'rights', 'mbox'], key: [200, 274, 'key-round', 'keys', null, 'pbox'], out: [344, 274, 'hard-drive', 'storage', 'pieces', 'chan'], tv: [56, 374, 'monitor', 'viewer'], cdn: [344, 374, 'globe', 'CDN', null, 'pbox'] };
SC.grow = GROW('The video drawing grows from four boxes to eleven', VN, [
  { cap: 'Four boxes: somebody sends a film, it lies in a storage, somebody watches it. For ten friends this is enough.', add: ['cre', 'up', 'raw'], link: [['cre', 'up'], ['up', 'raw']], go: [['cre', 'up', 'film'], ['up', 'raw', 'film']], foot: 'the file goes straight to the storage' },
  { cap: 'Problem: no phone can play every format, and the original is far too large. Workers cut it and change it into several qualities.', add: ['log', 'enc', 'out'], link: [['raw', 'enc'], ['log', 'enc'], ['enc', 'out']], go: [['log', 'enc', 'piece'], ['enc', 'out', '4 qualities', 'done']], foot: 'slow work, nobody waits for it' },
  { cap: 'Problem: millions of viewers, all over the country. The pieces go to a CDN, near the people.', add: ['cdn', 'tv'], link: [['out', 'cdn'], ['cdn', 'tv']], go: [['out', 'cdn', 'pieces'], ['cdn', 'tv', 'pieces', 'done']], foot: 'nearly all data flows here' },
  { cap: 'Problem: who may watch what? The play service checks plan, country and screens, and gives out the list of pieces.', add: ['play', 'db'], link: [['tv', 'play'], ['play', 'db']], go: [['tv', 'play', 'play'], ['play', 'db', 'plan?', 'ready']], foot: 'small answers, large effect' },
  { cap: 'Problem: films from studios must not be copied. The pieces are locked, and the key goes to one device.', add: ['key'], link: [['play', 'key']], go: [['play', 'key', 'may he?', 'ready']], foot: 'only for films that need it' }]);
SC.fails = FAILS('A part of the video system fails, and watching, starting a film and uploading keep working or stop', { play: [60, 50, 'server', 'play', null, 'mbox'], key: [204, 50, 'key-round', 'keys', null, 'pbox'], cdn: [344, 50, 'globe', 'CDN', null, 'pbox'], db: [60, 164, 'database', 'database', null, 'chan', 100], enc: [204, 164, 'cpu', 'workers', null, 'mbox'], out: [344, 164, 'hard-drive', 'pieces', null, 'chan'] },
  [['play', 'key'], ['play', 'db'], ['enc', 'out'], ['out', 'cdn']], ['go on watching', 'start a film', 'new films'], {
  'one CDN': [
    { cap: 'The CDN has a problem in the south. Players there wait for the next piece. They still have about 20 seconds in store.', dead: ['cdn'], rows: ['20 seconds', 'stops', 'works'], foot: 'the store gives us time' },
    { cap: 'The list contains addresses of a second CDN. The player tries it by itself. Most viewers notice nothing.', back: ['cdn'], rows: ['works', 'works', 'works'], foot: 'two companies, one player' }],
  'the play service': [
    { cap: 'Nobody can start a film. But those who are watching have their list, their key and the CDN. They notice nothing.', dead: ['play'], rows: ['works', 'stops', 'works'], foot: 'the film does not come from us' },
    { cap: 'It runs on many machines, so this is rare. If the counting of screens is the problem, we let people watch and count later.', back: ['play'], rows: ['works', 'works', 'works'], foot: 'in doubt, be friendly to the customer' }],
  'the workers': [
    { cap: 'No film is prepared any more. Uploads still arrive and wait in the storage.', dead: ['enc'], rows: ['works', 'works', 'wait'], foot: 'viewers never meet the workers' },
    { cap: 'New machines start and take the open pieces. What was finished stays finished.', back: ['enc'], go: [['enc', 'out', 'pieces', 'done']], rows: ['works', 'works', 'works'], foot: 'cheap machines that may disappear are fine' }],
  'the keys': [
    { cap: 'No new keys. Whoever has one can go on. Free films without a lock can still be started.', dead: ['key'], rows: ['works', 'only free', 'works'], foot: 'so lock only what must be locked' },
    { cap: 'Keys can be valid for some hours, and for downloads for some days. Then a short break does not matter.', back: ['key'], rows: ['works', 'works', 'works'], foot: 'long keys: calm, short keys: safe' }] });
