/* Write DSA solutions from memory, then compare with the reference solution. */
(async function () {
  'use strict';
  const { $, esc, md, enhance, highlight, progress, store } = CM, app = $('#app');
  const code = (q) => (/```java\s*\n([\s\S]*?)```/.exec(q.code) || [])[1];
  const sets = CATALOG.dsa.filter((d) => d.id !== 'puzzles');
  app.innerHTML = '<div class="wrap empty" role="status">Loading problems…</div>';
  let all;
  try { all = (await Promise.all(sets.map((d) => CM.questions('dsa/' + d.id)))).flatMap((qs, k) => qs.map((q) => ({ ...q, set: sets[k], sol: code(q) }))).filter((q) => q.sol); } catch (e) { app.innerHTML = '<div class="wrap empty"><h1>The problems did not load</h1><p>Check your connection, then reload the page.</p></div>'; return; }

  let set = '', level = '', q = null, left = 0, clock = 0, hint = 0;
  const MINUTES = { Easy: 15, Medium: 25, Hard: 40 }, drafts = store.get('cm:drafts', {});
  // Class, fields and the first public method signature, so people start from the right shape.
  function skeleton(src) {
    const lines = src.split('\n'), cls = lines.findIndex((l) => /\bclass\s+\w+/.test(l)), from = Math.max(cls, 0);
    const m = lines.findIndex((l, k) => k > from && /^\s*(public|private|protected|static)\b[^=;]*\([^;]*\)[^;]*\{\s*(\/\/.*)?$/.test(l));
    if (cls < 0 || m < 0) return 'class Solution {\n    \n}\n';
    return `${lines[cls].trim()}\n${lines[m]}\n        \n    }\n}\n`;
  }
  app.innerHTML = `<div class="pbar"><div class="wrap"><strong>Write code from memory</strong><span class="right timer" id="clock"></span></div></div>
    <div class="wrap lab"><section><div class="filters" style="grid-template-columns:repeat(2,minmax(0,1fr));margin:0 0 24px"><label class="field"><span>Pattern</span><select id="set"><option value="">All patterns</option>${sets.map((d) => `<option value="${d.id}">${esc(d.name)}</option>`).join('')}</select></label>
    <label class="field"><span>Difficulty</span><select id="level"><option value="">Any</option><option>Easy</option><option>Medium</option><option>Hard</option></select></label></div><div id="prob"></div></section>
    <section><div class="row between" style="margin-bottom:10px"><label for="ed" style="font-weight:650">Your Java solution</label><span class="mute small keys"><kbd>Ctrl</kbd> <kbd>Enter</kbd> compare</span></div>
    <div class="editor"><pre aria-hidden="true"><code id="paint"></code></pre><textarea id="ed" spellcheck="false" autocapitalize="off" autocomplete="off" autocorrect="off" wrap="off"></textarea></div>
    <div class="row" style="margin-top:14px"><button class="btn" id="check">Compare</button><button class="btn line" id="hint">Hint</button><button class="btn line" id="new">New problem</button></div><div id="out" aria-live="polite"></div></section></div>`;
  const ed = $('#ed'), paint = $('#paint'), layer = paint.parentElement;
  const sync = () => { layer.scrollTop = ed.scrollTop; layer.scrollLeft = ed.scrollLeft; };
  const repaint = () => { paint.innerHTML = highlight(ed.value, 'java') + '\n'; sync(); };
  const keep = () => { if (q) { drafts[q.ref] = ed.value; const ks = Object.keys(drafts); if (ks.length > 30) delete drafts[ks[0]]; store.set('cm:drafts', drafts); } };
  const insert = (t) => { if (!document.execCommand('insertText', false, t)) ed.setRangeText(t, ed.selectionStart, ed.selectionEnd, 'end'); repaint(); };
  ed.addEventListener('input', () => { repaint(); keep(); }); ed.addEventListener('scroll', sync);
  let escaped = false; // Escape, then Tab, leaves the editor by keyboard
  ed.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') { e.preventDefault(); return compare(); }
    if (e.key === 'Escape') { escaped = true; return; }
    if (e.key === 'Tab' && !e.shiftKey && !escaped) { e.preventDefault(); insert('    '); }
    if (e.key === 'Enter') { e.preventDefault(); const line = ed.value.slice(0, ed.selectionStart).split('\n').pop(), pad = /^\s*/.exec(line)[0]; insert('\n' + pad + (/[{(]\s*$/.test(line) ? '    ' : '')); }
    if (e.key === '}' && /^\s{4,}$/.test(ed.value.slice(0, ed.selectionStart).split('\n').pop())) { e.preventDefault(); ed.selectionStart -= 4; insert('}'); }
    escaped = false;
  });

  function pick() {
    const pool = all.filter((x) => (!set || x.set.id === set) && (!level || x.level === level));
    if (!pool.length) { q = null; clearInterval(clock); $('#clock').textContent = ''; $('#prob').innerHTML = '<p>No problem matches. Choose another difficulty.</p>'; return; }
    const fresh = pool.filter((x) => x !== q), weight = (x) => { const g = progress.of(x.ref); return g === 'k' ? 1 : g ? 30 : 10; };
    const from = fresh.length ? fresh : pool; let r = Math.random() * from.reduce((s, x) => s + weight(x), 0);
    load(from.find((x) => (r -= weight(x)) <= 0) || from[0]);
  }
  function load(x) {
    q = x; hint = 0; $('#out').innerHTML = ''; $('#hint').disabled = false; history.replaceState(null, '', '?q=' + encodeURIComponent(q.ref));
    $('#prob').innerHTML = `<h1 style="font-size:30px;margin-bottom:12px">${esc(q.question)}</h1><p class="mute small" style="margin-bottom:8px">${esc(q.set.name)}</p>${CM.front(q)}`; enhance($('#prob'));
    ed.value = drafts[q.ref] || skeleton(q.sol); repaint();
    const end = Date.now() + (MINUTES[q.level] || 25) * 60000; clearInterval(clock);
    const tick = () => { left = Math.max(0, Math.round((end - Date.now()) / 1000)); $('#clock').textContent = left ? `${Math.floor(left / 60)}:${String(left % 60).padStart(2, '0')} left` : 'Time is up'; if (!left) clearInterval(clock); };
    clock = setInterval(tick, 1000); tick();
  }
  const lines = (s) => s.replace(/\r/g, '').split('\n').map((t) => t.replace(/\s*\/\/.*$/, '').trimEnd()).filter((t) => t.trim());
  const norm = (t) => t.replace(/\s+/g, '');
  function diff(a, b) { // longest common subsequence, ignoring spacing and comments
    const A = a.map(norm), B = b.map(norm), L = Array.from({ length: A.length + 1 }, () => new Uint16Array(B.length + 1));
    for (let i = A.length - 1; i >= 0; i--) for (let j = B.length - 1; j >= 0; j--) L[i][j] = A[i] === B[j] ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
    const out = []; let i = 0, j = 0;
    while (i < A.length || j < B.length) { if (i < A.length && j < B.length && A[i] === B[j]) { out.push([' ', b[j++]]); i++; } else if (j < B.length && (i === A.length || L[i][j + 1] >= L[i + 1][j])) out.push(['+', b[j++]]); else out.push(['-', a[i++]]); }
    return { out, same: L[0][0], total: B.length };
  }
  function compare() {
    if (!q) return;
    const d = diff(lines(ed.value), lines(q.sol)), pct = Math.round(d.same / d.total * 100);
    $('#out').innerHTML = `<div style="margin-top:28px"><h2 style="font-size:24px">${pct === 100 ? 'Same as the reference solution' : `${d.same} of ${d.total} lines match the reference`}</h2>
      <p class="mute" style="margin-top:8px">${pct === 100 ? '' : 'Different is not the same as wrong: this compares text and does not run your code. '}Green lines are only in the reference, red lines only in yours.</p>
      <div class="diff" tabindex="0" aria-label="Comparison with the reference solution">${d.out.map(([m, t]) => `<div class="${m === '+' ? 'add' : m === '-' ? 'del' : ''}">${m} ${esc(t)}</div>`).join('')}</div>
      <div style="margin-top:24px">${CM.gradeButtons()}</div></div>`;
    $('#out').scrollIntoView({ block: 'nearest' });
  }
  $('#check').onclick = compare;
  $('#new').onclick = () => { pick(); ed.focus({ preventScroll: true }); };
  $('#hint').onclick = () => {
    if (!q) return; hint++;
    // The first hint is the opening idea only; the second is the full reasoning.
    const first = q.intuition.split(/\n\s*\n/)[0];
    $('#out').innerHTML = `<div class="note md" style="margin-top:20px">${md(hint === 1 ? first : q.intuition)}</div>`; enhance($('#out'));
    if (hint > 1 || first.trim() === q.intuition.trim()) $('#hint').disabled = true;
  };
  $('#set').onchange = (e) => { set = e.target.value; pick(); }; $('#level').onchange = (e) => { level = e.target.value; pick(); };
  $('#out').onclick = (e) => { const g = e.target.dataset.g; if (g) { progress.grade(q.ref, g); delete drafts[q.ref]; store.set('cm:drafts', drafts); pick(); scrollTo(0, 0); } };
  const asked = all.find((x) => x.ref === new URLSearchParams(location.search).get('q')); asked ? load(asked) : pick();
})();
