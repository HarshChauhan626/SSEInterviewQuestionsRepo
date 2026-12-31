/* Guides and notes: markdownreader.html?file=kafka.md */
(async function () {
  'use strict';
  const { $, $$, esc, md, enhance } = CM, app = $('#app'), params = new URLSearchParams(location.search), file = params.get('file'), G = CATALOG.guides;
  const groups = [['Guides', 'Learning guides'], ['Notes', 'Topic notes'], ['DSA', 'DSA notes']], links = (g) => G.filter((x) => x.group === g).map((x) => `<a href="?file=${encodeURIComponent(x.file)}"${x.file === file ? ' aria-current="page"' : ''}>${esc(x.name)}</a>`).join('');
  if (!file) { app.innerHTML = `<div class="wrap sec"><h1>Guides and notes</h1><p style="margin-top:14px;font-size:18px">Read a topic end to end, then practise its questions.</p><h2 style="margin:44px 0 6px;font-size:24px">Agentic AI course</h2><p class="mute" style="margin-bottom:14px">Thirteen chapters for backend engineers, read in order or on their own. <a class="link" style="min-height:0" href="agentic-ai.html">Open the course</a></p><div class="three" style="gap:0 40px">${CM.visuals(CATALOG.course)}</div><h2 style="margin:44px 0 6px;font-size:24px">System design</h2><p class="mute" style="margin-bottom:14px">One interview question per page: what to ask, how to decide, the Go code and the follow-ups.</p><div class="three" style="gap:0 40px">${CM.visuals(CATALOG.hld)}</div><h2 style="margin:44px 0 6px;font-size:24px">Low-level design</h2><p class="mute" style="margin-bottom:14px">One interview question per page: what to ask, how to decide, the Go code and the follow-ups.</p><div class="three" style="gap:0 40px">${CM.visuals(CATALOG.lld)}</div><h2 style="margin:44px 0 6px;font-size:24px">Visual guides</h2><p class="mute" style="margin-bottom:14px">Each idea has a short animation you can play or step through.</p><div class="three" style="gap:0 40px">${CM.visuals(CATALOG.visual)}<a class="item" href="dsa-pattern-map.html"><b>DSA pattern map</b><span>98 patterns, each played on one example</span></a></div>${groups.map(([g, l]) => `<h2 style="margin:44px 0 6px;font-size:24px">${l}</h2><div class="three" style="gap:0 40px">${G.filter((x) => x.group === g).map((x) => `<a class="item" href="?file=${encodeURIComponent(x.file)}"><b>${esc(x.name)}</b></a>`).join('')}</div>`).join('')}</div>`; return; }
  const guide = G.find((x) => x.file === file);
  if (!guide) { app.innerHTML = '<div class="wrap empty"><h1>We could not find that guide</h1><p>The link may be old.</p><a class="btn" href="markdownreader.html">See all guides</a></div>'; return; }
  document.title = `${guide.name} - Code Monsoon`;
  app.innerHTML = `<div class="wrap reader"><aside aria-label="All guides" class="keys">${groups.map(([g, l]) => `<h2>${l}</h2>${links(g)}`).join('')}</aside><article><a class="link" href="markdownreader.html">All guides</a><div class="md" id="doc"><p role="status">Loading…</p></div></article><aside class="toc" aria-label="On this page"><h2 style="margin-top:0">On this page</h2><nav id="toc"></nav></aside></div>`;
  let text; try { text = await CM.get('docs/' + guide.file); } catch (e) { $('#doc').innerHTML = '<h1>The guide did not load</h1><p>Check your connection, then reload the page.</p>'; return; }
  const doc = $('#doc'); doc.innerHTML = md(text);
  if (!$('h1', doc)) doc.insertAdjacentHTML('afterbegin', `<h1>${esc(guide.name)}</h1>`);
  const slugs = {}; $$('h1,h2,h3,h4', doc).forEach((h) => { let s = h.textContent.toLowerCase().trim().replace(/[^\p{L}\p{N}\s_-]/gu, '').replace(/\s/g, '-') || 'part'; if (slugs[s] !== undefined) s += '-' + ++slugs[s]; else slugs[s] = 0; h.id = s; });
  // Some notes link to headings that were reworded later. Send those links to the closest match.
  const bare = (t) => t.replace(/[^a-z0-9]/gi, '').toLowerCase(), all = $$('h1,h2,h3,h4', doc);
  $$('a[href^="#"]', doc).forEach((a) => {
    const want = decodeURIComponent(a.hash.slice(1)); if (document.getElementById(want)) return;
    const n = /^\d+-/.exec(want), h = all.find((x) => bare(x.id) === bare(want)) || (n && all.find((x) => x.id.startsWith(n[0]))); if (h) a.hash = h.id;
  });
  const heads = $$('h2,h3', doc), top = heads.filter((h) => h.tagName === 'H2'), use = heads.length > 60 ? (top.length > 3 ? top : heads) : heads;
  $('#toc').innerHTML = use.map((h) => `<a class="${h.tagName === 'H3' ? 'l3' : ''}" href="#${esc(h.id)}">${esc(h.textContent)}</a>`).join('');
  $$('img', doc).forEach((i) => { i.loading = 'lazy'; });
  const t = CATALOG.topics.find((x) => x.qa && x.guides.some(([, to]) => to.endsWith('=' + guide.file))) || CATALOG.topics.find((x) => x.files.includes(file.replace('.md', ''))), d = CATALOG.dsa.find((x) => x.id === file.replace('.md', ''));
  const seeAlso = t ? [...CATALOG.hld, ...CATALOG.lld, ...CATALOG.visual].filter((v) => v.topics.includes(t.id)) : [];
  if (seeAlso.length) doc.insertAdjacentHTML('afterend', `<div style="margin-top:28px"><h2 style="font-size:22px">Watch it, step by step</h2>${CM.visuals(seeAlso)}</div>`);
  if (t || d) doc.insertAdjacentHTML('afterend', `<div class="note row between" style="margin-top:44px"><b>Ready to practise ${esc((t || d).name)}?</b><a class="btn sm" href="${t ? CM.practiceUrl(t.id) : `dsa-questions-viewer.html?t=${d.id}`}">${CM.plural(t ? t.qa : d.n, t ? 'question' : 'problem')}</a></div>`);
  enhance(doc);
  const jump = () => { const el = location.hash && document.getElementById(decodeURIComponent(location.hash.slice(1))); if (el) el.scrollIntoView(); }; jump();
  if ('IntersectionObserver' in window) { const seen = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; $$('#toc a').forEach((a) => a.removeAttribute('aria-current')); const a = $(`#toc a[href="#${CSS.escape(e.target.id)}"]`); if (a) a.setAttribute('aria-current', 'true'); }), { rootMargin: '0px 0px -75% 0px' }); use.forEach((h) => seen.observe(h)); }
})();
