/* Login, sign-up and the other account pages. Only the login works; the other forms show a message and send nothing. */
(function () {
  'use strict';
  const { $, $$, user } = CM, form = $('form');
  const say = (text, bad) => { const p = $('.say', form); p.textContent = text; p.classList.toggle('bad', !!bad); };

  $$('.pw button').forEach((b) => { b.onclick = () => { const i = b.previousElementSibling, show = i.type === 'password'; i.type = show ? 'text' : 'password'; b.textContent = show ? 'Hide' : 'Show'; b.setAttribute('aria-pressed', show); }; });

  // Only the names of our own pages are accepted, so a link cannot send anyone to another site.
  const next = /^[\w-]+\.html$/.test(new URLSearchParams(location.search).get('next') || '') ? new URLSearchParams(location.search).get('next') : 'index.html';

  async function matches(name, password) {
    const { salt, rounds, hash } = window.LOGIN, text = new TextEncoder(), bytes = (hex) => Uint8Array.from(hex.match(/../g), (h) => parseInt(h, 16));
    const key = await crypto.subtle.importKey('raw', text.encode(name.toLowerCase() + '\n' + password), 'PBKDF2', false, ['deriveBits']);
    const out = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: bytes(salt), iterations: rounds }, key, 256);
    return [...new Uint8Array(out)].map((b) => b.toString(16).padStart(2, '0')).join('') === hash;
  }

  if (form?.id === 'login') {
    if (user.get()) { location.replace('account.html'); return; }
    form.onsubmit = async (e) => {
      e.preventDefault();
      const name = form.username.value.trim(), password = form.password.value, btn = $('[type=submit]', form);
      if (!name || !password) { say('Enter your username and password.', true); (name ? form.password : form.username).focus(); return; }
      if (!window.crypto?.subtle) { say('Login needs a secure connection. Open the site with https:// and try again.', true); return; }
      btn.disabled = true; btn.textContent = 'Logging in…';
      let ok = false; try { ok = await matches(name, password); } catch (err) { /* treated as a wrong password */ }
      if (ok) { user.set(name, form.keep.checked); location.replace(next); return; }
      btn.disabled = false; btn.textContent = 'Log in';
      say('That username or password is not right.', true); form.password.select();
    };
  } else if (form) {
    form.onsubmit = (e) => { e.preventDefault(); say(form.dataset.say); };
  }

  const me = $('#me');
  if (me) {
    const u = user.get(); if (!u) { location.replace('login.html?next=account.html'); return; }
    const q = Object.values(CM.progress.data.q);
    me.textContent = u.name;
    $('#facts').innerHTML = [[q.length, 'questions answered'], [q.filter((g) => g === 'k').length, 'you knew'], [q.filter((g) => g !== 'k').length, 'to review']].map(([n, t]) => `<div><b>${CM.num(n)}</b><span>${t}</span></div>`).join('');
    $('#logout').onclick = () => { user.clear(); location.replace('login.html'); };
    $('#settings').onclick = (e) => { if (e.target.closest('[data-soon]')) { const p = $('#soon'); p.textContent = ''; setTimeout(() => { p.textContent = e.target.dataset.soon + ' is not available yet. Nothing was changed.'; }, 30); } };
  }
})();
