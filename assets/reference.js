/* The glossary (systemdesignterminology.html). */
(function () {
  'use strict';
  const { $, $$, esc } = CM, app = $('#app');
  // The content is ours and uses only <b> and <br>; anything else, such as <rule_id>, is text.
  const rich = (s) => esc(s).replace(/&lt;(\/?)b&gt;/g, '<$1b>').replace(/&lt;br\s*\/?&gt;/g, '<br>').replace(/&amp;(amp|lt|gt);/g, '&$1;').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const items = TERMS.map((c) => ({ ...c, id: String(c.id), tag: `${c.terms.length} terms` }));
  const page = ['System design glossary', `${items.reduce((n, c) => n + c.terms.length, 0)} terms in ${items.length} areas.`];
  let id = new URLSearchParams(location.search).get('s');
  if (!items.some((x) => x.id === id)) id = items[0].id;

  app.innerHTML = `<div class="wrap" style="padding-top:44px"><h1>${page[0]}</h1><p style="font-size:18px;margin-top:12px">${page[1]}</p></div>
    <div class="wrap reader" style="grid-template-columns:260px minmax(0,1fr)"><aside aria-label="Areas">
    <label class="field" style="margin:3px 3px 14px"><span>Search terms</span><input type="search" id="find" autocomplete="off"></label>
    <div class="keys" id="side">${items.map((x) => `<a href="?s=${encodeURIComponent(x.id)}" data-id="${esc(x.id)}">${esc(x.name)}</a>`).join('')}</div>
    <label class="field small-only"><span>Area</span><select id="pick">${items.map((x) => `<option value="${esc(x.id)}">${esc(x.name)}</option>`).join('')}</select></label></aside><article class="md" id="doc" style="max-width:860px"></article></div>`;

  const img = (src, alt) => (src ? `<a href="${esc(src)}" target="_blank" rel="noopener"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></a><p class="mute small">Select the diagram to open it full size.</p>` : '');
  const defs = (ts) => `<dl class="defs">${ts.map((t) => `<dt>${rich(t.name)}</dt><dd>${rich(t.desc)}</dd>`).join('')}</dl>`;
  function show(next, push) {
    id = next; const x = items.find((y) => y.id === id);
    $$('#side a').forEach((a) => (a.dataset.id === id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    $('#pick').value = id; document.title = `${x.name} - Code Monsoon`;
    $('#doc').innerHTML = `<h2 style="margin-top:0">${esc(x.name)}</h2>${img(x.img, x.name + ' concepts')}${defs(x.terms)}`;
    if (push) { history.pushState(null, '', '?s=' + encodeURIComponent(id)); const top = $('.reader').getBoundingClientRect().top; if (top < 0) scrollBy(0, top); }
  }
  $('#side').onclick = (e) => { const a = e.target.closest('a'); if (!a || e.ctrlKey || e.metaKey || e.shiftKey) return; e.preventDefault(); show(a.dataset.id, true); };
  $('#pick').onchange = (e) => show(e.target.value, true);
  addEventListener('popstate', () => { const q = new URLSearchParams(location.search).get('s'); show(items.some((x) => x.id === q) ? q : items[0].id); });
  $('#find')?.addEventListener('input', (e) => {
    const q = e.target.value.trim().toLowerCase(); if (!q) return show(id);
    const hits = items.flatMap((c) => c.terms).filter((t) => (t.name + ' ' + t.desc).toLowerCase().includes(q)).sort((a, b) => b.name.toLowerCase().includes(q) - a.name.toLowerCase().includes(q));
    $('#doc').innerHTML = `<h2 style="margin-top:0">${CM.plural(hits.length, 'term')} for “${esc(q)}”</h2>${defs(hits)}`;
  });
  show(id);
})();
