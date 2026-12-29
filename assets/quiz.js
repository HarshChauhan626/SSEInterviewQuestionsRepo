/* Quizzes (quiz.html?id=kafka) and mixed tests (custom-test.html). One engine for both. */
(async function () {
  'use strict';
  const { $, $$, esc, inline, shuffle, num, plural, enhance, progress, store } = CM;
  const app = $('#app'), params = new URLSearchParams(location.search), isTest = document.body.dataset.kind === 'test';
  const quizTopics = CATALOG.topics.filter((t) => t.quiz);
  const chip = (attr, value, label, on) => `<button class="chip" type="button" data-${attr}="${esc(value)}" aria-pressed="${on}">${label}</button>`;
  const toggle = (set, v) => { set.has(v) ? set.delete(v) : set.add(v); };
  let run = null, clock = 0;

  // ── Set up one quiz ──────────────────────────────────────
  async function setupQuiz() {
    const t = quizTopics.find((x) => x.quiz === params.get('id'));
    if (!t) { app.innerHTML = `<div class="wrap sec setup"><h1>Pick a quiz</h1><div style="margin-top:24px">${quizTopics.map((x) => `<a class="item" href="quiz.html?id=${x.quiz}"><b>${esc(x.name)}</b><span>${plural(x.mcq, 'question')}</span></a>`).join('')}</div></div>`; return; }
    document.title = `${t.name} quiz - Code Monsoon`;
    app.innerHTML = '<div class="wrap empty" role="status">Loading the quiz…</div>';
    let list; try { list = await CM.quiz(t.quiz); } catch (e) { return failed(); }
    const counts = {}; list.forEach((q) => { counts[q.cat] = (counts[q.cat] || 0) + 1; });
    const cats = Object.keys(counts).sort((a, b) => counts[b] - counts[a]), best = progress.data.quiz[t.quiz];
    const wrong = new Set(progress.data.wrong[t.quiz] || []);
    const pick = new Set(); let len = 20, mode = 'learn', allCats = false;
    const draw = () => {
      const pool = pick.size ? list.filter((q) => pick.has(q.cat)) : list, n = Math.min(len || pool.length, pool.length);
      const some = allCats || cats.length <= 14 ? cats : cats.slice(0, 12);
      app.innerHTML = `<div class="wrap sec setup"><h1>${esc(t.name)} quiz</h1><p style="margin-top:14px;font-size:18px">${plural(list.length, 'question')} on ${plural(cats.length, 'area')}.${best ? ` Your best score is ${best.best}%.` : ''}</p>
        <h2>Areas</h2><div class="chips">${chip('all', '', 'All areas', !pick.size)}${some.map((c) => chip('cat', c, `${esc(c)} <span class="small">${counts[c]}</span>`, pick.has(c))).join('')}${some.length < cats.length ? `<button class="link" data-more>Show all ${cats.length}</button>` : ''}</div>
        ${lengthAndMode(len, mode, pool.length)}
        <div class="row" style="margin-top:32px"><button class="btn" data-start>Start ${plural(n, 'question')}</button>${wrong.size ? `<button class="btn line" data-wrong>Practise the ${wrong.size} you got wrong</button>` : ''}</div></div>`;
    };
    app.onclick = (e) => {
      const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
      const again = Object.entries(d)[0];
      if ('all' in d) pick.clear(); else if (d.cat) toggle(pick, d.cat); else if (d.len) len = +d.len; else if (d.mode) mode = d.mode; else if ('more' in d) allCats = true;
      else if ('start' in d) { const pool = pick.size ? list.filter((q) => pick.has(q.cat)) : list; return start(shuffle(pool).slice(0, len || pool.length), { title: t.name + ' quiz', mode, quiz: t.quiz, full: !pick.size }); }
      else if ('wrong' in d) return start(shuffle(list.filter((q) => wrong.has(q.ref))), { title: t.name + ' quiz', mode: 'learn', quiz: t.quiz });
      draw(); if (again) $(`[data-${again[0]}="${CSS.escape(again[1])}"]`)?.focus();
    };
    draw();
  }
  const lengthAndMode = (len, mode, max) => `<h2>Length</h2><div class="chips">${[10, 20, 40].filter((n) => n < max || n === 10).map((n) => chip('len', n, `${n} questions`, len === n)).join('')}${max < 400 ? chip('len', 0, `All ${max}`, !len || (len >= max && ![10].includes(len))) : ''}</div>
    <h2>Mode</h2><div class="chips">${chip('mode', 'learn', 'Learn: explain each answer', mode === 'learn')}${chip('mode', 'exam', 'Exam: timed, answers at the end', mode === 'exam')}</div>`;

  // ── Set up a mixed test ──────────────────────────────────
  async function setupTest() {
    const saved = store.get('cm:test', {}), topics = CATALOG.topics.filter((t) => t.quiz || t.qa);
    const pick = new Set((saved.topics || ['golang', 'system-design', 'databases']).filter((x) => topics.some((t) => t.id === x)));
    const kinds = new Set(saved.kinds || ['mcq', 'open', 'dsa']); let len = saved.len || 20, mode = saved.mode || 'learn';
    const KIND = [['mcq', 'Multiple choice'], ['open', 'Open questions'], ['dsa', 'DSA problems']];
    const usable = () => [...kinds].filter((k) => k === 'dsa' || topics.some((t) => pick.has(t.id) && (k === 'mcq' ? t.quiz : t.qa)));
    async function build() {
      store.set('cm:test', { topics: [...pick], kinds: [...kinds], len, mode });
      app.innerHTML = '<div class="wrap empty" role="status">Building your test…</div>';
      try {
        const ks = usable(), chosen = shuffle(topics.filter((t) => pick.has(t.id)));
        // Share the questions out: DSA takes about a fifth when mixed, the rest is split evenly.
        const nDsa = !ks.includes('dsa') ? 0 : ks.length === 1 ? len : Math.max(1, Math.round(len / 5));
        const rest = ks.filter((k) => k !== 'dsa'), out = [];
        for (const [r, k] of rest.entries()) {
          const want = Math.floor((len - nDsa) / rest.length) + (r < (len - nDsa) % rest.length ? 1 : 0);
          const pools = (await Promise.all(chosen.filter((t) => (k === 'mcq' ? t.quiz : t.qa)).map(async (t) => shuffle(k === 'mcq' ? await CM.quiz(t.quiz) : (await Promise.all(t.files.map(CM.questions))).flat().map((q) => ({ ...q, kind: 'open' }))).map((q) => ({ ...q, topic: t.name })))));
          for (let n = 0; n < want && pools.some((p) => p.length); n++) { const p = pools.filter((x) => x.length).sort((a, b) => (a.used || 0) - (b.used || 0))[0]; p.used = (p.used || 0) + 1; out.push(p.pop()); }
        }
        if (nDsa) { const sets = shuffle(CATALOG.dsa.filter((d) => d.id !== 'puzzles')).slice(0, Math.min(nDsa, 8)); const pools = await Promise.all(sets.map(async (d) => shuffle(await CM.questions('dsa/' + d.id)))); for (let n = 0; n < nDsa; n++) { const q = pools[n % pools.length].pop(); if (q) out.push({ ...q, kind: 'dsa', topic: 'DSA' }); } }
        start(shuffle(out), { title: 'Mixed test', mode });
      } catch (e) { failed(); }
    }
    const draw = () => {
      const ks = usable(), ok = ks.length > 0;
      app.innerHTML = `<div class="wrap sec setup"><h1>Build a test</h1><p style="margin-top:14px;font-size:18px">Choose what the interview covers. Questions are picked at random each time.</p>
        <h2>Topics</h2><div class="chips">${topics.map((t) => chip('topic', t.id, esc(t.name), pick.has(t.id))).join('')}</div>
        <h2>Question types</h2><div class="chips">${KIND.map(([k, l]) => chip('kind', k, l, kinds.has(k))).join('')}</div>${lengthAndMode(len, mode, 999)}
        <div style="margin-top:32px"><button class="btn" data-start${ok ? '' : ' disabled'}>${ok ? `Start ${len}-question test` : 'Pick a topic and a question type'}</button></div>
        ${pick.size === 0 && kinds.has('dsa') ? '<p class="mute small" style="margin-top:12px">With no topic chosen, this test has DSA problems only.</p>' : ''}
        <h2>Single-topic quizzes</h2><div class="row" style="gap:4px 20px">${quizTopics.map((t) => `<a class="link" href="quiz.html?id=${t.quiz}">${esc(t.name)}</a>`).join('')}</div></div>`;
    };
    app.onclick = (e) => {
      const b = e.target.closest('button'); if (!b) return; const d = b.dataset, again = Object.entries(d)[0];
      if (d.topic) toggle(pick, d.topic); else if (d.kind) toggle(kinds, d.kind); else if (d.len) len = +d.len; else if (d.mode) mode = d.mode; else if ('start' in d) return build();
      draw(); if (again) $(`[data-${again[0]}="${CSS.escape(again[1])}"]`)?.focus();
    };
    if (params.has('quick')) { len = 10; mode = 'learn'; history.replaceState(null, '', 'custom-test.html'); if (!usable().length) { pick.add('system-design'); kinds.add('mcq'); } return build(); }
    draw();
  }
  function failed() { app.innerHTML = '<div class="wrap empty"><h1>The questions did not load</h1><p>Check your connection, then try again.</p><button class="btn" id="retry">Try again</button></div>'; $('#retry').onclick = () => location.reload(); }

  // ── Run ──────────────────────────────────────────────────
  // Where the right answer goes. Pure chance gives streaks such as B, B, B, B. So the places are dealt like cards: each one
  // comes twice in a round (of 8 questions with 4 options), and never three times in a row.
  function places() {
    const decks = {}; let last = [];
    return (n) => {
      const deck = decks[n]?.length ? decks[n] : (decks[n] = shuffle([...Array(n * 2).keys()].map((k) => k % n)));
      const same = last.length === 2 && last[0] === last[1] ? last[0] : -1; let k = deck.findIndex((p) => p !== same);
      const p = k < 0 ? (same + 1) % n : deck.splice(k, 1)[0]; if (k < 0) deck.pop();
      last = [...last, p].slice(-2); return p;
    };
  }
  function mix(q, to) { const opts = shuffle(q.opts.filter((_, k) => k !== q.ans)); opts.splice(to, 0, q.opts[q.ans]); return { ...q, opts, ans: to }; }
  function start(items, opt) {
    const place = places(); items = items.map((q) => (q.kind === 'mcq' ? mix(q, place(q.opts.length)) : { ...q }));
    run = { items, i: 0, a: items.map(() => null), open: false, ...opt, began: Date.now(), limit: opt.mode === 'exam' ? items.reduce((s, q) => s + (q.kind === 'mcq' ? 60 : q.kind === 'open' ? 150 : 900), 0) : 0, done: false };
    clearInterval(clock); if (run.limit) clock = setInterval(tick, 1000);
    app.onclick = onRun; window.onbeforeunload = (e) => { if (run && !run.done && run.a.some((x) => x !== null)) e.preventDefault(); };
    draw(true);
  }
  const time = (s) => { s = Math.max(0, Math.round(s)); const h = Math.floor(s / 3600), m = Math.floor(s / 60) % 60; return (h ? h + ':' + String(m).padStart(2, '0') : m) + ':' + String(s % 60).padStart(2, '0'); };
  function tick() { const left = run.limit - (Date.now() - run.began) / 1000; const el = $('#clock'); if (el) el.textContent = time(left) + ' left'; if (left <= 0) finish(true); }
  const answered = (k) => run.a[k] !== null;
  function draw(focus) {
    const { items, i, a, mode } = run, q = items[i], learn = mode === 'learn', last = i === items.length - 1;
    const body = q.kind === 'mcq' ? mcq(q, a[i], learn) : self(q, a[i], learn);
    const next = last ? (learn || a.every((x) => x !== null) ? 'See your score' : 'Finish test') : answered(i) ? 'Next' : 'Skip';
    app.innerHTML = `<div class="pbar"><div class="wrap"><strong>${esc(run.title)}</strong><span class="right">${run.limit ? '<span class="timer" id="clock"></span> &nbsp; ' : ''}${i + 1} of ${items.length}</span></div><div class="pline"><i style="width:${a.filter((x) => x !== null).length / items.length * 100}%"></i></div></div>
      <div class="wrap sec" style="max-width:868px;padding-top:36px"><p class="mute small" style="margin-bottom:8px">${esc([q.topic, q.kind === 'mcq' ? q.cat : ''].filter(Boolean).filter((x, k, l) => l.indexOf(x) === k).join(', '))}</p>${body}
      <div class="pnav"><button class="btn quiet sm" data-prev${i ? '' : ' disabled'}>Previous</button><div class="row"><button class="link" data-end>End now</button><button class="btn sm${answered(i) ? '' : ' quiet'}" data-next>${next}</button></div></div>
      ${q.kind === 'mcq' ? '<p class="mute small keys" style="margin-top:14px"><kbd>1</kbd> to <kbd>4</kbd> choose, <kbd>Enter</kbd> next</p>' : ''}</div>`;
    if (run.limit) tick();
    enhance(app);
    if (focus) { $('h1', app).focus({ preventScroll: true }); if (app.getBoundingClientRect().top < 0) app.scrollIntoView(); }
  }
  function mcq(q, chosen, learn) {
    const show = learn && chosen !== null;
    return `<h1 tabindex="-1" style="font-size:clamp(23px,2.7vw,30px);line-height:1.3;letter-spacing:-.015em;font-weight:700">${inline(q.q)}</h1>
      <div class="opts">${q.opts.map((o, k) => { const right = show && k === q.ans, wrong = show && k === chosen && k !== q.ans; return `<button class="opt${right ? ' right' : wrong ? ' wrong' : ''}" data-opt="${k}"${show ? ' disabled' : ` aria-pressed="${chosen === k}"`}><span>${'ABCDEF'[k]}</span><span>${inline(o)}</span><em>${right ? (chosen === k ? 'Correct' : 'Correct answer') : wrong ? 'Your answer' : ''}</em></button>`; }).join('')}</div>
      ${show ? `<div class="note" role="status"><h3 style="margin-bottom:4px">${chosen === q.ans ? 'Correct' : 'Not quite'}</h3><p>${inline(q.exp)}</p></div>` : ''}`;
  }
  function self(q, g) {
    return `<h1 tabindex="-1" style="font-size:clamp(26px,3vw,36px);margin-bottom:14px">${esc(q.question)}</h1>${CM.front(q)}
      ${run.open || g !== null ? `${CM.back(q)}<div style="margin-top:28px">${g !== null ? `<p><span class="tag ${{ k: 'good', p: 'part', m: 'miss' }[g]}">${CM.GRADES[g]}</span></p>` : CM.gradeButtons()}</div>`
    : `<p class="mute" style="margin:18px 0">${q.kind === 'dsa' ? 'Plan or write your solution, then compare it.' : 'Say your answer out loud first, then check it.'}</p><button class="btn" data-show>Show ${q.kind === 'dsa' ? 'solution' : 'answer'}</button>`}`;
  }
  const move = (n) => { if (n >= run.items.length) return finish(); if (n >= 0) { run.i = n; run.open = false; draw(true); } };
  function onRun(e) {
    const b = e.target.closest('button'); if (!b || run.done) return; const d = b.dataset, q = run.items[run.i];
    if (d.opt) choose(+d.opt);
    else if (d.g) { run.a[run.i] = d.g; progress.grade(q.ref, d.g); move(run.i + 1); }
    else if ('show' in d) { run.open = true; draw(); }
    else if ('prev' in d) move(run.i - 1);
    else if ('next' in d) move(run.i + 1);
    else if ('end' in d && (run.a.every((x) => x !== null) || confirm('End now? Unanswered questions count as wrong in the score.'))) finish();
  }
  function choose(k) { const q = run.items[run.i]; if (q.kind !== 'mcq' || k >= q.opts.length || (run.mode === 'learn' && answered(run.i))) return; run.a[run.i] = k; draw(); (run.mode === 'learn' ? $('[data-next]') : $(`[data-opt="${k}"]`)).focus({ preventScroll: true }); }
  document.addEventListener('keydown', (e) => {
    if (!run || run.done || CM.typing(e)) return;
    if ('1234'.includes(e.key)) choose(e.key - 1);
    else if (e.key === 'Enter' && !e.target.closest('button,a') && answered(run.i)) move(run.i + 1);
  });

  // ── Result ───────────────────────────────────────────────
  function finish(timeUp) {
    clearInterval(clock); run.done = true; window.onbeforeunload = null;
    const points = run.items.map((q, k) => (q.kind === 'mcq' ? +(run.a[k] === q.ans) : { k: 1, p: 0.5 }[run.a[k]] || 0));
    const total = points.reduce((x, y) => x + y, 0), pct = Math.round(total / points.length * 100), used = Math.min((Date.now() - run.began) / 1000, run.limit || Infinity);
    run.items.forEach((q, k) => { if (q.kind !== 'mcq' || run.a[k] === null) return; const set = new Set(progress.data.wrong[q.quiz] || []); points[k] ? set.delete(q.ref) : set.add(q.ref); progress.data.wrong[q.quiz] = [...set]; });
    // Only a real run counts as a best score, not a lucky two-question one.
    if (run.quiz && run.full && run.items.length >= 10) { const old = progress.data.quiz[run.quiz]; progress.data.quiz[run.quiz] = { best: Math.max(pct, old ? old.best : 0), last: pct, n: run.items.length }; }
    progress.save();
    const areas = {}; run.items.forEach((q, k) => { const name = run.quiz ? q.cat : q.topic; (areas[name] ||= [0, 0]); areas[name][0] += points[k]; areas[name][1]++; });
    const list = Object.entries(areas).sort((x, y) => x[1][0] / x[1][1] - y[1][0] / y[1][1]), miss = run.items.map((q, k) => [q, k]).filter(([, k]) => points[k] < 1);
    const fmt = (n) => (Number.isInteger(n) ? n : n.toFixed(1));
    app.innerHTML = `<div class="wrap sec" style="max-width:868px"><h1 class="vh" tabindex="-1">Your score: ${pct}%</h1><p class="score" aria-hidden="true">${pct}%</p><p style="font-size:20px;margin-top:12px">${timeUp ? 'Time is up. ' : ''}${fmt(total)} of ${points.length} right in ${time(used)}.</p>
      <div class="row" style="margin-top:24px"><button class="btn" data-again>New questions</button>${miss.length ? `<button class="btn line" data-retry>Retry the ${miss.length} you missed</button>` : ''}<a class="btn line" href="index.html">Dashboard</a></div>
      ${list.length > 1 ? `<h2 style="margin-top:52px">Weakest areas first</h2><div class="bars">${list.slice(0, 12).map(([n, [x, y]]) => `<div><span>${esc(n)}</span><span class="mute">${fmt(x)} of ${y}</span><div class="meter"><i style="width:${x / y * 100}%"></i></div></div>`).join('')}</div>` : ''}
      ${miss.length ? `<h2 style="margin:52px 0 20px">What to fix</h2>${miss.map(([q, k]) => (q.kind === 'mcq'
    ? `<div class="review"><h3>${inline(q.q)}</h3><p><span class="tag good">Answer</span> ${inline(q.opts[q.ans])}</p><p><span class="tag miss">You chose</span> ${run.a[k] === null ? 'Nothing' : inline(q.opts[run.a[k]])}</p><p class="mute">${inline(q.exp)}</p></div>`
    : `<details class="q"><summary>${esc(q.question)} <span class="tag ${run.a[k] === 'p' ? 'part' : 'miss'}">${run.a[k] ? CM.GRADES[run.a[k]] : 'Skipped'}</span></summary>${CM.front(q)}${CM.back(q)}</details>`)).join('')}` : '<p style="font-size:20px;margin-top:40px">Nothing to fix. Try a longer test or a harder mix.</p>'}</div>`;
    enhance(app); $('h1', app).focus({ preventScroll: true }); scrollTo(0, 0);
    app.onclick = (e) => { const d = (e.target.closest('button') || { dataset: {} }).dataset; if ('again' in d) isTest ? setupTest() : setupQuiz(); if ('retry' in d) start(shuffle(miss.map(([q]) => q)), { title: run.title, mode: 'learn', quiz: run.quiz }); };
  }
  isTest ? setupTest() : setupQuiz();
})();
