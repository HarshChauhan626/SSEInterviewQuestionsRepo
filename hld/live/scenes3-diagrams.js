DG.bigpicture = PLAN([['0', 'Ask and count', 'how many at once? how much delay?', 'message-square'], ['8', 'Draw', 'camera, encoder, CDN, player', 'boxes'], ['18', 'Go deep', 'pieces, copies, the counter, jumps', 'layers'], ['35', 'Harder questions', 'adverts, sharing, a CDN fails', 'triangle-alert'], ['42', 'Close', 'what can still go wrong', 'circle-check']]);
DG.picture = ARCH(446, 'Two paths: video from camera to player, and small personal requests to our services', {
  cam: [56, 50, 'video', 'camera'], enc: [200, 50, 'layers', 'encoder', 'two of them', 'mbox', 96], org: [344, 50, 'server', 'origin', null, 'chan'],
  cdn: [344, 160, 'cloud', 'CDN', 'several', 'chan'], app: [200, 160, 'smartphone', 'player', null, 'pbox on'], api: [56, 160, 'shield-check', 'play API', null, 'mbox'],
  beat: [200, 270, 'timer', 'beats', null, 'mbox'], cnt: [344, 270, 'sigma', 'counter'], usr: [56, 270, 'users', 'accounts', null, 'chan'],
  log: [200, 376, 'inbox', 'event log', null, 'chan'], rep: [344, 376, 'chart-line', 'quality'] },
  [['cam', 'enc', 1], ['enc', 'org', 2], ['org', 'cdn', 3], ['cdn', 'app', 4], ['app', 'api', 5], ['api', 'usr'], ['app', 'beat', 6], ['beat', 'cnt'], ['cnt', 'cdn', 7], ['beat', 'log'], ['log', 'rep', 8]], 'top: same for all. Left: personal');
DG.segments = { h: 236, alt: 'Sizes of a four second piece in four qualities',
  draw(s) {
    [['1080p', 5.5, 'TV at home'], ['720p', 2.8, 'good 4G, 5G'], ['480p', 1.2, 'normal 4G'], ['240p', .4, 'train, village']].forEach(([a, m, b], i) => { const y = 16 + i * 46; s.t(12, y + 15, a, 'nm sm', 'start'); s.bar(66, y + 2, m * 26, 16, 'ready', 143); s.t(224, y + 15, (m * 4 / 8).toFixed(1) + ' MB', 'mono', 'start'); s.t(388, y + 15, b, 'lb', 'end'); }); s.t(200, 220, 'four seconds of the same ball', 'nm sm');
  } };
DG.cdn = { h: 246, alt: 'Questions per second at each level for 25 million viewers',
  draw(s) {
    [['phones', '6.3 million a second', 376, 'ready'], ['cities', 'a few thousand', 150, 'ready'], ['middle', 'some dozen', 56, 'ready'], ['origin', 'about one', 14, '']].forEach(([a, b, w, c], i) => { const y = 18 + i * 48; s.t(12, y + 6, a, 'nm sm', 'start'); s.t(388, y + 6, b, 'lb', 'end'); s.bar(12, y + 14, w, 12, c, 376); }); s.t(200, 230, 'the same piece, asked for at each level', 'nm sm');
  } };
DG.counter = { h: 252, alt: 'Watching now and have watched, two different numbers',
  draw(s) {
    s.wire('M30 20V150H380'); const f = p => p < .8 ? .15 + .75 * Math.sin(p * 1.9) ** 2 : .15 + .75 * Math.sin(1.52) ** 2 * (1 - (p - .8) * 4.2), g = s.plot(30, 24, 350, 126, p => Math.max(.05, f(p) * .62), { axes: false, cls: 'on' }), h = s.plot(30, 24, 350, 126, p => .95 * (1 - Math.exp(-p * 2.6)), { axes: false, cls: 'vio' }); [g, h].forEach(q => s.over(q.line)); s.t(372, 24, 'have watched', 'nm sm', 'end'); s.t(250, 138, 'watching now', 'nm sm'); s.t(200, 184, 'one goes up and down, one only grows', 'nm sm'); s.t(200, 212, 'the first needs beats, the second needs', 'lb'); s.t(200, 230, 'every person once (HyperLogLog)', 'lb');
  } };
DG.surge = { h: 262, alt: 'Table of steps: at this many viewers, have this ready',
  draw(s) {
    s.t(100, 26, 'viewers now', 'nm sm'); s.t(300, 26, 'have ready for', 'nm sm'); [[3, 6], [6, 10], [10, 20], [20, 30]].forEach(([a, b], i) => { const y = 46 + i * 42; s.box(8, y - 4, 384, 36, null, null, i === 1 ? 'pbox on' : 'pbox'); s.t(100, y + 19, a + ' million', 'mono'); s.arrow(`M168 ${y + 14}H226`); s.t(300, y + 19, b + ' million', 'mono'); }); s.t(200, 238, 'always one step ahead of the crowd', 'nm sm');
  } };
DG.delay = { h: 214, alt: 'Scale from a video call to normal streaming',
  draw(s) {
    s.wire('M20 92H380', 'pipe'); [['0.3 s', 'video call', 40, 'run'], ['3 to 8 s', 'low latency', 146, 'ready'], ['15 s', 'short pieces', 250, 'ready'], ['30 s', 'safe', 352, 'done']].forEach(([a, b, x, c], i) => { s.tok('', x, 92, c, 11); s.t(x, 70, a, 'nm sm'); s.t(x, 124, b, 'lb'); }); s.t(20, 32, 'expensive, fragile', 'lb', 'start'); s.t(380, 32, 'cheap, calm', 'lb', 'end'); s.t(200, 176, 'choose by the use, not by the wish', 'nm sm');
  } };
