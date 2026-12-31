/* The agentic AI course: contents, and which chapters are read (kept in this browser). */
(function () {
  'use strict';
  const { $, $$, store } = CM, KEY = 'guide-agentic-course', wrap = $('[data-chapter]'), now = wrap && +wrap.dataset.chapter;
  const saved = store.get(KEY, {}), state = { read: saved.read || [], last: saved.last || null };
  if (now) { state.last = now; store.set(KEY, state); }
  function paint() {
    $$('a[data-ch]').forEach((a) => {
      const on = state.read.includes(+a.dataset.ch), em = $('em', a); a.classList.toggle('seen', on);
      if (em) { em.dataset.t ||= em.textContent; em.textContent = on ? 'Read' : em.dataset.t; }
    });
    const total = $$('#side a[data-ch]').length, prog = $('.prog'); if (prog) prog.textContent = `${state.read.length} of ${total} chapters read`;
    const mark = $('#mark'); if (mark) { const on = state.read.includes(now); mark.setAttribute('aria-pressed', on); mark.textContent = on ? `Chapter ${now} is read` : `Mark chapter ${now} as read`; }
    const start = $('#start'); if (!start || !(state.last || state.read.length)) return;
    const links = $$('.chlist a[data-ch]'), last = links.find((a) => +a.dataset.ch === state.last), go = (last && !state.read.includes(state.last) && last) || links.find((a) => !state.read.includes(+a.dataset.ch)) || links[0], done = state.read.length === links.length;
    start.href = done ? links[0].href : go.href; start.textContent = done ? 'Read it again' : `Continue with chapter ${go.dataset.ch}`; $('#count').textContent = `${state.read.length} of ${links.length} chapters read`;
  }
  paint();
  $('#mark')?.addEventListener('click', () => { state.read = state.read.includes(now) ? state.read.filter((n) => n !== now) : [...state.read, now]; store.set(KEY, state); paint(); });
  const menu = $('#menu');
  if (menu) { $('#open').onclick = () => menu.showModal(); menu.onclick = (e) => { if (e.target === menu || e.target.closest('.x,a')) menu.close(); }; }
  if (now && 'IntersectionObserver' in window) {
    const spy = new IntersectionObserver((es) => es.forEach((e) => { if (!e.isIntersecting) return; $$('nav a[href^="#"][aria-current]').forEach((a) => a.removeAttribute('aria-current')); $$(`nav a[href="#${e.target.id}"]`).forEach((a) => a.setAttribute('aria-current', 'true')); }), { rootMargin: '-10% 0px -75% 0px' });
    $$('section.topic[id]').forEach((s) => spy.observe(s));
  }
})();
