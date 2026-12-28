/* System design examples (systemdesign.html) and the glossary (systemdesignterminology.html). */
(function () {
  'use strict';
  const { $, $$, esc } = CM, app = $('#app'), terms = !!window.TERMS;
  // The content is ours and uses only <b> and <br>; anything else, such as <rule_id>, is text.
  const rich = (s) => esc(s).replace(/&lt;(\/?)b&gt;/g, '<$1b>').replace(/&lt;br\s*\/?&gt;/g, '<br>').replace(/&amp;(amp|lt|gt);/g, '&$1;').replace(/`([^`]+)`/g, '<code>$1</code>').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
  const items = terms ? TERMS.map((c) => ({ ...c, id: String(c.id), tag: `${c.terms.length} terms` })) : SYSTEMS;
  const page = terms ? ['System design glossary', `${items.reduce((n, c) => n + c.terms.length, 0)} terms in ${items.length} areas.`] : ['System design examples', `${items.length} systems, each with a diagram, the data flow and what breaks.`];
  let id = new URLSearchParams(location.search).get('s');
  // Examples that have become animated guides. Old links go there.
  const MOVED = { url: 'hld-url-shortener.html', hotel: 'hld-booking.html', ticket: 'hld-booking.html', sagaorchestrator: 'hld-booking.html', payment: 'hld-wallet-upi.html', ride: 'hld-delivery-tracking.html', fooddelivery: 'hld-delivery-tracking.html', ratelimiter: 'lld-rate-limiter.html', notification: 'lld-notifications.html', 'kafka-eks-keda': 'visual-kafka.html#ekspicture' }; if (!terms && Object.hasOwn(MOVED, id)) { location.replace(MOVED[id]); return; } if (!items.some((x) => x.id === id)) id = items[0].id;

  app.innerHTML = `<div class="wrap" style="padding-top:44px"><h1>${page[0]}</h1><p style="font-size:18px;margin-top:12px">${page[1]}</p>${terms ? '' : `<p style="margin-top:8px">Preparing for an interview? <a href="index.html#design">Twelve questions, step by step with animations</a></p>`}</div>
    <div class="wrap reader" style="grid-template-columns:260px minmax(0,1fr)"><aside aria-label="${terms ? 'Areas' : 'Systems'}">
    ${terms ? '<label class="field" style="margin:3px 3px 14px"><span>Search terms</span><input type="search" id="find" autocomplete="off"></label>' : ''}
    <div class="keys" id="side">${items.map((x) => `<a href="?s=${encodeURIComponent(x.id)}" data-id="${esc(x.id)}">${esc(x.name)}</a>`).join('')}</div>
    <label class="field small-only"><span>${terms ? 'Area' : 'System'}</span><select id="pick">${items.map((x) => `<option value="${esc(x.id)}">${esc(x.name)}</option>`).join('')}</select></label></aside><article class="md" id="doc" style="max-width:860px"></article></div>`;

  const img = (src, alt) => (src ? `<a href="${esc(src)}" target="_blank" rel="noopener"><img src="${esc(src)}" alt="${esc(alt)}" loading="lazy"></a><p class="mute small">Select the diagram to open it full size.</p>` : '');
  const list = (title, xs) => (xs && xs.length ? `<h3>${title}</h3><ul>${xs.map((x) => `<li>${rich(x)}</li>`).join('')}</ul>` : '');
  const table = (title, heads, rows) => (rows && rows.length ? `<h3>${title}</h3><div class="scroll"><table><thead><tr>${heads.map((h) => `<th>${h}</th>`).join('')}</tr></thead><tbody>${rows.map((r) => `<tr>${r.map((c) => `<td>${rich(c)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>` : '');
  const text = (title, t) => (t ? `<h3>${title}</h3><p>${rich(t)}</p>` : '');
  function system(s, sub) {
    return `${sub ? '' : `<h2 style="margin-top:0">${esc(s.name)}</h2>`}<p class="mute">${esc(s.tag)}</p>${s.goals ? `<p>${s.goals.map((g) => `<span class="tag">${esc(g)}</span>`).join(' ')}</p>` : ''}
      ${img(s.img, s.name + ' architecture diagram')}${text('The problem', s.overview)}${s.keyIdea ? `<div class="note"><h3 style="margin-top:0">The idea to remember</h3><p style="margin-bottom:0">${rich(s.keyIdea)}</p></div>` : ''}
      ${s.flow ? `<h3>The flow in short</h3><ol>${s.flow.map((f) => `<li>${rich(f)}</li>`).join('')}</ol>` : ''}${text('How data moves', s.dataFlow)}${list('Components', s.components)}
      ${(s.componentImages || []).map((c) => `<h3>${esc(c.title)}</h3>${img(c.src, c.title)}`).join('')}
      ${list('Algorithms', s.algorithms)}${list('Generating IDs', s.idGeneration)}
      ${table('Step by step', ['Step', 'From', 'To', 'What happens'], (s.serviceFlow || []).map((f) => [String(f.step), f.from, f.to, f.detail]))}
      ${table('Why each part is there', ['Part', 'Why', 'Without it'], (s.componentImportance || []).map((c) => [c.name, c.why, c.ifMissing]))}
      ${table('When things fail', ['Failure', 'What to do'], (s.failureScenarios || []).map((f) => [f.scenario, f.mitigation]))}
      ${table('Database tables', ['Table', 'Fields'], (s.dbSchema || []).map((d) => [d.table, d.fields]))}
      ${list('Scaling', s.scalingStrategy)}${list('Trade-offs', s.tradeoffs)}${text('Consistency and availability', s.capTheoremNotes)}${list('Things to get right', s.keyConsiderations)}
      ${list('Numbers to estimate', s.guesstimates)}${list('What to measure', s.metrics)}${list('Security', s.securityConsiderations)}${list('Cost', s.costOptimization)}${list('Other approaches', s.alternativeApproaches)}${list('Common mistakes', s.commonMistakes)}${list('Interview tips', s.interviewTips)}
      ${(s.subSystems || []).length ? `<h2>Inside the system</h2>${s.subSystems.map((x) => `<details class="q"><summary>${esc(x.name)}</summary><div>${system(x, true)}</div></details>`).join('')}` : ''}`;
  }
  const defs = (ts) => `<dl class="defs">${ts.map((t) => `<dt>${rich(t.name)}</dt><dd>${rich(t.desc)}</dd>`).join('')}</dl>`;
  function show(next, push) {
    id = next; const x = items.find((y) => y.id === id);
    $$('#side a').forEach((a) => (a.dataset.id === id ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
    $('#pick').value = id; document.title = `${x.name} - Code Monsoon`;
    $('#doc').innerHTML = terms ? `<h2 style="margin-top:0">${esc(x.name)}</h2>${img(x.img, x.name + ' concepts')}${defs(x.terms)}` : system(x);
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
