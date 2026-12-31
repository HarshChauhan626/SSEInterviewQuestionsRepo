/* Code Monsoon: shared by every page. Needs assets/catalog.js for the catalog helpers. */
(function () {
  'use strict';
  const store = {
    get(key, fallback) { try { const v = localStorage.getItem(key); return v ? JSON.parse(v) : fallback; } catch (e) { return fallback; } },
    set(key, value) { try { localStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* private mode: the site still works, it just forgets */ } },
  };

  // ── Theme ────────────────────────────────────────────────
  const root = document.documentElement;
  const system = window.matchMedia('(prefers-color-scheme: dark)');
  const setTheme = (t) => { root.dataset.theme = t; };
  setTheme(store.get('cm:theme') || (system.matches ? 'dark' : 'light'));

  // ── Small helpers ────────────────────────────────────────
  const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // Quiz text mixes plain text ("map<int, string>") with a few real tags. Keep only the tags we mean.
  const inline = (s) => esc(s)
    .replace(/&amp;(lt|gt|amp|quot|nbsp|#39);/g, '&$1;')
    .replace(/&lt;(\/?)(code|strong|em|b|i)&gt;/g, '<$1$2>')
    .replace(/&lt;br\s*\/?&gt;/g, '<br>')
    .replace(/`([^`]+)`/g, '<code>$1</code>');
  const shuffle = (list) => { const a = [...list]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const $ = (sel, el = document) => el.querySelector(sel);
  const $$ = (sel, el = document) => [...el.querySelectorAll(sel)];
  const num = (n) => Number(n).toLocaleString('en-US');
  const plural = (n, one, many = one + 's') => `${num(n)} ${n === 1 ? one : many}`;
  const get = async (url) => { const r = await fetch(url); if (!r.ok) throw new Error(`${url}: HTTP ${r.status}`); return url.endsWith('.md') ? r.text() : r.json(); };
  const typing = (e) => /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey;

  // ── Who is logged in ─────────────────────────────────────
  // "Keep me logged in" uses localStorage, otherwise the login ends with the tab. No page is locked behind it.
  const user = {
    get() { const u = store.get('cm:user'); if (u?.name) return u; try { return JSON.parse(sessionStorage.getItem('cm:user')); } catch (e) { return null; } },
    set(name, keep) { if (keep) store.set('cm:user', { name }); else try { sessionStorage.setItem('cm:user', JSON.stringify({ name })); } catch (e) { /* private mode */ } },
    clear() { [() => localStorage, () => sessionStorage].forEach((s) => { try { s().removeItem('cm:user'); } catch (e) { /* nothing to clear */ } }); },
  };

  // ── Header and footer ────────────────────────────────────
  const drop = '<svg width="24" height="30" viewBox="0 0 24 30" aria-hidden="true"><path d="M12 1C12 1 2 12.2 2 18.8A10 10 0 0 0 22 18.8C22 12.2 12 1 12 1Z" fill="#1c55d4"/><path d="M8.5 14.5 13.5 19 8.5 23.5" fill="none" stroke="#ffc42e" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  const NAV = [['topics', 'Topics', 'index.html#topics'], ['dsa', 'DSA', 'dsa-questions-viewer.html'], ['test', 'Tests', 'custom-test.html'], ['code', 'Code', 'codechecker.html'], ['guides', 'Guides', 'markdownreader.html']];
  function header(current) {
    const el = document.createElement('header'), me = user.get();
    el.className = 'cm-head';
    el.innerHTML = `<a class="cm-skip" href="#main">Skip to content</a><div class="cm-bar"><a class="cm-logo" href="index.html">${drop}Code Monsoon</a>
      <nav class="cm-nav" aria-label="Main">${NAV.map(([id, label, to]) => `<a href="${to}"${id === current ? ' aria-current="page"' : ''}>${label}</a>`).join('')}</nav><button type="button"></button><a class="cm-user" href="${me ? 'account.html' : 'login.html'}">${me ? esc(me.name) : 'Log in'}</a></div>`;
    document.currentScript.replaceWith(el);
    const btn = $('button', el);
    const label = () => {
      const dark = root.dataset.theme === 'dark', text = dark ? 'Light mode' : 'Dark mode';
      btn.innerHTML = `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${dark ? '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4"/>' : '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/>'}</svg><span>${text}</span>`;
      btn.setAttribute('aria-label', text);
    };
    label();
    btn.onclick = () => { setTheme(root.dataset.theme === 'dark' ? 'light' : 'dark'); store.set('cm:theme', root.dataset.theme); label(); document.dispatchEvent(new Event('cm:theme')); };
    system.addEventListener('change', () => { if (!store.get('cm:theme')) { setTheme(system.matches ? 'dark' : 'light'); label(); document.dispatchEvent(new Event('cm:theme')); } });
  }
  function footer() {
    const el = document.createElement('footer');
    el.className = 'cm-foot';
    el.innerHTML = '<div><span>Code Monsoon. Interview practice for software engineers.</span><a href="scenariobasedsystemdesignquestions.html">Scenarios</a><a href="index.html#design">System design</a><a href="systemdesignterminology.html">Glossary</a><a href="golang-fill-blanks.html">Go drills</a><a href="say-it-better.html">Say it better</a><a href="about.html">About</a><a href="contact.html">Contact</a><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a></div>';
    document.currentScript.replaceWith(el);
  }

  // ── Progress, kept in this browser ───────────────────────
  // q: { "kafka:12": "k" | "p" | "m" }  k = knew it, p = partly, m = missed it
  const data = Object.assign({ q: {}, last: null, quiz: {}, wrong: {}, code: {} }, store.get('cm:progress', {}));
  const save = () => store.set('cm:progress', data);
  const progress = {
    data, save,
    grade(ref, g) { data.q[ref] = g; save(); },
    of: (ref) => data.q[ref],
    done: (files) => { const heads = files.map((f) => f + ':'); return Object.keys(data.q).filter((k) => heads.some((h) => k.startsWith(h))).length; },
    review: () => Object.keys(data.q).filter((k) => data.q[k] !== 'k'),
    any: () => Object.keys(data.q).length > 0,
    reset() { [...Object.keys(localStorage).filter((k) => k.startsWith('guide-') || k === 'goconc-seen'), 'cm:progress', 'go_blanks_progress', 'dsa-marks', 'dsa-random'].forEach((k) => { try { localStorage.removeItem(k); } catch (e) { /* nothing to clear */ } }); location.reload(); },
  };
  const GRADES = { k: 'Knew it', p: 'Partly', m: 'Missed it' };

  // ── Content ──────────────────────────────────────────────
  const cat = () => window.CATALOG;
  const topic = (id) => cat().topics.find((t) => t.id === id);
  const cache = {};
  // file is "kafka" for interview questions or "dsa/graph" for problems
  function questions(file) {
    const isDsa = file.startsWith('dsa/');
    return cache[file] ||= get(isDsa ? `dsa-questions-data/${file.slice(4)}.json` : `questions-data/${file}.json`)
      .then((d) => d.questions.map((q) => ({ ...q, ref: `${file}:${q.id}`, file, dsa: isDsa, puzzle: file === 'dsa/puzzles' })))
      .catch((e) => { delete cache[file]; throw e; });
  }
  let quizQueue = Promise.resolve();
  function quiz(id) { // quiz files set window.QUIZ_DATA, so they load one at a time
    return cache['quiz/' + id] ||= quizQueue = quizQueue.catch(() => {}).then(() => new Promise((ok, no) => {
      const s = document.createElement('script');
      s.src = `quiz-data/${id}.js`;
      s.onerror = () => { delete cache['quiz/' + id]; no(new Error(s.src)); };
      s.onload = () => {
        const list = window.QUIZ_DATA; delete window.QUIZ_DATA; s.remove();
        ok(list.map((x, i) => ({ ref: `quiz/${id}:${i + 1}`, kind: 'mcq', quiz: id, cat: x.cat || x.topic || 'General', q: x.q, opts: x.opts || x.o, ans: x.ans ?? x.a, exp: x.exp || x.sol || x.e || '' })));
      };
      document.head.append(s);
    }));
  }

  // ── Markdown ─────────────────────────────────────────────
  const LANG = { js: 'javascript', ts: 'typescript', jsx: 'javascript', promql: '', text: '' };
  function md(text) {
    if (!window.marked) return `<pre>${esc(text)}</pre>`;
    return DOMPurify.sanitize(marked.parse(text || '', { gfm: true }));
  }
  function highlight(code, lang) {
    lang = lang in LANG ? LANG[lang] : lang;
    return lang && window.hljs && hljs.getLanguage(lang) ? hljs.highlight(code, { language: lang }).value : esc(code);
  }
  let mermaidReady;
  function enhance(el) { // call after putting md() output on the page
    $$('pre > code', el).forEach((c) => {
      const lang = (/language-(\w+)/.exec(c.className) || [])[1] || '';
      if (lang === 'mermaid') { const box = document.createElement('div'); box.className = 'mermaid-box'; box.dataset.src = c.textContent; c.parentElement.replaceWith(box); } else c.innerHTML = highlight(c.textContent, lang);
    });
    $$('table', el).forEach((t) => { if (!t.parentElement.classList.contains('scroll')) { const d = document.createElement('div'); d.className = 'scroll'; t.replaceWith(d); d.append(t); } });
    drawMermaid($$('.mermaid-box', el));
  }
  let mermaidId = 0;
  async function drawMermaid(boxes) {
    if (!boxes.length) return;
    try {
      await (mermaidReady ||= new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'assets/vendor/mermaid.js'; s.onload = ok; s.onerror = no; document.head.append(s); }));
    } catch (e) { boxes.forEach((b) => { b.innerHTML = `<pre>${esc(b.dataset.src)}</pre>`; }); return; }
    mermaid.initialize({ startOnLoad: false, theme: root.dataset.theme === 'dark' ? 'dark' : 'neutral', securityLevel: 'strict', fontFamily: 'Onest, sans-serif' });
    for (const b of boxes) {
      try { b.innerHTML = (await mermaid.render('mmd' + ++mermaidId, b.dataset.src)).svg; } catch (e) { document.getElementById('dmmd' + mermaidId)?.remove(); b.innerHTML = `<pre>${esc(b.dataset.src)}</pre>`; }
    }
  }
  document.addEventListener('cm:theme', () => drawMermaid($$('.mermaid-box')));

  // ── One interview question or DSA problem, front and back ─
  const images = (q) => (q.images || []).map((src) => `<img src="${esc(src)}" alt="Diagram for this answer" loading="lazy">`).join('');
  function front(q) {
    if (!q.dsa) return '';
    const link = !q.puzzle && /^https:\/\/leetcode\.com\//.test(q.leetcode_link || '') ? `<a class="link" href="${esc(q.leetcode_link)}" target="_blank" rel="noopener">Open on LeetCode</a>` : '';
    return `<div class="row">${q.puzzle ? '' : `<span class="tag ${esc(q.level.toLowerCase())}">${esc(q.level)}</span>`}${link}</div>
      <div class="md">${md(q.problem)}${q.test_cases && !q.puzzle ? '<h3>Examples</h3>' + md(q.test_cases) : ''}</div>`;
  }
  function back(q) {
    if (!q.dsa) return `<div class="md">${md(q.answer)}${images(q)}</div>`;
    const part = (title, text) => (text && text.trim() ? `<h3>${title}</h3>${md(text)}` : '');
    return `<div class="md">${part(q.puzzle ? 'How to think about it' : 'Intuition', q.intuition)}${part('Solution', q.code)}${q.puzzle ? part('Worked through', q.test_cases.replace(/^\*\*Dry Run\*\*\s*/i, '')) : ''}${images(q)}</div>`;
  }
  const gradeButtons = () => `<p class="push" style="font-weight:650">How did you do?</p><div class="grade">
    <button class="btn line" data-g="m">Missed it</button><button class="btn line" data-g="p">Partly</button><button class="btn" data-g="k">Knew it</button></div>`;

  // ── Topic table, used on the home page and in the question viewer ─
  const visuals = (list) => list.map((v) => `<a class="item" href="${v.href}"><b>${esc(v.name)}</b><span>${esc(v.about)}<br>${v.note || v.n + ' animations'}</span></a>`).join('');
  const practiceUrl = (id) => `questions-viewer.html?t=${id}`;
  function topicRows(list) {
    return list.map((t) => {
      const done = t.qa ? Math.min(progress.done(t.files), t.qa) : 0;
      const best = t.quiz && data.quiz[t.quiz];
      const main = t.qa ? practiceUrl(t.id) : t.quiz ? `quiz.html?id=${t.quiz}` : t.guides[0][1];
      const verb = t.qa ? (done ? (done >= t.qa ? 'Revisit' : 'Resume') : 'Start') : t.quiz ? 'Start' : 'Read';
      const qa = t.qa ? `<a class="link" href="${practiceUrl(t.id)}" aria-label="${esc(t.name)}: ${t.qa} interview questions">` : '';
      const mcq = t.quiz ? `<a class="link" href="quiz.html?id=${t.quiz}" aria-label="${esc(t.name)}: quiz with ${t.mcq} questions">` : '';
      const guide = t.guides[0] ? `<a class="link" href="${t.guides[0][1]}" aria-label="${esc(t.guides[0][0])}">` : '';
      const state = t.qa ? (done ? `${done} of ${t.qa} done` : 'Not started') : best ? `Best score ${best.best}%` : t.quiz ? 'Not started' : '';
      return `<tr><th scope="row"><div class="name">${esc(t.name)}</div><div class="mute small about">${esc(t.about)}</div>
        <div class="links">${qa && qa + t.qa + ' Q&amp;A</a>'}${mcq && mcq + t.mcq + ' quiz</a>'}${guide && guide + 'Notes</a>'}</div><div class="links mute" style="font-size:14px">${state}</div></th>
        <td class="c">${qa && qa + t.qa + '</a>'}</td><td class="c">${mcq && mcq + t.mcq + '</a>'}</td><td class="c">${guide && guide + 'Read</a>'}</td>
        <td class="c">${done ? `<div class="prog"><div class="meter"><i style="width:${done / t.qa * 100}%"></i></div><span>${done} / ${t.qa}</span></div>` : `<span class="mute small">${state}</span>`}</td>
        <td><a class="btn line sm" href="${main}" aria-label="${verb} ${esc(t.name)}">${verb}</a></td></tr>`;
    }).join('');
  }
  const topicTable = (list) => `<table class="topics"><thead><tr><th scope="col" style="width:36%">Topic</th><th scope="col" style="width:11%">Interview Q&amp;A</th><th scope="col" style="width:10%">Quiz</th><th scope="col" style="width:10%">Notes</th><th scope="col" style="width:20%">Your progress</th><th scope="col"><span class="vh">Action</span></th></tr></thead><tbody>${topicRows(list)}</tbody></table>`;
  const gauges = () => cat().dsa.map((d) => {
    const done = Math.min(progress.done(['dsa/' + d.id]), d.n);
    return `<a class="gauge${done === d.n ? ' full' : ''}" href="dsa-questions-viewer.html?t=${d.id}"><i style="height:${done / d.n * 100}%"></i><b>${esc(d.name)}</b><span>${done === d.n ? 'Done' : done ? `${done} of ${d.n}` : plural(d.n, 'problem')}</span></a>`;
  }).join('');

  // Search over every question title. The index loads on first use.
  let searchIndex;
  async function search(text, limit = 8) {
    const words = text.toLowerCase().split(/\s+/).filter(Boolean);
    if (!words.length) return [];
    const list = await (searchIndex ||= get('assets/search-index.json').catch((e) => { searchIndex = null; throw e; }));
    return list.filter(([, , title]) => { const t = title.toLowerCase(); return words.every((w) => t.includes(w)); }).slice(0, limit)
      .map(([id, ref, title]) => ({ title, where: id === 'dsa' ? 'DSA' : topic(id).name, href: (id === 'dsa' ? `dsa-questions-viewer.html?t=${ref.slice(4).split(':')[0]}` : practiceUrl(id)) + '&q=' + encodeURIComponent(ref) }));
  }

  window.CM = { store, user, esc, inline, shuffle, $, $$, num, plural, get, typing, header, footer, progress, GRADES, topic, questions, quiz, md, highlight, enhance, front, back, gradeButtons, topicTable, gauges, search, practiceUrl, visuals };
})();
