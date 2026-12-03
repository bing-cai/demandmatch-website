/* #roi: the value calculator. What is at stake for this company, with no price of ours in it: the license is set later,
   on the value measured together, so the page shows the return only (decided 2026-12-03).
   Left: five figures about the company and "what has to be true", the four effects written in terms a head of sales can
   judge (extra orders per person, euros per order, stock that finds a buyer, minutes a day). Their sliders and three more
   company figures open with "Adjust all assumptions". Right: the value case, a short memo to print or share: value per
   year with its range, cash released from stock (once, never added), where the value comes from in both directions of
   the match, freed capacity (shown, counted at a quarter only on request) and the three years.
   The formulas are also written out in the page (roi_formulas). */
// the explainer film above the calculator: the poster is a button; a press puts the film in its place (4:5 on phones).
// The film is spoken and carries its captions in the picture; the press is the gesture that lets it start with sound
// It sits in a frame (.roi-film-v) with a close button on its corner that brings the poster back (2026-12-03: the film big, not a button)
(() => {
  const f = document.querySelector('.roi-film'), b = f?.querySelector('.roi-film-b'); if (!b) return;
  const de = (document.documentElement.lang || 'de').startsWith('de');
  b.addEventListener('click', () => {
    const phone = matchMedia('(max-width: 720px)').matches && f.dataset.srcPhone;
    const w = document.createElement('div'); w.className = 'roi-film-v';
    const v = document.createElement('video');
    Object.assign(v, { src: phone ? f.dataset.srcPhone : f.dataset.src, controls: true, playsInline: true, autoplay: true, preload: 'auto' });
    v.setAttribute('playsinline', ''); v.setAttribute('aria-label', b.textContent.trim()); v.setAttribute('aria-describedby', 'roi-film-steps');
    const x = document.createElement('button'); x.type = 'button'; x.className = 'roi-film-x';
    x.setAttribute('aria-label', de ? 'Film schließen' : 'Close film'); x.innerHTML = '<i class="ph-light ph-x" aria-hidden="true"></i>';
    const close = () => { v.pause(); w.replaceWith(b); b.focus({ preventScroll: true }); };
    x.addEventListener('click', close);
    // the phone film fails: the 16:9 one; that fails too: the poster comes back
    v.addEventListener('error', () => { if (phone && !v.dataset.fallback) { v.dataset.fallback = '1'; v.src = f.dataset.src; v.play()?.catch(() => {}); } else { close(); } });
    w.append(v, x); b.replaceWith(w); v.focus({ preventScroll: true }); v.play()?.catch(() => {});
    // phones: the 4:5 film is taller than the poster card, so it is brought fully into view above the thumb bar
    if (phone) requestAnimationFrame(() => w.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }));
  });
})();

(() => {
  const host = document.getElementById('roi-app'); if (!host || !window.UI) return;
  const t = k => window.UI.t(k), de = window.UI.lang === 'de';
  const RAMP = .5, CAP_SHARE = .25, DAY_MIN = 480;

  // ------------------------------------------------------------------ number formats (German: 1,2 Mrd. € / English: €1.2bn)
  const nf = (v, d = 0) => new Intl.NumberFormat(de ? 'de-DE' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d }).format(v);
  const big = (v, unitDe, unitEn) => { const d = v >= 100 ? 0 : 1; return de ? `${nf(v, d)} ${unitDe} €` : `€${nf(v, d)}${unitEn}`; };
  const plain = v => (de ? `${nf(v)} €` : `€${nf(v)}`);
  const eur = v => {
    const a = Math.abs(v), s = v < 0 ? '−' : '';
    if (a >= 1e9) return s + big(a / 1e9, 'Mrd.', 'bn');
    if (a >= 1e6) return s + big(a / 1e6, 'Mio.', 'm');
    if (a >= 1e4) return s + plain(Math.round(a / 1000) * 1000);
    return s + plain(a >= 1000 ? Math.round(a / 10) * 10 : Math.round(a));   // small sums (margin per order) stay exact
  };
  const pct = (v, d = 0) => (de ? `${nf(v, d)} %` : `${nf(v, d)}%`).replace('-', '−');
  const dec = (v, max = 1) => nf(v, v % 1 && v < 100 ? max : 0);
  const fill = (s, o) => s.replace(/\{(\w)\}/g, (m, k) => (k in o ? o[k] : m));

  // ------------------------------------------------------------------ inputs. "rev" runs on a log scale (€1bn, where we start, to €20bn)
  // g 1 = the company, g 2 = the effect of DemandMatch; x = opens with "Adjust all assumptions"
  const LOG = { min: 1e9, max: 2e10 };
  const toRev = x => { const r = LOG.min * Math.pow(LOG.max / LOG.min, x / 1000); return r < 5e9 ? Math.round(r / 5e7) * 5e7 : Math.round(r / 5e8) * 5e8; };
  const fromRev = r => Math.round(1000 * Math.log(r / LOG.min) / Math.log(LOG.max / LOG.min));
  const p1 = v => pct(v, v % 1 ? 1 : 0);
  const IN = [
    { k: 'rev', g: 1, min: 0, max: 1000, step: 1, v: 1.2e9, log: true, f: v => eur(v) },
    { k: 'gm', g: 1, min: 5, max: 30, step: .5, v: 12, f: p1 },
    { k: 'stock', g: 1, min: 5, max: 25, step: .5, v: 12, f: p1, hint: s => `≈ ${eur(s.rev * s.stock / 100)}` },
    { k: 'people', g: 1, x: 1, min: 20, max: 1000, step: 10, v: 400, f: v => `${nf(v)} ${t('roi_people_u')}` },
    { k: 'order', g: 1, x: 1, min: 1000, max: 100000, step: 500, v: 10000, f: v => plain(v), hint: s => fill(t('roi_order_h'), { n: nf(Math.round(s.rev / s.order / 100) * 100) }) },
    { k: 'scope', g: 1, x: 1, min: 10, max: 100, step: 5, v: 100, f: v => pct(v), hint: () => t('roi_scope_h') },
    { k: 'hold', g: 1, x: 1, min: 5, max: 30, step: .5, v: 9, f: p1, hint: () => t('roi_hold_h') },
    { k: 'pcost', g: 1, x: 1, min: 50000, max: 150000, step: 1000, v: 84000, f: v => eur(v) },
    // the effects: the label and the value say what has to happen in the sales team, the small line gives the percentage behind it
    { k: 'sales', g: 2, min: 0, max: 3, step: .1, v: [.5, 1], f: (v, s, m) => fill(t('roi_per')[m.perMonth ? 1 : 0], { n: dec(m.perMonth ? m.orders1 / 12 : m.orders1) }),
      hint: (s, m) => fill(t('roi_sales_h'), { p: pct(s.sales, 1), a: nf(Math.round(m.orders)), b: nf(Math.round(m.ordersNow / 100) * 100) }) },
    { k: 'margin', g: 2, min: 0, max: 1, step: .05, v: [.1, .3], f: (v, s) => eur(s.order * v / 100),
      hint: s => fill(t('roi_margin_h'), { p: nf(s.margin, s.margin * 10 % 1 ? 2 : 1), o: plain(s.order) }) },
    { k: 'freed', g: 2, min: 0, max: 20, step: .5, v: [3.5, 10.5], f: (v, s, m) => eur(m.released),
      hint: (s, m) => fill(t('roi_freed_h'), { p: pct(s.freed, 1), s: eur(m.stock) }) },
    { k: 'time', g: 2, min: 0, max: 40, step: 1, v: [10, 20], f: v => fill(t('roi_time_v'), { n: nf(Math.round(DAY_MIN * v / 100)) }),
      hint: s => fill(t('roi_time_h'), { p: pct(s.time) }) }
  ];
  const LABEL = Object.fromEntries(IN.map(i => [i.k, `roi_${i.k}`]));
  const FX = IN.filter(i => Array.isArray(i.v));
  const CASE = n => Object.fromEntries(FX.map(i => [i.k, i.v[n]]));

  // opens on the conservative case: the lower number is the one that survives the questions
  const S = { preset: 0, cap: false }; // preset 0 conservative, 1 expected; 2 = the visitor moved an effect slider, so neither case is marked
  IN.forEach(i => { S[i.k] = Array.isArray(i.v) ? i.v[0] : i.v; });

  // ------------------------------------------------------------------ the model
  function model(s) {
    const scope = s.scope / 100, gm = s.gm / 100, inPeople = s.people * scope, stock = s.rev * s.stock / 100 * scope;
    const lev = e => [s.rev * e.sales / 100 * gm * scope, s.rev * e.margin / 100 * scope, stock * e.freed / 100 * s.hold / 100];
    const sum = a => a.reduce((x, y) => x + y, 0);
    const levers = lev(s), cash = sum(levers);
    const capFte = inPeople * s.time / 100, capEur = capFte * s.pcost, counted = s.cap ? capEur * CAP_SHARE : 0;
    const value = cash + counted;
    // the same company in the two fixed cases, for the range under the value (freed time counted the same way)
    const range = [0, 1].map(n => { const e = CASE(n); return sum(lev(e)) + (s.cap ? inPeople * e.time / 100 * s.pcost * CAP_SHARE : 0); });
    const released = stock * s.freed / 100;                       // once: the stock itself, sold earlier
    const ordersNow = s.rev * scope / s.order, orders = s.rev * scope * s.sales / 100 / s.order, orders1 = inPeople ? orders / inPeople : 0;
    const val = [value * RAMP, value, value]; let cum = 0; const net = val.map(v => (cum += v));
    return { levers, cash, value, range, released, stock, wait: value / 12, capFte, capEur, counted, ordersNow, orders, orders1, perMonth: orders1 >= 12,
      dir: [levers[0] + levers[1], levers[2]], val, net };
  }

  // ------------------------------------------------------------------ markup
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const row = i => `
    <div class="roi-r${i.x ? ' roi-x' : ''}${i.g === 2 ? ' roi-fx' : ''}" data-k="${i.k}">
      <label for="roi-${i.k}">${esc(t(LABEL[i.k]))}</label><output for="roi-${i.k}"></output>
      <input type="range" id="roi-${i.k}" min="${i.min}" max="${i.max}" step="${i.step}">
      ${i.hint ? '<small></small>' : ''}
    </div>`;
  const group = (n, name, note = '') => `
    <fieldset class="roi-g roi-g${n}"><legend>${esc(name)}</legend>${note ? `<p class="roi-g-s">${esc(note)}</p>` : ''}${IN.filter(i => i.g === n && !i.x).map(row).join('')}</fieldset>`;
  // the company figures that open with "Adjust all assumptions" sit in their own fieldset right under the first, so on
  // phones they open on the second screen (hf-value.css), not on the first one above it
  const fact = (k, label) => `<div class="roi-f roi-f-${k}"><dt>${esc(label)}</dt><dd><b></b><small></small></dd></div>`;
  const L = t('roi_l'), D = t('roi_dir');
  const leg = i => `<li><i class="c${i}"></i><span>${esc(L[i])}</span><b></b></li>`;

  host.innerHTML = `
    <div class="roi-sheet rv">
      <div class="roi-in">
        <div class="roi-seg roi-presets" role="radiogroup" aria-label="${esc(t('roi_presets_label'))}">
          ${t('roi_presets').map((n, i) => `<button type="button" role="radio" data-preset="${i}">${esc(n)}</button>`).join('')}
        </div>
        <div class="roi-mini"><span></span><span></span></div>
        ${group(1, t('roi_g1'))}<i class="roi-b" aria-hidden="true"></i>
        <fieldset class="roi-g roi-g1 roi-gx" aria-label="${esc(t('roi_g1'))}">${IN.filter(i => i.x).map(row).join('')}</fieldset>
        <details class="more roi-fold roi-fold-fx"><summary>${esc(t('roi_g2'))}</summary>${group(2, t('roi_g2'), t('roi_g2_s'))}</details>
        <button class="roi-more" type="button" aria-expanded="false" data-roi-more><span>${esc(t('roi_more'))}</span><i class="ph-light ph-caret-down" aria-hidden="true"></i></button>
      </div>
      <div class="roi-side"><button class="roi-case" type="button" aria-expanded="false" aria-controls="roi-out"><span>${esc(t('roi_memo'))}</span><span class="roi-memo-c"></span></button><aside class="roi-out" id="roi-out">
        <img class="roi-art" src="${window.SHARED_BASE || 'assets/'}art/roi-silos-1536.webp" alt="" loading="lazy" decoding="async">
        <div class="roi-memo">
        <p class="roi-memo-h"><span>${esc(t('roi_memo'))}</span><span class="roi-memo-c"></span></p>
        <p class="roi-verdict" aria-live="polite"></p>
        <dl class="roi-facts">${fact('val', t('roi_value'))}${fact('cash', t('roi_cash'))}</dl>
        <details class="more roi-fold roi-fold-src"><summary>${esc(t('roi_levers'))}</summary>
        <div class="roi-blk roi-from">
          <p class="roi-h">${esc(t('roi_levers'))}</p>
          <div class="roi-bar roi-src" aria-hidden="true"><i></i><i></i><i></i></div>
          <p class="roi-dir"><span>${esc(D[0])}</span><b></b></p>
          <ul class="roi-leg">${leg(0)}${leg(1)}</ul>
          <p class="roi-dir"><span>${esc(D[1])}</span><b></b></p>
          <ul class="roi-leg">${leg(2)}${leg(3)}</ul>
        </div>
        <div class="roi-blk roi-capb">
          <div><p class="roi-h">${esc(t('roi_cap'))}</p><p class="roi-cap-s"></p></div>
          <label class="roi-sw"><input type="checkbox"><span aria-hidden="true"></span>${esc(t('roi_cap_in'))}</label>
        </div>
        <table class="roi-yrs">
          <thead><tr><th></th>${t('roi_years').map(y => `<th scope="col">${esc(y)}</th>`).join('')}</tr></thead>
          <tbody>
            <tr><th scope="row">${esc(t('roi_t_val'))}</th><td></td><td></td><td></td></tr>
            <tr class="roi-cum"><th scope="row">${esc(t('roi_t_cum'))}</th><td></td><td></td><td></td></tr>
          </tbody>
        </table>
        <p class="roi-costl">${esc(t('roi_out'))}</p>
        </details>
        <div class="roi-act">
          <button type="button" data-roi-link><i class="ph-light ph-link-simple" aria-hidden="true"></i><span>${esc(t('roi_link'))}</span></button>
          <button type="button" data-roi-print><i class="ph-light ph-printer" aria-hidden="true"></i><span>${esc(t('roi_print'))}</span></button>
          <p class="roi-free">${esc(t('roi_free'))}</p>
        </div>
        </div>
      </aside></div>
    </div>
    <p class="roi-note">${esc(t('roi_note'))}</p>`;

  const q = s => host.querySelector(s), qa = s => [...host.querySelectorAll(s)];
  const rows = Object.fromEntries(IN.map(i => [i.k, { i, el: q(`.roi-r[data-k="${i.k}"]`), input: q(`#roi-${i.k}`) }]));
  const box = q('.roi-in'), more = q('[data-roi-more]');

  // ------------------------------------------------------------------ state <-> controls
  function setControls() {
    IN.forEach(i => { const r = rows[i.k]; r.input.value = i.log ? fromRev(S[i.k]) : S[i.k]; });
    paint();
  }
  function paint() {
    const m = model(S);
    IN.forEach(i => {
      const { el, input } = rows[i.k], v = S[i.k], text = i.f(v, S, m);
      el.querySelector('output').textContent = text;
      input.setAttribute('aria-valuetext', text);
      input.style.setProperty('--p', `${((input.value - i.min) / (i.max - i.min)) * 100}%`);
      if (i.hint) el.querySelector('small').textContent = i.hint(S, m);
    });
    qa('[data-preset]').forEach((b, n) => { const on = n === S.preset; b.setAttribute('aria-checked', String(on)); b.tabIndex = on || (S.preset === 2 && n === 0) ? 0 : -1; });
    q('.roi-sw input').checked = S.cap;

    // the verdict, one sentence; every number in it comes from the model and the formatters above
    const verdict = q('.roi-verdict'); verdict.setAttribute('aria-live', 'off');
    verdict.innerHTML = fill(t('roi_verdict')[S.preset], { v: esc(eur(m.value)), w: esc(eur(m.wait)) });
    clearTimeout(paint.say); paint.say = setTimeout(() => { verdict.setAttribute('aria-live', 'polite'); verdict.innerHTML += ''; }, 600);
    const memoC = [fill(t('roi_memo_rev'), { r: eur(S.rev) }), S.scope < 100 ? fill(t('roi_memo_scope'), { x: pct(S.scope) }) : ''].filter(Boolean).join(' · ');
    qa('.roi-memo-c').forEach(el => { el.textContent = memoC; });
    const set = (k, b, s) => { q(`.roi-f-${k} b`).textContent = b; q(`.roi-f-${k} small`).textContent = s; };
    set('val', eur(m.value), fill(t('roi_value_s'), { a: eur(m.range[0]), b: eur(m.range[1]) }));
    set('cash', eur(m.released), t('roi_cash_s'));

    // where the value comes from, in the two directions of the match
    const tot = m.cash || 1;
    qa('.roi-src i').forEach((el, i) => { el.style.width = `${(m.levers[i] / tot) * 100}%`; });
    qa('.roi-from .roi-leg b').forEach((el, i) => { el.textContent = eur(i < 3 ? m.levers[i] : m.released); });
    qa('.roi-dir b').forEach((el, i) => { el.textContent = eur(m.dir[i]); });
    q('.roi-cap-s').textContent = fill(t('roi_cap_s'), { f: nf(m.capFte), v: eur(m.capEur) }) + (S.cap ? `, ${fill(t('roi_cap_on'), { v: eur(m.counted) })}` : '');
    q('.roi-capb').classList.toggle('on', S.cap);

    const cells = qa('.roi-yrs tbody tr');
    [m.val, m.net].forEach((arr, r) => [...cells[r].querySelectorAll('td')].forEach((td, i) => { td.textContent = eur(arr[i]); }));
    const mini = qa('.roi-mini span'), ml = t('roi_mini');
    mini[0].innerHTML = `${esc(ml[0])} <b>${esc(eur(m.value))}</b><small>${esc(fill(t('roi_value_s'), { a: eur(m.range[0]), b: eur(m.range[1]) }))}</small>`;
    mini[1].innerHTML = `${esc(ml[1])} <b>${esc(eur(m.released))}</b><small>${esc(t('roi_cash_s'))}</small>`;
  }
  // all assumptions: the effect sliders and three more company figures
  function open(all, scroll) {
    box.classList.toggle('all', all); more.setAttribute('aria-expanded', String(all));
    if (all) q('.roi-fold-fx').open = true; // the effect sliders live in the folded "what has to be true"
    more.querySelector('span').textContent = t(all ? 'roi_less' : 'roi_more');
    // phones: back to the top of the second screen either way, where the rows that opened begin
    if (scroll && matchMedia('(max-width: 760px)').matches) q('.roi-b').scrollIntoView({ block: 'start' });
    else if (!all && scroll) box.scrollIntoView({ block: 'start' });
  }
  function preset(n) {
    S.preset = n;
    FX.forEach(i => { S[i.k] = i.v[n]; });
    setControls();
  }

  IN.forEach(i => rows[i.k].input.addEventListener('input', e => {
    const x = +e.target.value; S[i.k] = i.log ? toRev(x) : x;
    if (i.g === 2 && S.preset !== 2) S.preset = 2;
    paint();
  }));
  qa('[data-preset]').forEach(b => b.addEventListener('click', () => preset(+b.dataset.preset)));
  // the two cases are one radio group: arrow keys move and choose, Tab enters and leaves it once
  q('.roi-presets').addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!step) return;
    e.preventDefault(); const n = S.preset === 2 ? (step > 0 ? 0 : 1) : 1 - S.preset; preset(n); q(`[data-preset="${n}"]`).focus();
  });
  q('.roi-sw input').addEventListener('change', e => { S.cap = e.target.checked; paint(); });
  more.addEventListener('click', () => open(more.getAttribute('aria-expanded') !== 'true', true));

  // ------------------------------------------------------------------ share and print. The link carries only the numbers, nothing personal
  // "v2_" marks this calculator's links; links from the earlier business case (other fields) open on the defaults
  const KEYS = IN.map(i => i.k);
  function link() {
    const u = new URL(location.href);
    u.search = ''; u.hash = 'roi';
    u.searchParams.set('roi', ['v2', ...KEYS.map(k => S[k]), S.cap ? 1 : 0, S.preset].join('_'));
    return u.href;
  }
  const lb = q('[data-roi-link]');
  lb.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(link()); } catch (e) { history.replaceState(null, '', link()); }
    lb.querySelector('span').textContent = t('roi_copied');
    setTimeout(() => { lb.querySelector('span').textContent = t('roi_link'); }, 1800);
  });
  const folds = () => [...document.querySelectorAll('#roi details')];
  let wasOpen = null;
  addEventListener('beforeprint', () => { wasOpen = folds().map(d => d.open); folds().forEach(d => { d.open = true; }); });
  addEventListener('afterprint', () => { if (wasOpen) folds().forEach((d, i) => { d.open = wasOpen[i]; }); wasOpen = null; });
  q('[data-roi-print]').addEventListener('click', () => window.print());

  const shared = new URLSearchParams(location.search).get('roi');
  if (shared && shared.startsWith('v2_')) {
    const v = shared.slice(3).split('_').map(Number);
    if (v.length === KEYS.length + 2 && v.every(Number.isFinite)) {
      KEYS.forEach((k, i) => { const d = rows[k].i; S[k] = d.log ? Math.min(LOG.max, Math.max(LOG.min, v[i])) : Math.min(d.max, Math.max(d.min, v[i])); });
      S.cap = v[KEYS.length] === 1; S.preset = [0, 1, 2].includes(v[KEYS.length + 1]) ? v[KEYS.length + 1] : 2;
      // a preset in the link only holds if its effects are still the preset's
      if (S.preset < 2 && FX.some(i => S[i.k] !== i.v[S.preset])) S.preset = 2;
      if (S.preset === 2 || IN.some(i => i.x && S[i.k] !== i.v)) open(true);
    }
  }
  setControls();
  if (shared) requestAnimationFrame(() => document.getElementById('roi')?.scrollIntoView());

  // the reveal observer in site.js has already run, so this sheet reveals on its own
  const sheet = q('.roi-sheet');
  new IntersectionObserver(([e], io) => { if (e.isIntersecting) { sheet.classList.add('in'); io.disconnect(); } }, { rootMargin: '0px 0px -12% 0px' }).observe(sheet);
  // a memo taller than the window sticks by its bottom edge instead, so its last lines can always be read
  const out = q('.roi-out');
  const fit = () => { const h = out.offsetHeight; out.style.setProperty('--roi-top', `${Math.min(76, innerHeight - h - 16)}px`); };
  addEventListener('resize', fit); new ResizeObserver(fit).observe(out); fit();
  // PHONES (the feed, 2026-12-03): the calculator is two screens. Screen one: the heading, the two cases, the result and
  // the three company figures. Screen two starts at .roi-b, a snap point with its own dash on the rail (home-feed.js),
  // exactly one screen below the top: --roi-a is the height of screen one's content, the rest of that screen is margin.
  // The value case opens from a row there (.roi-case); on wider screens that row is hidden and the memo always shows
  const sec = document.getElementById('roi'), mark = q('.roi-b'), side = q('.roi-side'), caseB = q('.roi-case');
  const split = () => {
    const a = mark.getBoundingClientRect().top - sec.getBoundingClientRect().top - (parseFloat(getComputedStyle(mark).marginTop) || 0);
    sec.style.setProperty('--roi-a', `${Math.round(a)}px`);
  };
  new ResizeObserver(split).observe(q('.roi-g1')); sec.querySelector('.sec-h') && new ResizeObserver(split).observe(sec.querySelector('.sec-h'));
  addEventListener('resize', split); document.fonts?.ready.then(split);
  // COMPUTERS (hf-value.css): the heading and the film are screen one, the calculator screen two. --roi-fa is how far
  // screen one's content reaches (the film's frame with its printed shadow); the calculator starts one screen below the top
  const film = sec.querySelector('.roi-film');
  if (film) {
    const fa = () => { sec.style.setProperty('--roi-fa', `${Math.ceil(film.getBoundingClientRect().bottom + 8 - sec.getBoundingClientRect().top)}px`); };
    const ro = new ResizeObserver(fa); ro.observe(film); sec.querySelector('.sec-h') && ro.observe(sec.querySelector('.sec-h')); addEventListener('resize', fa); document.fonts?.ready.then(fa);
  }
  caseB.addEventListener('click', () => { const o = !side.classList.contains('open'); side.classList.toggle('open', o); caseB.setAttribute('aria-expanded', String(o)); });
  window.ROI = { model, S, paint: setControls };   // paint: redraw after S was set from outside (the explainer film's recorder)
})();
