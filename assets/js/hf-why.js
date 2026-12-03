/* home feed, computers that snap (>= 1100 x 620): the problem (#why) set word by word, as on phones (hf-phone.js).
   Each word gets its own window (.pw > span, --l the line, --i the word); the revenue word of the third line (Umsatz / sales)
   is struck through. The motion is in hf-why.css; home-feed.js marks the screen in view (.here), so it plays on every arrival.
   site.js rewrites the lines on a language switch, so they are split again then. (Richard 2026-12-03: "animate this part") */
(() => {
  const desk = matchMedia('(min-width: 1100px) and (min-height: 620px)');
  if (!desk.matches) return;
  const why = document.getElementById('why');
  const lines = why ? [...why.querySelectorAll('.say .ln')] : [];
  if (!lines.length) return;
  const LOSS = { de: 'Umsatz', en: 'sales' };
  const split = (ln, l) => {
    const text = ln.textContent.trim(); if (!text || ln.querySelector('.pw')) return;
    const loss = LOSS[document.documentElement.lang] || '';
    ln.innerHTML = '';
    text.split(/\s+/).forEach((w, i, all) => {
      const o = document.createElement('span'), n = document.createElement('span');
      o.className = 'pw' + (l === 2 && loss && w.replace(/[.,]/g, '') === loss ? ' loss' : '');
      o.style.setProperty('--i', i);
      n.textContent = w; o.append(n); ln.append(o);
      if (i < all.length - 1) ln.append(' ');
    });
    ln.style.setProperty('--l', ln.classList.contains('ln-end') ? 0 : l);
  };
  lines.forEach(split);
  why.classList.add('pw-on');
  const mo = new MutationObserver(() => { mo.disconnect(); lines.forEach(split); lines.forEach(ln => mo.observe(ln, { childList: true })); });
  lines.forEach(ln => mo.observe(ln, { childList: true }));
})();
