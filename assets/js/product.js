/* The real app (assets/app) with sample data, in a window in the page. It is mounted at once (so it shows), but takes
   no clicks until the first one on "Click to try it". The corner button makes the window fullscreen.
   Product page (vertrieb/produkt/): the first click starts the app's own tour.
   Sales page, second round (Richard 2026-12-02: "make a big window where you just click through the demo, one by one,
   and explain the product further. 5 or 6 steps, like it was before with the AI: if you have any question, ask the AI.
   In all the points, just click through the menu. Make it short"): ONE tour of six steps, each a point of the app's own
   menu (today, inbox, offer, stock to buyers, customers, ask the AI). Third round (same day: "not those things on top,
   the product bigger, so you see it is a program on the computer, and that it runs through by itself; and that offers
   come in from WhatsApp, another system or the phone"): no tabs; the app sits in a desktop program window (title bar,
   clock) and the tour plays by itself once it is in view, step after step, with six progress segments in the strip under
   the window (Back / pause / Next). While it plays, new requests drop in as notifications (WhatsApp, phone, email, SAP,
   Teams) and are taken over into DemandMatch. A ring marks what each step talks about. Any click in the app or on the
   controls hands the tour to the visitor. Phones: one film of the six steps instead. */
(() => {
  const win = document.querySelector('[data-inline-app]'); if (!win || !(window.BFApp || window.DMLoadApp)) return;
  const root = win.querySelector('.win-app');
  // the app (about 430 KB): on the sales page it is fetched only when the demo window comes near on a computer, or when a
  // path is started; phones show films and never fetch it (audit). Calls before it is there do nothing (the proxy below)
  let real = null;
  const mount = () => real || (window.BFApp ? (real = window.BFApp.mount(root, { lite: win.hasAttribute('data-lite'), deep: true })) : null); // data-lite: the calm demo
  const ready = () => window.BFApp ? Promise.resolve(mount()) : window.DMLoadApp().then(mount);
  const app = new Proxy({}, { get: (_, k) => (...a) => mount()?.[k]?.(...a) });
  if (window.BFApp) mount();
  else if (!(win.hasAttribute('data-autotour') && matchMedia('(max-width: 720px)').matches)) { const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); ready(); } }, { rootMargin: '120% 0px' }); io.observe(win); }
  const full = win.querySelector('.win-full');
  const grows = win.hasAttribute('data-autotour'); // the sales page: the window grows over the page instead of browser fullscreen
  if (!grows) {
    full.addEventListener('click', async () => { try { document.fullscreenElement ? await document.exitFullscreen() : await win.requestFullscreen(); } catch (err) {} });
    document.addEventListener('fullscreenchange', () => { full.innerHTML = `<i class="ph-light ph-corners-${document.fullscreenElement ? 'in' : 'out'}" aria-hidden="true"></i>`; });
  }

  // ------------------------------------------------------------------ the window grows to the screen (sales page)
  // Richard 2026-12-03: "click to play, and it grows by itself like the hero; Escape takes you out again". The window moves
  // into a fixed layer over the page (no transformed ancestor can trap it), grows from where it sat to the screen, and on
  // Escape, the corner button or a click beside it shrinks back into its place. Reduced motion: no growing, just there.
  let big = false, busy = false;
  const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const slot = document.createElement('div'); slot.className = 'win-slot';
  const host = document.createElement('section'); host.className = 'p-play s-play win-host'; host.setAttribute('role', 'dialog'); host.setAttribute('aria-modal', 'true'); host.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'DemandMatch app, full screen' : 'DemandMatch-App, Vollbild');
  host.innerHTML = '<div class="pt s-try"></div>';
  const EASE = 'cubic-bezier(.16, 1, .3, 1)';
  const box = r => ({ left: `${r.left}px`, top: `${r.top}px`, width: `${r.width}px`, height: `${r.height}px` });
  // while big, one bar centred on top (Richard 2026-12-03: "bigger and in the middle"): "Press Esc to go back to the page" and,
  // while the tour runs, "Click × to try it yourself" (ends the tour, the app stays open for the visitor's own clicks)
  const EN = () => document.documentElement.lang !== 'de';
  const bar = document.createElement('div'); bar.className = 'win-bar';
  const solo = document.createElement('button'); solo.type = 'button'; solo.className = 'win-solo';
  solo.innerHTML = `<kbd aria-hidden="true">×</kbd><span>${EN() ? 'Click × to try it yourself' : '× klicken: selbst ausprobieren'}</span>`;
  solo.addEventListener('click', () => { root.querySelector('.bfa-tour [data-act="tourend"]')?.click(); full.focus({ preventScroll: true }); });
  new MutationObserver(() => host.classList.toggle('touring', !!root.querySelector(':scope > .bfa-tour'))).observe(root, { childList: true });
  const icon = () => { full.innerHTML = big ? `<kbd aria-hidden="true">Esc</kbd><span>${EN() ? 'Press Esc to go back to the page' : 'Esc drücken: zurück zur Seite'}</span>` : '<i class="ph-light ph-corners-out" aria-hidden="true"></i>'; full.setAttribute('aria-label', big ? (EN() ? 'Back to the page (Esc)' : 'Zurück zur Seite (Esc)') : (EN() ? 'Full screen' : 'Vollbild')); };
  async function grow() {
    if (big || busy) return; busy = true; big = true;
    const r = win.getBoundingClientRect();
    slot.style.height = `${r.height}px`; win.before(slot); host.firstChild.append(win); bar.append(full, solo); host.append(bar); document.body.append(host);
    document.documentElement.classList.add('win-big'); icon();
    if (!calm()) {
      const to = win.getBoundingClientRect();
      host.animate([{ backgroundColor: 'rgb(14 18 24 / 0)' }, {}], { duration: 420, easing: 'ease-out' });
      await win.animate([box(r), box(to)], { duration: 620, easing: EASE }).finished.catch(() => {});
    }
    dispatchEvent(new Event('resize')); busy = false; full.focus({ preventScroll: true });
  }
  async function shrink() {
    if (!big || busy) return; busy = true;
    const from = win.getBoundingClientRect(), to = slot.getBoundingClientRect();
    if (!calm()) {
      host.animate([{}, { backgroundColor: 'rgb(14 18 24 / 0)' }], { duration: 420, easing: 'ease-in', fill: 'forwards' });
      await win.animate([box(from), box(to)], { duration: 480, easing: EASE, fill: 'forwards' }).finished.catch(() => {});
    }
    slot.replaceWith(win); win.append(full); host.remove(); host.getAnimations().forEach(a => a.cancel()); win.getAnimations().forEach(a => a.cancel());
    document.documentElement.classList.remove('win-big'); big = false; icon(); dispatchEvent(new Event('resize')); busy = false;
  }
  if (grows) {
    icon();
    full.addEventListener('click', () => (big ? shrink() : win.classList.contains('live') ? grow() : win.querySelector('.win-try').click()));
    host.addEventListener('click', e => { if (e.target === host || e.target === host.firstChild) shrink(); });
    host.addEventListener('keydown', e => { // keep the keyboard inside the big window
      if (e.key !== 'Tab') return; const f = [...host.querySelectorAll('button, input, select, [contenteditable="true"], a[href]')].filter(x => !x.disabled && x.offsetParent); if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); } });
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && big) shrink(); }, true);
  }

  const demo = win.closest('[data-demo]');
  if (demo) root.inert = true; // keyboard cannot wander into the app behind its start overlay
  if (!demo) {
    // the first click on "Click to try it": on the sales page the window grows to the screen first, then the tour starts
    // (2026-12-03; until then the tour started by itself when the window came into view)
    const go = async () => { if (win.classList.contains('live')) return; win.classList.add('live'); const g = grows ? grow() : null; await ready(); await g; setTimeout(() => app.startTour(), grows ? 120 : 250); };
    win.querySelector('.win-try').addEventListener('click', go);
    // the use cases (cases.js, 2026-12-08): "Open in the product" grows the window to the screen and opens the app on that
    // page, without the tour; the visitor clicks around from there, Esc goes back to the page
    window.DMOpenAt = async (page, sel, nth = 0) => { win.classList.add('live'); const g = grows ? grow() : null; await ready(); await g; app.open({ page });
      // the same request the card showed: open it here too
      if (sel) setTimeout(() => root.querySelectorAll(`.bfa-main ${sel}`)[nth]?.click(), 260); };
    // phones (Richard 2026-12-03: "a computer view, in TikTok format, quick, always saying what is happening; scroll down and
    // there is a new page each time"): a feed of short 9:16 clips of the real program on a computer, one per screen, between
    // the header and the button bar. The clip in view plays, the others wait; only the one in view and the next are loaded.
    const feed = win.parentElement.querySelector('[data-feed]');
    if (feed && matchMedia('(max-width: 720px)').matches) mountFeed(feed);
    return;
  }

  // ------------------------------------------------------------------ words (German first, one language per page)
  const de = () => document.documentElement.lang === 'de';
  const X = (d, e) => (de() ? d : e);
  const UI = {
    tabs: ['Sechs Schritte durch DemandMatch', 'Six steps through DemandMatch'],
    k: ['Schritt {n} von {m}', 'Step {n} of {m}'],
    next: ['Weiter', 'Next'], back: ['Zurück', 'Back'], start: ['Führung starten', 'Start the tour'], again: ['Von vorn', 'Start over'],
    introT: ['Sechs Schritte, zwei Minuten', 'Six steps, two minutes'],
    introP: ['Das echte Produkt mit Beispieldaten. Die Führung läuft von selbst durch das Menü; Sie können jederzeit selbst klicken.', 'The real product with sample data. The tour runs through the menu by itself; you can click around yourself at any time.'],
    seg: ['Schritt {n}: {x}', 'Step {n}: {x}'], pauseT: ['Führung anhalten', 'Pause the tour'], playT: ['Führung abspielen', 'Play the tour'],
    took: ['in DemandMatch übernommen', 'taken into DemandMatch'], now: ['gerade eben', 'just now'],
    endT: ['Jetzt sind Sie dran', 'Now it is your turn'],
    endP: ['Klicken Sie sich frei durch das Produkt. Oder zeigen Sie es Ihrem Team im Fit-Check.', 'Click through the product on your own. Or show it to your team in a fit check.'],
    note: ['Beispieldaten. Direkt im Browser, ohne Anmeldung.', 'Sample data. Right in the browser, no sign-up.'],
    phoneNote: ['Am Computer: das echte Produkt zum Klicken.', 'On a computer: the real product to click through.'],
    play: ['Film abspielen: sechs Schritte durch DemandMatch', 'Play the film: six steps through DemandMatch'], pause: ['Film anhalten', 'Pause the film'],
  };
  const ui = (k, v = {}) => X(...UI[k]).replace(/\{(\w)\}/g, (m, x) => v[x] ?? m);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);

  // ------------------------------------------------------------------ driving the app with its own actions
  // act: one of the app's data-act actions, dispatched like a click on a button inside the app (app.js, ae.js)
  function act(n, id, v) { const b = document.createElement('button'); b.dataset.act = n; if (id != null) b.dataset.id = id; if (v != null) b.dataset.v = v; b.hidden = true; root.append(b); b.click(); b.remove(); }
  // clickIn: in the first box matching sel that contains text, click the element btn
  function clickIn(sel, text, btn) { const box = [...root.querySelectorAll(sel)].find(x => !text || x.textContent.includes(text)); box?.querySelector(btn)?.click(); }

  // ------------------------------------------------------------------ the six steps: one per point of the app's menu
  // go: what the app shows; spot: the part the ring goes around (first selector found wins); m: the tab's word;
  // t, p: the strip's title and its one or two sentences
  const STEPS = [
    { c: 'navy', go: () => app.open({ page: 'today' }), spot: ['[data-tour="tlist"]'],
      m: ['Ihr Tag', 'Your day'], t: ['Ihr Tag, nach Priorität', 'Your day, ranked'],
      p: ['Morgens steht hier, was heute zählt: neue Angebote, fälliges Nachfassen, offene Fragen. Jede Aufgabe mit ihrem Grund.', 'In the morning this shows what counts today: new offers, due follow-ups, open questions. Every task with its reason.'] },
    { c: 'racing', go: () => app.open({ page: 'inbox' }), spot: ['.bfa-tablewrap'],
      m: ['Posteingang', 'Inbox'], t: ['Jede Anfrage in einem Posteingang', 'Every request in one inbox'],
      p: ['E-Mail, WhatsApp, Telefon und CRM. DemandMatch liest jede Nachricht und erkennt Ware, Menge, Termin und Absicht.', 'Email, WhatsApp, phone and CRM. DemandMatch reads every message and picks out grade, quantity, date and intent.'] },
    { c: 'bordeaux', go: () => { app.open({ page: 'pq-create' }); clickIn('.ae-pqt tbody tr', 'Sauerland', '[data-act="offer"]'); }, spot: ['.bfa-pane .bfa-pbody', '.bfa-pane'],
      m: ['Angebot', 'Offer'], t: ['Das Angebot ist vorbereitet', 'The offer is prepared'],
      p: ['Ware aus Lager und Zulauf, Preis aus Ihrer Staffel, Marge geprüft. Offene Punkte stehen oben. Nichts geht ohne Ihre Freigabe raus.', 'Stock and inbound matched, priced from your scale, margin checked. Open points on top. Nothing goes out without your approval.'] },
    { c: 'navy', go: () => app.open({ page: 'push', push: 'hdpe' }), spot: ['.ae-pgrp', '.ae-prows'],
      m: ['Ware → Kunde', 'Stock → buyer'], t: ['Freie Ware findet Käufer', 'Free stock finds its buyers'],
      p: ['Überbestand oder Zulauf ohne Käufer: DemandMatch nennt die Kunden, die genau das kaufen, jeweils mit Grund, und entwirft jedem eine Nachricht.', 'Surplus or inbound without a buyer: DemandMatch names the customers who buy exactly that, each with a reason, and drafts a message for each.'] },
    { c: 'racing', go: () => app.open({ page: 'customers' }), spot: ['.bfa-tablewrap', '.ae-ctable'],
      m: ['Kunden', 'Customers'], t: ['Jeder Kunde auf einen Blick', 'Every customer at a glance'],
      p: ['Was er kauft, wann er wieder bestellt, was offen ist. Aus SAP und CRM zusammengeführt, ohne Pflege von Hand.', 'What they buy, when they reorder, what is open. Brought together from SAP and the CRM, no manual upkeep.'] },
    { c: 'bordeaux', go: () => { app.open({ page: 'gpt' }); clickIn('.ae-gstart, .ae-gsugg', '', '[data-act="ae-chip"]:nth-child(3)'); }, spot: ['.ae-gpt .ae-gmain', '.ae-gpt'],
      m: ['Frag die KI', 'Ask the AI'], t: ['Fragen Sie die KI', 'Ask the AI'],
      p: ['Bestand, Preise, Datenblätter, Kunden: einfach fragen. Nach einem Anruf erzählen Sie, was war. Die KI trägt es ins CRM ein, Sie bestätigen.', 'Stock, prices, data sheets, customers: just ask. After a call, say what happened. The AI updates the CRM, you confirm.'] },
  ];
  const N = STEPS.length, CV = c => `var(--${c})`, two = i => String(i + 1).padStart(2, '0');

  // ------------------------------------------------------------------ markup: the program window's clock, the strip under it
  const guide = demo.querySelector('[data-demo-guide]'), phoneEl = demo.querySelector('[data-demo-phone]');
  const noteEl = demo.querySelector('[data-demo-note]'); if (noteEl) noteEl.textContent = ui('note');
  const clock = demo.querySelector('[data-demo-clock]');
  const tick = () => { if (clock) clock.textContent = new Date().toLocaleString(de() ? 'de-DE' : 'en-GB', { weekday: 'short', hour: '2-digit', minute: '2-digit' }); };
  tick(); setInterval(tick, 30000);
  // the step's words are a small pop-up inside the program, beside the part it talks about (Richard 2026-12-02, fourth
  // round: "no strip under the demo, just a pop-up: click this, click this, as it was before"; place() moves it)
  win.append(guide); guide.classList.add('pt-pop');
  guide.innerHTML = `<div class="pt-say" aria-live="polite"><p class="pt-k"><span class="pt-n" aria-hidden="true"></span><span class="pt-kt"></span></p><h3 class="pt-t"></h3><p class="pt-p"></p></div>
    <div class="pt-act"><div class="pt-segs" role="group" aria-label="${esc(ui('tabs'))}">${STEPS.map((x, i) => `<button type="button" class="pt-seg" data-i="${i}" style="--c:${CV(x.c)}" aria-label="${esc(ui('seg', { n: i + 1, x: X(...x.m) }))}" title="${esc(X(...x.m))}"><b></b></button>`).join('')}</div>
      <button class="pt-back" type="button"><i class="ph-light ph-arrow-left" aria-hidden="true"></i><span class="sr">${esc(ui('back'))}</span></button><button class="pt-auto" type="button" aria-pressed="false"></button><button class="pt-next" type="button"><span></span><i class="ph-light ph-arrow-right" aria-hidden="true"></i></button></div>`;
  const g$ = s => guide.querySelector(s), nextB = g$('.pt-next'), backB = g$('.pt-back'), autoB = g$('.pt-auto'), segs = [...guide.querySelectorAll('.pt-seg')];
  const toasts = document.createElement('div'); toasts.className = 'pt-toasts'; toasts.setAttribute('aria-hidden', 'true'); win.append(toasts);
  // the fit check link at the end is in the page's markup (fitcheck.js wires [data-mail] links before this runs)
  const mailB = demo.querySelector('.pt-mail') || document.createElement('a'); g$('.pt-act').prepend(mailB);
  const spot = document.createElement('div'); spot.className = 'pd-spot'; spot.setAttribute('aria-hidden', 'true'); spot.innerHTML = '<b></b>'; win.append(spot);
  // fullscreen takes the tabs and the strip along (the frame around window and strip goes fullscreen, not the window)
  const frame = demo.querySelector('.pt-frame') || win;
  full.replaceWith(full.cloneNode(true)); const fullB = win.querySelector('.win-full');
  fullB.addEventListener('click', async () => { try { document.fullscreenElement ? await document.exitFullscreen() : await frame.requestFullscreen(); } catch (err) {} });
  document.addEventListener('fullscreenchange', () => { fullB.innerHTML = `<i class="ph-light ph-corners-${document.fullscreenElement ? 'in' : 'out'}" aria-hidden="true"></i>`; requestAnimationFrame(place); });

  // ------------------------------------------------------------------ state: -1 before the start, 0..N-1 a step, N the end
  let cur = -1, sig = '';
  const phoneView = () => matchMedia('(max-width: 720px)').matches;
  const signature = () => (root.querySelector('.bfa-top')?.textContent || '').replace(/\s*\([^)]*\)/g, '').replace(/\s+/g, ' ').trim();
  const ICON = { intro: '<svg viewBox="0 0 24 24" width="18" height="18"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg>', end: '<svg viewBox="0 0 24 24" width="20" height="20"><path d="M4.5 12.5l5 5 10-11" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>' };
  const say = (n, c, k, t, p) => { const nEl = g$('.pt-n'); nEl.innerHTML = n ? esc(n) : ICON[cur < 0 ? 'intro' : 'end']; guide.style.setProperty('--c', CV(c)); g$('.pt-kt').textContent = k; g$('.pt-t').textContent = t; g$('.pt-p').textContent = p; };
  function words() {
    segs.forEach((b, i) => { b.classList.toggle('done', cur >= N || i < cur); b.classList.toggle('on', i === cur); if (i === cur) b.setAttribute('aria-current', 'step'); else b.removeAttribute('aria-current'); });
    backB.hidden = cur <= 0; mailB.hidden = cur < N; autoB.hidden = cur < 0 || cur >= N;
    if (cur < 0) { say('', 'ink', ui('tabs'), ui('introT'), ui('introP')); nextB.querySelector('span').textContent = ui('start'); }
    else if (cur >= N) { say('', 'racing', ui('tabs'), ui('endT'), ui('endP')); nextB.querySelector('span').textContent = ui('again'); }
    else { const s = STEPS[cur]; say(two(cur), s.c, ui('k', { n: cur + 1, m: N }), X(...s.t), X(...s.p)); nextB.querySelector('span').textContent = ui('next'); }
    place();
  }
  function show(i, focus) {
    if (!real) { ready().then(() => show(i, focus)); return; }
    cur = i; left = 0; root.inert = false; win.classList.add('live');
    const gate = win.querySelector('.win-try'); if (gate && !gate.hidden) { if (gate.contains(document.activeElement)) setTimeout(() => nextB.focus({ preventScroll: true }), 60); gate.hidden = true; }
    words();
    if (i >= 0 && i < N) {
      const s = STEPS[i]; s.go();
      const sc = root.querySelector('.bfa-content'); if (sc) sc.scrollTop = 0;
      sig = signature(); spot.style.setProperty('--c', CV(s.c)); spot.querySelector('b').textContent = two(i);
      // the AI answers a moment later: place again once it has written
      requestAnimationFrame(() => { reveal(); place(); }); setTimeout(place, 700); setTimeout(place, 1600);
    } else { spot.classList.remove('on'); if (i >= N) app.open({ page: 'today' }); requestAnimationFrame(() => pop(null)); }
    if (focus) segs[Math.min(Math.max(i, 0), N - 1)].focus();
    run();
  }
  const next = () => show(cur >= N ? 0 : cur + 1);
  const back = () => { if (cur > 0) show(Math.min(cur, N) - 1); };

  // ------------------------------------------------------------------ the tour plays by itself
  // each step stays HOLD ms (the AI step longer: it writes its answer), its segment fills meanwhile; the visitor takes over
  // with any click in the app or on the controls; off screen it waits. Reduced motion: it never starts by itself.
  const HOLD = 7500, holdOf = i => (i === N - 1 ? 10000 : HOLD);
  let auto = false, seen = false, timer = 0, t0 = 0, left = 0;
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function setAuto(on) { auto = on; demo.classList.toggle('auto', on); autoB.setAttribute('aria-pressed', on); autoB.setAttribute('aria-label', on ? ui('pauseT') : ui('playT'));
    autoB.innerHTML = `<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path d="${on ? 'M6 4.5h4v15H6zM14 4.5h4v15h-4z' : 'M7 4.5v15l12.5-7.5z'}" fill="currentColor"/></svg>`; run(); }
  function run() {
    clearTimeout(timer); segs.forEach(b => b.style.removeProperty('--run'));
    if (!auto || !seen || cur < 0 || cur >= N) { demo.classList.remove('running'); return; }
    const d = left || holdOf(cur); left = 0; t0 = performance.now();
    const seg = segs[cur]; seg.style.setProperty('--run', `${d}ms`); seg.style.setProperty('--from', 1 - d / holdOf(cur)); demo.classList.remove('running'); void seg.offsetWidth; demo.classList.add('running');
    timer = setTimeout(() => { if (cur === N - 1) { show(N); setAuto(false); } else show(cur + 1); }, d);
    if (cur <= 1) pings(cur);
  }
  const hold = () => { if (!auto) return; left = Math.max(400, (holdOf(cur) - (performance.now() - t0))); clearTimeout(timer); demo.classList.remove('running'); };
  const takeOver = () => { if (auto) { setAuto(false); } };

  // ------------------------------------------------------------------ requests dropping in while the tour plays
  const INCOMING = [
    ['whatsapp-logo', 'racing', 'WhatsApp · Rheintal Folien', ['Haben Sie 10 t PP-Copolymer für KW 3?', 'Do you have 10 t PP copolymer for week 3?']],
    ['phone', 'bordeaux', ['Anruf · Main-Tauber Fahrzeugteile', 'Call · Main-Tauber Fahrzeugteile'], ['Preis für 5 t PA6 GF30, Notiz angelegt', 'Price for 5 t PA6 GF30, note created']],
    ['envelope-simple', 'navy', ['E-Mail · Bodensee Präzisionsteile', 'Email · Bodensee Präzisionsteile'], ['Anfrage: 8 t POM, Lieferung Januar', 'Request: 8 t POM, delivery in January']],
    ['database', 'ink', ['SAP · Wareneingang', 'SAP · goods receipt'], ['24 t HDPE eingebucht, noch ohne Käufer', '24 t HDPE booked in, no buyer yet']],
  ];
  let pingN = 0, pingT = [];
  function pings(step) {
    pingT.forEach(clearTimeout); pingT = [];
    [900, 3600].forEach(ms => pingT.push(setTimeout(() => { if (!auto || cur !== step) return;
      const [ic, c, who, what] = INCOMING[pingN++ % INCOMING.length], el = document.createElement('div');
      el.className = 'pt-toast'; el.style.setProperty('--c', CV(c));
      el.innerHTML = `<i class="ph-light ph-${ic}"></i><div><b>${esc(Array.isArray(who) ? X(...who) : who)}</b><span>${esc(X(...what))}</span><em>${esc(ui('took'))}</em></div><time>${esc(ui('now'))}</time>`;
      toasts.append(el); requestAnimationFrame(() => el.classList.add('in'));
      while (toasts.children.length > 2) toasts.firstElementChild.remove();
      setTimeout(() => { el.classList.remove('in'); setTimeout(() => el.remove(), 400); }, 3400);
    }, ms)));
  }

  // the part of the screen the step talks about: scrolled into view once, then ringed
  const target = () => { if (cur < 0 || cur >= N) return null; for (const sel of STEPS[cur].spot) { const el = root.querySelector(sel); if (el && el.getClientRects().length) return el; } return null; };
  function reveal() {
    const el = target(), sc = root.querySelector('.bfa-content'); if (!el || !sc || !sc.contains(el)) return;
    const r = el.getBoundingClientRect(), b = sc.getBoundingClientRect();
    if (r.top < b.top || r.bottom > b.bottom) sc.scrollTop += Math.min(r.top - b.top - 16, Math.max(0, r.bottom - b.bottom + 16));
  }
  let raf = 0;
  function place() { cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
    // once the visitor has left the step's screen, or a dialog is open in the app, the ring steps aside
    const el = signature() === sig ? target() : null, overlay = root.querySelector('.bfa-scrim, .bfa-modal, .bfa-menu');
    if (!el || overlay) { spot.classList.remove('on'); pop(null); return; }
    const W = win.getBoundingClientRect(), a = el.getBoundingClientRect(), sc = root.querySelector('.bfa-content'), clip = sc && sc.contains(el) ? sc.getBoundingClientRect() : W, pad = 6, e = 4 + pad;
    const top = Math.max(a.top, clip.top), bottom = Math.min(a.bottom, clip.bottom); if (bottom - top < 8) { spot.classList.remove('on'); pop(null); return; }
    const r = { left: Math.max(e, a.left - W.left), top: Math.max(e, top - W.top), right: Math.min(W.width - e, a.right - W.left), bottom: Math.min(W.height - e, bottom - W.top) };
    Object.assign(spot.style, { left: `${r.left - pad}px`, top: `${r.top - pad}px`, width: `${r.right - r.left + pad * 2}px`, height: `${r.bottom - r.top + pad * 2}px` });
    spot.classList.add('on'); pop(r, W);
  }); }
  // beside the ring where there is room (right, left, under, over), else in the ring's lower right corner; always inside
  function pop(r, W = win.getBoundingClientRect()) {
    const w = guide.offsetWidth, h = guide.offsetHeight, m = 14, g = 18;
    if (!r || cur < 0 || cur >= N) { guide.classList.add('mid'); guide.style.left = `${(W.width - w) / 2}px`; guide.style.top = `${Math.max(m, (W.height - h) / 2)}px`; return; }
    guide.classList.remove('mid');
    const clampX = x => Math.min(Math.max(m, x), W.width - w - m), clampY = y => Math.min(Math.max(m, y), W.height - h - m);
    let x, y;
    if (W.width - r.right - g >= w + m) { x = r.right + g; y = clampY(r.top); }
    else if (r.left - g >= w + m) { x = r.left - g - w; y = clampY(r.top); }
    else if (W.height - r.bottom - g >= h + m) { x = clampX(r.left); y = r.bottom + g; }
    else if (r.top - g >= h + m) { x = clampX(r.left); y = r.top - g - h; }
    else { x = clampX(r.right - w - 22); y = clampY(r.bottom - h - 22); }
    guide.style.left = `${x}px`; guide.style.top = `${y}px`;
  }

  // ------------------------------------------------------------------ phones: one film of the six steps, its steps as chapters
  const fmt = s => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;
  let filmed = false;
  function phone() {
    if (!phoneEl || !matchMedia('(max-width: 720px)').matches) return; // computers never fetch the film
    filmed = true;
    const lang = de() ? 'de' : 'en', src = `${window.SHARED_BASE || 'assets/'}video/demo-tour.${lang}`;
    let marks = []; try { marks = JSON.parse(demo.dataset.chapters || '[]'); } catch (e) {}
    phoneEl.innerHTML = `<figure class="pd-film has"><video class="pd-video" src="${src}.mp4" poster="${src}.webp" muted playsinline preload="metadata"></video>
        <button class="pd-play" type="button" aria-label="${esc(ui('play'))}"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="M7 4.5v15l12.5-7.5z" fill="currentColor"/></svg></button>
        <figcaption class="pd-bar"><span class="pd-prog">${STEPS.map(s => `<i style="--c:${CV(s.c)}"><b></b></i>`).join('')}</span><time class="pd-time">0:00</time></figcaption></figure>
      <ol class="pd-list">${STEPS.map((s, i) => `<li style="--c:${CV(s.c)}"><button type="button" data-i="${i}"><span class="pd-n">${i + 1}</span><span class="pd-lt">${esc(X(...s.t))}</span></button></li>`).join('')}</ol>
      <p class="pd-mnote">${esc(ui('phoneNote'))}</p>`;
    const vid = phoneEl.querySelector('video'), play = phoneEl.querySelector('.pd-play'), time = phoneEl.querySelector('.pd-time');
    const at = () => marks.length === N ? marks : Array.from({ length: N }, (_, i) => ((vid.duration || 0) * i) / N);
    const mark = (i, f) => { phoneEl.querySelectorAll('.pd-prog i').forEach((x, k) => x.style.setProperty('--f', k < i ? 1 : k === i ? f : 0)); phoneEl.querySelectorAll('.pd-list li').forEach((x, k) => x.classList.toggle('on', k === i)); };
    vid.addEventListener('timeupdate', () => { const m = at(), t = vid.currentTime, d = vid.duration || 1; let i = 0; while (i < N - 1 && t >= m[i + 1]) i++;
      mark(i, Math.min(1, (t - m[i]) / Math.max(.1, (i < N - 1 ? m[i + 1] : d) - m[i]))); time.textContent = fmt(t); });
    vid.addEventListener('loadedmetadata', () => { time.textContent = fmt(vid.duration); });
    const state = () => { const on = !vid.paused; phoneEl.querySelector('.pd-film').classList.toggle('playing', on); play.setAttribute('aria-label', on ? ui('pause') : ui('play'));
      play.innerHTML = `<svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path d="${on ? 'M6 4.5h4v15H6zM14 4.5h4v15h-4z' : 'M7 4.5v15l12.5-7.5z'}" fill="currentColor"/></svg>`; };
    vid.addEventListener('play', state); vid.addEventListener('pause', state); vid.addEventListener('ended', () => mark(N - 1, 1));
    play.addEventListener('click', () => { vid.paused ? vid.play().catch(() => {}) : vid.pause(); }); vid.addEventListener('click', () => play.click());
    phoneEl.querySelectorAll('.pd-list button').forEach(b => b.addEventListener('click', () => { vid.currentTime = at()[+b.dataset.i] || 0; vid.play().catch(() => {}); }));
    mark(0, 0);
  }

  // ------------------------------------------------------------------ events
  win.querySelector('.win-try').addEventListener('click', () => { setAuto(!still); show(0); });
  nextB.addEventListener('click', () => { if (cur < 0) { setAuto(!still); next(); } else { takeOver(); next(); } });
  backB.addEventListener('click', () => { takeOver(); back(); });
  autoB.addEventListener('click', () => { if (auto) setAuto(false); else { setAuto(true); } });
  segs.forEach((b, i) => b.addEventListener('click', () => { takeOver(); show(i); }));
  // the visitor's own clicks in the app: the tour stops playing and stays where it is
  root.addEventListener('pointerdown', takeOver); root.addEventListener('keydown', takeOver);
  // in view on a computer: start playing once; out of view: wait
  if (!phoneView()) new IntersectionObserver(es => { const e = es[es.length - 1]; seen = e.isIntersecting;
    if (seen && cur < 0 && !still) { setAuto(true); show(0); } else if (seen) run(); else hold(); }, { threshold: .55 }).observe(win);
  guide.addEventListener('keydown', e => { if (e.target.closest('a')) return; if (e.key === 'ArrowRight') next(); if (e.key === 'ArrowLeft') back(); });
  new MutationObserver(place).observe(root, { childList: true, subtree: true });
  root.addEventListener('scroll', place, true); addEventListener('resize', place);
  if (window.ResizeObserver) new ResizeObserver(place).observe(win);
  window.UI?.onLang?.(() => { words(); phone(); });

  setAuto(false); words(); phone();
  matchMedia('(max-width: 720px)').addEventListener?.('change', e => { if (e.matches && !filmed) phone(); });
  // for the film recorder and for testing: DMDemo.go(2), DMDemo.next(), DMDemo.rect()
  window.DMDemo = { n: N, go: i => { setAuto(false); show(Math.max(0, Math.min(N, Math.floor(+i) || 0))); }, auto: setAuto, next, back, app, step: () => cur,
    rect() { const s = spot.getBoundingClientRect(); return spot.classList.contains('on') ? { x: s.left, y: s.top, w: s.width, h: s.height } : null; } };

  // phones (v3, Richard 2026-12-09: "wie so ein Animations-Werbevideo ... schnell ... nicht zu klein"): a 30 s motion film made in
  // Remotion (13_DemandMatch_Intro_Video, src/promo/), seven steps from the inbox to the overstock, one thing at a time, large.
  // Before (v2): the product plays by itself, one take of about 40 s in eight steps, instead of nine clips to swipe (Richard
  // 2026-12-03: "one thing that plays, short, no voice, with what belongs to each step"). tools/product-film/ records it; each
  // step's sentence is in the picture; the bar above shows the steps, a tap on one jumps there. It plays muted and loops while
  // the screen is in view and stops when it leaves; a tap on it pauses or plays.
  function mountFeed(feed) {
    const en = document.documentElement.lang !== 'de', T = (d, e) => (en ? e : d), L = en ? 'en' : 'de', base = `${window.SHARED_BASE || 'assets/'}video/`;
    // chapter starts in seconds (tools/product-film/enc.mjs prints them), and their names
    const AT = [0, 2.8, 6.2, 10.4, 14.0, 18.0, 21.6]; // scene starts, src/promo/Promo.tsx SC
    const CH = [T('Posteingang', 'Inbox'), T('Sortieren', 'Sort'), T('Verstehen', 'Understand'), T('Prüfen', 'Check'), T('Antwort', 'Answer'),
      T('Verhandeln', 'Negotiate'), T('Überbestand', 'Overstock')];
    feed.innerHTML = `<div class="s-feed-in"><figure class="s-fd s-fd-one"><video muted playsinline loop preload="none" poster="${base}product-${L}-v3.webp" data-src="${base}product.${L}.v3.mp4" aria-hidden="true"></video>
        <figcaption class="sr">${T('DemandMatch in 30 Sekunden, sieben Schritte: ', 'DemandMatch in 30 seconds, seven steps: ')}${CH.join(', ')}.</figcaption>
        <button class="s-fd-play" type="button" aria-label="${T('Anhalten oder abspielen', 'Pause or play')}" aria-pressed="false"><i class="ph-light ph-play" aria-hidden="true"></i></button></figure></div>
      <div class="s-fd-bar s-fd-chs" role="group" aria-label="${T('Kapitel', 'Chapters')}">${CH.map((c, i) => `<button type="button" aria-label="${i + 1}. ${c}"><i></i></button>`).join('')}</div>`;
    feed.hidden = false;
    const box = feed.querySelector('.s-feed-in'), fig = feed.querySelector('.s-fd'), v = fig.querySelector('video'), segs = [...feed.querySelectorAll('.s-fd-chs i')];
    const fit = () => { const h = document.querySelector('header.top')?.getBoundingClientRect().height || 60, bar = document.querySelector('.m-cta'), bh = bar && getComputedStyle(bar).display !== 'none' ? Math.max(bar.offsetHeight + 24, innerHeight - bar.getBoundingClientRect().top + 12) : 24;
      feed.style.setProperty('--fd-top', `${Math.round(h)}px`); feed.style.setProperty('--fd-h', `${Math.round(innerHeight - h - bh)}px`); };
    fit(); addEventListener('resize', fit);
    let paused = false, seen = false;
    const load = () => { if (!v.src) v.src = v.dataset.src; };
    const play = () => { load(); if (v.ended) v.currentTime = 0; v.play().catch(() => {}); };
    const state = () => { fig.classList.toggle('paused', v.paused); fig.querySelector('.s-fd-play').setAttribute('aria-pressed', String(!v.paused)); };
    // the bar: chapters before the current one full, the current one filling as it runs
    const paint = () => { const t = v.currentTime || 0; let c = 0; while (c + 1 < AT.length && AT[c + 1] <= t) c++;
      segs.forEach((s, k) => { const a = AT[k], b = AT[k + 1] ?? (v.duration || a + 12); s.style.setProperty('--f', k < c ? 1 : k > c ? 0 : Math.min(1, (t - a) / (b - a)).toFixed(3)); }); };
    v.addEventListener('timeupdate', paint); v.addEventListener('play', state); v.addEventListener('pause', state); v.addEventListener('ended', () => { state(); paint(); });
    feed.querySelectorAll('.s-fd-chs button').forEach((b, k) => b.addEventListener('click', () => { load(); const go = () => { v.currentTime = AT[k] + .05; paint(); paused = false; play(); };
      v.readyState >= 1 ? go() : v.addEventListener('loadedmetadata', go, { once: true }); }));
    fig.querySelector('.s-fd-play').addEventListener('click', () => { if (v.paused) { paused = false; play(); } else { paused = true; v.pause(); } });
    // play while the screen is in view (muted), stop when it leaves
    new IntersectionObserver(es => { fit(); const vis = es[0].intersectionRatio > .5;
      if (!vis) v.pause(); else if (!paused && !(seen && v.ended)) { seen = true; play(); } }, { threshold: [0, .5] }).observe(box);
    state();
  }
})();
