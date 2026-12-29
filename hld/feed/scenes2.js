SC.rank = {
  h: 392, alt: 'Four posts get points for what the reader will probably do. Age makes them smaller. Then the order is mixed',
  build(s) {
    const D = [['cat video', 'cats, 1 h', 150, 'ready'], ['another cat', 'cats, 1 h', 146, 'ready'], ['my sister', 'sister, 6 h', 98, 'vio'], ['advertisement', 'shop, 1 h', 180, 'idle']], y = i => 40 + i * 56, G = D.map(([t, d], i) => [s.box(10, y(i), 380, 48, null, null, 'pbox'), s.t(24, y(i) + 20, t, 'nm sm', 'start'), s.t(24, y(i) + 38, d, 'lb', 'start')]), B = D.map((d, i) => s.bar(150, y(i) + 16, 0, 16, ['ready', 'ready', 'done', 'hot'][i], 224)), msg = s.t(200, 290, '', 'nm sm'), foot = s.t(200, 374, '', 'big');
    s.step('About 500 posts could be shown to Ravi. Which ones first? “Newest first” is honest, but he would miss his sister.', null, () => { G.forEach((g, i) => s.pop(g[0], i * .1, 1.02)); s.w(.9); });
    s.step('For each post, a model guesses what Ravi will do: like it, write a comment, or hide it. This gives points.', '4 * post.pComment', () => { [168, 165, 150, 150].forEach((w, i) => s.wd(B[i], w, .5, .1 + i * .1)); s.w(1); });
    s.step('Hiding costs a lot of points. People hide the advertisement often, so it falls.', '20 * post.pHide', () => { s.wd(B[3], 30, .5, .1); s.cls(B[3], 'err', .1); s.w(.9); });
    s.step('Old posts lose points. But Ravi often writes with his sister, and closeness counts double. She is first, although her post is six hours old.', 'me.close[post.author]', () => { s.wd(B[0], 150, .4, .1); s.wd(B[1], 146, .4, .1); s.wd(B[2], 200, .5, .4); s.txt(msg, 'sister, cat, cat, advertisement', .9); s.w(1.3); });
    s.step('At the end, a simple rule: not twice in a row from the same person. The second cat moves down.', 'p.author !== last', () => { s.txt(msg, 'sister, cat, advertisement, cat', .3); s.pop(msg, .3); s.txt(foot, 'points first, then rules', .7); s.w(1.1); });
  }
};
SC.likes = {
  h: 380, alt: 'Many people like the same post. With one counter they stand in line. With sixteen they do not',
  params: [{ k: 'x', label: 'The counter', opts: ['one row', '16 rows'], def: 'one row' }],
  build(s) {
    const one = s.p.x === 'one row', P = Array.from({ length: 8 }, (_, i) => s.tok('', 34 + i * 47, 48, 'ready', 13)), n = one ? 1 : 8, R = Array.from({ length: n }, (_, i) => s.box(one ? 140 : 12 + i * 47, 150, one ? 120 : 43, 54, null, null, 'chan')), T = R.map((_, i) => s.t(one ? 200 : 33 + i * 47, 183, '0', 'mono')), sum = s.t(200, 246, 'likes: 0', 'nm'), msg = s.t(200, 286, '', 'nm sm'), foot = s.t(200, 362, '', 'big');
    s.step('A goal in the last minute. Thousands of people like the same photo in the same second.', null, () => { P.forEach((p, i) => s.pop(p, i * .06)); s.w(.8); });
    if (one) {
      s.step('All of them want to change one row. The database lets only one in. The others wait.', null, () => { s.mv(P[0], 200, 124, .3, .1); P.slice(1).forEach(p => s.cls(p, 'block', .4)); s.cls(R[0], 'chan on', .4); s.txt(T[0], '1', .6); s.w(1); });
      s.step('One after the other. In our test, 40 people reached about 3,300 likes a second, and the line became longer and longer.', null, () => { P.slice(1, 5).forEach((p, i) => { s.mv(p, 200, 124, .2, .1 + i * .3); s.cls(p, 'run', .1 + i * .3); s.fade(P[i], 0, .1, .1 + i * .3); s.txt(T[0], i + 2, .3 + i * .3); }); s.txt(sum, 'likes: 5', 1.4); s.txt(msg, 'about 3,300 a second', 1.4); s.txt(foot, 'one row is one door', 1.5); s.w(1.9); });
      return;
    }
    s.step('Now the counter has 16 rows. Eight of them are drawn here. Each person goes to the row that fits the number of the person.', 'user_id % 16', () => { P.forEach((p, i) => { s.mv(p, 33 + i * 47, 122, .4, .1); s.cls(p, 'run', .3); s.txt(T[i], '1', .6); s.cls(R[i], 'chan on', .6); }); s.w(1.1); });
    s.step('Nobody has to wait for the others. In our test this was more than three times as fast, about 11,200 a second.', null, () => { [2, 3, 4].forEach((v, k) => T.forEach(t => s.txt(t, v, .1 + k * .25))); s.txt(msg, 'about 11,200 a second', .8); s.w(1.1); });
    s.step('The sum is calculated from time to time and kept in memory. The screen says “32 likes”. A second later it may be 40, and nobody minds.', null, () => { s.txt(sum, 'likes: 32', .2); s.pop(sum, .2); s.txt(foot, 'many doors, one sum', .6); s.w(1); });
  }
};
SC.see = {
  h: 384, alt: 'Five numbers from the list are checked. Deleted, blocked and private posts fall out before the screen',
  build(s) {
    const D = [['15', 'deleted', 0], ['14', 'private', 0], ['13', 'blocked me', 0], ['12', 'private, I follow', 1], ['11', 'fine', 1]], y = i => 40 + i * 42, I = D.map(([n], i) => s.item(n, 46, y(i) + 16, 'ready', 48)), T = D.map(([, t], i) => s.t(96, y(i) + 21, '', 'nm sm', 'start')), V = s.wire('M250 30V250', 'dash'), O = s.box(270, 40, 118, 200, 'screen', null, 'chip'), msg = s.t(200, 292, '', 'nm sm'), foot = s.t(200, 366, '', 'big');
    s.step('Ravi’s list was written over the last days. It only contains numbers. Since then, some things have changed.', null, () => { I.forEach((o, i) => s.pop(o, i * .08)); s.w(.9); });
    s.step('Number 15 was deleted an hour ago. We did not look for it in a million lists. We just notice it now.', 'NOT p.deleted', () => { s.txt(T[0], D[0][1], .1); s.cls(I[0], 'err', .4); s.shake(I[0], .4); s.w(1); });
    s.step('The author of 14 has made her account private, and Ravi does not follow her. The author of 13 has blocked him. Both must not appear.', 'NOT EXISTS', () => { [1, 2].forEach((i, k) => { s.txt(T[i], D[i][1], .1 + k * .5); s.cls(I[i], 'err', .4 + k * .5); s.shake(I[i], .4 + k * .5); }); s.w(1.5); });
    s.step('12 is private too, but Ravi follows this person. 11 is fine. These two go to the screen, in the order of the list.', 'ORDER BY l.place', () => { [3, 4].forEach((i, k) => { s.txt(T[i], D[i][1], .1 + k * .3); s.cls(I[i], 'done', .3 + k * .3); s.mv(I[i], 329, 104 + k * 50, .5, .8 + k * .3); }); s.w(1.8); });
    s.step('We wanted twenty and got fewer? Then take more numbers from the list. So always read some more than you need.', null, () => { s.txt(msg, 'read 30, check, show 20', .1); s.txt(foot, 'the list is a hint, this check decides', .4); s.w(.8); });
  }
};
const FDN = { app: [56, 50, 'smartphone', 'app'], feed: [200, 50, 'server', 'feed', 'merge, check', 'mbox'], red: [344, 50, 'zap', 'lists', 'numbers', 'chan'], post: [56, 162, 'server', 'posts', 'writing', 'mbox'], db: [200, 162, 'database', 'database', 'posts, follows', 'chan', 112], hot: [344, 162, 'sparkles', 'stars', 'in memory', 'chan'], img: [56, 274, 'image', 'photos', 'CDN', 'pbox'], log: [200, 274, 'list-ordered', 'log', null, 'chan'], fan: [344, 274, 'workflow', 'helpers', 'spread', 'mbox'], like: [56, 374, 'chart-line', 'likes', null, 'mbox'], rank: [344, 374, 'brain', 'order', null, 'mbox'] };
SC.grow = GROW('The feed drawing grows from three boxes to eleven', FDN, [
  { cap: 'Three boxes: app, feed, database. “Give me the newest posts of all people I follow.” With a thousand people this is a simple query.', add: ['app', 'feed', 'db'], link: [['app', 'feed'], ['feed', 'db']], go: [['app', 'feed', 'feed?', 'ready'], ['feed', 'db', '300 people', 'ready']], foot: 'correct, but slow for many' },
  { cap: 'Problem: a hundred views for each new post. Asking 300 authors each time is too much. So finished lists wait in memory.', add: ['red'], link: [['feed', 'red']], go: [['feed', 'red', 'my list', 'ready'], ['red', 'feed', '20', 'done']], foot: 'one read instead of 300' },
  { cap: 'Problem: who fills the lists? Writing a post must be quick. So the post goes into a log, and helpers spread it.', add: ['post', 'log', 'fan'], link: [['app', 'post'], ['post', 'db'], ['db', 'log'], ['log', 'fan']], go: [['app', 'post', '90'], ['log', 'fan', '90']], foot: 'the author does not wait' },
  { cap: 'Problem: a star with 50 million followers. Do not spread these posts. Keep them in memory and mix them in when somebody reads.', add: ['hot'], link: [['fan', 'hot'], ['feed', 'hot']], go: [['fan', 'hot', '90'], ['hot', 'feed', '90', 'done']], foot: 'spread the many, read the few' },
  { cap: 'Problem: photos are a thousand times larger than text. They go straight to storage and come back from a CDN.', add: ['img'], link: [['post', 'img']], go: [['post', 'img', 'photo']], foot: 'our servers never see a photo' },
  { cap: 'Problem: people want the best first, and they like a lot. Both get their own service, so the feed stays quick.', add: ['like', 'rank'], link: [['fan', 'rank']], go: [['fan', 'rank', 'points', 'ready']], foot: 'extras must not stop the feed' }]);
SC.fails = FAILS('A part of the feed system fails, and reading, posting and the numbers of likes keep working or stop', { feed: [60, 50, 'server', 'feed', null, 'mbox'], red: [204, 50, 'zap', 'lists', null, 'chan'], rank: [344, 50, 'brain', 'order', null, 'mbox'], post: [60, 164, 'server', 'posts', null, 'mbox'], db: [204, 164, 'database', 'database', null, 'chan', 100], fan: [344, 164, 'workflow', 'helpers', null, 'mbox'] },
  [['feed', 'red'], ['red', 'rank', 'dash'], ['post', 'db'], ['db', 'fan'], ['feed', 'db', 'dash']], ['open the feed', 'write a post', 'see new posts'], {
  'the lists in memory': [
    { cap: 'One part of Redis is gone, and with it the lists of some people. They are only copies, so nothing is lost.', dead: ['red'], rows: ['slower', 'works', 'works'], foot: 'a list can be built again' },
    { cap: 'Whoever opens the app gets a new list from the database: the newest posts of everybody that this person follows.', hot: ['feed'], go: [['feed', 'db', '300 people', 'ready']], rows: ['slower', 'works', 'works'], foot: 'not all at once: limit how many we build' },
    { cap: 'The lists are filling again. The helpers write new posts into them as before.', back: ['red'], rows: ['works', 'works', 'works'], foot: 'people who are away do not need one' }],
  'the helpers': [
    { cap: 'Nobody spreads new posts. Everybody can read and write, but the feed stands still.', dead: ['fan'], rows: ['works', 'works', 'waits'], foot: 'the posts wait in the log' },
    { cap: 'The author must at least see the own post. The app adds it by itself.', hot: ['post'], rows: ['works', 'works', 'waits'], foot: 'read your own writing' },
    { cap: 'The helpers are back and work through the log. After some minutes everything is up to date.', back: ['fan'], rows: ['works', 'works', 'works'], foot: 'late, but complete' }],
  'the order': [
    { cap: 'The service that gives points does not answer within a tenth of a second.', dead: ['rank'], rows: ['simpler', 'works', 'works'], foot: 'do not wait for it' },
    { cap: 'Then we show the newest first. Few people notice, and nobody sees an empty screen.', hot: ['feed'], rows: ['simpler', 'works', 'works'], foot: 'a simple answer is better than none' },
    { cap: 'The points are back, and the next page is sorted well again.', back: ['rank'], rows: ['works', 'works', 'works'], foot: 'no restart, no alarm at night' }] });
