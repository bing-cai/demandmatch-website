// The hero picture: the match in the overlap (vn.css). Sizes the 660 x 450 stage to the room there is, plays the run once
// when the hero is in view, again every 15 s while it stays in view, and again whenever someone presses "Match".
(() => {
  const vn = document.getElementById('vn'); if (!vn) return;
  const box = vn.querySelector('.vn-box'), btn = vn.querySelector('.vn-btn'), sum = vn.querySelector('.vn-sum');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const W = 660, H = 450;

  const fit = () => {
    const w = box.clientWidth; if (!w) return;
    let s;
    if (innerWidth <= 760) s = Math.min(1, (innerWidth - 16) / W);         // phones: the whole stage fits the screen (visual review 2026-12-14)
    else {
      const top = box.getBoundingClientRect().top + scrollY;                 // room left on the first screen
      const room = (innerHeight - top - sum.offsetHeight - 44) / H;
      s = Math.min(1, w / W, Math.max(innerHeight < 740 ? .66 : innerHeight < 840 ? .72 : .8, room));
    }
    vn.style.setProperty('--vs', s.toFixed(3));
  };
  fit(); addEventListener('resize', fit);
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
  addEventListener('load', fit);

  let loop = 0, seen = false, inView = false, timers = [];
  const clear = () => { timers.forEach(clearTimeout); timers = []; };
  const start = auto => {                                                    // restart every animation of the run
    vn.classList.remove('run', 'auto', 'out', 'now'); void vn.offsetWidth;
    vn.classList.add('run'); vn.classList.toggle('auto', auto);
  };
  const again = () => {                                                      // the loop: fade the result, then run again
    vn.classList.add('out'); clear();
    timers.push(setTimeout(() => start(true), 520));
  };
  const cycle = on => { clearInterval(loop); loop = 0; if (on && !calm.matches) loop = setInterval(again, 15000); };

  btn.addEventListener('click', () => { if (calm.matches) return; clear(); start(false); vn.classList.add('now'); cycle(true); });

  new IntersectionObserver(([e]) => {
    inView = e.isIntersecting;
    if (inView) { if (!seen && !calm.matches) { seen = true; start(true); } cycle(true); }
    else cycle(false);
  }, { threshold: .25 }).observe(box);
  document.addEventListener('visibilitychange', () => { cycle(!document.hidden && inView); });
})();
