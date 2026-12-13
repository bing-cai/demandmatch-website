/* THE PRODUCT ON BLACK on the main page (2026-12-11, Richard: "take the Try our product animation from the sales page"): the
   same as sales.js does for #product there. --g runs from 0 to 1 by time (about 1.4 s) once most of the section is in view:
   the section turns black, the window grows from the laptop's size to the full width, "Click to try it" lands on it. It goes
   back to 0 (quicker) when the section has almost left, or, coming back up, its top sits in the lower half of the screen.
   Never scrubbed by the scroll; phones, smaller screens and reduced motion: --g stands at 1 (eh.css). */
(() => {
  const el = document.getElementById('product'); if (!el) return;
  const big = matchMedia('(min-width: 1100px) and (min-height: 620px)'), still = matchMedia('(prefers-reduced-motion: reduce)');
  const ease = x => 1 - Math.pow(1 - x, 4);
  let p = 0, from = 0, goal = 0, t0 = 0, raf = 0, q = 0;
  const paint = v => el.style.setProperty('--g', v.toFixed(4));
  const step = now => { raf = 0;
    const dur = goal ? 1400 : 500, k = Math.min(1, (now - t0) / dur);
    p = from + (goal - from) * ease(k); paint(p);
    if (k < 1) raf = requestAnimationFrame(step); };
  const to = g => { if (g === goal) return; goal = g; from = p; t0 = performance.now(); raf ||= requestAnimationFrame(step); };
  const check = () => { q = 0;
    if (!big.matches || still.matches) { cancelAnimationFrame(raf); raf = 0; goal = p = 1; paint(1); return; }
    const r = el.getBoundingClientRect(), scr = innerHeight - 64;
    const vis = (Math.min(r.bottom, innerHeight) - Math.max(r.top, 64)) / Math.max(1, Math.min(r.height, scr));
    to(goal ? (vis > .2 && r.top < 64 + scr * .5 ? 1 : 0) : (vis > .6 ? 1 : 0)); };
  paint(0);
  addEventListener('scroll', () => { q ||= requestAnimationFrame(check); }, { passive: true });
  addEventListener('resize', check); big.addEventListener?.('change', check); still.addEventListener?.('change', check); check();
})();
