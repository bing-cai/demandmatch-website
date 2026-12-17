/* THE ICONS GO INTO THE BRAIN ALONG SOFT LINES (Richard, 2026-12-16: "create animations with the icons going into the matching engine";
   2026-12-17: "soft lines that also run from demand and supply, and each icon that goes in should go on one of these lines").
   Faint curves run into the match engine: one from every Demand and Supply row (from the card's edge into the brain's side) and one
   from Company and Market (into its top). The lines are always there. When #diff comes into view, the icon tiles take turns and
   travel along their own row's line into the brain in pixel steps. One round each time the section comes into view, never a loop.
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
  let busy = false;
  const round = () => {
    if (busy || !wide()) return; busy = true; build();
    const tiles = [], dem = pick('.wb-dem'), sup = pick('.wb-sup'), co = pick('.wb-co'), mk = pick('.wb-mk');
    const n = Math.max(dem.length, sup.length, co.length, mk.length);
    for (let i = 0; i < n; i++) [dem[i], sup[i], co[i], mk[i]].forEach(t => t && tiles.push(t)); // take turns: left, right, top, bottom
    tiles.forEach((t, i) => setTimeout(() => {
      const P = lines.get(t.closest('.wb-row')) || lines.get(t.closest('.wb-card')); if (!P) return;
      const r = t.getBoundingClientRect(), f = four.getBoundingClientRect();
      const tx = r.left - f.left + r.width / 2, ty = r.top - f.top + r.height / 2;
      const c = t.cloneNode(true); c.classList.add('bf-fly'); c.removeAttribute('id'); c.setAttribute('aria-hidden', 'true');
      Object.assign(c.style, { left: (r.left - f.left) + 'px', top: (r.top - f.top) + 'px', width: r.width + 'px', height: r.height + 'px' });
      four.append(c);
      const at = (x, y, s, o) => ({ transform: `translate(${x - tx}px,${y - ty}px) scale(${s})`, opacity: o, easing: 'steps(1, end)' });
      const N = 12, kf = [at(tx, ty, 1, 1), at(P[0][0], P[0][1], .9, 1)];
      for (let j = 1; j <= N; j++) { const [x, y] = bez(P, j / N); kf.push(at(x, y, .9 - .5 * j / N, j === N ? 0 : 1)); }
      const a = c.animate(kf, { duration: 1300, fill: 'forwards' });
      a.onfinish = () => c.remove();
    }, 400 + i * 520));
    setTimeout(() => { busy = false; }, 400 + tiles.length * 520 + 1400);
  };
  new IntersectionObserver(([e]) => { if (e.isIntersecting) round(); }, { threshold: .45 }).observe(four);
})();
