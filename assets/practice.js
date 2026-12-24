/* Practice view for interview questions (questions-viewer.html) and DSA problems (dsa-questions-viewer.html). */
(async function () {
  'use strict';
  const { $, $$, esc, md, enhance, front, back, progress, GRADES, plural } = CM;
  const app = $('#app'), params = new URLSearchParams(location.search);
  const isDsa = document.body.dataset.kind === 'dsa';
  const review = params.has('review');
  // Each DSA set and its place on the pattern map
  const MAP = { dsaeasytomedium: 'arrays', strings: 'strings', twopointer: 'opposite-ends', slidingwindow: 'fixed-window', prefixsum: 'prefix-sum', binarysearch: 'binary-search', linkedlist: 'linked-lists', queue: 'stacks-queues', monotonicstack: 'monotonic-stack', recursion: 'backtracking', backtracking: 'backtracking', trees: 'trees', trie: 'tries', heap: 'top-k', intervals: 'merge-intervals', greedy: 'furthest-reach', graph: 'graphs', disjoinset: 'union-find', dp: 'dp-basics' };

  // Old links used ?topic=questions-data/kafka.json
  const oldFile = (/([\w-]+)\.json$/.exec(params.get('topic') || '') || [])[1];
  let id = params.get('t'), startRef = params.get('q');
  if (!id && oldFile) {
    if (isDsa) id = oldFile;
    else { const t = CATALOG.topics.find((x) => x.files.includes(oldFile)); if (t) { id = t.id; if (t.files[0] !== oldFile) startRef = oldFile + ':1'; } }
  }
  if (!id && !review) return; // the page shows its own landing content

  const set = isDsa ? CATALOG.dsa.find((d) => d.id === id) : CM.topic(id);
  const fail = (title, text) => { app.innerHTML = `<div class="wrap empty" id="main"><h1>${title}</h1><p>${text}</p><a class="btn" href="index.html">Go to the dashboard</a></div>`; };
  $('#landing')?.remove(); app.hidden = false;
  if (!review && (!set || (!isDsa && !set.files.length))) return fail('We could not find that topic', 'The link may be old. Every topic is on the dashboard.');

  const name = review ? 'Your review list' : set.name;
  document.title = `${name} - Code Monsoon`;
  app.innerHTML = '<div class="wrap empty" role="status">Loading questions…</div>';
  let all;
  try {
    const files = review ? [...new Set(progress.review().map((r) => r.split(':')[0]))] : isDsa ? ['dsa/' + set.id] : set.files;
    all = (await Promise.all(files.map(CM.questions))).flat();
    if (review) { const due = new Set(progress.review()); all = all.filter((q) => due.has(q.ref)); }
  } catch (e) { return fail('The questions did not load', 'Check your connection, then reload the page.'); }
  if (!all.length) return fail('Nothing to review', 'Questions you mark “Missed it” or “Partly” will wait for you here.');

  let order = all, i = 0, open = false, filter = 'all', find = '', listView = false;
  const key = review ? 'review' : (isDsa ? 'dsa/' : '') + set.id;
  const at = (ref) => order.findIndex((q) => q.ref === ref);
  if (startRef && at(startRef) >= 0) i = at(startRef);
  else if (!review) { const next = order.findIndex((q) => !progress.of(q.ref)); i = next < 0 ? 0 : next; }

  app.innerHTML = `<div class="pbar"><div class="wrap"><strong>${esc(name)}</strong><span class="right" id="count"></span></div><div class="pline"><i id="line"></i></div></div>
    <div class="wrap practice"><main id="main"><div class="tools"><button class="link" id="mode"></button><button class="link" id="mix">Shuffle</button>${isDsa && MAP[id] ? `<a class="link" href="dsa-pattern-map.html#${MAP[id]}">See the patterns step by step</a>` : ''}<span class="mute small keys"><kbd>Space</kbd> show answer &nbsp;<kbd>1</kbd> <kbd>2</kbd> <kbd>3</kbd> grade &nbsp;<kbd>←</kbd> <kbd>→</kbd> move</span></div><div id="stage"></div></main>
    <aside aria-label="Question list"><label class="field"><span>Find a question</span><input type="search" id="find" autocomplete="off"></label>
    <div class="chips" style="margin-top:12px">${[['all', 'All'], ['new', 'New'], ['due', 'To review']].map(([k, l]) => `<button class="chip" data-f="${k}">${l}</button>`).join('')}</div><ol class="qlist" id="qlist"></ol></aside></div>`;

  const stage = $('#stage');
  const shown = (q) => { const g = progress.of(q.ref); return (filter === 'all' || (filter === 'new' ? !g : g === 'm' || g === 'p')) && (!find || q.question.toLowerCase().includes(find)); };

  function drawHead() {
    const done = all.filter((q) => progress.of(q.ref)).length;
    $('#count').textContent = listView ? plural(all.length, isDsa ? 'problem' : 'question') : `${i + 1} of ${order.length}`;
    $('#line').style.width = done / all.length * 100 + '%';
    $('#line').parentElement.title = `${done} of ${all.length} answered`;
    $('#mode').textContent = listView ? 'One at a time' : 'Show as a list';
  }
  function drawList(scroll) {
    $$('[data-f]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.f === filter));
    const rows = order.map((q, n) => [q, n]).filter(([q]) => shown(q));
    $('#qlist').innerHTML = rows.map(([q, n]) => { const g = progress.of(q.ref); return `<li><button data-n="${n}"${n === i && !listView ? ' aria-current="true"' : ''}><span class="n">${n + 1}</span><span>${esc(q.question)}${g ? `<small>${GRADES[g]}</small>` : ''}</span></button></li>`; }).join('') || '<li class="mute" style="padding:12px 0">No questions match.</li>';
    if (scroll && matchMedia('(min-width:861px)').matches) { const c = $('#qlist [aria-current]'), box = $('#qlist'); if (c) box.scrollTop = c.offsetTop - box.offsetTop - 80; }
  }
  function draw(focus) {
    drawHead(); drawList(true);
    if (listView) return drawAll();
    const q = order[i], g = progress.of(q.ref);
    if (!review) { progress.data.last = { key, ref: q.ref }; progress.save(); }
    stage.innerHTML = `<h1 tabindex="-1">${esc(q.question)}</h1>${g ? `<p style="margin-bottom:16px"><span class="tag ${{ k: 'good', p: 'part', m: 'miss' }[g]}">Last time: ${GRADES[g]}</span></p>` : ''}${front(q)}
      ${open ? `<div>${back(q)}</div><div style="margin-top:32px">${CM.gradeButtons()}</div><p class="mute small" style="margin-top:10px">Missed and partly known questions come back in your review list.</p>`
    : `<p class="mute" style="margin:20px 0">${isDsa || q.dsa ? 'Plan your approach before you look at the solution.' : 'Say your answer out loud first, then check it.'}</p><button class="btn wide" id="show">Show ${q.dsa ? 'solution' : 'answer'}</button>`}
      <div class="pnav"><button class="btn quiet sm" id="prev"${i ? '' : ' disabled'}>Previous</button><button class="btn quiet sm" id="next">${i === order.length - 1 ? 'Finish' : 'Skip'}</button></div>`;
    enhance(stage);
    if (focus) { $('h1', stage).focus({ preventScroll: true }); if (app.getBoundingClientRect().top < 0) app.scrollIntoView(); }
  }
  function drawAll() {
    const rows = order.filter(shown);
    stage.innerHTML = rows.map((q) => `<details class="q" data-ref="${esc(q.ref)}"><summary>${esc(q.question)}</summary><div></div></details>`).join('') || '<p class="mute">No questions match.</p>';
    $$('details', stage).forEach((d) => d.addEventListener('toggle', () => { const box = d.lastElementChild; if (d.open && !box.innerHTML) { const q = all.find((x) => x.ref === d.dataset.ref); box.innerHTML = front(q) + back(q); enhance(box); } }));
  }
  function finish() {
    const c = { k: 0, p: 0, m: 0 }; all.forEach((q) => { const g = progress.of(q.ref); if (g) c[g]++; });
    const left = all.length - c.k - c.p - c.m;
    stage.innerHTML = `<h1 tabindex="-1">You reached the end</h1><p style="font-size:18px;margin-bottom:24px">${c.k} known, ${c.p} partly, ${c.m} missed${left ? `, ${left} not answered` : ''}.</p><div class="row">
      ${left ? '<button class="btn" id="gonew">Go to the next unanswered question</button>' : ''}${c.p + c.m ? `<a class="btn ${left ? 'line' : ''}" href="questions-viewer.html?review=1">Review ${progress.review().length} questions</a>` : ''}<a class="btn line" href="index.html">Dashboard</a></div>`;
    $('h1', stage).focus();
    $('#gonew')?.addEventListener('click', () => go(order.findIndex((q) => !progress.of(q.ref))));
  }
  const go = (n) => { if (n >= order.length) return finish(); if (n < 0) return; i = n; open = false; listView = false; draw(true); };
  const grade = (g) => { progress.grade(order[i].ref, g); go(i + 1); if (i === order.length - 1) drawHead(); };

  app.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.dataset.g) grade(b.dataset.g);
    else if (b.dataset.n) go(+b.dataset.n);
    else if (b.dataset.f) { filter = b.dataset.f; drawList(); if (listView) drawAll(); }
    else if (b.id === 'show') { open = true; draw(); $('.md', stage) && $('h1', stage).focus({ preventScroll: true }); }
    else if (b.id === 'prev') go(i - 1);
    else if (b.id === 'next') go(i + 1);
    else if (b.id === 'mode') { listView = !listView; draw(); }
    else if (b.id === 'mix') { const mixed = order !== all; order = mixed ? all : CM.shuffle(all); b.textContent = mixed ? 'Shuffle' : 'Original order'; i = 0; open = false; draw(); }
  });
  $('#find').addEventListener('input', (e) => { find = e.target.value.trim().toLowerCase(); drawList(); if (listView) drawAll(); });
  document.addEventListener('keydown', (e) => {
    if (CM.typing(e) || listView || !$('.pnav', stage)) return;
    const onControl = e.target.closest('button,a,summary');
    if (e.key === ' ' && !open && !onControl) { e.preventDefault(); open = true; draw(); }
    else if (open && '123'.includes(e.key)) grade('mpk'[e.key - 1]);
    else if (e.key === 'ArrowRight') go(i + 1);
    else if (e.key === 'ArrowLeft') go(i - 1);
  });
  draw();
})();
