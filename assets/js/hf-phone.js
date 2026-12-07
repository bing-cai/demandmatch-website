/* home feed, phones only (hf-phone.css explains the moments).
   - #why: each line's words get their own window (.pw > span, --l the line, --i the word); the revenue word of the third line
     (Umsatz / sales) is the one struck through. site.js rewrites the lines on a language switch, so they are split again then.
   - The matching screen starts playing only as the visitor swipes to it (surplus.js), so it plays once, in view. */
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
  // off since 2026-12-07 (Richard: "take the pinning off"): the picture is not held in place any more; gap.js plays all three
  // pairs by itself when the picture comes into view
  const PIN = false;
  if (PIN && G && gp && why.querySelector('.ln-end') && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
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

  // the matching screen: surplus.js starts its play only once the visitor swipes to it, so it plays once, in view

  // ------------------------------------------------------------------ #board: the cascade top down, the net from DemandMatch
  // (hf-phone.css explains it). Draws the net from the real boxes, plays when the screen arrives, again on a new target.
  const board = document.getElementById('board'), flow = board && board.querySelector('[data-board]');
  if (board && flow && window.UI) {
    const q = s => flow.querySelector(s), people = [...flow.querySelectorAll('.bd-people li')], eng = q('.bd-eng');
    const moving = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    // DemandMatch works both ways: the two directions under the engine's name, each with its arrow
    const dir = document.createElement('p'); dir.className = 'bd-dir';
    const arrow = back => `<svg viewBox="0 0 26 8" aria-hidden="true"><path class="ln" d="${back ? 'M25 4H3' : 'M1 4H23'}"/><path d="${back ? 'M6 1L2 4l4 3' : 'M20 1l4 3-4 3'}"/></svg>`;
    const words = () => { const d = window.UI.t('roi_dir'); if (!Array.isArray(d)) return; dir.innerHTML = d.map((t, i) => `<span>${arrow(i)}${t}</span>`).join(''); };
    words(); eng.append(dir);
    new MutationObserver(words).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });

    // the net: one SVG under the cards, redrawn whenever the cascade changes size
    const NS = 'http://www.w3.org/2000/svg', net = document.createElementNS(NS, 'svg');
    net.setAttribute('class', 'bd-net'); net.setAttribute('aria-hidden', 'true'); flow.prepend(net);
    const draw = () => {
      const f = flow.getBoundingClientRect(), r = el => { const b = el.getBoundingClientRect(); return { l: b.left - f.left, r: b.right - f.left, t: b.top - f.top, b: b.bottom - f.top, w: b.width, h: b.height }; };
      const g = r(q('.bd-goal-c')), e = r(eng), d = r(q('.bd-done')), ps = people.map(r), cx = f.width / 2;
      net.setAttribute('width', f.width); net.setAttribute('height', f.height); net.setAttribute('viewBox', `0 0 ${f.width} ${f.height}`);
      const path = (d, cls, i, c) => `<path class="${cls}" d="${d}"${i != null ? ` style="--i:${i}${c ? `;--c:var(--${c})` : ''}"` : ''}/>`;
      const dot = (x, y, i, c) => `<circle class="end" cx="${x}" cy="${y}" r="3.5" style="--i:${i};--c:var(--${c})"/>`;
      const paint = ['navy', 'racing', 'bordeaux', 'navy'];
      let out = path(`M${cx} ${g.b + 3}V${e.t - 1}`, 'down flow');
      const y0 = e.b + 4, mid = (ps[0].r + ps[1].l) / 2;
      ps.forEach((p, i) => {
        const c = paint[i];
        if (i < 2) {
          // first row: a curve from the engine into the top of the card, at its inner third
          const x = i ? p.l + p.w / 3 : p.r - p.w / 3, y = p.t, m = (y0 + y) / 2;
          out += path(`M${cx} ${y0}C${cx} ${m} ${x} ${m} ${x} ${y - 1}`, 'fan flow', i, c) + dot(x, y - 1, i, c);
        } else {
          // second row: down the gap between the first two, then into the card's inner side at its middle
          const x = mid + (i === 2 ? -2 : 2), y = p.t + Math.min(22, p.h / 2), ex = i === 2 ? p.r + 1 : p.l - 1;
          out += path(`M${cx} ${y0}C${cx} ${y0 + 10} ${x} ${y0 + 6} ${x} ${y0 + 18}V${y - 8}Q${x} ${y} ${ex} ${y}`, 'fan flow', i, c) + dot(ex, y, i, c);
        }
      });
      const pb = Math.max(...ps.map(p => p.b));
      out += path(`M${cx} ${pb + 4}V${d.t - 1}`, 'sum flow');
      net.innerHTML = out;
    };
    draw(); new ResizeObserver(draw).observe(flow); document.fonts?.ready.then(draw);

    if (moving) {
      board.classList.add('bd-js');
      // the day's total counts up as "done today" lands
      let timers = [], frame = 0, orig = null;
      const tot = q('.bd-total');
      const stopCount = () => { timers.forEach(clearTimeout); timers = []; cancelAnimationFrame(frame); if (orig != null) tot.textContent = orig; orig = null; };
      const count = () => {
        const txt = tot.textContent, m = txt.match(/\d{1,3}(?:[.,]\d{3})+|\d+/); if (!m) return;
        const raw = m[0], sep = (raw.match(/[.,]/) || [''])[0], val = parseInt(raw.replace(/[.,]/g, ''), 10); if (!val) return;
        const fmt = v => String(Math.round(v)).replace(/\B(?=(\d{3})+(?!\d))/g, sep);
        const pre = txt.slice(0, m.index), post = txt.slice(m.index + raw.length);
        orig = txt; tot.textContent = pre + fmt(0) + post;
        timers.push(setTimeout(() => {
          const t0 = performance.now();
          const step = now => { const k = Math.min(1, (now - t0) / 900), e = 1 - Math.pow(1 - k, 3);
            tot.textContent = pre + fmt(val * e) + post; if (k < 1) frame = requestAnimationFrame(step); else { tot.textContent = txt; orig = null; } };
          frame = requestAnimationFrame(step);
        }, 2300));
      };
      const play = () => { stopCount(); board.classList.remove('bd-play'); void board.offsetWidth; draw(); board.classList.add('bd-play'); count(); };
      // each arrival of the screen plays the day; once it is fully out of view it is set back, unseen
      let was = false;
      const arrive = () => { const now = board.classList.contains('here'); if (now && !was) play(); was = now; };
      new MutationObserver(arrive).observe(board, { attributes: true, attributeFilter: ['class'] });
      new IntersectionObserver(([en]) => { if (!en.isIntersecting) { stopCount(); board.classList.remove('bd-play'); was = false; } }).observe(board);
      arrive();
      // a new target on the tabs (board.js rewrites the texts after 180 ms): the day again
      flow.querySelectorAll('[data-target]').forEach(b => b.addEventListener('click', () => { stopCount(); setTimeout(play, 200); }));
      flow.querySelector('.bd-seg').addEventListener('keydown', e => { if (/^Arrow/.test(e.key)) { stopCount(); setTimeout(play, 200); } });
    }
  }
})();
