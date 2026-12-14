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
    ['#5e5ce6', '#1d1d1f', 'rgb(94 92 230 / .08)', '980px', 'DemandMatch'],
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
    w.addEventListener('mouseenter', o.open);
    w.addEventListener('mouseleave', () => o.close());
    w.addEventListener('focusin', o.open);
    w.addEventListener('focusout', e => { if (!w.contains(e.relatedTarget)) o.close(); });
    w.addEventListener('keydown', e => { if (e.key === 'Escape') { o.close(true); btn.blur(); } });
    btn.addEventListener('click', () => { if (pin) { o.close(true); btn.blur(); } else { o.open(); pin = true; } });
    return o;
  });
  document.addEventListener('click', e => { if (!e.target.closest('.wb-eqw')) all.forEach(x => x.close(true)); });
})();

/* The drop (2026-12-14): the line from the engine to the frame below it as long as the gap between them. */
(() => {
  const dd = document.querySelector('.wb-dd'); if (!dd) return;
  const drop = dd.querySelector('.wb-drop'), brain = dd.querySelector('.wb-brain'), open = dd.querySelector('.wb-open'), four = dd.querySelector('.wb-four');
  const place = () => {
    const top = four.offsetTop + brain.offsetTop + brain.offsetHeight, len = open.offsetTop - top;
    drop.style.top = top + 'px'; drop.style.height = Math.max(0, len) + 'px'; drop.style.setProperty('--len', (len + 60) + 'px');
  };
  place(); addEventListener('resize', place); addEventListener('load', place);
  if (window.ResizeObserver) new ResizeObserver(place).observe(dd);
  if (document.fonts) document.fonts.ready.then(place);
})();
