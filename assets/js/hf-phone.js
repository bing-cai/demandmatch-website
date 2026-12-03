/* home feed, phones only (hf-phone.css explains the moments).
   - #why: each line's words get their own window (.pw > span, --l the line, --i the word); the revenue word of the third line
     (Umsatz / sales) is the one struck through. site.js rewrites the lines on a language switch, so they are split again then.
   - The matching screen: with the painting peeking into the first screen the board can start playing while the visitor is
     still on the promise; if it did, it plays again when its screen arrives (a tap on the stock does the same, surplus.js),
     so the customers are found in view. */
(() => {
  const phone = matchMedia('(max-width: 760px)');
  if (!phone.matches) return;

  // ------------------------------------------------------------------ #why, word by word
  const why = document.getElementById('why');
  const LOSS = { de: 'Umsatz', en: 'sales' };
  const lines = why ? [...why.querySelectorAll('.say .ln')] : [];
  const split = (ln, l) => {
    const text = ln.textContent.trim(); if (!text || ln.querySelector('.pw')) return;
    const loss = LOSS[document.documentElement.lang] || '';
    ln.innerHTML = '';
    text.split(/\s+/).forEach((w, i, all) => {
      const o = document.createElement('span'), n = document.createElement('span');
      o.className = 'pw' + (l === 2 && loss && w.replace(/[.,]/g, '') === loss ? ' loss' : ''); o.style.setProperty('--i', i);
      n.textContent = w; o.append(n); ln.append(o);
      if (i < all.length - 1) ln.append(' ');
    });
    ln.style.setProperty('--l', ln.classList.contains('ln-end') ? 0 : l);
  };
  if (lines.length) {
    lines.forEach(split);
    why.classList.add('pw-on');
    // a language switch writes plain text back into the lines: split them again
    const mo = new MutationObserver(() => { mo.disconnect(); lines.forEach(split); lines.forEach(ln => mo.observe(ln, { childList: true })); });
    lines.forEach(ln => mo.observe(ln, { childList: true }));
  }

  // ------------------------------------------------------------------ #why screen two: one pair matched per swipe
  // gap.js draws the pairs (DMGap.set(k): the first k matched, drawn one after the other); here the scroll picks k. Arriving
  // on screen two, the waiting picture holds for a moment, then the first pair; each further snap (half a screen) the next.
  const G = window.DMGap, gp = why && why.querySelector('.gp');
  if (G && gp && why.querySelector('.ln-end') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    G.auto(false); G.set(0);
    why.classList.add('pr-run');
    why.insertAdjacentHTML('beforeend', [0, 1, 2].map(n => `<i class="pr-snap" aria-hidden="true" style="--n:${n}"></i>`).join(''));
    const marks = [...why.querySelectorAll('.pr-snap')];
    let want = 0, wait = 0, q = 0;
    const go = k => { if (k !== G.step) G.set(k); };
    const check = () => {
      q = 0;
      // p counts the snaps passed: 0 on arriving at screen two, 1 and 2 at the next ones (read from the marks themselves, so
      // the phone's moving toolbar cannot shift it)
      const a = marks[0].getBoundingClientRect().top, d = marks[1].getBoundingClientRect().top - a || 1, p = (64 - a) / d;
      const k = p < -.9 ? 0 : p < .5 ? 1 : p < 1.5 ? 2 : 3;
      if (k === want) return;
      want = k; clearTimeout(wait);
      // arriving: let the waiting picture be seen first; going back up above screen two sets it waiting again
      if (k === 1 && G.step === 0) wait = setTimeout(() => go(want), 650); else go(k);
    };
    addEventListener('scroll', () => { q ||= requestAnimationFrame(check); }, { passive: true });
    check();
  }

  // ------------------------------------------------------------------ the matching screen plays in view
  const match = document.getElementById('match'), board = document.getElementById('sp-board'), lot = board && board.querySelector('.sp-lot');
  if (match && board && lot) {
    let early = false, done = false;
    const seen = new MutationObserver(() => {
      if (done) return seen.disconnect();
      if (board.classList.contains('play') && !match.classList.contains('here')) early = true;
      if (match.classList.contains('here')) { done = true; seen.disconnect(); if (early) lot.click(); }
    });
    seen.observe(board, { attributes: true, attributeFilter: ['class'] });
    seen.observe(match, { attributes: true, attributeFilter: ['class'] });
  }
})();
