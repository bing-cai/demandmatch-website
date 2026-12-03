/* #board: the cascade. Board target (once a year) -> matching engine (every night) -> each person's list (07:00) -> done
   today, and the green line that carries the day's result back up to the target's progress bar. The switch picks the
   target; the goal, the four actions and the day's total are rewritten from T.bd_cases (sample data). */
(() => {
  const flow = document.querySelector('[data-board]'); if (!flow || !window.UI) return;
  const cases = window.UI.t('bd_cases'); if (!Array.isArray(cases)) return;
  const q = s => flow.querySelector(s), btns = [...flow.querySelectorAll('[data-target]')], people = [...flow.querySelectorAll('.bd-people li')];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let on = 0;
  // each list's label as two lines, the same for all four: the time, then the role ("07:00 · Innendienst")
  people.forEach(li => {
    const k = li.querySelector(':scope > .bd-k'), m = k && k.textContent.split(' · ');
    if (m && m.length === 2) { k.textContent = ''; m.forEach((x, i) => { const s = document.createElement('span'); s.className = i ? 'bd-role' : 'bd-time'; s.textContent = x; k.append(s); }); }
  });
  // the return line runs from the middle of "done today" up to the progress bar
  const place = () => {
    const f = flow.getBoundingClientRect(), a = q('.bd-prog').getBoundingClientRect(), b = q('.bd-done').getBoundingClientRect();
    const ret = q('.bd-ret'); ret.style.top = `${a.top + a.height / 2 - f.top}px`; ret.style.bottom = `${f.bottom - (b.top + b.height / 2)}px`;
  };
  function write(n) {
    const c = cases[n];
    q('.bd-goal').textContent = c.goal; q('.bd-prog i').style.width = `${c.pct}%`;
    const [now, end] = flow.querySelectorAll('.bd-progl span'); now.textContent = c.now; end.textContent = c.end;
    people.forEach((li, i) => { li.querySelector(':scope > span:not(.bd-note)').textContent = c.acts[i][0]; li.querySelector(':scope > em').textContent = c.acts[i][1]; });
    q('.bd-total').textContent = c.done; q('.bd-done-s').textContent = c.done_s;
    place();
  }
  function set(n, focus) {
    on = n; btns.forEach((b, i) => { b.setAttribute('aria-checked', String(i === n)); b.tabIndex = i === n ? 0 : -1; });
    if (focus) btns[n].focus();
    if (reduced) return write(n);
    // the cascade runs again: the cards and the total step out, the new ones arrive from the top down, the line redraws
    flow.classList.add('swap');
    setTimeout(() => { window.DMBoardPlay?.stop(); write(n); flow.classList.remove('swap'); if (window.DMBoardPlay) { window.DMBoardPlay(); return; } flow.classList.remove('run'); void flow.offsetWidth; flow.classList.add('run'); }, 180);
  }
  /* computers (Richard 2026-12-03: "animate this"): the day runs through the cascade every time its screen arrives and
     after each switch. The line comes down from the target, the engine reads (a Bordeaux line passes over it), the rail
     branches out to the four lists, each list lands and counts its result up, the dashed lines drop to "done today",
     its total counts up, and the green line carries it back up to the target, where the progress bar takes it in. The
     timing is in hf-story.css (.bd-flow.play); the numbers count here, in the page's own number format. */
  function play() {
    const sec = flow.closest('section');
    let timers = [], frames = [];
    q('.bd-eng').insertAdjacentHTML('beforeend', '<i class="bd-read" aria-hidden="true"></i>');
    const count = (el, at, dur) => {
      const txt = el.textContent, m = txt.match(/\d[\d.,]*\d|\d/); if (!m) return;
      const raw = m[0], de = (document.documentElement.lang || 'de').startsWith('de');
      const dec = de ? ',' : '.', grp = de ? '.' : ',';
      const parts = raw.split(dec), places = parts.length > 1 && parts[1].length <= 2 ? parts[1].length : 0;
      const val = parseFloat((places ? raw : raw.split(dec).join('')).split(grp).join('').replace(dec, '.'));
      if (!isFinite(val) || val === 0) return;
      const fmt = v => { const f = v.toFixed(places).split('.'); f[0] = f[0].replace(/\B(?=(\d{3})+(?!\d))/g, grp); return f.join(dec); };
      const pre = txt.slice(0, m.index), post = txt.slice(m.index + raw.length);
      el.textContent = pre + fmt(0) + post;
      timers.push(setTimeout(() => {
        const t0 = performance.now();
        const step = now => { const k = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - k, 3);
          el.textContent = pre + fmt(val * e) + post; if (k < 1) frames.push(requestAnimationFrame(step)); else el.textContent = txt; };
        frames.push(requestAnimationFrame(step));
      }, at));
      return txt;
    };
    const orig = new Map();
    // stop: any count still running is cut off and its number set back, so a switch writes over clean text
    const stop = () => { timers.forEach(clearTimeout); frames.forEach(cancelAnimationFrame); timers = []; frames = []; orig.forEach((t, el) => { el.textContent = t; }); orig.clear(); };
    const run = () => {
      stop();
      flow.classList.remove('play', 'run'); void flow.offsetWidth; flow.classList.add('play');
      people.forEach((li, i) => { const em = li.querySelector(':scope > em'); orig.set(em, em.textContent); count(em, 1900 + i * 160, 700); });
      const tot = q('.bd-total'); orig.set(tot, tot.textContent); count(tot, 2950, 900);
    };
    window.DMBoardPlay = run; run.stop = stop;
    // each arrival of the screen (home-feed.js marks it .here) plays the day again; leaving lets it stand
    let was = sec.classList.contains('here');
    if (was) run();
    new MutationObserver(() => { const now = sec.classList.contains('here'); if (now && !was) run(); was = now; }).observe(sec, { attributes: true, attributeFilter: ['class'] });
  }
  btns.forEach((b, i) => b.addEventListener('click', () => set(i)));
  q('.bd-seg').addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!step) return;
    e.preventDefault(); set((on + step + 3) % 3, true);
  });
  // the notes: a tap pins one open (and closes the others); Escape or a tap elsewhere closes it. Hover and focus show
  // it without script (board.css)
  const notes = [...flow.querySelectorAll('.bd-note button')];
  const pin = b => notes.forEach(n => n.setAttribute('aria-expanded', String(n === b && n.getAttribute('aria-expanded') !== 'true')));
  notes.forEach(b => b.addEventListener('click', e => { e.stopPropagation(); pin(b); }));
  document.addEventListener('click', () => pin(null));
  flow.addEventListener('keydown', e => { if (e.key === 'Escape') pin(null); });
  place(); addEventListener('resize', place); new ResizeObserver(place).observe(flow);
  document.fonts?.ready.then(place);
  // the first run, when the cascade scrolls into view (phones, tablets)
  const DESK = matchMedia('(min-width: 1100px) and (min-height: 620px)');
  if (!reduced && !DESK.matches) new IntersectionObserver(([e], io) => { if (e.isIntersecting) { flow.classList.add('run'); io.disconnect(); } }, { threshold: .35 }).observe(flow);
  if (!reduced && DESK.matches) play();
})();
