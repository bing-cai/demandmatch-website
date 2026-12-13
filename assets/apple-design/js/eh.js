/* THE ENGINE (#engine, 2026-12-11; eh.css has the picture). Richard, third round: the stock is static, the demand moves.
   Left: customer requests keep coming in, each a kind (price request, datasheet, availability, reorder) and a product, with the
   channel it came through. Right: what the wholesaler already has, four fixed sources (ERP, datasheets, price lists, CRM).
   Middle: the engine pulls a request in, reaches out to the sources it needs (a spoke lights, a pulse goes out and comes back),
   and puts the next step in front: one card ("Send quote to customer", "Send datasheet to customer", "Deal closed" ...).
   Now and then the engine starts a job on its own from the CRM: a quote without an answer gets a follow-up.
   TEST test/two-way (2026-12-11, Richard: "umgekehrt: wenn ich Stock habe, einen Kunden finden"): the engine also works the
   other way round. Then a stock item (overstock, inbound, understock, a purchasing need) leaves the ERP tile, the engine reads
   the CRM and the price lists, and the customers who buy exactly that go out to the left along the lanes the requests came in
   on. Round two (Richard: "erkennt man noch nicht so gut ... kein Gewusel"): one thing at a time. A request comes in from the
   left, the card, a short rest; then a stock item goes from the right and the customers go out, the card, a short rest; and so
   on, by itself. Each way has its own colour all along its path: a request red, left to right; the stock and the customers it
   finds blue, right to left. The key between the two headings shows both ways at once and draws the one that runs. Three lanes
   instead of five. Reduced motion: both ways in one still frame. ?engine=one shows the first version, ?em=stock starts with the stock.
   Everything runs on one clock (requestAnimationFrame, clamped step), so scrolling away or a background tab freezes it whole and
   it resumes where it was; never pinned, never driven by the scroll. Reduced motion: a still frame of one job in progress. */
const SELF = document.currentScript?.src || location.href;
(() => {
  const st = document.getElementById('em'); if (!st) return;
  const lanes = st.querySelector('.em-lanes'), core = st.querySelector('.em-core'), arcs = core.querySelector('svg');
  const fly = st.querySelector('.em-fly'), done = st.querySelector('.em-done'), num = st.querySelector('.em-n');
  const srcBox = st.querySelector('.em-srcs'), proc = core.querySelector('.em-proc circle'), step = core.querySelector('.em-step');
  let SRCS = [], CASES = [], STOCK = []; try { SRCS = JSON.parse(st.dataset.src || '[]'); CASES = JSON.parse(st.dataset.cases || '[]'); STOCK = JSON.parse(st.dataset.stock || '[]'); } catch (e) {}
  if (CASES.length < 2 || !SRCS.length) return;
  const FOLLOW = CASES.pop(); // the last one is the engine's own job (follow-up from the CRM)
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const NS = 'http://www.w3.org/2000/svg', TRAVEL = 5200, EVERY = 1900, JOB = 1500, OUT = 480, BACK = 960, CARD = 1020;
  // the other way round: a stock item's trip from the ERP tile, the gap between two of them, the customers' trip out, a turn's length
  const qs = new URLSearchParams(location.search), TWO = STOCK.length > 0 && qs.get('engine') !== 'one';
  const N = 5, TRAVEL_S = 2400, TRAVEL_D = 3400, AWAY = 4400, REST = 1000;
  // the real logos (2026-12-11, Richard: "die richtigen Logos, sieht fake aus"): Outlook, Teams and Excel in their 2025 icons
  // (Wikimedia Commons), SAP, Salesforce and the Acrobat PDF (Iconify "logos" / "vscode-icons"), Mail and Phone from Apple's own
  // app icons. Paths from this script's own place, so /en/ and /zh/ find them too. Apple's icons are whole tiles; the brand marks
  // sit on a white tile
  const BRAND = new URL('../logos/brand/', SELF);
  const APPLE = { mail: 'mail.png', phone: 'phone.png' }, MARK = { outlook: 'outlook.svg', teams: 'teams.svg', excel: 'excel.svg', sap: 'sap.svg', pdf: 'pdf.svg', salesforce: 'salesforce.svg' };
  const IC = { ...(window.SY_ICON || {}) };
  Object.entries(APPLE).forEach(([k, f]) => { IC[k] = `<img class="lg-app" src="${new URL(f, BRAND)}" alt="" decoding="async">`; });
  Object.entries(MARK).forEach(([k, f]) => { IC[k] = `<img class="lg-mark lg-${k}" src="${new URL(f, BRAND)}" alt="" decoding="async">`; });
  // (2026-12-11, Richard: "eigene kreierte Sachen ... die Logos nehmen was Ästhetisches raus") our own signs instead of the brand
  // logos: one 24px grid, 1.6px lines with square ends like a technical drawing, drawn in the colour of their side.
  // ?icons=logos shows the brand logos again for comparison
  if (new URLSearchParams(location.search).get('icons') !== 'logos') {
    const sv = d => `<svg class="dm-ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">${d}</svg>`;
    const OWN_IC = {
      mail: '<rect x="3" y="5.5" width="18" height="13"/><path d="M3 6.5l9 6.5 9-6.5"/>',
      outlook: '<rect x="3" y="5" width="18" height="14"/><path d="M3 13h5l1.5 2.5h5L16 13h5"/>',
      phone: '<path d="M8.5 3.5H5a1.5 1.5 0 0 0-1.5 1.6C4.3 13.5 10.5 19.7 18.9 20.5A1.5 1.5 0 0 0 20.5 19v-3.5l-4.2-1.4-2 2c-2.6-1.2-4.2-2.8-5.4-5.4l2-2z"/>',
      teams: '<path d="M3 4.5h12v8H8l-3 3v-3H3z"/><path d="M18 9h3v8h-2v2.5L16.5 17H10v-2.5"/>',
      sap: '<rect x="3.5" y="12" width="7.5" height="7.5"/><rect x="13" y="12" width="7.5" height="7.5"/><rect x="8.25" y="4" width="7.5" height="7.5"/>',
      pdf: '<path d="M6 3h9l4 4v14H6z"/><path d="M15 3v4h4M9 11.5h7M9 14.5h7M9 17.5h4"/>',
      excel: '<rect x="3" y="4.5" width="18" height="15"/><path d="M3 9.5h18M3 14.5h18M9.5 4.5v15"/>',
      salesforce: '<circle cx="9" cy="8" r="3.2"/><path d="M3 20c.4-3.6 2.8-5.6 6-5.6 1.4 0 2.6.4 3.6 1.1"/><circle cx="17.5" cy="16.5" r="3.5"/><path d="M17.5 14.6v2h1.6"/>'
    };
    Object.entries(OWN_IC).forEach(([k, d]) => { IC[k] = sv(d); });
    document.documentElement.classList.add('dm-own-ic');
  }
  const ICON = { erp: 'sap', pdf: 'pdf', price: 'excel', crm: 'salesforce' };
  const CHANNELS = ['outlook', 'mail', 'phone', 'teams', 'outlook', 'mail'].filter(n => IC[n]);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
  const ico = k => IC[ICON[k] || k] || '';

  // the channels a request arrives through, a row under Demand
  const labD = st.querySelector('.em-k-d');
  if (labD && CHANNELS.length) labD.insertAdjacentHTML('beforeend', `<span class="em-logos">${[...new Set(CHANNELS)].map(n => `<i>${IC[n]}</i>`).join('')}</span>`);

  // ---------------------------------------------------------------- the four sources, fixed on the right
  const T = {};
  SRCS.forEach(([k, name, sub]) => {
    const el = document.createElement('div'); el.className = 'em-t';
    el.innerHTML = `<i class="em-ti">${ico(k)}</i><span><b>${esc(name)}</b><small>${esc(sub)}</small></span>`;
    srcBox.append(el); T[k] = { el };
  });

  // ---------------------------------------------------------------- the lanes in on the left, the spokes out to the sources
  const mk = cls => { const p = document.createElementNS(NS, 'path'); p.setAttribute('class', cls); lanes.append(p); return p; };
  const L = []; for (let i = 0; i < N; i++) L.push(mk('d'));
  let leftX = 0; // where the Demand label starts: the customers going out stop with their left edge there
  SRCS.forEach(([k]) => { T[k].spoke = mk('sp'); });
  const out = mk('o');
  const dot = () => { const c = document.createElementNS(NS, 'circle'); c.setAttribute('r', 4.5); c.setAttribute('class', 'em-dot'); lanes.append(c); return c; };
  SRCS.forEach(([k]) => { T[k].dot = dot(); });
  const layout = () => {
    const W = st.clientWidth, H = st.clientHeight; if (!W || !H) return;
    const R = Math.round(Math.max(220, Math.min(H * .4, W * .22, 320)));
    st.style.setProperty('--ring', R + 'px');
    const cx = W / 2, cy = H * .4, gap = R * 10.3 / 64, gl = cx - R / 2 + gap, gr = cx + R / 2 - gap, reach = Math.min(W * .17, 260);
    lanes.setAttribute('viewBox', `0 0 ${W} ${H}`);
    for (let i = 0; i < N; i++) {
      const y = H * (.3 + i * .1), x1 = gl - R / 2 - reach;
      L[i].setAttribute('d', `M-260 ${y}H${x1}C${x1 + (gl - x1) * .6} ${y} ${gl - (gl - x1) * .45} ${cy} ${gl} ${cy}`);
      L[i]._len = L[i].getTotalLength(); L[i]._x1 = x1;
    }
    leftX = labD ? labD.getBoundingClientRect().left - st.getBoundingClientRect().left : 24;
    // the sources: a column on the right, spread around the ring's height
    const narrow = st.clientWidth <= 760, top = H * .27, gapY = narrow ? 56 : Math.min(H * .135, 112), sr = st.getBoundingClientRect();
    SRCS.forEach(([k], i) => {
      const t = T[k]; t.el.style.top = `${top + i * gapY}px`;
      const r = t.el.getBoundingClientRect(), tx = r.left - sr.left - 10, ty = r.top - sr.top + r.height / 2;
      t.spoke.setAttribute('d', `M${gr} ${cy}C${gr + (tx - gr) * .55} ${cy} ${tx - (tx - gr) * .45} ${ty} ${tx} ${ty}`);
      t.spoke._len = t.spoke.getTotalLength();
    });
    out.setAttribute('d', `M${cx} ${cy + R / 2 + 6}V${cy + R / 2 + 30}`);
  };

  // ---------------------------------------------------------------- a request: its kind, the product, the channel it came through
  let chAt = 0;
  const chip = c => {
    const el = document.createElement('span'); el.className = 'em-i d';
    const ch = CHANNELS.length ? CHANNELS[chAt++ % CHANNELS.length] : '';
    el.innerHTML = (ch ? `<i class="em-src">${IC[ch]}</i>` : '') + `<span><small>${esc(c[0])}</small>${esc(c[1])}</span>`;
    fly.append(el); return el;
  };
  // steady along the lane, then the engine pulls it in: from 70 % of the time it speeds up (same speed at the hand-over) and stretches
  const PULL = .7, A = .643;
  const ease = p => p <= PULL ? .6 * p / PULL : .6 + .4 * (A * ((p - PULL) / (1 - PULL)) + (1 - A) * Math.pow((p - PULL) / (1 - PULL), 3));
  const items = [];
  // how far along a lane (left to right) its x first reaches x
  const atX = (path, x) => { let a = 0, b = path._len; for (let k = 0; k < 16; k++) { const m = (a + b) / 2; path.getPointAtLength(m).x < x ? a = m : b = m; } return b; };
  const place = it => {
    if (it.out) { // a customer, going out to the left: it shows where its lane has left the others (five out of one gap would pile
      // up), settles where the Demand label starts, then goes
      const p = Math.max(0, Math.min(1, it.p)), e = 1 - Math.pow(1 - Math.min(1, p / .7), 3);
      const pt = it.path.getPointAtLength(it.from - (it.from - it.stop) * e);
      it.el.style.transform = `translate(${pt.x - it.w}px, ${pt.y - it.h / 2}px)`;
      it.el.style.opacity = it.p <= 0 ? 0 : p < .1 ? p / .1 : p > .82 ? (1 - p) / .18 : 1;
      return;
    }
    const p = Math.min(1, it.p), pt = it.path.getPointAtLength(it.path._len * (it.rev ? 1 - ease(p) : ease(p)));
    const end = Math.max(0, (p - .93) / .07), q = Math.max(0, (p - PULL) / (1 - PULL));
    it.el.style.transform = `translate(${it.rev ? pt.x : pt.x - it.w}px, ${pt.y - it.h / 2}px) scaleX(${1 + .12 * q * q}) scaleY(${1 - .07 * q * q})`;
    const fin = it.rev ? .14 : .04; // a stock item comes out from behind its tile
    it.el.style.opacity = p < fin ? p / fin : 1 - end;
    // one at a time: its lane carries it all the way
    const on = p > (TWO ? .03 : PULL) && p < 1; if (on !== !!it.lit) { it.lit = on; it.path._pull = (it.path._pull || 0) + (on ? 1 : -1); it.path.classList.toggle('pull', it.path._pull > 0); }
  };
  layout();
  const relayout = () => { layout(); items.forEach(place); };
  addEventListener('resize', relayout);
  document.fonts?.ready.then(relayout);

  // ---------------------------------------------------------------- the card in front: the next step, the product, the answer
  // the match answers: one green ring goes out from the engine and the count steps up (2026-12-11)
  const rip = document.createElement('i'); rip.className = 'em-rip'; rip.setAttribute('aria-hidden', 'true'); core.append(rip);
  const answer = () => {
    rip.classList.remove('go'); void rip.offsetWidth; rip.classList.add('go');
    num.animate([{ transform: 'scale(1.4)' }, { transform: 'none' }], { duration: 420, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
  };
  const card = (c, animate) => {
    const li = document.createElement('li'); if (c === FOLLOW) li.className = 'own';
    li.innerHTML = `<span class="mc-k"><i>✓</i>${esc(c[0])} · ${esc(c[1])}</span><b class="mc-w">${esc(c[3])}</b>` +
      `<span class="mc-d">${c[2].map(k => `<i>${ico(k)}</i>`).join('')}<span>${esc(c[4])}</span></span>`;
    [...done.children].forEach(o => { o.classList.add('gone'); setTimeout(() => o.remove(), 260); });
    done.prepend(li);
    if (animate) li.animate([{ opacity: 0, transform: 'translateY(-56px) scale(.6)' }, { opacity: 1, offset: .4 }, { opacity: 1, transform: 'none' }],
      { duration: 560, easing: 'cubic-bezier(0.23, 1, 0.32, 1)' });
  };
  // one job's look at time t (ms into the job): the spokes it needs light up, a pulse goes out to the source and comes back
  const look = (job, t) => {
    const own = !!job && job.c === FOLLOW;
    SRCS.forEach(([k]) => {
      const S = T[k], use = !!job && job.c[2].includes(k) && t < CARD + 120;
      S.spoke.classList.toggle('on', use);
      S.el.classList.toggle('on', use && (own || t >= OUT * .8));
      let d = -1; // where the pulse is: 0 = ring, 1 = source
      if (use) d = own ? (t < BACK ? 1 - t / BACK : -1) : (t < OUT ? t / OUT : t < BACK ? 1 - (t - OUT) / (BACK - OUT) : -1);
      S.dot.style.opacity = d < 0 ? 0 : 1;
      S.dot.classList.toggle('back', own || t >= OUT);
      if (d >= 0) { const p = S.spoke.getPointAtLength(S.spoke._len * d); S.dot.setAttribute('cx', p.x); S.dot.setAttribute('cy', p.y); }
    });
    const f = job ? Math.min(1, t / CARD) : 0;
    proc.style.strokeDashoffset = 100 - 100 * f;
    proc.style.opacity = !job ? 0 : t < CARD ? 1 : Math.max(0, 1 - (t - CARD) / 300);
    step.textContent = job && t < CARD ? job.c[2].map(k => (SRCS.find(s => s[0] === k) || [])[1]).join(' + ') : job ? '✓' : '';
  };

  let caseAt = Math.floor(Math.random() * CASES.length), lane = -1;
  const nextCase = () => CASES[caseAt++ % CASES.length];
  const spawn = (p0 = 0, at) => {
    let l = at; if (l === undefined) do { l = Math.floor(Math.random() * N); } while (l === lane); lane = l;
    const c = nextCase(), el = chip(c), it = { el, c, path: L[l], p: p0, travel: TWO ? TRAVEL_D : TRAVEL, w: el.offsetWidth, h: el.offsetHeight };
    items.push(it); place(it);
  };

  // ---------------------------------------------------------------- the other way round: a stock item comes out of the ERP tile
  let stockAt = 0;
  const spawnStock = (p0 = 0) => {
    const c = STOCK[stockAt++ % STOCK.length], el = document.createElement('span'); el.className = 'em-i s';
    el.innerHTML = `<i class="em-src">${ico('erp')}</i><span><small>${esc(c[0])}</small>${esc(c[1])}</span>`;
    fly.append(el);
    const it = { el, c, m: 's', rev: true, path: T.erp.spoke, p: p0, travel: TRAVEL_S, w: el.offsetWidth, h: el.offsetHeight };
    items.push(it); place(it);
  };
  // ... and the customers who buy exactly that go out to the left, each on a lane of its own (on phones there is no room on the
  // left of the ring: the lanes light up instead)
  const PICK = [[2], [1, 3], [1, 2, 3], [0, 1, 3, 4], [0, 1, 2, 3, 4]];
  const sendOut = (c, p0 = 0) => {
    const who = (c[5] || []).slice(0, 5); if (!who.length) return;
    const narrow = st.clientWidth <= 760;
    PICK[who.length - 1].forEach((l, j) => {
      L[l].classList.add('push');
      if (narrow) { setTimeout(() => L[l].classList.remove('push'), 1800); return; }
      const [name, why] = who[j], el = document.createElement('span'); el.className = 'em-i s c';
      el.innerHTML = `<i class="em-src">${ico('crm')}</i><span><small>${esc(why)}</small>${esc(name)}</span>`;
      fly.append(el);
      const w = el.offsetWidth, it = { el, c, out: true, path: L[l], p: p0 - j * .06, travel: AWAY, w, h: el.offsetHeight };
      it.stop = Math.min(atX(L[l], leftX + w), L[l]._len - 40); it.from = Math.max(it.stop, atX(L[l], L[l]._x1 + w * .5));
      items.push(it); place(it);
    });
  };
  const isStock = c => STOCK.includes(c);

  // the key between the headings: both ways, the one that runs drawn in full
  const dir = TWO ? st.querySelector('.em-dir') : null;
  let mode = TWO && qs.get('em') === 'stock' ? 's' : 'd';
  const show = m => {
    st.classList.toggle('m-s', m === 's');
    dir?.querySelectorAll('[data-m]').forEach(r => r.classList.toggle('on', r.dataset.m === m || m === 'both'));
  };
  if (dir) { dir.hidden = false; show(mode); }

  if (reduced) { // the still frame: requests on their way, one job reaching into ERP and price list, the last card
    if (TWO) { show('both'); spawn(.68, 1); spawnStock(.8); look({ c: CASES[0] }, OUT * .9); card(STOCK[0], false); return; } // both ways at once
    [.25, .5, .78].forEach(p => spawn(p));
    look({ c: CASES[0] }, OUT * .9);
    card(CASES[1], false);
    return;
  }

  // ---------------------------------------------------------------- the clock
  let raf = 0, last = 0, clock = 0, next = 0, turn = 0, warm = false, slot = 0, count = parseInt(num.textContent, 10) || 0;
  let restAt = 0, first = true; // two ways: when the picture went quiet; the first item comes without the rest
  const queue = []; let job = null;
  const tick = now => {
    const dt = Math.min(50, last ? now - last : 16); last = now; clock += dt;
    if (TWO) { // one at a time: once everything is still, a short rest, then the other way
      if (!items.length && !job && !queue.length) {
        if (!restAt) restAt = clock;
        if (clock - restAt >= (first ? 300 : REST)) {
          restAt = 0; if (!first) mode = mode === 'd' ? 's' : 'd'; first = false; show(mode);
          if (mode === 's') spawnStock(); else spawn();
        }
      }
    } else if (clock >= next) { // every fifth slot the engine starts a job of its own instead of a request coming in
      if (++slot % 5 === 0) queue.push(FOLLOW); else spawn();
      next = clock + EVERY;
    }
    for (let i = items.length - 1; i >= 0; i--) {
      const it = items[i]; it.p += dt / (it.travel || TRAVEL); place(it);
      if (it.p >= 1) {
        it.el.remove(); items.splice(i, 1);
        if (it.lit) { it.lit = false; it.path._pull--; it.path.classList.toggle('pull', it.path._pull > 0); }
        if (it.out) it.path.classList.remove('push'); else queue.push(it.c);
      }
    }
    if (!job && queue.length) {
      job = { c: queue.shift(), t0: clock, carded: false, hitOff: clock + 380 };
      turn += 180; arcs.style.transform = `rotate(${turn}deg)`; core.classList.add('hit');
    }
    if (job) {
      const t = clock - job.t0;
      if (clock >= job.hitOff) core.classList.remove('hit');
      if (!job.carded && t >= CARD) { job.carded = true; num.textContent = ++count; card(job.c, true); answer(); if (isStock(job.c)) sendOut(job.c); }
      look(job, t);
      if (t >= JOB) { job = null; look(null, 0); }
    }
    raf = requestAnimationFrame(tick);
  };
  const start = () => {
    if (raf || document.hidden) return;
    if (!warm) {
      warm = true;
      if (TWO) card(mode === 's' ? CASES[0] : STOCK[STOCK.length - 1], false); // the last card of the other way
      else { [.74, .22].forEach(p => spawn(p)); card(nextCase(), false); next = EVERY * .45; }
    }
    last = 0; raf = requestAnimationFrame(tick);
  };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; };
  let inView = false;
  new IntersectionObserver(([e]) => { inView = e.isIntersecting; inView ? start() : stop(); }, { threshold: .2 }).observe(st);
  document.addEventListener('visibilitychange', () => { document.hidden ? stop() : inView && start(); });
  st._em = () => ({ mode, queue: queue.length, job: job ? job.c[3] : null, items: items.length, out: items.filter(i => i.out).length, count }); // for the checks
})();
