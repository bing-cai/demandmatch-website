/* The whiteboard page (2026-12-13): the operationalize picture plays by time once it is in view (the engine's six steps light up,
   then the bars fill); the four colour buttons in "We customize two things" restyle the little product window. No libraries. */
(() => {
  const plays = document.querySelectorAll('[data-wb-play]');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('wb-on'); io.unobserve(e.target); }
    }), { threshold: 0.35 });
    plays.forEach(el => io.observe(el));
  } else plays.forEach(el => el.classList.add('wb-on'));

  const YL = { de: 'IHR LOGO', zh: '您的标志' }[document.documentElement.lang.slice(0, 2)] || 'YOUR LOGO';
  // [accent, sidebar, tint, corner radius, logo]: DemandMatch, then three sample company looks
  const LOOKS = [
    ['#1b6468', '#0f2e2d', 'rgb(255 208 77 / .35)', '0px', 'DemandMatch'],
    ['#d9480f', '#0b2545', 'rgb(217 72 15 / .08)', '6px', YL],
    ['#2f7d32', '#1b3a24', 'rgb(47 125 50 / .08)', '4px', YL],
    ['#c8102e', '#2b2b2b', 'rgb(200 16 46 / .07)', '0px', YL]
  ];
  document.querySelectorAll('[data-wb-look]').forEach(box => {
    const pv = box.querySelector('.wb-pv'), logo = box.querySelector('.wb-pv-logo'), bs = [...box.querySelectorAll('[data-th-i]')];
    bs.forEach(b => b.addEventListener('click', () => {
      const [ac, sd, tn, rd, lg] = LOOKS[+b.dataset.thI];
      pv.style.setProperty('--ac', ac); pv.style.setProperty('--sd', sd); pv.style.setProperty('--tn', tn); pv.style.setProperty('--rd', rd);
      logo.textContent = lg;
      bs.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    }));
  });
})();

/* The score as five meters (2026-12-14): the bars grow once the block is in view; the gross profit block and the list block
   open their explainer while the cursor is over them, on keyboard focus and on a tap (a tap pins it, a second tap or a tap
   elsewhere closes it). Each time the list opens, the three tasks start sorted by gross profit and then take their places. */
(() => {
  const bm = document.querySelector('[data-wb-bm]');
  if (!bm) return;
  const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { bm.classList.add('wb-go'); io.disconnect(); } }), { threshold: 0.3 });
    io.observe(bm);
  } else bm.classList.add('wb-go');
  const all = [...bm.querySelectorAll('.wb-eqw')].map(w => {
    const btn = w.querySelector('button'), rws = w.querySelector('.wb-rws');
    let t = 0, pin = false;
    const o = {
      open() {
        if (w.classList.contains('wb-open')) return;
        all.forEach(x => x !== o && x.close(true));
        w.classList.add('wb-open'); btn.setAttribute('aria-expanded', 'true');
        if (rws) { rws.classList.toggle('wb-ranked', calm); clearTimeout(t); t = setTimeout(() => rws.classList.add('wb-ranked'), calm ? 0 : 1300); }
      },
      close(force) {
        if (pin && !force) return;
        pin = false; w.classList.remove('wb-open'); btn.setAttribute('aria-expanded', 'false'); clearTimeout(t);
        if (rws && !calm) rws.classList.remove('wb-ranked');
      }
    };
    // computers (Richard, 2026-12-18): the list no longer pops on hover or focus; a click opens it large (bf-big below)
    const big = () => innerWidth > 760 && w.querySelector('.wb-x-tl') && bm.closest('#diff');
    w.addEventListener('mouseenter', () => { if (!big()) o.open(); });
    w.addEventListener('mouseleave', () => o.close());
    w.addEventListener('focusin', () => { if (!big()) o.open(); });
    w.addEventListener('focusout', e => { if (!w.contains(e.relatedTarget)) o.close(); });
    w.addEventListener('keydown', e => { if (e.key === 'Escape') { o.close(true); btn.blur(); } });
    btn.addEventListener('click', () => { if (big()) { bm.dispatchEvent(new Event('bf:open')); return; } if (pin) { o.close(true); btn.blur(); } else { o.open(); pin = true; } });
    return o;
  });
  document.addEventListener('click', e => { if (!e.target.closest('.wb-eqw')) all.forEach(x => x.close(true)); });
  // brain-feed.js opens the list by itself once the brain is fed, and closes it again unless the visitor holds it (Richard, 2026-12-17)
  bm.addEventListener('wb:auto-open', () => all[0] && all[0].open());
  bm.addEventListener('wb:auto-close', () => { if (all[0] && !bm.querySelector('.wb-eqw:hover, .wb-eqw:focus-within')) all[0].close(); });
})();

/* THE PRIORITY LIST, LARGE (Richard, 2026-12-18): on computers the list opens big over the page, as a window that grows out of the
   computer's screen. It opens from the play button the loading bar turns into once the brain is charged, and from the button
   under the screen. A click anywhere beside the window, the close button or Esc closes it; brain-feed.js then starts the next
   round ('bf:closed'). The window is a copy of the small list, so every language and the ranking animation come along. */
(() => {
  const bm = document.querySelector('#diff [data-wb-bm]'), src = bm && bm.querySelector('.wb-x-tl .wb-xi');
  if (!src || !window.HTMLDialogElement) return;
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches, lang = (document.documentElement.lang || 'en').slice(0, 2);
  const shut = { de: 'Schließen', zh: '关闭' }[lang] || 'Close';
  const dlg = document.createElement('dialog'); dlg.className = 'bf-dlg';
  dlg.setAttribute('aria-label', (src.querySelector('.wb-x-h') || {}).textContent || 'Priority list');
  bm.append(dlg);
  let t = 0, from = null;
  const open = (e) => {
    if (dlg.open) return;
    dlg.innerHTML = `<button class="bf-x" type="button" aria-label="${shut}">\u00d7</button><div class="wb-x wb-x-tl bf-big"></div>`;
    const c = src.cloneNode(true); c.querySelectorAll('[id]').forEach(n => n.removeAttribute('id'));
    dlg.querySelector('.bf-big').append(c);
    const rws = c.querySelector('.wb-rws');
    if (rws) { rws.classList.toggle('wb-ranked', calm); clearTimeout(t); if (!calm) t = setTimeout(() => rws.classList.add('wb-ranked'), 1300); }
    dlg.showModal(); document.documentElement.classList.add('bf-lock');
    from = (e && e.detail && e.detail.from) || bm.closest('.wb-brain') && bm.closest('.wb-brain').querySelector('.ow-scr');
    if (!calm && from && dlg.animate) {
      const a = from.getBoundingClientRect(), b = dlg.getBoundingClientRect();
      const dx = (a.left + a.width / 2) - (b.left + b.width / 2), dy = (a.top + a.height / 2) - (b.top + b.height / 2);
      dlg.animate([{ transform: `translate(${dx}px,${dy}px) scale(${a.width / b.width},${a.height / b.height})` }, { transform: 'none' }],
        { duration: 420, easing: 'steps(6, end)' });
    }
    dlg.querySelector('.bf-x').focus();
  };
  bm.addEventListener('bf:open', open);
  dlg.addEventListener('click', e => {
    if (e.target.closest('.bf-x') || !e.target.closest('.wb-xi')) dlg.close();
    else if (e.target.closest('a[href^="#"]')) dlg.close();
  });
  dlg.addEventListener('close', () => {
    clearTimeout(t); document.documentElement.classList.remove('bf-lock');
    bm.dispatchEvent(new Event('bf:closed'));
  });
})();

/* The drop (2026-12-14): the line from the engine to the frame below it as long as the gap between them. */
(() => {
  const dd = document.querySelector('.wb-dd'); if (!dd) return;
  const drop = dd.querySelector('.wb-drop'), brain = dd.querySelector('.wb-brain'), open = dd.querySelector('.wb-open'), four = dd.querySelector('.wb-four');
  if (!drop || !open) return; /* the frame below the engine is off the page since 2026-12-16 (Richard) */
  const place = () => {
    const top = four.offsetTop + brain.offsetTop + brain.offsetHeight, len = open.offsetTop - top;
    drop.style.top = top + 'px'; drop.style.height = Math.max(0, len) + 'px'; drop.style.setProperty('--len', (len + 40) + 'px');
  };
  place(); addEventListener('resize', place); addEventListener('load', place);
  if (window.ResizeObserver) new ResizeObserver(place).observe(dd);
  if (document.fonts) document.fonts.ready.then(place);
})();

/* THE FEED INTO THE ENGINE (2026-12-14, Richard picked "faint lines and trails"): the sources of Demand and Supply and the Company
   and Market cards send copies of their icons along faint curves into the engine, several at once, each at its own rhythm. One
   requestAnimationFrame loop, positions on cubic curves, eased, never stepped. The tiles slip out from behind their cards and
   fall in under the engine, so nothing covers the hover boxes. Off on phones and with reduced motion (the faint lines stay). */
(() => {
  const dd = document.querySelector('.wb-dd'); if (!dd) return;
  const four = dd.querySelector('.wb-four'), brain = dd.querySelector('.wb-brain');
  const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const layer = document.createElement('div'); layer.className = 'wb-flows'; layer.setAttribute('aria-hidden', 'true');
  const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg'); layer.appendChild(svg);
  dd.insertBefore(layer, dd.firstChild);
  const sm = (a, b, x) => { x = Math.min(1, Math.max(0, (x - a) / (b - a))); return x * x * (3 - 2 * x); };
  const bez = (p, t) => { const u = 1 - t; return [u*u*u*p[0][0] + 3*u*u*t*p[1][0] + 3*u*t*t*p[2][0] + t*t*t*p[3][0], u*u*u*p[0][1] + 3*u*u*t*p[1][1] + 3*u*t*t*p[2][1] + t*t*t*p[3][1]]; };
  let units = [], key = '', raf = 0, visible = false;
  const GH = [1, 2, 3, 4, 5];
  function build() {
    const d = dd.getBoundingClientRect(), b = brain.getBoundingClientRect();
    const k = [Math.round(d.width), Math.round(b.left - d.left), Math.round(b.top - d.top), Math.round(b.height), innerWidth > 900].join();
    if (k === key) return; key = k;
    layer.querySelectorAll('.wb-fly, .wb-gh').forEach(e => e.remove()); svg.innerHTML = ''; units = [];
    if (innerWidth <= 900) return;
    svg.setAttribute('viewBox', `0 0 ${d.width} ${d.height}`);
    let defs = '', paths = '', i = 0;
    const add = (tile, card, kind) => {
      const r = tile.getBoundingClientRect(), c = card.getBoundingClientRect(), colour = getComputedStyle(tile).backgroundColor;
      let P;
      if (kind === 'top') {
        const x0 = c.left + c.width / 2 - d.left, y0 = c.bottom - d.top - 22, ex = b.left - d.left + b.width * (card.classList.contains('wb-co') ? .36 : .64), ey = b.top - d.top + 26, dy = ey - y0;
        P = [[x0, y0], [x0, y0 + dy * .5], [ex, ey - dy * .45], [ex, ey]];
      } else {
        const dem = kind === 'dem', x0 = dem ? c.right - d.left - 22 : c.left - d.left + 22, y0 = r.top - d.top + r.height / 2;
        const ex = dem ? b.left - d.left + 10 : b.right - d.left - 10, mid = b.top - d.top + b.height / 2;
        const ey = Math.max(b.top - d.top + 70, Math.min(b.bottom - d.top - 60, mid + (y0 - (c.top - d.top + c.height / 2)) * .4)), dx = ex - x0;
        P = [[x0, y0], [x0 + dx * .45, y0], [x0 + dx * .6, ey], [ex, ey]];
      }
      const el = tile.cloneNode(true); el.classList.add('wb-fly'); el.removeAttribute('id'); layer.appendChild(el);
      const ghosts = GH.map(g => { const e = document.createElement('i'); e.className = 'wb-gh'; e.style.background = colour; layer.appendChild(e); return { e, g }; });
      const id = 'wbl' + i;
      defs += `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${P[0][0]}" y1="${P[0][1]}" x2="${P[3][0]}" y2="${P[3][1]}"><stop offset="0" stop-color="${colour}" stop-opacity=".04"/><stop offset="1" stop-color="${colour}" stop-opacity=".7"/></linearGradient>`;
      paths += `<path d="M${P[0]} C${P[1]} ${P[2]} ${P[3]}" fill="none" stroke="url(#${id})" stroke-width="2" stroke-linecap="round" opacity=".6"/>`;
      units.push({ P, el, ghosts, w: r.width, T: (kind === 'top' ? 3.9 : 3.2) + ((i * 0.53) % 1.6), ph: (i * 0.37) % 1 }); i++;
    };
    dd.querySelectorAll('.wb-dem .wb-logo').forEach(t => add(t, t.closest('.wb-card'), 'dem'));
    dd.querySelectorAll('.wb-sup .wb-logo').forEach(t => add(t, t.closest('.wb-card'), 'sup'));
    dd.querySelectorAll('.wb-co > .wb-tl, .wb-mk > .wb-tl').forEach(t => add(t, t.closest('.wb-card'), 'top'));
    svg.innerHTML = `<defs>${defs}</defs>${paths}`;
  }
  function frame(now) {
    const s = now / 1000;
    for (const u of units) {
      const ph = (s / u.T + u.ph) % 1, h = u.w / 2;
      const q = x => x * x * (3 - 2 * x) * .75 + x * .25;
      const [x, y] = bez(u.P, q(ph)), o = sm(0, .12, ph) * (1 - sm(.82, 1, ph)), sc = 1 - .55 * sm(.55, 1, ph);
      u.el.style.opacity = o; u.el.style.transform = `translate3d(${x - h}px, ${y - h}px, 0) scale(${sc})`;
      for (const { e, g } of u.ghosts) {
        const pt = Math.max(0, ph - g * .034), [gx, gy] = bez(u.P, q(pt));
        e.style.opacity = ph > g * .034 ? o * (.2 - g * .034) : 0; e.style.transform = `translate3d(${gx - h}px, ${gy - h}px, 0) scale(${sc * (1 - g * .05)})`;
      }
    }
    raf = visible ? requestAnimationFrame(frame) : 0;
  }
  const tick = () => { build(); };
  build(); addEventListener('resize', tick); addEventListener('load', tick); setInterval(tick, 1000);
  if (document.fonts) document.fonts.ready.then(tick);
  if (calm) { layer.classList.add('wb-calm'); return; }
  const go = on => { visible = on; if (on && !raf) raf = requestAnimationFrame(frame); };
  if ('IntersectionObserver' in window) new IntersectionObserver(es => go(es[0].isIntersecting), { rootMargin: '100px' }).observe(dd); else go(true);
})();
