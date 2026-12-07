/* THE HERO AS A SCROLL STORY, computers only (Richard 2026-12-03: "while scrolling down everything connects: first there is only
   the stock, scrolling down DemandMatch comes in, and then it connects to the customers").
   The hero is three screens tall with its stage held in place (hf-hero.css), and the page snaps at each of the three:
   1. the promise, and the ship with only its stock framed: "Your stock, not sold yet";
   2. DemandMatch arrives between the stock and the customers, a line reaches into the container and reads it (a light passes
      over it), and its logo's two arcs, demand and supply, close into one;
   3. the manifest opens; one line after the other leaves DemandMatch, each customer lands as its line arrives (Fits, Maybe,
      the left out grey), the count goes up to 3, and the summary with "See it in the product" comes last. Then the small
      containers start riding from the ship through DemandMatch to the customers.
   The scroll is the clock, followed by a critically damped spring so a snap plays over about a second and never jerks;
   scrolling back takes it all apart again. Lines, the label and the cards move only by stroke-dashoffset, opacity and
   transform; arrivals (a customer landing, the count) are short timed transitions set off at their moment.
   Tablets, phones and reduced motion keep the picture as it was (surplus.js), on computers with DemandMatch standing in it. */
(() => {
  const gal = document.querySelector('main > .hero-gallery.sail'), board = document.getElementById('sp-board');
  if (!gal || !board) return;
  const Q = matchMedia('(min-width: 1100px) and (min-height: 620px)');
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !Q.matches) return;

  // the run: a wrapper three screens tall around the hero, with snap points at its second and third screen (the rail in
  // home-feed.js counts them, so this runs before it)
  const run = document.createElement('div'); run.className = 'hr-run';
  gal.before(run); run.append(gal);

  const lot = board.querySelector('.sp-lot');
  lot.insertAdjacentHTML('beforeend', '<i class="hr-scan" aria-hidden="true"><i class="hr-fill"></i><i class="hr-bar"></i></i>');
  const fill = lot.querySelector('.hr-fill'), bar = lot.querySelector('.hr-bar'), scan = lot.querySelector('.hr-scan');

  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const io = x => x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; // ease in-out (cubic)
  const out = x => 1 - Math.pow(1 - x, 3);
  const seg = (s, a, d) => clamp((s - a) / d);

  let E = null; // the parts, found again after every redraw (surplus.js redraws on resize and language change)
  function parts() {
    const list = board.querySelector('.sp-list'), node = board.querySelector('.sp-node');
    if (!node || !board.classList.contains('routed')) { E = null; return; }
    const rows = [...list.querySelectorAll('.sp-row')];
    E = { list, node, foot: board.querySelector('.sp-foot'), rows, count: list.querySelector('[data-count]'),
      arcs: [...node.querySelectorAll('path')], trunk: board.querySelector('.sp-flow .trunk'), ports: [...board.querySelectorAll('.sp-flow .port')],
      fans: rows.map((_, i) => board.querySelector(`.sp-flow .fan[data-i="${i}"]`)), got: rows.map(() => null), n: -1 };
  }

  let on = false, ps = -1, v = 0, last = 0, raf = 0;
  // the clock is time, not the scroll (Richard 2026-12-07: "take the pinning off"): the hero is one screen that scrolls like
  // any other, and the story plays by itself while the hero is in view; once it has left the screen it is set back, so it
  // plays again on the way back up
  let go = false;
  const target = () => { const r = run.getBoundingClientRect(); go = go ? r.bottom > 64 + 40 : r.top > -innerHeight * .35 && r.bottom > innerHeight * .5; return go ? 1 : 0; };
  function frame(now) {
    raf = 0; if (!on) return;
    const p = target(), dt = last ? Math.min(.05, (now - last) / 1000) : 1 / 60; last = now;
    // a critically damped spring follows the scroll, its speed capped: one snap plays over about half a second, so each
    // step stands finished soon after its screen arrives (2026-12-03: it used to lag a second behind and read as unfinished)
    // going forward the story takes about four seconds; set back, it is gone at once
    if (ps < 0) ps = 0;
    if (p < ps) { ps = p; v = 0; } else { const w = 9; v += (w * w * (p - ps) - 2 * w * v) * dt; v = clamp(v, -1.6, .26); ps += v * dt; if (Math.abs(p - ps) < .0005 && Math.abs(v) < .003) { ps = p; v = 0; } }
    paint(ps);
    if (ps !== p || v) raf = requestAnimationFrame(frame); else last = 0;
  }
  const kick = () => { if (on && !raf) raf = requestAnimationFrame(frame); };

  const px = n => n.toFixed(2);
  function paint(s) {
    if (!E) parts(); if (!E) return;
    // 2. DemandMatch arrives (it drops in like a label being set down), reaches into the container and reads it
    const a = out(seg(s, .05, .17));
    E.node.style.opacity = a.toFixed(3);
    E.node.style.transform = `translate3d(0, ${px((1 - a) * -16)}px, 0) scale(${(.94 + .06 * a).toFixed(4)})`;
    const t = io(seg(s, .17, .15));
    if (E.trunk) E.trunk.style.strokeDashoffset = (1 - t).toFixed(4);
    E.ports[0] && (E.ports[0].style.opacity = t > .98 ? 1 : 0);
    const r = seg(s, .3, .15), rf = 1 - seg(s, .45, .06);
    scan.style.opacity = r > 0 && rf > 0 ? (Math.min(1, r * 8) * rf).toFixed(3) : 0;
    fill.style.transform = `scaleX(${io(r).toFixed(4)})`;
    bar.style.transform = `translate3d(${(io(r) * 100).toFixed(2)}%, 0, 0)`;
    // the two arcs, demand and supply, close into one circle as the stock is read
    const k = io(seg(s, .36, .14));
    if (E.arcs.length === 2) { E.arcs[0].style.transform = `translateY(${px((1 - k) * -7)}px)`; E.arcs[1].style.transform = `translateY(${px((1 - k) * 7)}px)`; }
    // 3. the manifest opens, the lines go out one after the other, each customer lands as its line arrives
    const l = out(seg(s, .5, .08));
    E.list.style.opacity = l.toFixed(3); E.list.style.pointerEvents = l < .5 ? 'none' : '';
    E.list.style.transform = l < 1 ? `translate3d(${px((1 - l) * 28)}px, 0, 0)` : '';
    E.ports[1] && (E.ports[1].style.opacity = s > .55 ? 1 : 0);
    let n = 0;
    E.fans.forEach((ln, i) => {
      const f = io(seg(s, .54 + i * .05, .08));
      if (ln) ln.style.strokeDashoffset = (1 - f).toFixed(4);
      const got = f > .96, row = E.rows[i];
      if (got !== E.got[i]) { E.got[i] = got; row.classList.toggle('got', got); }
      if (got && !row.classList.contains('no')) n++;
    });
    if (n !== E.n && E.count) {
      const up = n > E.n && E.n >= 0; E.n = n; E.count.textContent = n;
      E.count.classList.remove('tick'); if (up) { void E.count.offsetWidth; E.count.classList.add('tick'); }
    }
    const g = out(seg(s, .78, .1));
    E.foot.style.opacity = g.toFixed(3); E.foot.style.pointerEvents = g < .5 ? 'none' : '';
    E.foot.style.transform = g < 1 ? `translate3d(0, ${px((1 - g) * 18)}px, 0)` : '';
    // at rest on the last screen, the small containers ride from the ship through DemandMatch to the customers
    board.classList.toggle('flow', s > .93);
  }

  function clear() {
    if (!E) return;
    [E.node, E.list, E.foot, E.trunk, ...E.fans, ...E.ports, ...E.arcs, fill, bar, scan].forEach(n => n && n.removeAttribute('style'));
    E.rows.forEach(r => r.classList.remove('got'));
    if (E.count && board.classList.contains('play')) E.count.textContent = E.rows.filter(r => !r.classList.contains('no')).length;
  }
  function set() {
    const want = Q.matches;
    if (want === on) return;
    on = want;
    run.classList.toggle('off', !on);
    if (!on) { clear(); board.classList.remove('hr', 'flow'); E = null; board.spDraw?.(); return; }
    board.classList.add('hr'); ps = -1; E = null;
    board.spDraw?.(); kick();
  }
  board.addEventListener('sp:drawn', () => { if (!on) return; parts(); if (E) paint(ps < 0 ? 0 : ps); kick(); });
  // a keyboard visitor tabbing into the customers or the summary is taken to the screen where they stand
  board.addEventListener('focusin', () => { if (on && ps < .95) { go = true; ps = 1; v = 0; paint(1); } }); // a keyboard visitor tabbing into the customers finds them standing
  addEventListener('scroll', kick, { passive: true });
  addEventListener('resize', kick);
  Q.addEventListener('change', set);
  set();
})();
