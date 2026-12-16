/* Design 1 motion (2026-12-16). Three moments, no library:
   1. the intro: the painted word "match" starts so large the screen is inside one letter, then shrinks into place while the field
      turns from cobalt to green and the rest of the hero arrives;
   2. the use cases: the section pins and the posters travel sideways with the scroll; each poster swings a little with the speed,
      like a card on a nail, and settles when the scroll stops;
   3. small scroll-tied touches: the DM letters drift, the ship opens, demand and stock slide together.
   With reduced motion everything is shown in its end state and the posters are a plain sideways scroller. */
(() => {
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const top = $('.top');

  // ---- 1 · intro
  const hero = $('.hero'), word = $('.word', hero);
  const done = () => { hero.removeAttribute('data-intro'); word.style.visibility = ''; };
  const intro = async () => {
    if (reduce || !word.animate) return done();
    try { await Promise.race([document.fonts.load('900 100px "Archivo"', 'MATCH'), new Promise(r => setTimeout(r, 1200))]); } catch {}
    // aim the start at the middle of the "A" so the first frame is all paint
    const r = word.getBoundingClientRect();
    const scale = Math.max(innerWidth, innerHeight) / (r.height * 0.16);
    const ox = r.width * 0.29, oy = r.height * 0.58;
    word.style.transformOrigin = `${ox}px ${oy}px`;
    const dx = innerWidth / 2 - (r.left + ox), dy = innerHeight / 2 - (r.top + oy);
    word.style.visibility = 'visible';
    hero.dataset.intro = 'running';
    const ease = 'cubic-bezier(0.87, 0, 0.13, 1)';
    const T = 2000, HOLD = 300;
    const a = word.animate([{ transform: `translate(${dx}px, ${dy}px) scale(${scale})` }, { transform: 'none' }], { duration: T, delay: HOLD, easing: ease, fill: 'backwards' });
    hero.animate([{ backgroundColor: getComputedStyle(document.documentElement).getPropertyValue('--cobalt') }, { backgroundColor: getComputedStyle(hero).backgroundColor }], { duration: T, delay: HOLD, easing: ease, fill: 'backwards' });
    $('.field', hero).animate([{ borderColor: 'transparent' }, { borderColor: 'transparent', offset: .5 }, { borderColor: '#0d0d0d' }], { duration: T, delay: HOLD, easing: 'ease', fill: 'backwards' });
    const fades = [top, ...$$('[data-intro-fade]', hero)];
    fades.forEach((el, i) => el.animate([{ opacity: 0, transform: 'translateY(18px)' }, { opacity: 1, transform: 'none' }],
      { duration: 900, delay: HOLD + T * 0.62 + i * 70, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', fill: 'both' }));
    await a.finished.catch(() => {});
    done(); // the hiding rule goes; the fades hold their own end state until they finish, then let go
    fades.forEach(el => el.getAnimations().forEach(x => x.finished.then(() => x.cancel()).catch(() => {})));
  };
  if (hero && word) intro(); else top.style.opacity = '';

  // header colour over dark sections
  const dark = $$('section, footer');
  const DARK = ['intro', 'product', 'board', 'easy', 'team', 'faq'];
  const paintTop = () => {
    const y = 34; let on = false;
    let bg = '';
    for (const s of dark) { const r = s.getBoundingClientRect(); if (r.top <= y && r.bottom > y) { on = DARK.includes(s.className.split(' ')[0]); bg = getComputedStyle(s).backgroundColor; break; } }
    // past the hero the header takes the colour of the block under it, so headings never run under the logo
    top.style.backgroundColor = scrollY > 40 ? bg : '';
    top.classList.toggle('on-dark', on);
  };

  // ---- 2 · use cases
  const cases = $('.cases'), pin = $('.cases-pin', cases), view = $('.cases-view', cases), track = $('.cases-track', cases);
  const posters = $$('.swing', track);
  const AMT = [1.3, .45, 1, .3, .8], PICK = [.35, .1, .22, .06, .15], DAMP = [.07, .045, .06, .04, .05];
  let travel = 0, lastX = 0, lastT = performance.now();
  const swing = posters.map((el, i) => ({ el, amt: AMT[i % 5], pick: PICK[i % 5], damp: DAMP[i % 5], felt: 0, v: 0, a: 0 }));
  const sizeCases = () => {
    if (reduce) { cases.classList.add('static'); cases.style.height = ''; return; }
    travel = Math.max(0, track.scrollWidth - view.clientWidth);
    cases.style.height = `${pin.offsetHeight + travel + 240}px`;
  };
  const moveCases = () => {
    if (reduce) return 0;
    const r = cases.getBoundingClientRect();
    const p = Math.min(1, Math.max(0, (-r.top - 120) / Math.max(1, travel)));
    const x = -p * travel;
    track.style.transform = `translate3d(${x}px,0,0)`;
    return x;
  };
  // the swing: speed of the track pushes each poster; a spring brings it back
  // the frame loop only works while the run is near the screen
  let casesOn = false;
  new IntersectionObserver(([e]) => { casesOn = e.isIntersecting; if (casesOn) { lastT = performance.now(); requestAnimationFrame(tick); } }, { rootMargin: '200px 0px' }).observe(cases);
  addEventListener('scroll', paintTop, { passive: true });
  const tick = now => {
    if (!casesOn) return;
    const x = moveCases();
    const dt = Math.min(50, now - lastT) / 1000; lastT = now;
    if (dt > 0 && !reduce) {
      const speed = Math.max(-7, Math.min(7, (x - lastX) / dt * 0.006));
      lastX = x;
      for (const s of swing) {
        s.felt += (speed - s.felt) * Math.min(1, s.pick);
        const target = s.felt * s.amt;
        s.v += (target - s.a) * 0.08; s.v *= 1 - s.damp * 2; s.a += s.v;
        if (Math.abs(s.a) < 0.005 && Math.abs(s.v) < 0.005) s.a = 0;
        s.el.style.setProperty('--sw', `${s.a.toFixed(3)}deg`);
      }
    }
    requestAnimationFrame(tick);
  };
  sizeCases();
  addEventListener('resize', sizeCases);
  addEventListener('load', sizeCases);
  paintTop();

  // the "Scroll" cursor over the run, for mouse users
  const cur = $('.cursor');
  if (cur && matchMedia('(hover: hover) and (pointer: fine)').matches && !reduce) {
    document.body.append(cur);
    let tx = 0, ty = 0, cx = 0, cy = 0;
    view.addEventListener('pointermove', e => { tx = e.clientX; ty = e.clientY; cur.classList.add('on'); });
    view.addEventListener('pointerleave', () => cur.classList.remove('on'));
    $$('a', track).forEach(a => { a.addEventListener('pointerenter', () => cur.classList.remove('on')); a.addEventListener('pointerleave', () => cur.classList.add('on')); });
    const follow = () => { cx += (tx - cx) * .22; cy += (ty - cy) * .22; cur.style.left = `${cx}px`; cur.style.top = `${cy}px`; requestAnimationFrame(follow); };
    follow();
  } else cur?.remove();
  // keyboard: a focused poster is brought into view by moving the page
  $$('a', track).forEach((a, i) => a.addEventListener('focus', () => {
    if (reduce) return;
    const start = cases.offsetTop + 120;
    const p = posters.length > 1 ? i / (posters.length - 1) : 0;
    scrollTo({ top: start + p * travel, behavior: 'instant' });
  }));

  // ---- 3 · small touches
  const venn = $('.venn'), pic = $('.alone-pic');
  // demand and stock start apart and slide into each other; the lens in between is the match
  const setVenn = m => {
    if (!venn) return;
    const gap = (1 - m) * 26;
    venn.querySelectorAll('.vd').forEach(c => c.setAttribute('cx', 52 - gap));
    venn.querySelectorAll('.vs').forEach(c => c.setAttribute('cx', 98 + gap));
    venn.querySelectorAll('.vd-t, .vd-s').forEach(t => t.setAttribute('x', 24 - gap)); venn.querySelectorAll('.vs-t, .vs-s').forEach(t => t.setAttribute('x', 126 + gap));
    venn.style.setProperty('--m', m.toFixed(3));
  };
  const board = $('.board');
  if (reduce) { setVenn(1); pic?.classList.add('static'); board?.classList.add('in'); }
  else {
    // watch the section, not the picture: a fully clipped picture never counts as visible
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { pic.classList.add('in'); io.disconnect(); } }), { threshold: .3 });
    if (pic) io.observe(pic.parentElement);
    const io2 = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io2.unobserve(e.target); } }), { threshold: .2 });
    if (board) io2.observe(board);
    const scrollBits = () => {
      if (venn) { const r = venn.getBoundingClientRect(); const m = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight * .6) - .1)); setVenn(1 - Math.pow(1 - m, 3)); }
    };
    addEventListener('scroll', scrollBits, { passive: true }); scrollBits();
  }

  // ---- the look switcher (We customize two things)
  const mock = $('.mock');
  $$('.themes button').forEach(b => b.addEventListener('click', () => {
    $$('.themes button').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    if (mock) mock.dataset.look = b.dataset.th;
  }));

  // ---- the form: opens the visitor's email app with the three fields, as on the main page
  const form = $('.book'), msg = $('.book-msg');
  form?.addEventListener('submit', e => {
    e.preventDefault();
    const f = new FormData(form); let bad = null;
    for (const inp of $$('input', form)) {
      const ok = inp.value.trim() && (inp.type !== 'email' || /.+@.+\..+/.test(inp.value));
      inp.setAttribute('aria-invalid', String(!ok)); if (!ok && !bad) bad = inp;
    }
    if (bad) { msg.textContent = 'Please fill in name, company and a work email.'; bad.focus(); return; }
    const body = `Name: ${f.get('name')}\nCompany: ${f.get('company')}\nEmail: ${f.get('email')}`;
    location.href = `mailto:hello@demandmatch.io?subject=${encodeURIComponent('DemandMatch: fit check for sales')}&body=${encodeURIComponent(body)}`;
    msg.textContent = 'Your email app has opened with everything filled in. Just press send.';
  });
})();
