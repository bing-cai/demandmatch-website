/* THE ICONS GO INTO THE BRAIN ALONG SOFT LINES (Richard, 2026-12-16: "create animations with the icons going into the matching engine";
   2026-12-17: "soft lines that also run from demand and supply, and each icon that goes in should go on one of these lines").
   Faint curves run into the match engine: one from every Demand and Supply row (from the card's edge into the brain's side) and one
   from Company and Market (into its top). The lines are always there. When #diff comes into view, the icon tiles take turns and
   travel along their own row's line into the brain in pixel steps. Rounds repeat while the section is in view (Richard, 2026-12-17).
   The brain itself never moves or fades. Wide screens only (on phones the cards stack); nothing moves under reduced motion. */
(() => {
  const four = document.querySelector('#diff .wb-four'); if (!four) return;
  const brain = four.querySelector('.wb-brain'); if (!brain) return;
  const NS = 'http://www.w3.org/2000/svg', svg = document.createElementNS(NS, 'svg');
  svg.setAttribute('class', 'bf-lines'); svg.setAttribute('aria-hidden', 'true'); four.prepend(svg);
  const wide = () => innerWidth > 900;
  const bez = (P, t) => { const u = 1 - t; return [0, 1].map(k => u*u*u*P[0][k] + 3*u*u*t*P[1][k] + 3*u*t*t*P[2][k] + t*t*t*P[3][k]); };
  let lines = new Map(), key = '';

  function build() {
    const f = four.getBoundingClientRect(), b = brain.getBoundingClientRect();
    const k = [f.width, f.height, b.left - f.left, b.top - f.top, b.height, wide()].map(Math.round).join();
    if (k === key) return; key = k; lines = new Map(); svg.innerHTML = '';
    if (!wide()) return;
    svg.setAttribute('viewBox', `0 0 ${f.width} ${f.height}`);
    const bl = b.left - f.left, br = b.right - f.left, bt = b.top - f.top, bb = b.bottom - f.top, mid = (bt + bb) / 2;
    let d = '';
    four.querySelectorAll('.wb-dem, .wb-sup').forEach(card => {
      const c = card.getBoundingClientRect(), dem = card.classList.contains('wb-dem'), cm = (c.top + c.bottom) / 2 - f.top;
      card.querySelectorAll('.wb-row').forEach(row => {
        const r = row.getBoundingClientRect(), y0 = (r.top + r.bottom) / 2 - f.top;
        const x0 = (dem ? c.right : c.left) - f.left, ex = dem ? bl : br;
        const ey = Math.max(bt + 40, Math.min(bb - 40, mid + (y0 - cm) * .45)), dx = ex - x0;
        const P = [[x0, y0], [x0 + dx * .55, y0], [x0 + dx * .45, ey], [ex, ey]];
        lines.set(row, P); d += `M${P[0]} C${P[1]} ${P[2]} ${P[3]} `;
      });
    });
    four.querySelectorAll('.wb-co, .wb-mk').forEach(card => {
      const c = card.getBoundingClientRect(), x0 = (c.left + c.right) / 2 - f.left, y0 = c.bottom - f.top;
      const ex = bl + (br - bl) * (card.classList.contains('wb-co') ? .36 : .64), dy = bt - y0;
      const P = [[x0, y0], [x0, y0 + dy * .5], [ex, bt - dy * .45], [ex, bt]];
      lines.set(card, P); d += `M${P[0]} C${P[1]} ${P[2]} ${P[3]} `;
    });
    svg.innerHTML = `<path d="${d}"/>`;
  }
  build(); addEventListener('resize', build); addEventListener('load', build);
  if (window.ResizeObserver) new ResizeObserver(build).observe(four);
  if (document.fonts) document.fonts.ready.then(build);

  if (!four.animate || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const pick = s => [...four.querySelectorAll(s + ' .wb-tl')].filter(t => t.offsetParent && !t.classList.contains('bf-fly'));
  /* (Richard, 2026-12-17: "das Brain wird gefüttert ... bum bum bum"): every tile that arrives makes the brain pop and grow a step,
     and a pixel power meter in the engine box climbs one segment. When the meter is full the priority list button pops, the brain
     settles back and the next round starts. Runs in rounds for as long as the section is in view. */
  const px = brain.querySelector('.wb-brainpx'), btn = brain.querySelector('.wb-eng-btn');
  const meter = document.createElement('span'); meter.className = 'bf-meter'; meter.setAttribute('aria-hidden', 'true'); brain.append(meter);
  let lv = 0, total = 1, inView = false, busy = false, charged = false;
  const setMeter = n => { meter.innerHTML = '<i></i>'.repeat(n); };
  // a small red loading bar at the top of the computer screen fills with every tile; full = the list opens (Richard, 2026-12-17)
  const scr = brain.querySelector('.ow-scr'), load = document.createElement('span'); load.className = 'bf-load'; load.setAttribute('aria-hidden', 'true');
  load.innerHTML = '<i></i>'; if (scr) scr.prepend(load);
  // the play button the full bar turns into (Richard, 2026-12-18); it opens the priority list large (wb.js)
  const play = document.createElement('button'); play.type = 'button'; play.className = 'bf-play'; play.tabIndex = -1; play.setAttribute('aria-hidden', 'true');
  play.setAttribute('aria-label', (btn && btn.querySelector('.bf-st-go') || {}).textContent || 'Now see the priority list');
  play.innerHTML = '<svg viewBox="0 0 7 8" shape-rendering="crispEdges" aria-hidden="true"><path d="M0 0h2v1h2v1h2v1h1v2h-1v1h-2v1h-2v1h-2z"/></svg>';
  play.addEventListener('click', () => { const bm = brain.querySelector('[data-wb-bm]'); if (bm) bm.dispatchEvent(new CustomEvent('bf:open', { detail: { from: play } })); });
  if (scr) scr.append(play);
  const grow = () => { if (px) px.style.transform = `scale(${1 + .22 * lv / total})`; meter.querySelectorAll('i').forEach((e, i) => e.classList.toggle('on', i < lv)); load.firstChild.style.width = Math.round(100 * lv / total) + '%'; };
  const hit = () => {
    lv = Math.min(total, lv + 1); grow();
    if (px) px.animate([{ translate: '0 0' }, { translate: '0 -8px' }, { translate: '0 0' }], { duration: 240, easing: 'steps(3, end)' });
  };
  const round = () => {
    if (busy || charged || !inView) return; // computers: the brain charges once per visit, no loop (Richard, 2026-12-18)
    busy = true; build(); // phones too since 2026-12-17: the brain is fed from the cards above and below
    const tiles = [], dem = pick('.wb-dem'), sup = pick('.wb-sup'), co = pick('.wb-co'), mk = pick('.wb-mk');
    const n = Math.max(dem.length, sup.length, co.length, mk.length);
    // Company and Market feed often too (Richard, 2026-12-17: "mehr von Market und Company"): their one tile flies on every turn
    for (let i = 0; i < n; i++) [dem[i], co[0], sup[i], mk[0]].forEach(t => t && tiles.push(t));
    total = tiles.length; lv = 0; setMeter(total); grow(); brain.classList.remove('bf-full'); brain.classList.add('bf-loading');
    const GAP = 140; // the whole feed in about 4 s (Richard, 2026-12-17)
    tiles.forEach((t, i) => setTimeout(() => {
      const r = t.getBoundingClientRect(), f = four.getBoundingClientRect();
      const tx = r.left - f.left + r.width / 2, ty = r.top - f.top + r.height / 2;
      // straight into the brain, no lines (Richard, 2026-12-17: "ohne diese Striche, direkt ins Gehirn")
      const g = (px || brain).getBoundingClientRect(), gx = g.left - f.left + g.width / 2, gy = g.top - f.top + g.height / 2;
      const P = [[tx, ty], [tx + (gx - tx) / 3, ty + (gy - ty) / 3 - 30], [tx + 2 * (gx - tx) / 3, ty + 2 * (gy - ty) / 3 - 30], [gx, gy]];
      const c = t.cloneNode(true); c.classList.add('bf-fly'); c.removeAttribute('id'); c.setAttribute('aria-hidden', 'true');
      Object.assign(c.style, { left: (r.left - f.left) + 'px', top: (r.top - f.top) + 'px', width: r.width + 'px', height: r.height + 'px' });
      four.append(c);
      const at = (x, y, s, o) => ({ transform: `translate(${x - tx}px,${y - ty}px) scale(${s})`, opacity: o, easing: 'steps(1, end)' });
      const N = 10, kf = [at(tx, ty, 1, 1)];
      for (let j = 1; j <= N; j++) { const [x, y] = bez(P, j / N); kf.push(at(x, y, 1.1 - .7 * j / N, j === N ? 0 : 1)); }
      const a = c.animate(kf, { duration: 650, fill: 'forwards' });
      a.onfinish = () => { c.remove(); hit(); };
    }, 300 + i * GAP));
    const end = 300 + tiles.length * GAP + 650;
    setTimeout(() => {
      if (btn) btn.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.14)' }, { transform: 'scale(1)' }], { duration: 480, easing: 'steps(4, end)' });
      meter.animate([{ opacity: 1 }, { opacity: .3 }, { opacity: 1 }, { opacity: .3 }, { opacity: 1 }], { duration: 640, easing: 'steps(4, end)' });
    }, end);
    // computers (Richard, 2026-12-17): when the bar is full the screen says "Brain charged" and the button switches to
    // "Now see the priority list"; the list opens only when the visitor clicks or points at it. The brain stays charged
    // until the list has been opened and closed again, then the next round starts.
    const bm = brain.querySelector('[data-wb-bm]');
    // 2026-12-18: the full bar turns into a play button on the screen; it, or the button under the screen, opens the list
    // large over the page (wb.js). When that window is closed the next round starts.
    // 2026-12-18 later (Richard): the list opens only on a click on the play button and stays until it is clicked away; the
    // brain stays charged after that: it loads once per visit, no loop.
    if (innerWidth > 760) {
      setTimeout(() => { brain.classList.remove('bf-loading'); brain.classList.add('bf-full'); charged = true; }, end);
      return;
    }
    // phones: the list pops up on the screen by itself, stays a while and closes; the next round follows
    setTimeout(() => { brain.classList.remove('bf-loading'); if (bm && inView) bm.dispatchEvent(new Event('wb:auto-open')); }, end + 250);
    setTimeout(() => { if (bm) bm.dispatchEvent(new Event('wb:auto-close')); lv = 0; grow(); }, end + 7500);
    setTimeout(() => { busy = false; if (!brain.querySelector('.wb-eqw.wb-open')) round(); else setTimeout(() => { busy = false; round(); }, 4000); }, end + 9000);
  };
  new IntersectionObserver(([e]) => {
    inView = e.isIntersecting;
    if (inView) round();
  }, { threshold: .35 }).observe(four);
})();
