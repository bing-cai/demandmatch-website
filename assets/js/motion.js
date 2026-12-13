/* Motion through the whole page (2026-12-13, Richard: "animations throughout the entire page"). Each group below plays once, by time,
   when it scrolls into view: its parts come in one after another. Never scrubbed by scroll, never pinned. A thin bar at the top shows how
   far down the page you are. The look of the motion lives in the page's own sheet (arcade.css: stepped, retro; apple-design motion.css:
   smooth). Under reduced motion nothing is hidden and nothing moves. No libraries. */
(() => {
  const root = document.documentElement;
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const GROUPS = '.wb-four, .wb-qs, .wb-rules, .wb-films, .wb-two, .wb-after, .wb-aes, .wb-far, .wb-steps, .wb-rl, .wb-pv-main, .wb-sw, .wb-back, .pl-st, .team-l, .faq-l, .close-in, .cta-row';
  const groups = [...document.querySelectorAll(GROUPS)];
  groups.forEach(g => { [...g.children].forEach((c, i) => c.style.setProperty('--mi', i)); g.classList.add('mo-g'); });
  // anything already above the fold or scrolled past (a #link jump) shows at once
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting || e.boundingClientRect.bottom < 0) { e.target.classList.add('mo-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
  groups.forEach(g => io.observe(g));
  root.classList.add('mo');
  // a safety net: nothing may stay hidden if an observer never fires (printing, odd embeds)
  addEventListener('beforeprint', () => groups.forEach(g => g.classList.add('mo-in')));

  // how far down the page: a thin bar under the header's top edge
  const bar = document.createElement('div');
  bar.className = 'mo-prog'; bar.setAttribute('aria-hidden', 'true');
  document.body.append(bar);
  const stepped = root.classList.contains('mo-steps') || !!document.querySelector('link[href*="arcade.css"]');
  let ticking = false;
  const draw = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    let p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    if (stepped) p = Math.round(p * 48) / 48; // the retro look moves in whole blocks
    bar.style.transform = 'scaleX(' + p + ')';
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(draw); } }, { passive: true });
  addEventListener('resize', draw, { passive: true });
  draw();
})();
