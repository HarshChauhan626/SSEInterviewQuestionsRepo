/* Say it better: stronger lines, a gap quiz and a list of words and phrases. The content is in assets/data/say-it-better.json. */
(async function () {
  'use strict';
  const { $, $$, esc, shuffle, plural, progress } = CM, app = $('#app');
  app.className = 'sib';
  app.innerHTML = '<div class="wrap empty" role="status">Loading words and phrases…</div>';
  let D; try { D = await CM.get('assets/data/say-it-better.json'); } catch (e) { app.innerHTML = '<div class="wrap empty"><h1>The words did not load</h1><p>Check your connection, then reload the page.</p></div>'; return; }

  // ── What is remembered: l = level 0 to 3 (3 is learnt), d = the day it is next due, s = saved ──
  const phrases = D.groups.flatMap((g) => g.phrases.map((p) => ({ ...p, group: g }))), byId = Object.fromEntries(phrases.map((p) => [p.id, p]));
  const now = new Date(), today = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 864e5);
  const state = progress.data.say ||= {}, of = (id) => state[id] || {};
  const put = (id, v) => { state[id] = { ...of(id), ...v }; progress.save(); counts(); };
  const learnt = (id) => (of(id).l || 0) >= 3, due = (id) => (of(id).d || 0) <= today;
  // Right on three separate days counts as learnt. It then comes back after two weeks.
  function result(id, ok) {
    if (!ok) return put(id, { l: 0, d: today });
    if (!due(id)) return;
    const l = Math.min(3, (of(id).l || 0) + 1); put(id, { l, d: today + [0, 1, 3, 14][l] });
  }
  // What you have started and is due comes first, then what is new, then the rest.
  const order = (list) => { const a = shuffle(list), seen = (x) => state[x.id] && 'd' in state[x.id]; return [...a.filter((x) => seen(x) && due(x.id)), ...a.filter((x) => !seen(x)), ...a.filter((x) => seen(x) && !due(x.id))]; };
  const mark = (s) => esc(s).replace(/\*(.+?)\*/g, '<mark>$1</mark>'), plain = (s) => s.replace(/\*/g, '');
  const speech = 'speechSynthesis' in window && 'SpeechSynthesisUtterance' in window;
  const daily = phrases[today * 211 % phrases.length]; // 211 jumps between the groups and still reaches every entry

  app.innerHTML = `<section class="sun"><div class="wrap hero"><div><h1>Say it better</h1>
      <p class="lead">Swap a weak line for a stronger one, and learn the exact word for it. For standups, reviews and interviews.</p>
      <p style="font-weight:650;margin:26px 0 10px" id="pick">What do you want to practise?</p><div class="chips" id="sets" role="group" aria-labelledby="pick"></div>
      <p style="margin-top:28px;font-weight:650" id="count"></p><div class="meter"><i id="line"></i></div></div>
      <div class="qcard" id="card" aria-live="polite"></div></div></section>
    <section class="wrap sec two"><div id="gapbox" aria-live="polite"></div><div class="note daily" id="daily"></div></section>
    <section class="wrap sec" id="phrases" style="padding-top:0"><div class="row between" style="align-items:end"><h2>Words and phrases</h2>
      <label class="field" style="flex:0 1 380px"><span>Search words and meanings</span><input type="search" id="find" placeholder="Try deadline or trade-off" autocomplete="off"></label></div>
      <div class="chips" id="groups" style="margin:22px 0 6px"></div><p class="mute" id="about" style="margin:12px 0 18px" role="status"></p><div id="list"></div><button class="btn quiet" id="more" style="margin-top:20px"></button></section>
    <section style="background:var(--soft)" id="easy"><div class="wrap sec"><h2>Go easy on these</h2><p class="mute" style="margin:10px 0 28px">Understand them when others use them, but pick the plainer choice yourself.</p>
      <div class="three easy">${D.easy.map((x) => `<div><b>${esc(x.word)}</b><span class="mute">${esc(x.why)}</span><br>Try: ${esc(x.use)}</div>`).join('')}</div></div></section>`;

  function counts() {
    const n = phrases.filter((p) => learnt(p.id)).length;
    $('#count').textContent = `${n} of ${phrases.length} words and phrases learnt`; $('#line').style.width = n / phrases.length * 100 + '%';
  }

  // ── The card at the top: a weak line, your own try, then a stronger one ──
  const ROUND = 8; let set = '', round = [], at = 0, close = 0, open = false;
  const setName = (id) => D.lineGroups.find((g) => g.id === id).name;
  function start(id) {
    set = id; round = order(D.lines.filter((l) => !id || l.group === id)).slice(0, ROUND); at = close = 0; open = false;
    $('#sets').innerHTML = [['', 'A mix'], ...D.lineGroups.map((g) => [g.id, g.name])].map(([v, n]) => `<button class="chip" data-set="${v}" aria-pressed="${v === id}">${n}</button>`).join('');
    drawCard();
  }
  function drawCard() {
    const l = round[at];
    if (!l) {
      $('#card').innerHTML = `<h2 tabindex="-1">${close} of ${round.length} were close</h2><p class="mute">The others will come up again soon. Use one of today's lines in a real message, and it will stay with you.</p><div class="push"><button class="btn" data-again style="width:100%">Practise ${ROUND} more</button></div>`;
      return;
    }
    $('#card').innerHTML = `<div class="row between mute small"><span>${esc(setName(l.group))}</span><span>${at + 1} of ${round.length}</span></div>` + (open
      ? `<p class="was"><span class="vh">Instead of: </span><q>${esc(l.before)}</q></p><p class="now" tabindex="-1">${esc(l.after)}</p><p>${esc(l.why)}</p><p class="push" style="font-weight:650;padding-top:18px">How close was yours?</p><div class="grade"><button class="btn line" data-close="0">Not yet</button><button class="btn" data-close="1">Mine was close</button></div>`
      : `<h2>${esc(l.before)}</h2><p class="mute">Say a better version out loud first, then compare.</p><div class="push"><button class="btn" data-show style="width:100%">Show a stronger line</button></div>`);
  }

  // ── Fill the gap ──
  let quiz = null, right = 0, asked = 0, from = '';
  function ask() {
    // The phrase of the day is on the page already, with its answer.
    const last = quiz && quiz.p.id, p = order(phrases.filter((x) => (!from || x.group.id === from) && x.id !== last && x !== daily))[0], others = shuffle(p.group.phrases.filter((x) => x.id !== p.id));
    others.sort((a, b) => (b.kind === p.kind) - (a.kind === p.kind));
    quiz = { p, ex: shuffle(p.examples)[0], opts: shuffle([p, ...others.slice(0, 3)]), pick: null }; drawGap();
  }
  function drawGap() {
    const { p, ex, opts, pick } = quiz, ok = pick === p.id;
    $('#gapbox').innerHTML = `<div class="row between"><h2>Fill the gap</h2><span class="mute">${asked ? `${right} of ${asked} right` : ''}</span></div>
      <label class="field from"><span>Practise</span><select id="from"><option value="">Everything</option>${D.groups.map((g) => `<option value="${g.id}" ${g.id === from ? 'selected' : ''}>${esc(g.name)}</option>`).join('')}</select></label>
      <p class="sentence">${pick ? mark(ex) : esc(ex).replace(/\*(.+?)\*/g, '<span class="gap" role="img" aria-label="blank"></span>')}</p><p class="mute">Meaning: ${esc(p.meaning)}</p>
      <div class="opts" style="margin:20px 0">${opts.map((o) => { const c = !pick ? '' : o.id === p.id ? ' right' : o.id === pick ? ' wrong' : ''; return `<button class="opt${c}" data-opt="${o.id}" style="grid-template-columns:minmax(0,1fr) auto" ${pick ? 'disabled' : ''}>${esc(o.text)}${c === ' right' ? '<em>Correct answer</em>' : c ? '<em>Your answer</em>' : ''}</button>`; }).join('')}</div>
      ${pick ? `<p><b>${ok ? 'Yes.' : 'Not quite.'}</b> ${esc(p.tip)}</p><button class="btn" data-next style="margin-top:16px">Next</button>` : '<p class="mute small">The ending may change in the sentence.</p>'}`;
  }

  // ── One phrase in full ──
  const buttons = (p) => `<div class="row" data-for="${p.id}" style="gap:8px">${speech ? `<button class="btn line sm" data-hear="${p.id}">Hear it</button>` : ''}<button class="btn line sm" data-save="${p.id}" aria-pressed="${!!of(p.id).s}">${of(p.id).s ? 'Saved' : 'Save'}</button><button class="btn line sm" data-know="${p.id}" aria-pressed="${learnt(p.id)}">${learnt(p.id) ? 'Learnt' : 'I know this'}</button></div>`;
  const body = (p) => `<p class="mute">${esc(p.kind)}${p.say ? `. Say: ${esc(p.say)}` : ''}</p><ul class="ex">${p.examples.map((x) => `<li>${mark(x)}</li>`).join('')}</ul><p style="margin-bottom:16px;max-width:70ch"><b>Tip:</b> ${esc(p.tip)}</p>${buttons(p)}`;
  $('#daily').innerHTML = `<p class="mute">${daily.group.unit === 'word' ? 'Word' : 'Phrase'} of the day</p><h3>${esc(daily.text)}</h3><p>${esc(daily.meaning)}</p>${body({ ...daily, examples: daily.examples.slice(0, 3) })}`;

  // ── The list ──
  const PAGE = 20; let group = D.groups[0].id, text = '', max = PAGE;
  const item = (p) => `<details class="q" id="${p.id}"><summary>${esc(p.text)}<span>${esc(p.meaning)}</span>${learnt(p.id) ? '<span class="tag">Learnt</span>' : ''}</summary>${body(p)}</details>`;
  function match() {
    if (!text) return group === 'saved' ? phrases.filter((p) => of(p.id).s) : phrases.filter((p) => p.group.id === group);
    const rank = (p) => { const t = p.text.toLowerCase(); return t.startsWith(text) ? 0 : t.includes(text) ? 1 : p.meaning.toLowerCase().includes(text) ? 2 : plain(p.examples.join(' ')).toLowerCase().includes(text) ? 3 : 9; };
    return phrases.map((p) => [rank(p), p]).filter((x) => x[0] < 9).sort((a, b) => a[0] - b[0]).map((x) => x[1]);
  }
  function drawList() {
    const rows = match(), g = D.groups.find((x) => x.id === group);
    $('#groups').innerHTML = [...D.groups.map((x) => [x.id, x.name]), ['saved', 'Saved']].map(([v, n]) => `<button class="chip" data-group="${v}" aria-pressed="${!text && v === group}">${esc(n)}</button>`).join('');
    $('#about').textContent = text ? (rows.length ? plural(rows.length, 'match', 'matches') : `Nothing matches “${text}”. Try a shorter word.`) : g ? `${plural(rows.length, g.unit)}. ${g.about}.` : rows.length ? `${rows.length} saved` : 'Nothing saved yet. Press Save on any word and it will wait for you here.';
    $('#list').innerHTML = rows.slice(0, max).map(item).join('');
    $('#more').hidden = rows.length <= max; $('#more').textContent = `Show ${Math.min(PAGE, rows.length - max)} more`;
  }
  // A link such as say-it-better.html#idempotent opens that phrase.
  function openHash() {
    let id = ''; try { id = decodeURIComponent(location.hash.slice(1)); } catch (e) { /* not one of ours */ }
    const p = Object.hasOwn(byId, id) && byId[id]; if (!p) return;
    group = p.group.id; text = $('#find').value = ''; max = Math.max(PAGE, p.group.phrases.findIndex((x) => x.id === id) + 1); drawList();
    const el = document.getElementById(id); el.open = true; el.scrollIntoView(); $('summary', el).focus({ preventScroll: true });
  }

  let talking = null;
  function hear(b, p) {
    speechSynthesis.cancel(); if (talking) { const same = talking === b; talking.textContent = 'Hear it'; talking = null; if (same) return; }
    const u = new SpeechSynthesisUtterance([p.text, p.meaning, ...p.examples.map(plain)].join('. ')); u.lang = 'en-US'; u.rate = 0.95;
    u.onend = u.onerror = () => { if (talking === b) { b.textContent = 'Hear it'; talking = null; } };
    talking = b; b.textContent = 'Stop'; speechSynthesis.speak(u);
  }
  function refresh(id, key) {
    $$(`[data-for="${id}"]`).forEach((el) => { const had = el.contains(document.activeElement); el.outerHTML = buttons(byId[id]); if (had) $$(`[data-${key}="${id}"]`).forEach((b) => { if (b.closest('details[open],.daily')) b.focus({ preventScroll: true }); }); });
    const s = document.getElementById(id) && $('summary', document.getElementById(id)); if (s) { $('.tag', s)?.remove(); if (learnt(id)) s.insertAdjacentHTML('beforeend', '<span class="tag">Learnt</span>'); }
  }
  app.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return; const d = b.dataset;
    if ('set' in d) { start(d.set); $(`[data-set="${d.set}"]`).focus(); }
    else if ('show' in d) { open = true; drawCard(); $('#card .now').focus({ preventScroll: true }); }
    else if ('close' in d) { const ok = d.close === '1'; result(round[at].id, ok); close += ok; at++; open = false; drawCard(); $('#card [data-show],#card h2[tabindex]').focus({ preventScroll: true }); }
    else if ('again' in d) { start(set); $('#card [data-show]').focus({ preventScroll: true }); }
    else if ('opt' in d) { if (quiz.pick) return; quiz.pick = d.opt; const ok = d.opt === quiz.p.id; asked++; right += ok; result(quiz.p.id, ok); drawGap(); refresh(quiz.p.id, 'know'); $('[data-next]').focus({ preventScroll: true }); }
    else if ('next' in d) { ask(); $('#gapbox .opt').focus({ preventScroll: true }); }
    else if ('group' in d) { group = d.group; text = $('#find').value = ''; max = PAGE; drawList(); $(`[data-group="${group}"]`).focus(); }
    else if (b.id === 'more') { const n = max; max += PAGE; $('#list').insertAdjacentHTML('beforeend', match().slice(n, max).map(item).join('')); const left = match().length - max; b.hidden = left <= 0; b.textContent = `Show ${Math.min(PAGE, left)} more`; $$('#list summary')[n]?.focus({ preventScroll: true }); }
    else if ('save' in d) { put(d.save, { s: !of(d.save).s }); refresh(d.save, 'save'); }
    else if ('know' in d) { put(d.know, learnt(d.know) ? { l: 0, d: today } : { l: 3, d: today + 14 }); refresh(d.know, 'know'); }
    else if ('hear' in d) hear(b, byId[d.hear]);
  });
  app.addEventListener('change', (e) => { if (e.target.id !== 'from') return; from = e.target.value; ask(); $('#from').focus({ preventScroll: true }); });
  $('#find').addEventListener('input', (e) => { text = e.target.value.trim().toLowerCase(); max = PAGE; drawList(); });
  addEventListener('hashchange', openHash); addEventListener('pagehide', () => speech && speechSynthesis.cancel());

  counts(); start(''); ask(); drawList(); openHash();
})();
