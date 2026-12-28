DG.bigpicture = PLAN([['0', 'Ask and count', 'what kind of game? are there prizes?', 'message-square'], ['8', 'Draw', 'events, scores, places', 'boxes'], ['18', 'Go deep', 'sorted sets, one six, counting', 'layers'], ['35', 'Harder questions', 'friends, cheating, last week', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(446, 'Events from the match go to scorers, which hold the teams in memory. Places come from added lists', {
  mat: [56, 50, 'target', 'match'], ev: [200, 50, 'inbox', 'events', 'each once', 'chan'], db: [344, 50, 'database', 'database', 'teams, events', 'chan', 100],
  s1: [68, 164, 'cpu', 'scorer 1', '500,000 teams', 'pbox on', 112], s2: [232, 164, 'cpu', 'scorer 10', '500,000 teams', 'pbox on', 112], pl: [200, 272, 'sigma', 'places', '2,000 numbers', 'mbox', 108],
  cdn: [56, 272, 'globe', 'CDN'], me: [200, 376, 'server', 'my place', null, 'mbox'], app: [56, 376, 'smartphone', 'players'], fin: [344, 272, 'credit-card', 'prizes'] },
  [['mat', 'ev', 1], ['ev', 'db'], ['db', 's2', 2], ['ev', 's1', 3], ['ev', 's2', 3], ['s1', 'pl', 4], ['s2', 'pl', 4], ['pl', 'cdn', 5], ['pl', 'me', 6], ['me', 'app'], ['cdn', 'app'], ['db', 'fin', 7]], 'teams stay still, 22 numbers move');
DG.sorted = { h: 236, alt: 'Three questions and how long they take with a million players',
  draw(s) {
    s.t(250, 26, 'table with index', 'lb', 'middle'); s.t(356, 26, 'sorted set', 'lb', 'middle'); [['top ten', 'fast', 'fast', 0], ['my place', 'counts half a million', '30 jumps', 1], ['one new score', 'fast', 'fast', 0], ['everybody at once', 'slow', 'slow', 2]].forEach(([a, b, c, k], i) => { const y = 40 + i * 42; s.box(8, y, 384, 36, null, null, k === 1 ? 'pbox on' : k === 2 ? 'pbox err' : 'pbox'); s.t(20, y + 23, a, 'nm sm', 'start'); s.t(250, y + 23, b, 'lb'); s.t(356, y + 23, c, 'lb'); }); s.t(200, 224, 'the last line leads to the next topic', 'nm sm');
  } };
DG.event = { h: 240, alt: 'Push the change to all teams, or keep teams and calculate from 22 numbers',
  draw(s) {
    s.t(100, 24, 'change all scores', 'nm sm'); s.t(300, 24, 'change 22 numbers', 'nm sm'); s.item('+6', 100, 52, 'hot', 40); for (let i = 0; i < 5; i++) { s.wire(`M100 66L${28 + i * 36} 112`, 'warn'); s.box(12 + i * 36, 116, 32, 32, null, null, 'pbox warn', { r: 6 }); } s.t(100, 172, '3 million writes', 'lb'); for (let i = 0; i < 11; i++) s.item('', 216 + i * 16.8, 52, i === 4 ? 'run' : 'ready', 13); s.box(214, 116, 172, 32, null, null, 'pbox on', { r: 6 }); s.t(300, 137, '5 million teams, in memory', 'lb'); s.arrow('M300 68V112', 'ar on'); s.t(300, 172, '1 write, then calculate', 'lb'); s.t(200, 214, 'bring the points to the teams', 'nm sm');
  } };
DG.shard = { h: 236, alt: 'Dividing by score, by player, and counting',
  draw(s) {
    [['by score', '“0 to 500 lives on machine 1”', 'players move all the time', 'pbox warn'], ['by player, then sort all', 'every machine sends everything', 'too much travels', 'pbox err'], ['by player, then count', 'every machine sends 2,000 numbers', 'exact and small', 'pbox ok']].forEach(([a, b, c, k], i) => { const y = 8 + i * 64; s.box(8, y, 384, 56, null, null, k); s.t(22, y + 24, a, 'nm sm', 'start'); s.t(22, y + 44, b, 'lb', 'start'); s.t(378, y + 24, c, 'lb', 'end'); }); s.t(200, 220, 'three ways to use ten machines', 'nm sm');
  } };
DG.ties = { h: 214, alt: 'Digits of the combined number',
  draw(s) {
    s.box(20, 44, 140, 54, '611', 'points', 'pbox on', { c: 1 }); s.box(164, 44, 216, 54, '34,080,000', 'milliseconds before the start', 'chan', { c: 1 }); s.t(90, 28, 'decides first', 'lb'); s.t(272, 28, 'only if equal', 'lb'); s.t(200, 134, 'like a date: 2026-12-28', 'nm sm'); s.t(200, 158, 'the year stands in front, so sorting works', 'lb'); s.t(200, 194, 'the most important part goes to the left', 'nm sm');
  } };
DG.around = { h: 232, alt: 'How exact and how fresh for whom',
  draw(s) {
    [['top 10', 'exact', '2 s old', 'everybody'], ['near a prize', 'exact', '2 s old', 'thousands'], ['in the middle', 'about right', '10 s old', 'millions'], ['app closed', 'nothing', '', 'a message at the end']].forEach(([a, b, c, d], i) => { const y = 32 + i * 42; s.box(8, y - 20, 384, 36, null, null, i < 2 ? 'pbox on' : 'pbox'); s.t(20, y + 3, a, 'nm sm', 'start'); s.t(150, y + 3, b, 'lb', 'start'); s.t(236, y + 3, c, 'mono', 'start'); s.t(382, y + 3, d, 'lb', 'end'); }); s.t(200, 214, 'spend the work where somebody cares', 'nm sm');
  } };
