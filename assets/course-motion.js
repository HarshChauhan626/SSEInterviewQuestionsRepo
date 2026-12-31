/* Moving diagrams of the agentic AI course. They run by themselves in a loop, without controls: <svg data-move="id">.
   A diagram moves only while it is on screen. With "reduce motion" switched on, it shows one finished picture instead.
   Every scene is a function of time, so any moment can be drawn: CourseMotion.at(svg, seconds). */
(function () {
  'use strict';
  const NS = 'http://www.w3.org/2000/svg', W = 440, clamp = (v) => Math.max(0, Math.min(1, v)), ease = (p) => (p < .5 ? 2 * p * p : 1 - (-2 * p + 2) ** 2 / 2);
  const el = (tag, at, parent) => { const e = document.createElementNS(NS, tag); for (const k in at) e.setAttribute(k, at[k]); parent?.append(e); return e; };

  // One thing on the stage. x and y are its middle. Tracks change it over time.
  class Node {
    constructor(stage, x, y, cls) { this.at = { x, y, o: 1, s: 1 }; this.tracks = {}; this.classes = []; this.words = null; this.base = 'm ' + cls; this.g = el('g', { class: this.base }, stage.g); stage.nodes.push(this); }
    // k('x', 1, 40, 2, 90): 40 at second 1, 90 at second 2, smooth in between
    k(prop, ...p) { const t = this.tracks[prop] ||= []; for (let i = 0; i < p.length; i += 2) t.push([p[i], p[i + 1]]); t.sort((a, b) => a[0] - b[0]); return this; }
    on(a, b, f = .3) { this.k('o', a, 0, a + f, 1); if (b !== undefined) this.k('o', b, 1, b + f, 0); return this; }
    move(a, b, x, y) { const last = (p) => { const t = this.tracks[p]; return t ? t.at(-1)[1] : this.at[p]; }; return this.k('x', a, last('x'), b, x).k('y', a, last('y'), b, y); }
    cls(name, a = 0, b = 1e9) { this.classes.push([name, a, b]); return this; }
    say(...p) { this.words = []; for (let i = 0; i < p.length; i += 2) this.words.push([p[i], p[i + 1]]); return this; }
    draw(t) {
      const v = { ...this.at };
      for (const p in this.tracks) { const k = this.tracks[p]; let i = k.findIndex((q) => q[0] > t); v[p] = i < 0 ? k.at(-1)[1] : i === 0 ? k[0][1] : k[i - 1][1] + (k[i][1] - k[i - 1][1]) * ease(clamp((t - k[i - 1][0]) / (k[i][0] - k[i - 1][0] || 1))); }
      this.g.setAttribute('transform', `translate(${v.x.toFixed(1)} ${v.y.toFixed(1)})${v.s !== 1 ? ` scale(${v.s.toFixed(3)})` : ''}`); this.g.setAttribute('opacity', v.o.toFixed(2));
      if (this.rect) { if (v.w !== undefined) this.rect.setAttribute('width', Math.max(0, v.w).toFixed(1)); if (v.h !== undefined) { const h = Math.max(0, v.h); this.rect.setAttribute('height', h.toFixed(1)); if (this.up) this.rect.setAttribute('y', (-h).toFixed(1)); } }
      const c = this.base + this.classes.filter((q) => t >= q[1] && t < q[2]).map((q) => ' ' + q[0]).join(''); if (c !== this.was) this.g.setAttribute('class', this.was = c);
      if (this.words) { let w = ''; for (const [a, b] of this.words) if (t >= a) w = b; if (w !== this.now) { this.now = w; this.lines(w); } }
    }
    lines(str) { const L = String(str).split('\n'); this.text.textContent = ''; L.forEach((l, i) => { const s = el('tspan', { x: 0, y: (i - (L.length - 1) / 2) * 16 + 4.6 }, this.text); s.textContent = l; }); }
  }
  class Stage {
    constructor(svg) { this.nodes = []; this.g = el('g', {}, svg); }
    box(x, y, w, h, label = '', cls = '', r = 8) { const n = new Node(this, x, y, 'bx ' + cls); n.rect = el('rect', { x: -w / 2, y: -h / 2, width: w, height: h, rx: r }, n.g); n.text = el('text', { 'text-anchor': 'middle' }, n.g); n.lines(label); return n; }
    chip(x, y, w, label, cls = '') { return this.box(x, y, w, 22, label, 'chip ' + cls, 6); }
    dot(x, y, r, cls = '', label = '') { const n = new Node(this, x, y, 'dt ' + cls); el('circle', { r }, n.g); n.text = el('text', { 'text-anchor': 'middle' }, n.g); n.lines(label); return n; }
    bar(x, y, w, h, cls = '') { const n = new Node(this, x, y, 'br ' + cls); n.rect = el('rect', { x: 0, y: 0, width: w, height: h, rx: 3 }, n.g); return n; } // from its left top corner
    col(x, y, w, h, cls = '') { const n = this.bar(x, y, w, h, cls); n.up = true; n.at.h = h; return n; } // grows upwards from y
    txt(x, y, str, cls = '', anchor = 'middle') { const n = new Node(this, x, y, 'tx ' + cls); n.text = el('text', { 'text-anchor': anchor }, n.g); n.lines(str); return n; }
    wire(d, cls = '') { const n = new Node(this, 0, 0, 'wr ' + cls); el('path', { d }, n.g); return n; }
    foot(y, ...p) { return this.txt(W / 2, y, '', 'foot').say(...p); }
  }
  const range = (n, f) => Array.from({ length: n }, (_, i) => f(i)), num = (n) => n.toLocaleString('en-US'), S = {};

  // ── Chapter 1 ──
  S.resend = { h: 236, T: 13, still: 11.5, alt: 'Ten model calls. Each one sends the instructions again plus all history so far, so the input grows from 6,000 to 19,500 tokens and adds up to 127,500.',
    draw(s) {
      let sum = 0; const say = [0, 'Every call sends everything again'];
      range(10, (i) => {
        const t = .8 + i * .95, x = 24 + i * 40, h = i * 11.5; sum += 6000 + 1500 * i;
        s.col(x, 186, 30, 46, 'ready').k('h', t, 0, t + .4, 46); if (i) s.col(x, 138, 30, h, 'block').k('h', t + .3, 0, t + .75, h).k('o', t + .25, 0, t + .3, 1);
        s.txt(x + 15, 198, i + 1, 'dim').on(t); say.push(t, `Call ${i + 1} sends ${num(6000 + 1500 * i)} tokens. Paid so far: ${num(sum)}`);
      });
      s.bar(24, 12, 12, 12, 'block'); s.txt(44, 18, 'history, sent again', '', 'start'); s.bar(24, 34, 12, 12, 'ready'); s.txt(44, 40, 'instructions and tools, sent again', '', 'start');
      say.push(10.6, 'One run: 127,500 input tokens for 4,000 tokens of output'); s.foot(222, ...say);
    } };
  S.cache = { h: 262, T: 13, still: 11.5, alt: 'Two prompts sent three times. With the time in the newest message, the parts above it come from the cache. With the time at the top of the instructions, nothing is reused.',
    draw(s) {
      const rows = ['Tools', 'Instructions', 'Conversation', 'New message'], calls = [1, 4.2, 7.4], clock = ['02:11:43', '02:11:58', '02:12:09'];
      [[112, 'Time in the newest message', 3], [328, 'Time at the top', 1]].forEach(([x, title, at], c) => {
        s.txt(x, 14, title, 'nm');
        rows.forEach((r, i) => {
          const b = s.box(x, 46 + i * 40, 190, 32, r, 'part'); if (i === at) b.say(0, r, ...calls.flatMap((t, k) => [t, `${r}  ${clock[k]}`]));
          calls.forEach((t, k) => { const a = t + i * .3, hit = k > 0 && c === 0 && i < 3; b.cls(hit ? 'done' : 'block', a, k < 2 ? calls[k + 1] - .5 : 99); });
        });
      });
      s.txt(112, 212, '', 'nm').say(10.2, '$0.100 per run'); s.txt(328, 212, '', 'nm').say(10.2, '$0.359 per run');
      s.foot(244, 0, 'The same prompt, sent again and again', 1, 'Call 1: everything is new, so everything is written to the cache', 4.2, 'Call 2: green comes from the cache, orange is processed again', 7.4, 'Call 3: on the right, nothing is ever reused', 10.2, 'Same words, one line in another place');
    } };

  // ── Chapter 2 ──
  S.loop = { h: 300, T: 15.5, still: 14.2, alt: 'The model asks for a tool, your code runs it, the result joins the transcript and the whole transcript goes back to the model, until it submits a diagnosis.',
    draw(s) {
      s.wire('M130 32H162', 'ar'); s.wire('M276 32H308', 'ar'); const m = s.box(74, 32, 112, 42, 'MODEL\nchooses', 'mid'), c = s.box(220, 32, 112, 42, 'Your code\nruns it', 'mid'), w = s.box(366, 32, 112, 42, 'Real system', 'mid');
      s.box(220, 172, 404, 172, '', 'tray'); s.txt(30, 98, 'Transcript', 'dim', 'start');
      const rows = [['Alert: payments-api is slow', ''], ['get_recent_deploys', 'version 4.12 at 02:09'], ['search_logs', 'timeout calling ledger-db'], ['get_dependencies', 'ledger-db'], ['search_logs(ledger-db)', 'pool 200/200, reconcile-job']];
      const y = (i) => 122 + i * 27; s.txt(30, y(0), rows[0][0], 'row', 'start').on(.4);
      rows.slice(1).forEach(([call, got], i) => {
        const t = 1.4 + i * 2.7; m.cls('run', t - .4, t + .3); c.cls('run', t + .5, t + 1); w.cls('run', t + 1, t + 1.6);
        s.chip(88, 70, 150, call, 'run').on(t, t + 1.1, .15).move(t + .1, t + 1.1, 352, 70); s.chip(338, 70, 188, got, 'ready').on(t + 1.35, t + 2.1, .15).move(t + 1.4, t + 2.1, 220, y(i + 1));
        s.txt(30, y(i + 1), call, 'row', 'start').on(t + 2.1); s.txt(410, y(i + 1), got, 'row blue', 'end').on(t + 2.1);
        s.bar(16, 88, 408, 170, 'glow').on(t + 2.3, t + 2.6, .2);
      });
      m.cls('done', 12.4); s.chip(88, 70, 140, 'submit_diagnosis', 'done').on(12.4).move(12.6, 13.5, 220, 70); c.cls('done', 13.5);
      s.foot(284, 0, 'One turn: ask, run, add the result, ask again', 1.4, 'The model only asks. Your code does the work', 4.1, 'Every result is added, and the whole list goes back', 6.8, 'So the next choice can depend on the last result', 12.4, 'It has the cause, so it calls the finish tool', 13.6, 'Your code checks the answer, and the loop ends');
    } };

  // ── Chapter 3 ──
  S.checkpoint = { h: 238, T: 14, still: 12.6, alt: 'Worker 1 saves two steps in Postgres and is killed in step 3. Worker 2 loads the state after step 2, runs step 3 again and finishes.',
    draw(s) {
      const a = s.box(80, 34, 130, 40, 'Worker 1').cls('err', 6, 99).say(0, 'Worker 1', 6, 'Worker 1: killed'), b = s.box(360, 34, 130, 40, 'Worker 2').k('o', 0, .3, 7.2, .3, 7.6, 1);
      s.box(220, 168, 300, 60, '', 'tray'); s.txt(220, 124, 'Postgres: saved steps', 'dim');
      const px = (i) => 112 + (i - 1) * 72;
      const step = (n, x, t, kill) => { const d = s.dot(x, 84, 16, 'run', n).on(t, undefined, .2); if (kill) return d.cls('err', kill).k('o', kill + .8, 1, kill + 1.3, 0); return d.cls('done', t + 1.1).move(t + 1.2, t + 1.8, px(n), 168); };
      step(1, 80, .8); step(2, 80, 2.8); step(3, 80, 4.9, 6); a.cls('run', .8, 1.9); a.cls('run', 2.8, 3.9); a.cls('run', 4.9, 6);
      b.cls('run', 8, 99); s.wire('M340 136L356 58', 'ar warm').on(7.9, 8.9); step(3, 360, 9); step(4, 360, 11);
      s.foot(222, 0, 'Each finished step is saved before the next one starts', 4.9, 'Step 3 is running, and it is not saved yet', 6, 'The process dies. Its memory is gone, the rows are not', 7.9, 'Another worker loads the latest checkpoint', 9, 'Only step 3 is repeated. Steps 1 and 2 are not', 11, 'The run goes on as if nothing had happened');
    } };
  S.idem = { h: 252, T: 13, still: 11.6, alt: 'A worker dies after restarting a pool but before saving. Without a key the second attempt restarts the pool again. With the same key the second attempt is recognised and ignored.',
    draw(s) {
      [['Without a key', 56, false], ['With a key', 164, true]].forEach(([title, y, key]) => {
        s.txt(12, y - 36, title, 'nm', 'start'); s.wire(`M102 ${y}H312`); s.box(56, y, 90, 42, 'Worker').cls('err', 3.6, 5.6).say(0, 'Worker', 3.6, 'killed', 5.6, 'New worker'); const p = s.box(370, y, 116, 42, '').say(0, 'Pool service\nrestarts: 0', 2.4, 'Pool service\nrestarts: 1', 8, `Pool service\nrestarts: ${key ? 1 : 2}`);
        const label = key ? 'alert-0211:restart' : 'restart'; [1.2, 6.8].forEach((t) => s.chip(key ? 168 : 140, y, key ? 128 : 70, label, 'run').on(t, t + 1.1, .15).move(t + .2, t + 1.2, key ? 246 : 274, y));
        p.cls('run', 2.4, 3.2); p.cls(key ? 'done' : 'err', 8); if (key) s.txt(352, y + 32, 'key seen before: ignored', 'good').on(8.1); else s.txt(362, y + 32, 'done a second time', 'bad').on(8.1);
        s.txt(12, y + 32, 'restart not recorded', 'dim', 'start').on(3.7, 5.5);
      });
      s.foot(236, 0, 'The agent restarts a pool, then wants to save that it did', 3.6, 'It dies in the gap: restarted, but not written down', 5.6, 'A new worker resumes, and runs the step again', 8, 'The same key on every attempt makes a repeat harmless');
    } };

  // ── Chapter 4 ──
  S.sessions = { h: 270, T: 15, still: 13.6, alt: 'Twelve tasks. In one long session the context grows to 58,200 tokens. With one session per task it returns to nearly empty each time and never passes 5,400.',
    draw(s) {
      const k = 160 / 58200, t0 = 1, d = .95, base = 204;
      s.txt(112, 14, 'One long session', 'nm'); s.txt(328, 14, 'One session per task', 'nm'); s.wire(`M40 ${base}H184`); s.wire(`M256 ${base}H400`);
      const a = s.col(82, base, 60, 0, 'block'), b = s.col(298, base, 60, 0, 'done'); a.k('h', 0, 2, t0, 2); b.k('h', 0, 2, t0, 2); const la = [0, ''], lb = [0, ''];
      range(12, (i) => {
        const t = t0 + i * d; a.k('h', t + d * .8, (600 + 4800 * (i + 1)) * k); b.k('h', t + .02, 2, t + d * .78, 5400 * k, t + d * .86, 2); a.k('h', t + d * .99, (600 + 4800 * (i + 1)) * k);
        la.push(t + d * .75, num(600 + 4800 * (i + 1))); lb.push(t, 'task ' + (i + 1));
        [58, 274].forEach((x) => s.dot(x + (i % 12) * 9.8, 220, 3.6, 'idle').cls('done', t + d * .8));
      });
      s.txt(112, base - 172, '', 'big').say(...la); s.txt(328, base - 40, '', 'big').say(...lb, 12.6, 'never over 5,400');
      s.foot(252, 0, 'Twelve tasks. The bars show tokens in the context', 3.5, 'On the left, everything the agent ever read stays in', 7.5, 'On the right, each task starts clean from the progress file', 12.6, '58,200 tokens against 5,400, for the same twelve tasks');
    } };

  // ── Chapter 5 ──
  S.rrf = { h: 300, T: 13, still: 11.6, alt: 'Keyword search and vector search each return a ranked list. The chunk that is third in both lists ends up first after merging, ahead of the chunks that are first in only one list.',
    draw(s) {
      const L = ['C', 'D', 'B', 'E'], R = ['A', 'F', 'B', 'G'], y = (i) => 58 + i * 34; s.txt(76, 14, 'Keyword search', 'nm'); s.txt(364, 14, 'Vector search', 'nm'); s.txt(220, 14, 'Merged', 'nm').on(5.4);
      [[L, 76], [R, 364]].forEach(([list, x]) => list.forEach((n, i) => { const b = s.box(x, y(i), 116, 28, `${i + 1}.  chunk ${n}`, 'part').k('o', .4 + i * .3, 0, .7 + i * .3, 1); if (n === 'B') b.cls('run', 3); if (i === 0) b.cls('ready', 3, 99); }));
      const fly = (x, from, slot, label, cls, t) => s.chip(x, y(from), 70, label, cls).on(t, t + 1, .15).move(t + .1, t + 1, 220, 58 + slot * 48);
      fly(76, 2, 0, '1/63', 'run', 5.4); fly(364, 2, 0, '1/63', 'run', 5.4); fly(76, 0, 1, '1/61', 'ready', 7.2); fly(364, 0, 2, '1/61', 'ready', 7.2);
      s.box(220, 58, 124, 38, 'chunk B\n0.032', 'run').on(6.5); s.box(220, 106, 124, 38, 'chunk C\n0.016', 'ready').on(8.3); s.box(220, 154, 124, 38, 'chunk A\n0.016', 'ready').on(8.3);
      s.box(220, 226, 280, 34, 'each list gives 1 / (60 + position)', 'tray').on(3.4);
      s.foot(278, 0, 'Two searches, two ranked lists, two different score scales', 3, 'So ignore the scores and use only the position', 5.4, 'Chunk B is third in both lists: it earns points twice', 7.2, 'Chunks A and C are first, but in one list only', 9, 'Agreement wins');
    } };

  // ── Chapter 6 ──
  S.hnsw = { h: 330, T: 13.5, still: 12, alt: 'A search starts in a sparse top layer, jumps close to the query, drops to a denser layer, moves closer again, and on the bottom layer collects the nearest points.',
    draw(s) {
      const layer = (y, h, name) => { s.box(220, y, 410, h, '', 'tray'); s.txt(24, y - h / 2 + 14, name, 'dim', 'start'); }; layer(42, 72, 'Top: a few points'); layer(136, 84, 'Middle: more points'); layer(242, 96, 'Bottom: every point');
      const Q = 342, P = [[[60, 52], [196, 44], [288, 58]], [[70, 150], [130, 128], [196, 158], [246, 122], [288, 156], [326, 132], [392, 154]],
        [[44, 262], [80, 236], [112, 272], [146, 242], [176, 268], [204, 232], [236, 262], [262, 238], [288, 270], [306, 240], [326, 262], [352, 238], [366, 268], [386, 246], [408, 272]]];
      const D = P.map((l) => l.map(([x, y]) => s.dot(x, y, 5, 'idle'))); [[Q, 40], [Q, 128], [338, 250]].forEach(([x, y]) => s.txt(x, y, '×', 'cross'));
      const line = (a, b, t, c = '') => s.wire(`M${a[0]} ${a[1]}L${b[0]} ${b[1]}`, 'warm ' + c).on(t, undefined, .25), hop = [];
      const me = s.dot(60, 52, 8, 'run').on(.6); const go = (a, b, t, c) => { line(a, b, t + .3, c); me.move(t, t + .6, b[0], b[1]); };
      const [T, M, B] = P; go(T[0], T[1], 1.6); go(T[1], T[2], 2.6); go(T[2], M[4], 4.1, 'dash'); go(M[4], M[5], 5.3); go(M[5], B[9], 6.9, 'dash'); go(B[9], B[10], 8.1);
      [9, 10, 11, 12, 13, 8].forEach((i, n) => D[2][i].cls('done', 9.2 + n * .25));
      s.foot(312, 0, 'Find the points nearest to the query, marked ×', 1.6, 'Top layer: long jumps, each one closer to the query', 4.1, 'No closer point here, so drop one layer', 5.3, 'Middle layer: a shorter jump', 6.9, 'Drop again, and look around on the bottom layer', 9.2, 'Collect the best candidates. Most points were never visited');
    } };
  S.filter = { h: 262, T: 14.5, still: 13, alt: 'The index returns the 40 nearest rows, but none belongs to the small tenant, so the filter leaves nothing. An iterative scan keeps fetching until ten rows pass.',
    draw(s) {
      s.txt(120, 14, 'What the index returns', 'nm'); s.txt(358, 14, 'Rows for payments', 'nm'); s.wire('M250 88H284', 'ar'); s.box(120, 88, 212, 116, '', 'tray'); s.box(358, 88, 128, 116, '', 'tray');
      const at = (i) => [30 + (i % 10) * 20, 52 + Math.floor(i / 10) * 24], fake = (b, i) => (b * 7 + i * 13) % 40;
      range(40, (i) => { const [x, y] = at(i); s.dot(x, y, 6, 'idle').k('o', .6 + i * .02, 0, .8 + i * .02, 1, 3, 1, 3.6, .15, 6.8, .15, 7, .7); });
      s.txt(358, 88, '0 rows\nno error', 'bad').on(4, 6.4);
      range(10, (n) => { const t = 7.2 + n * .42, [x, y] = at(fake(n, 5)); s.dot(x, y, 7, 'run').on(t, undefined, .1).move(t + .15, t + .7, 314 + (n % 5) * 22, 74 + Math.floor(n / 5) * 28).cls('done', t + .7); });
      s.txt(120, 160, '', 'dim').say(.6, 'the 40 nearest rows', 7, 'more rows, fetched batch by batch');
      s.foot(204, 0, 'payments owns 1 row in 100. The search wants 10 rows', .6, 'The index hands over its 40 nearest rows', 3, 'Only now is the filter applied: tenant = payments', 4, 'Nothing is left, although the right rows exist', 7, 'An iterative scan keeps fetching until enough rows pass', 11.8, 'Ten rows. Correct, but it had to read many more');
      s.bar(110, 226, 220, 8, 'trk'); s.bar(110, 226, 220, 8, 'run').k('w', .6, 0, 1.4, 9, 7, 9, 11.8, 220); s.txt(220, 248, 'rows read', 'dim');
    } };

  // ── Chapter 7 ──
  S.compact = { h: 284, T: 14, still: 12.6, alt: 'Two windows are compacted. In the first, the rule sits in the history and disappears into the summary. In the second, the rule is pinned outside the history and is still there afterwards.',
    draw(s) {
      [[112, 'Rule in the history', false], [328, 'Rule pinned', true]].forEach(([x, title, pin]) => {
        s.txt(x, 14, title, 'nm'); s.box(x, 134, 192, 212, '', 'tray'); s.txt(x, 40, 'context window', 'dim');
        const rule = s.box(x, 66, 172, 26, 'Ask me before deleting', 'run'); if (!pin) rule.k('y', 5.2, 66, 6.4, 116).k('o', 5.6, 1, 6.4, 0);
        range(6, (i) => { const b = s.box(x, 97 + i * 24, 172, 19, i % 2 ? 'tool result' : 'model turn', 'part').k('o', 1 + i * .45, 0, 1.3 + i * .45, i < 4 ? 1 : 1); if (i < 4) b.k('y', 5.2, 97 + i * 24, 6.4, 116).k('o', 5.8, 1, 6.4, 0); else b.k('y', 6.6, 97 + i * 24, 7.4, 150 + (i - 4) * 24); });
        s.box(x, 116, 172, 34, 'summary of old turns', 'ready').on(6.2); const end = s.box(x, 215, 172, 34, pin ? 'Asks first' : 'Deletes the mail', pin ? 'done' : 'err').on(9.4);
      });
      s.foot(262, 0, 'The same rule, in two places', 1, 'Turns and results fill the window', 4.6, 'The window is almost full, so old turns are summarised', 6.6, 'The rule on the left was one of those old turns', 9.4, 'Nobody removed the rule on purpose. It was summarised away');
    } };

  // ── Chapter 8 ──
  S.replicas = { h: 290, T: 14, still: 12.8, alt: 'The first call reaches replica A, which saves an export in Postgres and returns its ID. The next call carries the ID and reaches replica B, which reads the same row.',
    draw(s) {
      s.wire('M116 112L176 64'); s.wire('M116 134L176 182'); s.wire('M284 64L330 106'); s.wire('M284 182L330 140');
      const m = s.box(62, 123, 108, 50, 'Agent', 'mid'), a = s.box(230, 58, 108, 44, 'Replica A', 'mid'), b = s.box(230, 188, 108, 44, 'Replica B', 'mid'), d = s.box(380, 123, 100, 50, 'Postgres', 'mid');
      const trip = (label, w, cls, t, ...p) => { const c = s.chip(p[0][0], p[0][1], w, label, cls).on(t, t + .5 + (p.length - 1) * .7, .15); p.slice(1).forEach(([x, y], i) => c.move(t + .2 + i * .7, t + .85 + i * .7, x, y)); };
      trip('start_log_export', 124, 'run', .8, [76, 82], [230, 22]); a.cls('run', 1.6, 4); trip('save the export', 116, 'ready', 2.2, [230, 22], [370, 82]); d.cls('done', 3); trip('exp_I9Sx...', 92, 'done', 3.8, [230, 22], [76, 82]);
      s.txt(62, 164, 'holds exp_I9Sx...', 'good').on(4.8); a.cls('off', 5.8).say(0, 'Replica A', 5.8, 'Replica A\nrestarted');
      trip('read(exp_I9Sx...)', 126, 'run', 7, [76, 190], [230, 226]); b.cls('run', 7.8, 11); trip('find exp_I9Sx...', 118, 'ready', 8.4, [230, 226], [370, 166]); trip('page 1', 66, 'done', 9.6, [370, 166], [230, 226], [76, 190]);
      s.foot(268, 0, 'Two copies of one server, and no session between calls', 2.2, 'The state goes into the database, not into the process', 3.8, 'The agent gets a handle: just the name of that row', 5.8, 'Replica A may restart. Nothing is lost with it', 7, 'The next call brings the handle, so any replica can answer', 11.4, 'The handle is a name, not a permission. Check who is asking');
    } };

  // ── Chapter 9 ──
  S.trials = { h: 262, T: 13.5, still: 12.4, alt: 'Eight cases with three trials each, and 18 of 24 trials pass. Every case passes at least once, but only three of the eight pass all three times.',
    draw(s) {
      const C = ['111', '110', '101', '111', '011', '100', '111', '110'], x = (i) => 116 + i * 42; range(3, (r) => s.txt(20, 40 + r * 32, 'Trial ' + (r + 1), 'dim', 'start')); C.forEach((_, i) => s.txt(x(i), 14, i + 1, 'dim')); s.txt(20, 14, 'Case', 'dim', 'start');
      C.forEach((c, i) => range(3, (r) => { const t = .8 + r * 1.3 + i * .13, ok = c[r] === '1'; s.dot(x(i), 40 + r * 32, 11, ok ? 'done' : 'err', ok ? '✓' : '×').k('o', t, 0, t + .15, 1).k('s', t, .4, t + .25, 1); }));
      s.wire('M16 126H424').on(5); s.txt(20, 150, 'at least one', '', 'start').on(5.2); s.txt(20, 186, 'all three', '', 'start').on(8);
      C.forEach((c, i) => { const any = c.includes('1'), all = c === '111'; s.box(x(i), 150, 30, 22, any ? '✓' : '×', any ? 'done' : 'err', 6).on(5.4 + i * .12, undefined, .15); s.box(x(i), 186, 30, 22, all ? '✓' : '×', all ? 'done' : 'err', 6).on(8.2 + i * .12, undefined, .15); });
      s.foot(228, 0, 'An agent that passes three trials out of four', 4.6, '18 of 24 trials passed: 75%', 5.4, 'pass@3 asks for one success: 8 of 8 cases', 8.2, 'pass^3 asks for all of them: only 3 of 8 cases', 10.6, 'The same agent and the same runs, two very different numbers');
    } };

  // ── Chapter 10 ──
  S.gate = { h: 300, T: 16, still: 14.8, alt: 'Five tool calls reach the gate. Two reads are allowed, a restart outside the incident is denied, and two risky calls wait for a person.',
    draw(s) {
      s.wire('M110 60H148', 'ar'); s.wire('M288 60H304'); s.wire('M218 88V118'); s.box(56, 60, 104, 48, 'Model').say(0, 'Model', 2.7, 'Model\nwas fooled').cls('err', 2.7); const g = s.box(218, 60, 134, 52, 'Gate\nplain code, no model', 'mid');
      const col = [[78, 'Allow', 'done'], [220, 'Ask a person', 'run'], [362, 'Deny', 'err']]; s.wire('M78 132V118H362V132'); col.forEach(([x, n, c]) => { s.box(x, 192, 130, 120, '', 'tray'); s.txt(x, 146, n, 'nm ' + c); });
      const calls = [['search_logs', 0, 'only reads'], ['restart ledger-db', 2, 'not this incident'], ['get_payment', 0, 'only reads'], ['vendor_ticket', 1, 'could leak data'], ['restart payments', 1, 'changes production']], n = [0, 0, 0];
      const why = [0, ''];
      calls.forEach(([name, to, reason], i) => { const t = .8 + i * 2.4, [x, , c] = col[to], y = 172 + n[to]++ * 34; s.chip(68, 104, 122, name, 'plain').on(t, undefined, .15).move(t + .1, t + .7, 218, 104).cls(c, t + 1.1).move(t + 1.3, t + 1.9, x, y); g.cls('run', t + .6, t + 1.3); why.push(t + 1.1, reason, t + 2.3, ''); });
      s.txt(310, 60, '', 'dim', 'start').say(...why);
      s.foot(278, 0, 'The agent reads the logs. One line was planted by an attacker', 2.7, 'The model obeys that line: restart ledger-db', 4.2, 'The wrong service is refused. Nobody is even asked', 6.4, 'The run has now read outsider text and private data', 8, 'So anything that sends text out must wait for a person', 10.4, 'The right service, but it changes production: ask', 12.9, 'The model obeyed every order, and nothing happened');
    } };

  // ── Chapter 11 ──
  // A small queue, worked out here: 12 alerts from lending at once, then 3 from payments. 4 slots, each run takes 2 to 2.6 seconds.
  const queue = (fair) => {
    const jobs = [...range(12, (i) => ({ who: 'L', at: .8, len: 2 + (i * 7 % 4) * .2 })), ...range(3, (i) => ({ who: 'P', at: 2.2 + i * 1.6, len: 2.2 }))], free = [.8, .8, .8, .8], run = [];
    for (let t = .8; jobs.some((j) => j.start === undefined) && t < 40; t = +(t + .05).toFixed(2)) free.forEach((f, k) => {
      if (f > t + .001) return; const wait = jobs.filter((j) => j.start === undefined && j.at <= t); if (!wait.length) return;
      const busy = (w) => run.filter((j) => j.who === w && j.start <= t && j.start + j.len > t).length, team = !fair ? null : [...new Set(wait.map((j) => j.who))].sort((a, b) => busy(a) - busy(b))[0], j = team ? wait.find((q) => q.who === team) : wait[0];
      j.start = t; j.slot = k; free[k] = +(t + j.len + .1).toFixed(2); run.push(j);
    });
    return jobs;
  };
  S.queue = { h: 312, T: 13, still: 6.2, alt: 'Lending sends 12 alerts at once, then payments sends three. In one line, payments waits behind all of lending. With a fair claim, payments gets the next free slot.',
    draw(s) {
      [['One line, oldest first', false, 20], ['Fair claim: the team using fewest slots goes first', true, 156]].forEach(([title, fair, y0]) => {
        s.txt(16, y0, title, 'nm', 'start'); s.txt(16, y0 + 26, 'waiting', 'dim', 'start'); s.txt(300, y0 + 26, 'four slots', 'dim', 'start'); range(4, (k) => s.box(314 + k * 34, y0 + 60, 30, 34, '', 'tray', 6));
        const J = queue(fair), place = (j, t) => (fair ? J.filter((q) => q.who === j.who && q.at <= t && q.start > t && J.indexOf(q) < J.indexOf(j)).length : J.filter((q) => q.at <= t && q.start > t && J.indexOf(q) < J.indexOf(j)).length), X = (i) => 272 - i * 19.5, y = (j) => y0 + 60 + (fair ? (j.who === 'P' ? 18 : -12) : 0);
        J.forEach((j) => { const d = s.dot(X(place(j, j.at)), y(j), 8.5, j.who === 'P' ? 'run' : 'idle', j.who).k('o', j.at - .05, 0, j.at + .1, 1); let was = X(place(j, j.at));
          for (let t = j.at; t < j.start; t += .05) { const x = X(place(j, t)); if (x !== was) { d.k('x', t, was, t + .2, x); was = x; } }
          d.k('x', j.start, was, j.start + .3, 314 + j.slot * 34).k('y', j.start, y(j), j.start + .3, y0 + 60).k('o', j.start + j.len - .15, 1, j.start + j.len, 0); });
        const p = J.filter((j) => j.who === 'P'), worst = Math.max(...p.map((j) => j.start - j.at)); s.txt(16, y0 + 100, '', fair ? 'good' : 'bad', 'start').say(0, '', 10.6, fair ? 'payments started almost at once' : 'payments waited behind all of lending');
      });
      s.foot(294, 0, 'L is lending: one broken rule sends many alerts at once', 2.2, 'P is payments: a few real alerts, a little later', 5, 'On top, payments stands behind every lending alert', 8, 'Below, the next free slot goes to payments');
    } };
  // Requests of mixed length on 4 slots, worked out here. The numbers under the picture come from this list.
  const LEN = [3, 12, 4, 2, 5, 3, 2, 11, 4, 2, 6, 3], fill = (cont) => { const free = [0, 0, 0, 0], out = []; LEN.forEach((len, i) => { if (!cont && i % 4 === 0) free.fill(Math.max(...free)); const k = cont ? free.indexOf(Math.min(...free)) : i % 4; out.push({ i, k, a: free[k], len }); free[k] += len; }); return { out, end: Math.max(...free) }; };
  S.batching = { h: 300, T: 14, still: 12.6, alt: 'Twelve requests of mixed length on four slots. In fixed batches, short requests leave their slot empty until the longest one ends. With continuous batching, the next request takes the free slot at once.',
    draw(s) {
      const px = 13, step = .33, t0 = 1, now = s.wire('M0 26V122M0 156V252', 'now').k('o', 0, 0, .9, 0, 1, 1); let ends = [];
      [['Fixed batches: the minibus', false, 28], ['Continuous batching: the ski lift', true, 158]].forEach(([title, cont, y]) => {
        s.txt(16, y - 12, title, 'nm', 'start'); const f = fill(cont); ends.push(f.end); range(4, (k) => s.bar(20, y + 2 + k * 23, 29 * px, 19, 'trk'));
        f.out.forEach((r) => s.bar(20 + r.a * px + 1, y + 2 + r.k * 23, 0, 19, ['ready', 'vio', 'done'][Math.floor(r.i / 4)]).k('w', t0 + r.a * step, 0, t0 + (r.a + r.len) * step, r.len * px - 2));
        s.txt(424, y - 12, '', cont ? 'good' : 'bad', 'end').say(0, '', t0 + f.end * step, `finished at step ${f.end}`);
      });
      now.k('x', t0, 20, t0 + ends[0] * step, 20 + ends[0] * px).k('o', t0 + ends[0] * step, 1, t0 + ends[0] * step + .3, 0);
      s.foot(280, 0, 'Twelve requests, four slots on one GPU', 2.8, 'On top, three slots stand empty until the longest answer ends', 5, 'Below, a free slot takes the next request at once', 7.8, `The same work: ${ends[1]} steps instead of ${ends[0]}`);
    } };

  // ── Chapter 12 ──
  S.deadline = { h: 274, T: 13, still: 11.8, alt: 'Four workers run in parallel. Three finish before the deadline. The fourth is stopped and reported as not checked, so the final answer is marked incomplete.',
    draw(s) {
      const N = ['payments-api', 'refunds-api', 'payouts-worker', 'statements-api'], len = [3.4, 4.6, 5.4, 9], y = (i) => 74 + i * 32, X0 = 140, v = 34, t0 = 1.6, end = 7.6; const lead = s.box(70, 24, 110, 34, 'Lead agent', 'mid').cls('run', .5, 1.6).cls('run', 8.6, 99);
      s.wire(`M${X0 + (end - t0) * v} 52V194`, 'dash'); s.txt(X0 + (end - t0) * v, 42, 'deadline', 'dim');
      N.forEach((n, i) => { s.txt(16, y(i), n, '', 'start'); s.bar(X0, y(i) - 9, 284, 18, 'trk'); const late = len[i] > end - t0, stop = Math.min(end, t0 + len[i]), b = s.bar(X0, y(i) - 9, 0, 18, 'run').k('w', t0, 0, stop, (stop - t0) * v).cls(late ? 'err' : 'done', stop);
        s.txt(late ? X0 + 8 : X0 + 8, y(i), '', 'dark', 'start').say(0, '', stop + .1, late ? 'stopped, NOT CHECKED' : 'finding');
        if (!late) s.chip(X0 + len[i] * v, y(i), 58, 'finding', 'done').on(8, 8.8, .15).move(8.1, 8.8, 90, 24); else s.chip(X0 + 200, y(i), 92, 'not checked', 'err').on(8, 8.8, .15).move(8.1, 8.8, 90, 24); });
      s.box(290, 24, 0, 0, '', 'tray').k('o', 0, 0); s.box(220, 218, 300, 30, 'answer from 3 of 4, "complete": false', 'run').on(9.2);
      s.foot(256, 0, 'The lead sends four briefs at the same moment', 1.6, 'The workers read in parallel', 5.6, 'One worker is slow. Without a deadline, all would wait', 7.6, 'Time is up: stop it, so that it does not go on spending', 9.2, 'Say what is missing. Empty would look like "nothing wrong"');
    } };

  // ── Chapter 14 ──
  S.runtime = { h: 316, T: 17, still: 15.6, alt: 'One request goes through the runtime: API, queue, worker, model, gate, tool, saved state and trace, and then the loop goes round again until the answer is ready.',
    draw(s) {
      const P = { api: [70, 34], queue: [220, 34], worker: [220, 122], model: [70, 122], gate: [370, 122], tool: [370, 34], db: [140, 222], trace: [300, 222] };
      ['M124 34H166', 'M220 56V98', 'M166 122H124', 'M274 122H316', 'M370 100V56', 'M200 146L152 198', 'M240 146L288 198'].forEach((w) => s.wire(w)); const B = {}, d = s.dot(...P.api, 9, 'run').on(.4);
      Object.entries({ api: 'API', queue: 'Fair queue', worker: 'Worker\nagent loop', model: 'Model', gate: 'Gate', tool: 'Tool', db: 'Postgres', trace: 'Traces' }).forEach(([k, n]) => { B[k] = s.box(...P[k], k === 'worker' ? 108 : 108, 46, n, 'mid'); });
      const path = [['api', .8, 'The API checks who is asking, reserves budget and writes a run'], ['queue', 2.4, 'The run waits in a queue that is fair between customers'], ['worker', 4, 'A worker takes it and starts the loop'], ['model', 5.5, 'The model reads the context and asks for a tool'], ['worker', 6.7, 'The model never touches the tool itself'], ['gate', 7.6, 'The gate is ordinary code. Is this call allowed, for this user?'], ['tool', 9, 'Only then does the tool run'], ['worker', 10.3, 'The result goes back to the worker'], ['db', 11.4, 'State is saved after each step, so another worker can carry on'], ['worker', 12.4, ''], ['trace', 13, 'Every step leaves a trace. Failed ones become eval cases'], ['worker', 14.3, 'Then the loop goes round again, until the answer is ready']];
      const say = [0, 'Follow one request']; path.forEach(([k, t, w], i) => { if (i) { if (k === 'worker' && path[i - 1][0] === 'tool') d.move(t - .7, t - .35, ...P.gate).move(t - .35, t, ...P.worker); else d.move(t - .55, t, ...P[k]); } B[k].cls('run', t - .05, (path[i + 1]?.[1] ?? 99) - .5); if (w) say.push(t, w); });
      s.foot(284, ...say);
    } };

  // ── Playing ──
  function mount(svg) {
    const def = S[svg.dataset.move]; if (!def || svg.stage) return; svg.setAttribute('viewBox', `0 0 ${W} ${def.h}`); svg.textContent = ''; const mk = el('marker', { id: 'ah', viewBox: '0 0 10 10', refX: 7, refY: 5, markerWidth: 6, markerHeight: 6, orient: 'auto' }, el('defs', {}, svg)); el('path', { d: 'M0 0L10 5L0 10z', fill: '#8fa9bf' }, mk); const s = new Stage(svg); def.draw(s); svg.stage = s; svg.def = def; return s;
  }
  function at(svg, t) { mount(svg); const { stage, def } = svg; stage.nodes.forEach((n) => n.draw(t)); stage.g.setAttribute('opacity', Math.min(clamp(t / .4), clamp((def.T - t) / .5)).toFixed(2)); }
  const still = window.matchMedia('(prefers-reduced-motion: reduce)'), live = new Set(); let raf = 0, last = 0;
  function tick(now) { const dt = Math.min(.1, (now - last) / 1000); last = now; live.forEach((v) => { v.t = (v.t + dt) % v.def.T; at(v, v.t); }); raf = live.size ? requestAnimationFrame(tick) : 0; }
  const wake = () => { if (!raf && live.size && !still.matches) { last = performance.now(); raf = requestAnimationFrame(tick); } };
  function start() {
    const all = [...document.querySelectorAll('svg[data-move]')]; all.forEach((v) => { mount(v); v.t = 0; at(v, v.def.still); });
    if (!('IntersectionObserver' in window)) return;
    const see = new IntersectionObserver((es) => { es.forEach((e) => { if (e.isIntersecting && !still.matches) live.add(e.target); else live.delete(e.target); }); wake(); }, { threshold: .25 }); all.forEach((v) => see.observe(v));
    still.addEventListener('change', () => { if (still.matches) { live.clear(); all.forEach((v) => at(v, v.def.still)); } else all.forEach((v) => { see.unobserve(v); see.observe(v); }); });
  }
  window.CourseMotion = { scenes: S, mount, at, W };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
