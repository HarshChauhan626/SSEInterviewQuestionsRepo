/* Go syntax drills: fill in the missing keyword or operator. */
(async function () {
  'use strict';
  const { $, $$, esc, store } = CM, app = $('#app'), KEY = 'go_blanks_progress', PAGE = 10;
  app.innerHTML = '<div class="wrap empty" role="status">Loading drills…</div>';
  let all; try { all = await CM.get('golang-project/go-challenges.json'); } catch (e) { app.innerHTML = '<div class="wrap empty"><h1>The drills did not load</h1><p>Check your connection, then reload the page.</p></div>'; return; }
  const saved = Object.assign({ solved: {}, attempts: {} }, store.get(KEY, {})), counts = {};
  all.forEach((c) => { counts[c.category] = (counts[c.category] || 0) + 1; });
  let cat = '', text = '', max = PAGE;
  app.innerHTML = `<div class="pbar"><div class="wrap"><strong>Go syntax drills</strong><span class="right" id="count"></span></div><div class="pline"><i id="line"></i></div></div>
    <div class="wrap drills"><aside><label class="field"><span>Search drills</span><input type="search" id="find" autocomplete="off"></label><ul class="cats keys" id="cats" style="margin-top:16px"></ul>
    <label class="field links" style="margin-top:12px" id="catpick"><span>Category</span><select id="sel"></select></label></aside><section><h1 style="font-size:32px" id="title"></h1><p class="mute" style="margin:8px 0 20px" id="sub"></p><div id="list"></div><button class="btn quiet" id="more">Show ${PAGE} more</button></section></div>`;
  const names = Object.keys(counts).sort();
  $('#sel').innerHTML = `<option value="">All drills (${all.length})</option>` + names.map((n) => `<option value="${esc(n)}">${esc(n)} (${counts[n]})</option>`).join('');
  const match = () => all.filter((c) => (!cat || c.category === cat) && (!text || (c.title + ' ' + c.description + ' ' + c.full_code).toLowerCase().includes(text)));
  function head() {
    const done = Object.keys(saved.solved).length;
    $('#count').textContent = `${done} of ${all.length} solved`; $('#line').style.width = done / all.length * 100 + '%';
    $('#cats').innerHTML = [['', 'All drills', all.length], ...names.map((n) => [n, n, counts[n]])].map(([v, l, n]) => `<li><button data-c="${esc(v)}" aria-pressed="${v === cat}">${esc(l)}<span>${n}</span></button></li>`).join('');
  }
  function card(c) {
    const s = saved.solved[c.id], isDone = s !== undefined;
    let code = esc(c.code_template);
    c.blanks.forEach((b, k) => { code = code.replace(`[[blank${k}]]`, () => `<input type="text" class="blank${isDone ? ' right' : ''}" data-k="${k}" aria-label="Blank ${k + 1}" size="${Math.max(4, b.length + 1)}" style="width:${Math.max(5, b.length + 3)}ch!important" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"${isDone ? ` value="${esc(b)}" disabled` : ''}>`); });
    return `<article class="drill" data-id="${esc(c.id)}"><div class="row between"><h2 style="font-size:21px;letter-spacing:-.01em">${esc(c.title)}</h2><span data-state>${isDone ? `<span class="tag ${s ? 'good' : 'part'}">${s ? 'Solved' : 'Solution shown'}</span>` : ''}</span></div><p style="margin-top:6px">${esc(c.description)}</p><pre><code>${code}</code></pre>
      ${isDone ? '<button class="link" data-redo>Try it again</button>' : '<div class="row"><button class="btn sm" data-check>Check</button><button class="btn line sm" data-reveal>Show solution</button><span data-msg role="status" class="small"></span></div>'}</article>`;
  }
  function draw() { const rows = match(); $('#title').textContent = cat || 'All drills'; $('#sub').textContent = `${CM.plural(rows.length, 'snippet')}. Fill in what is missing, then press Enter.`; $('#list').innerHTML = rows.slice(0, max).map(card).join('') || '<p>No drill matches. Try another word.</p>'; $('#more').hidden = rows.length <= max; }
  const redraw = (el, c) => { const t = document.createElement('template'); t.innerHTML = card(c); const n = t.content.firstElementChild; el.replaceWith(n); return n; };
  const done = (c, clean) => { saved.solved[c.id] = clean; store.set(KEY, saved); head(); };
  function check(el, c) {
    const ins = $$('.blank', el); if (ins.every((x) => !x.value.trim())) { $('[data-msg]', el).textContent = 'Fill in the blanks first.'; ins[0].focus(); return; }
    saved.attempts[c.id] = (saved.attempts[c.id] || 0) + 1;
    const bad = ins.filter((x) => { const ok = x.value.trim().replace(/\s+/g, ' ') === c.blanks[x.dataset.k].trim().replace(/\s+/g, ' '); x.classList.toggle('right', ok); x.classList.toggle('wrong', !ok); return !ok; });
    if (bad.length) { store.set(KEY, saved); $('[data-msg]', el).textContent = `${bad.length} of ${ins.length} not right yet.`; bad[0].focus(); bad[0].select(); return; }
    done(c, true); const n = redraw(el, c), nx = n.nextElementSibling && $('.blank:not(:disabled)', n.nextElementSibling); if (nx) nx.focus({ preventScroll: true });
  }
  app.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if ('c' in b.dataset) { cat = b.dataset.c; $('#sel').value = cat; max = PAGE; head(); draw(); return; }
    if (b.id === 'more') { max += PAGE; draw(); return; }
    const el = b.closest('.drill'), c = el && all.find((x) => x.id === el.dataset.id); if (!c) return;
    if ('check' in b.dataset) check(el, c);
    if ('reveal' in b.dataset) { done(c, false); redraw(el, c); }
    if ('redo' in b.dataset) { delete saved.solved[c.id]; store.set(KEY, saved); head(); $('.blank', redraw(el, c)).focus(); }
  });
  app.addEventListener('keydown', (e) => { if (e.key !== 'Enter' || !e.target.matches('.blank')) return; const el = e.target.closest('.drill'), ins = $$('.blank', el), nx = ins[ins.indexOf(e.target) + 1]; if (nx && !nx.value) nx.focus(); else check(el, all.find((x) => x.id === el.dataset.id)); });
  $('#sel').onchange = (e) => { cat = e.target.value; max = PAGE; head(); draw(); };
  $('#find').oninput = (e) => { text = e.target.value.trim().toLowerCase(); max = PAGE; draw(); };
  head(); draw();
})();
