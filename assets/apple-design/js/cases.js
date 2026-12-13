/* THE USE CASES (#cases, Richard 2026-12-08, in place of the request rack). Tabs over a row of cards (build: S_UC_TABS,
   S_UC; style: cases.css).
   - Computers: the card in front is centred (--k on the track), its neighbours peek in; a click on a neighbour, a tab or
     an arrow brings it to the front. Phones: the cards are a sideways slider; the tab follows the card in view.
   - The live demo ("it goes really into the demo, animated, you get into the request"): on computers the real app plays in
     the card in front. Its page opens, a pointer glides to the request named on the card (data-act, data-nth), clicks, and
     the request opens. One app, moved into whichever card is in front; the others show their posters (tools/usecase-shots).
     It takes no clicks (inert): the cards are films to watch (Richard 2026-12-08: "only videos", no "Open in the product").
     Phones and reduced motion: the posters only.
   - It moves on by itself while the cards are in view: once a card's scene has played, the tab's bar fills (CSS animation)
     and the next card comes, round and round.
     TEST test/two-way (2026-12-11, Richard: "automatisch links und nach rechts weitergeht, die ganze Geschichte"): the run goes on
     with the mouse on the cards too, and a pick (tab, arrow, a neighbour) only moves it there and it goes on from that card.
     Held only while the keyboard is inside the cards, out of view or in a hidden tab; a swipe on a phone stops it for good. */
(() => {
  const sec = document.getElementById('cases'), track = sec?.querySelector('[data-uc-track]'), view = sec?.querySelector('.s-uc-view');
  if (!sec || !track || !view) return;
  const tabs = [...sec.querySelectorAll('.s-uc-t')], cards = [...track.querySelectorAll('.s-uc-card')], N = cards.length;
  const row = sec.querySelector('.s-uc-tabs');
  const phone = matchMedia('(max-width: 760px)'), still = matchMedia('(prefers-reduced-motion: reduce)'), wide = matchMedia('(min-width: 900px)');
  const wait = ms => new Promise(r => setTimeout(r, ms));
  let k = 0, manual = false, inView = false, over = false, quiet = 0;

  const hold = () => sec.classList.toggle('hold', !inView || over || document.hidden); // the classes sit on the section: the tabs are in its head
  const bar = () => { sec.classList.remove('auto'); void sec.offsetWidth; if (!manual && !still.matches) sec.classList.add('auto'); hold(); };
  const stop = () => { sec.classList.remove('auto'); }; // a pick: the run goes on from the picked card
  const quit = () => { manual = true; sec.classList.remove('auto'); }; // a swipe on a phone: the visitor reads, the run ends

  // ------------------------------------------------------------------ the live app
  let app = null, live = null, cur = null, loading = null, scene = 0;
  const canLive = () => wide.matches && !still.matches && !!window.DMLoadApp;
  const load = () => loading || (loading = window.DMLoadApp().then(() => {
    live = document.createElement('div'); live.className = 's-uc-live'; live.inert = true; live.setAttribute('aria-hidden', 'true');
    live.innerHTML = '<div class="win p-app"><div class="win-app"></div></div>';
    cur = document.createElement('i'); cur.className = 's-uc-cur'; cur.setAttribute('aria-hidden', 'true');
    cur.innerHTML = '<svg viewBox="0 0 24 24"><path d="M5 3l14 8-6.2 1.6L10 19z" fill="#141414" stroke="#fff" stroke-width="1.6" stroke-linejoin="round"/></svg>';
    app = window.BFApp.mount(live.querySelector('.win-app'), { deep: true });
  }).catch(() => { loading = null; }));
  const fit = () => { const shot = live?.parentElement; if (shot) live.style.setProperty('--s', (shot.clientWidth / 1280).toFixed(4)); };
  const point = (shot, x, y, ms) => { cur.style.transitionDuration = `${ms}ms`; cur.style.setProperty('--cx', `${x}px`); cur.style.setProperty('--cy', `${y}px`); };
  // one card's scene; a newer scene (another card) ends an older one where it stands
  async function play(card) {
    const my = ++scene, alive = () => my === scene && card.classList.contains('on');
    if (!canLive()) return bar();
    await load(); if (!app || !alive()) return;
    const shot = card.querySelector('.s-uc-shot');
    shot.append(live, cur); fit(); live.classList.remove('on'); cur.classList.remove('on', 'tap');
    // one scene, or (main page, 2026-12-11) several one after another: [page, button, which of them, how long], the steps
    // under the card's text marking the one that plays
    let scenes = [[card.dataset.page, card.dataset.act, +card.dataset.nth || 0, +card.dataset.wait || 1600]];
    try { if (card.dataset.scenes) scenes = JSON.parse(card.dataset.scenes); } catch (e) {}
    const steps = [...card.querySelectorAll('.s-uc-steps li')];
    for (let n = 0; n < scenes.length; n++) {
      const [page, act, nth, hold] = scenes[n];
      steps.forEach((x, j) => x.classList.toggle('on', j === n));
      if (n) { live.classList.add('swap'); await wait(260); if (!alive()) return; }
      app.open({ page }); live.querySelectorAll('.bfa-tour').forEach(t => t.remove());
      const w = shot.clientWidth, h = shot.clientHeight; point(shot, w * .72, h * .9, n ? 600 : 0);
      if (n) { live.classList.remove('swap'); await wait(500); } else { await wait(80); if (!alive()) return; live.classList.add('on'); await wait(700); }
      if (!alive()) return;
      const el = live.querySelectorAll(`.bfa-main ${act}`)[+nth || 0];
      if (el) {
        cur.classList.add('on');
        // the pointer's tip on the button; when the button sits beyond the window's edge (a "View" at the end of a table row),
        // on the request's own line instead
        const s = shot.getBoundingClientRect(); let r = el.getBoundingClientRect();
        if (r.right > s.right - 8 || r.bottom > s.bottom - 8) { const line = el.closest('tr, li, [class*="row"]')?.querySelector('td, b, strong, span'); if (line) r = line.getBoundingClientRect(); }
        point(shot, Math.max(12, Math.min(w - 30, r.left - s.left + Math.min(r.width * .5, 60))), Math.max(12, Math.min(h - 30, r.top - s.top + r.height * .55)), 1000);
        await wait(1150); if (!alive()) return;
        cur.classList.remove('tap'); void cur.offsetWidth; cur.classList.add('tap'); el.click();
        live.querySelectorAll('.bfa-tour').forEach(t => t.remove());
        await wait(500); cur.classList.remove('on');
      }
      await wait(+hold || 1600); if (!alive()) return;
    }
    bar();
  }

  // ------------------------------------------------------------------ moving between cards
  const slideTo = i => { // phones: the slider to card i
    const r = cards[i].getBoundingClientRect(), t = track.getBoundingClientRect(), pad = parseFloat(getComputedStyle(track).paddingLeft) || 0;
    quiet = performance.now() + 700; // the slider's own scroll events while it glides are not the visitor's
    track.scrollTo({ left: track.scrollLeft + r.left - t.left - pad, behavior: still.matches ? 'auto' : 'smooth' });
  };
  const tabInView = i => { // the tab row (a sideways row on phones): bring the tab in front into view, without moving the page
    const b = tabs[i], r = b.getBoundingClientRect(), w = row.getBoundingClientRect();
    if (r.left < w.left || r.right > w.right) row.scrollTo({ left: row.scrollLeft + r.left - w.left - 24, behavior: still.matches ? 'auto' : 'smooth' });
  };
  function show(i, { slide = true } = {}) {
    k = (i + N) % N;
    tabs.forEach((b, j) => { const on = j === k; b.setAttribute('aria-selected', String(on)); b.tabIndex = on ? 0 : -1; });
    cards.forEach((c, j) => { c.classList.toggle('on', j === k); c.setAttribute('aria-hidden', String(j !== k && !phone.matches)); });
    if (phone.matches) { if (slide) slideTo(k); } else track.style.setProperty('--k', k);
    tabInView(k);
    sec.classList.remove('auto');
    if (inView) play(cards[k]); else scene++;
  }

  // the bar of the tab in front is full: the next card
  sec.addEventListener('animationend', e => { if (e.animationName === 's-uc-fill' && sec.classList.contains('auto') && !manual) show(k + 1); });
  // picks by the visitor
  tabs.forEach((b, j) => b.addEventListener('click', () => { stop(); show(j); }));
  sec.querySelectorAll('[data-uc-step]').forEach(b => b.addEventListener('click', () => { stop(); show(k + +b.dataset.ucStep); }));
  cards.forEach((c, j) => c.addEventListener('click', e => { if (j !== k && !phone.matches ) { stop(); show(j); } }));
  row.addEventListener('keydown', e => { // the tab list: arrows move between the tabs (and pick), Home and End to the ends
    const d = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key], j = e.key === 'Home' ? 0 : e.key === 'End' ? N - 1 : d ? k + d : null;
    if (j == null) return; e.preventDefault(); stop(); show(j); tabs[k].focus();
  });
  // the keyboard inside the cards holds the bar (the mouse does not: the run goes on under it)
  view.addEventListener('focusin', e => { over = e.target.matches(':focus-visible'); hold(); });
  view.addEventListener('focusout', () => { over = false; hold(); });
  document.addEventListener('visibilitychange', hold);
  // the cards in view (the section itself is taller than a screen now): play the scene of the card in front
  new IntersectionObserver(([e]) => { const was = inView; inView = e.intersectionRatio >= .4; hold(); if (inView && !was) play(cards[k]); }, { threshold: [0, .4, .7] }).observe(view);
  // load the app a little before the cards arrive (computers)
  new IntersectionObserver(([e], io) => { if (e.isIntersecting && canLive()) { io.disconnect(); load(); } }, { rootMargin: '900px 0px' }).observe(sec);
  addEventListener('resize', fit);
  // computers: a sideways swipe on the trackpad (or shift + wheel) moves one card, and so does dragging with the mouse
  // (Richard 2026-12-08). One gesture, one card: the trackpad keeps sending events while it coasts, so the next card
  // only comes after a short quiet pause. Up and down still scrolls the page.
  let wx = 0, wLock = false, wQuiet = 0;
  view.addEventListener('wheel', e => {
    if (phone.matches) return;
    const dx = e.shiftKey && !e.deltaX ? e.deltaY : e.deltaX;
    if (Math.abs(dx) <= Math.abs(e.deltaY) && !e.shiftKey) return; // mostly up and down: the page's
    e.preventDefault(); // no browser "back" on a sideways swipe
    clearTimeout(wQuiet); wQuiet = setTimeout(() => { wLock = false; wx = 0; }, 220);
    if (wLock) return;
    wx += dx;
    if (Math.abs(wx) > 36) { wLock = true; stop(); show(k + Math.sign(wx)); wx = 0; }
  }, { passive: false });
  let dragX = null, dragged = false;
  view.addEventListener('pointerdown', e => { if (e.pointerType === 'mouse' && e.button === 0 && !phone.matches && !e.target.closest('button')) { dragX = e.clientX; dragged = false; } });
  addEventListener('pointermove', e => {
    if (dragX == null) return;
    const d = e.clientX - dragX;
    if (Math.abs(d) > 60) { stop(); show(k - Math.sign(d)); dragX = null; dragged = true; }
  });
  addEventListener('pointerup', () => { dragX = null; });
  view.addEventListener('click', e => { if (dragged) { e.stopPropagation(); e.preventDefault(); dragged = false; } }, true); // a drag is no click on a neighbour
  // phones: the tab follows the card the visitor swiped to; a swipe of their own stops the run
  track.addEventListener('touchstart', quit, { passive: true });
  let sq = 0;
  track.addEventListener('scroll', () => { if (!phone.matches || sq) return; sq = requestAnimationFrame(() => { sq = 0;
    if (performance.now() < quiet) return;
    const t = track.getBoundingClientRect().left; let best = 0, d = Infinity;
    cards.forEach((c, j) => { const x = Math.abs(c.getBoundingClientRect().left - t); if (x < d) { d = x; best = j; } });
    if (best !== k) show(best, { slide: false }); }); }, { passive: true });
  phone.addEventListener?.('change', () => show(k, { slide: phone.matches }));
  still.addEventListener?.('change', () => show(k));
  show(0, { slide: false });
})();
