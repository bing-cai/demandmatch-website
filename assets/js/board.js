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
    setTimeout(() => { write(n); flow.classList.remove('swap'); flow.classList.remove('run'); void flow.offsetWidth; flow.classList.add('run'); }, 180);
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
  // the first run, when the cascade scrolls into view
  if (!reduced) new IntersectionObserver(([e], io) => { if (e.isIntersecting) { flow.classList.add('run'); io.disconnect(); } }, { threshold: .35 }).observe(flow);
})();
