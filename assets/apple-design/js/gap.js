/* #why: the gap picture as one moment. When the picture comes into view the requests and the stock stand waiting (their
   waiting lines, the lost sales in the middle); then DemandMatch takes the middle and matches them one pair at a time: the
   line runs from the request through DemandMatch to its stock, a tag stamps at both ends, both labels turn to matched.
   Once the picture has left the screen it is set waiting again, so it plays again next time. The lines are drawn to the
   cards' real edges (and redrawn when the size changes). Without scripts, and with reduced motion, it stands matched. */
(() => {
  const gp = document.querySelector('[data-gap]'); if (!gp || !window.IntersectionObserver) return;
  const req = [...gp.querySelectorAll('.gp-c.gp-a')], stock = [...gp.querySelectorAll('.gp-c.gp-b')], hub = gp.querySelector('.gp-hub');
  if (req.length !== 3 || stock.length !== 3 || !hub) return;
  // request i takes stock PAIR[i] (from the texts: Hanse -> 24 t PP, Medplast -> PA66 GF30, Weser -> HDPE); colours in the page's order
  const PAIR = [1, 2, 0], PAINT = ['--navy', '--racing', '--bordeaux'];
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  const NS = 'http://www.w3.org/2000/svg', el = (n, a) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); return e; };
  const css = getComputedStyle(document.documentElement), paint = PAINT.map(v => css.getPropertyValue(v).trim() || '#141414');

  const svg = el('svg', { class: 'gp-wire', 'aria-hidden': 'true', focusable: 'false' });
  const lines = paint.map(c => svg.appendChild(el('path', { stroke: c })));
  const tag = () => paint.map(c => ({ pu: svg.appendChild(el('rect', { class: 'pu', color: c })), pt: svg.appendChild(el('rect', { class: 'pt', fill: c })) }));
  const tagA = tag(), tagB = tag();
  gp.append(svg); gp.classList.add('gp-js');

  let len = [0, 0, 0];
  const draw = () => {
    const g = gp.getBoundingClientRect(), ox = g.left + gp.clientLeft, oy = g.top + gp.clientTop, W = gp.clientWidth, H = gp.clientHeight;
    if (!W || !H) return;
    svg.setAttribute('width', W); svg.setAttribute('height', H); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
    const h = hub.getBoundingClientRect(), hy = h.top + h.height / 2 - oy, step = Math.min(10, h.height / 5);
    const small = W < 560, s = small ? 9 : 12, sw = small ? 2.5 : 3;
    req.forEach((a, i) => {
      const ra = a.getBoundingClientRect(), rb = stock[PAIR[i]].getBoundingClientRect();
      const x0 = ra.right - ox - 1, y0 = ra.top + ra.height / 2 - oy, x1 = rb.left - ox + 1, y1 = rb.top + rb.height / 2 - oy;
      const hx0 = h.left - ox + 2, hx1 = h.right - ox - 2, yi = hy + (i - 1) * step, yo = hy + (PAIR[i] - 1) * step;
      const c0 = (hx0 - x0) * .55, c1 = (x1 - hx1) * .55;
      const d = `M${x0} ${y0}C${x0 + c0} ${y0} ${hx0 - c0} ${yi} ${hx0} ${yi}L${hx1} ${yo}C${hx1 + c1} ${yo} ${x1 - c1} ${y1} ${x1} ${y1}`;
      const p = lines[i]; p.setAttribute('d', d); p.setAttribute('stroke-width', sw);
      len[i] = Math.ceil(p.getTotalLength()) + 2; p.style.strokeDasharray = len[i];
      if (!p.getAnimations().length) p.style.strokeDashoffset = gp.classList.contains('wait') && !p.classList.contains('on') ? len[i] : 0;
      [[tagA[i], x0, y0], [tagB[i], x1, y1]].forEach(([t, x, y]) => [t.pu, t.pt].forEach(r => {
        r.setAttribute('x', x - s / 2); r.setAttribute('y', y - s / 2); r.setAttribute('width', s); r.setAttribute('height', s); }));
    });
  };

  // the state, on .gp: data-step="0".."3" (0 all waiting; k: the first k pairs matched), .run (DemandMatch in the middle,
  // from step 1), .wait (until step 3 has landed; then the headings turn too); per card .on (matched)
  let step = 0, timers = [], auto = true, played = false;
  const done = [false, false, false];
  const later = (ms, fn) => timers.push(setTimeout(fn, ms));
  const ease = 'cubic-bezier(0.23, 1, 0.32, 1)';
  const stamp = (t, card, anim) => {
    t.pt.classList.add('on'); card.classList.add('on');
    if (!anim) return;
    t.pt.animate([{ transform: 'scale(1.9)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 260, easing: ease });
    t.pu.animate([{ transform: 'scale(1)', opacity: 1 }, { transform: 'scale(3.4)', opacity: 0 }], { duration: 700, easing: ease });
    card.classList.remove('hit'); void card.offsetWidth; card.classList.add('hit');
  };
  const land = i => { // pair i matched, at once
    done[i] = true; lines[i].classList.add('on'); lines[i].style.strokeDashoffset = 0;
    tagA[i].pt.classList.add('on'); tagB[i].pt.classList.add('on'); req[i].classList.add('on'); stock[PAIR[i]].classList.add('on');
  };
  const unland = i => {
    done[i] = false; [lines[i], tagA[i].pt, tagA[i].pu, tagB[i].pt, tagB[i].pu].forEach(n => n.getAnimations().forEach(a => a.cancel()));
    lines[i].classList.remove('on'); lines[i].style.strokeDashoffset = len[i];
    tagA[i].pt.classList.remove('on'); tagB[i].pt.classList.remove('on'); [req[i], stock[PAIR[i]]].forEach(c => c.classList.remove('on', 'hit'));
  };
  const run = (i, at) => { // pair i, drawn: the request's tag stamps, the line runs through DemandMatch, the stock's tag stamps, both labels turn
    const p = lines[i];
    later(at, () => {
      p.classList.add('on'); tagA[i].pt.classList.add('on');
      tagA[i].pt.animate([{ transform: 'scale(1.9)', opacity: 0 }, { transform: 'scale(1)', opacity: 1 }], { duration: 260, easing: ease });
      req[i].classList.remove('hit'); void req[i].offsetWidth; req[i].classList.add('hit');
      p.animate([{ strokeDashoffset: len[i] }, { strokeDashoffset: 0 }], { duration: RUN, easing: 'cubic-bezier(0.55, 0, 0.25, 1)', fill: 'forwards' })
        .finished.then(() => { p.style.strokeDashoffset = 0; }, () => {});
    });
    later(at + RUN * .42, () => hub.style.setProperty('--hc', paint[i]));
    later(at + RUN * .42 + 300, () => hub.style.removeProperty('--hc'));
    later(at + RUN - 40, () => { done[i] = true; stamp(tagA[i], req[i], false); stamp(tagB[i], stock[PAIR[i]], true); req[i].classList.add('on'); });
  };
  const HOLD = 1300, LEAD = 450, GAP = 760, RUN = 980;
  // go to step n; with motion the pairs still to match are drawn one after the other, without it everything is set at once
  const set = (n, anim = !reduce.matches) => {
    n = Math.max(0, Math.min(3, Math.round(+n) || 0));
    timers.forEach(clearTimeout); timers = []; hub.style.removeProperty('--hc');
    done.forEach((d, i) => { if (i < step && i < n && !d) land(i); }); // a pair still on its way lands at once
    for (let i = n; i < 3; i++) unland(i);
    const from = Math.min(step, n); step = n; gp.dataset.step = n;
    gp.classList.toggle('run', n > 0); if (n < 3 || anim) gp.classList.add('wait');
    if (!anim) { for (let i = 0; i < n; i++) land(i); if (n === 3) gp.classList.remove('wait', 'run'); return; }
    const lead = from === 0 && n > 0 ? LEAD : 0;
    for (let i = from; i < n; i++) if (!done[i]) run(i, lead + (i - from) * GAP);
    if (n === 3) later(lead + (2 - from) * GAP + RUN + 250, () => gp.classList.remove('wait', 'run'));
  };
  // the picture's own play: when it comes into view, a beat of waiting, then all three; it waits again once it has left
  const play = () => { if (!auto || played) return; played = true; if (reduce.matches) set(3, false); else later(HOLD, () => set(3)); };

  set(0, false); draw();
  if (reduce.matches) set(3, false);
  new IntersectionObserver(es => es.forEach(e => {
    if (e.intersectionRatio >= .55) play();
    else if (!e.isIntersecting && auto && !reduce.matches) { played = false; set(0, false); }
  }), { rootMargin: '-64px 0px 0px 0px', threshold: [0, .55, .8] }).observe(gp);
  new ResizeObserver(() => draw()).observe(gp);
  addEventListener('load', draw);
  document.fonts?.ready.then(draw);
  // for a driver from outside (the phone feed may tie the steps to the scroll): DMGap.auto(false) stops the picture's own
  // play, DMGap.set(0..3) goes to a step (drawn with motion unless reduced motion asks otherwise), DMGap.step reads it
  window.DMGap = { set: n => set(n), auto: on => { auto = !!on; if (!auto) set(step, false); }, get step() { return step; }, steps: 3 };
})();
