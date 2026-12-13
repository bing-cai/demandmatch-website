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
