/* #roi: the value calculator. What is at stake for this company, with no price of ours in it: the license is set later,
   on the value measured together, so the page shows the return only (decided 2026-12-03).
   The value is built bottom-up from 14 levers (roi-model.js holds every input, formula and total; this file only draws).
   Left: three figures about the company, the rest of the profile and the derived chain behind "More details", then the
   ledger: four groups (margin per tonne, more orders, inventory, cost), one row per lever with its key assumption, its
   value, its tag (hard, cash, soft) and a switch. A row opens to its sliders (each with its default), the formula in
   words and in the visitor's numbers, who knows the number and what the pilot measures. The overlap haircut is its own
   line. Right: the value case, a short memo: value per year (hard levers only) with its range, the implied revenue %
   and margin points as a cross-check, the groups, what stands beside the value and is never added (cash once, interest,
   freed capacity) and the three years. Print gives the value case or the checklist for the value assessment.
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
    x.setAttribute('aria-label', de ? 'Film schließen' : document.documentElement.lang === 'zh' ? '关闭影片' : 'Close film'); x.innerHTML = '<i class="ph-light ph-x" aria-hidden="true"></i>';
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
  const host = document.getElementById('roi-app'), M = window.ROIModel; if (!host || !window.UI || !M) return;
  const t = k => window.UI.t(k), de = window.UI.lang === 'de', zh = window.UI.lang === 'zh';
  const U = t('roi_u'), UN = t('roi_un'), LV = t('roi_lv'), IL = t('roi_i'), OWN = t('roi_own'), TAG = t('roi_tags'), GRP = t('roi_grp');
  const DAY_MIN = 480;

  // ------------------------------------------------------------------ number formats (German: 1,2 Mrd. € · 341 Tsd. € / English: €1.2bn · €341k)
  // one formatter per number of decimals: a drag repaints every row, so they are made once
  const NF = {}, nf = (v, d = 0) => (NF[d] ||= new Intl.NumberFormat(de ? 'de-DE' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d })).format(v);
  const big = (v, unitDe, unitEn) => { const d = v >= 100 ? 0 : 1; return de ? `${nf(v, d)} ${unitDe} €` : `€${nf(v, d)}${unitEn}`; };
  const plain = v => (de ? `${nf(v)} €` : zh ? `${nf(v)} 欧元` : `€${nf(v)}`);
  // Chinese: 12 亿欧元 · 240 万欧元 · 78.6 万欧元, rounded as coarsely as the English (one decimal of a million, whole thousands)
  const zn = v => nf(v, Math.round(v * 10) % 10 ? 1 : 0);
  const eurZh = a => (a >= 1e8 ? `${zn(Math.round(a / 1e7) / 10)} 亿欧元` : a >= 999500 ? `${nf(Math.round(a / 1e5) * 10)} 万欧元` : a >= 1e4 ? `${zn(Math.round(a / 1000) / 10)} 万欧元` : `${nf(a >= 1000 ? Math.round(a / 1000) * 1000 : Math.round(a))} 欧元`);
  // results: thousands and millions with one decimal; under a thousand to the euro
  const eur = v => {
    const a = Math.abs(v), s = v < 0 ? '−' : '';
    if (zh) return s + eurZh(a);
    if (a >= 1e9) return s + big(a / 1e9, 'Mrd.', 'bn');
    if (a >= 999500) return s + big(a / 1e6, 'Mio.', 'm');
    if (a >= 1000) return s + (de ? `${nf(Math.round(a / 1000))} ${UN.k} €` : `€${nf(Math.round(a / 1000))}${UN.k}`);
    return s + plain(Math.round(a));
  };
  const places = v => { const r = Math.round(v * 100) / 100; return r % 1 ? (Math.round(r * 10) / 10 === r ? 1 : 2) : 0; };
  const num = v => nf(v, places(v));
  const pct = (v, d = places(v)) => (de ? `${nf(v, d)} %` : `${nf(v, d)}%`).replace('-', '−');
  const fill = (s, o) => s.replace(/\{(\w)\}/g, (m, k) => (k in o ? o[k] : m));
  // an input's value in its unit
  const UNIT = {
    eur: v => (v >= 1e8 ? eur(v) : plain(v)), pct, eurt: v => (de ? `${nf(v)} €/t` : zh ? `${nf(v)} 欧元/吨` : `€${nf(v)}/t`), n: v => nf(v),
    days: v => `${num(v)} ${UN.day[v === 1 ? 0 : 1]}`, pts: v => `${num(v)} ${UN.pts}`, x: v => `${nf(v)} ${UN.x}`
  };
  const fmt = (k, v) => (k === 'people' ? `${nf(v)} ${t('roi_people_u')}` : UNIT[M.BY[k].u](v));

  // revenue runs on a log scale
  const LOG = M.LOG;
  const toRev = x => { const r = LOG.min * Math.pow(LOG.max / LOG.min, x / 1000); return r < 5e9 ? Math.round(r / 5e7) * 5e7 : Math.round(r / 5e8) * 5e8; };
  const fromRev = r => Math.round(1000 * Math.log(r / LOG.min) / Math.log(LOG.max / LOG.min));

  // opens on the conservative case: the lower number is the one that survives the questions
  let S = M.defaults(0);
  const ownerOf = k => { const i = M.BY[k]; return i.o || M.LEVERS.find(l => l.id === i.g)?.o || (i.g === 'cap' ? 'sales' : 'fin'); };
  const inputsOf = g => M.IN.filter(i => i.g === g);
  const keyText = (id, s = S) => { const i = inputsOf(id).find(x => x.key); return fill(LV[id].k, { v: i.k === 'd2hires' ? nf(s[i.k]) : fmt(i.k, s[i.k]) }); };
  // the formula in the visitor's own numbers
  const terms = (id, s, m) => {
    const d = m.d, n = (v, u) => `${nf(Math.round(v))} ${u}`;
    return ({
      a1: () => [n(d.perDay, UN.tday), pct(s.a1open), fmt('a1days', s.a1days), fmt('a1inc', s.a1inc), nf(s.a1n)],
      a2: () => [n(d.ST, UN.t), pct(s.a2share), fmt('a2drop', s.a2drop), nf(s.a2n)],
      a3: () => [n(d.T, UN.t), pct(s.a3below), fmt('a3gap', s.a3gap), pct(s.a3rec)],
      a4: () => [n(d.N, UN.orders), pct(s.a4share), plain(s.a4diff)],
      b1: () => [n(d.O, UN.offers), pct(s.b1lost), pct(s.b1rec), pct(s.win), plain(d.GPO)],
      b2: () => [n(d.O, UN.offers), pct(s.b2none), fmt('b2lift', s.b2lift), plain(d.GPO)],
      b3: () => [n(d.ACC, UN.acc), pct(s.b3dorm), pct(s.b3react), plain(s.b3gp)],
      b4: () => [n(d.ACC, UN.acc), pct(s.b4elig), pct(s.b4conv), plain(s.b4gp)],
      b5: () => [n(d.ACC, UN.acc), pct(s.b5risk), pct(s.b5kept), plain(s.b5gp)],
      c1: () => [eur(d.S), pct(s.c1aged), pct(s.c1rate), pct(s.c1clear)],
      c2: () => [eur(d.S), pct(s.freed), pct(s.store)],
      c3: () => [eur(m.liquidity), pct(s.fin)],
      d1: () => [n(d.N, UN.orders), plain(s.d1cost), pct(s.d1save)],
      d2: () => [nf(s.d2hires), plain(s.pcost)]
    })[id]().join(' × ');
  };
  const capTerms = (s, m) => `${m.hires ? '(' : ''}${nf(Math.round(m.d.HC))} ${t('roi_people_u')} × ${pct(s.time)}${m.hires ? ` − ${nf(m.hires)})` : ''} × ${plain(s.pcost)}`;

  // ------------------------------------------------------------------ markup
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // one input: label, value, slider, and under it the default, who knows the number, and a way back once it was changed
  const row = (i, cls = '') => `
    <div class="roi-r${cls}" data-k="${i.k}">
      <label for="roi-${i.k}">${esc(IL[i.k])}</label><output for="roi-${i.k}"></output>
      ${i.k === 'scope' ? `<div class="roi-seg roi-seg-s roi-scope" role="group" aria-label="${esc(U.scope_l)}"><button type="button" data-scope="100">${esc(U.whole)}</button><button type="button" data-scope="${M.PILOT_SCOPE}">${esc(U.pilot)}</button></div>` : ''}
      <input type="range" id="roi-${i.k}" min="${i.log ? 0 : i.min}" max="${i.log ? 1000 : i.max}" step="${i.log ? 1 : i.step}">
      <small><span class="roi-d"></span><span class="roi-chg" hidden><em>${esc(U.changed)}</em><button type="button" class="roi-rst" data-reset="${i.k}">${esc(U.reset)}</button></span></small>
    </div>`;
  const chip = tag => `<span class="roi-chip roi-chip-${tag}">${esc(TAG[tag])}</span>`;
  const meta = pairs => `<dl class="roi-lv-m">${pairs.map(([k, v, c = '']) => `<div><dt>${esc(k)}</dt><dd${c ? ` class="${c}"` : ''}>${esc(v)}</dd></div>`).join('')}</dl>`;
  // one line of the ledger: the name, the assumption that carries it, its value and its tag; it opens to its inputs
  const line = (id, { name, tag, sw, x, inputs, pairs }) => `
    <div class="roi-lv" data-lv="${id}">
      <div class="roi-lv-h">
        <button type="button" class="roi-lv-b" aria-expanded="false" aria-controls="roi-p-${id}">
          <span class="roi-lv-n">${esc(name)}</span><b class="roi-lv-v"></b>
          <span class="roi-lv-k"></span><span class="roi-lv-t">${tag ? chip(tag) : ''}<i class="ph-light ph-caret-down" aria-hidden="true"></i></span>
        </button>
        ${sw ? `<label class="roi-sw"><input type="checkbox" data-on="${id}" aria-label="${esc(fill(U.count, { n: name }))}"><span aria-hidden="true"></span></label>` : '<span class="roi-sw-0"></span>'}
      </div>
      <div class="roi-lv-p" id="roi-p-${id}" hidden>
        <p class="roi-lv-x">${esc(x)}</p>
        ${inputs.map(i => row(i)).join('')}
        ${meta(pairs)}
      </div>
    </div>`;
  const lever = l => line(l.id, { name: LV[l.id].n, tag: l.t, sw: true, x: LV[l.id].x, inputs: inputsOf(l.id),
    pairs: [[U.formula, LV[l.id].f], [U.calc, '', 'roi-calc'], [U.owner, OWN[l.o]], [U.metric, LV[l.id].m]] });
  const group = g => `
    <details class="roi-grp" data-g="${g}">
      <summary><b>${g}</b><span>${esc(GRP[g])}</span><output></output></summary>
      ${M.LEVERS.filter(l => l.grp === g).map(lever).join('')}
    </details>`;
  const fact = (k, label) => `<div class="roi-f roi-f-${k}"><dt>${esc(label)}</dt><dd><b></b><small></small></dd></div>`;
  const sumRow = (k, label, cls = '') => `<li class="roi-s-${k}${cls}"><span>${esc(label)}</span><b></b></li>`;
  const first = M.IN.filter(i => i.first), rest = M.IN.filter(i => i.g === 'co' && !i.first);

  host.innerHTML = `
    <div class="roi-sheet rv">
      <div class="roi-in">
        <div class="roi-seg roi-presets" role="radiogroup" aria-label="${esc(t('roi_presets_label'))}">
          ${t('roi_presets').map((n, i) => `<button type="button" role="radio" data-preset="${i}">${esc(n)}</button>`).join('')}
        </div>
        <p class="roi-kept" hidden>${esc(U.kept)}</p>
        <div class="roi-mini"><span></span><span></span></div>
        <fieldset class="roi-g roi-g1"><legend>${esc(t('roi_g1'))}</legend>${first.map(i => row(i)).join('')}</fieldset><i class="roi-b" aria-hidden="true"></i>
        <fieldset class="roi-g roi-g1 roi-gx" aria-label="${esc(t('roi_g1'))}">${rest.map(i => row(i, ' roi-x')).join('')}
          <div class="roi-dv roi-x"><p class="roi-h">${esc(U.derived)}</p><p class="roi-g-s">${esc(U.derived_s)}</p>
            <dl>${t('roi_dv').map(([k, n, f]) => `<div data-dv="${k}"><dt>${esc(n)}<small>${esc(f)}</small></dt><dd></dd></div>`).join('')}</dl></div>
        </fieldset>
        <button class="roi-more" type="button" aria-expanded="false" data-roi-more><span>${esc(U.more)}</span><i class="ph-light ph-caret-down" aria-hidden="true"></i></button>
        <details class="roi-ledger-w"><summary><span>${esc(U.ledger || t('roi_levers'))}</span><b class="roi-lw-v"></b></summary>
        <div class="roi-ledger">
          <div class="roi-lead-r"><p class="roi-lead">${esc(U.lead)}</p><button type="button" class="roi-all" data-roi-all aria-expanded="false"><span></span><i class="ph-light ph-caret-up-down" aria-hidden="true"></i></button></div>
          <p class="roi-bar2" aria-hidden="true"><span>${esc(t('roi_mini')[0])}</span><b></b></p>
          ${group('A')}${group('B')}
          ${line('hair', { name: IL.haircut, x: U.hair_tip, inputs: inputsOf('hair'), pairs: [[U.calc, '', 'roi-calc']] })}
          ${group('C')}${group('D')}
          <p class="roi-total"><span>${esc(U.hard)}</span><b></b></p>
          <p class="roi-beside-h">${esc(U.beside)}</p>
          <p class="roi-liq"><span>${esc(U.liq)}</span><b></b>${chip('cash')}</p>
          ${line('cap', { name: t('roi_cap'), tag: 'soft', x: '', inputs: inputsOf('cap'), pairs: [[U.calc, '', 'roi-calc'], [U.owner, OWN.sales]] })}
        </div>
        </details>
      </div>
      <div class="roi-side"><button class="roi-case" type="button" aria-expanded="false" aria-controls="roi-out"><span>${esc(t('roi_memo'))}</span><span class="roi-memo-c"></span></button><aside class="roi-out" id="roi-out">
        <div class="roi-memo">
        <p class="roi-memo-h"><span>${esc(t('roi_memo'))}</span><span class="roi-memo-c"></span></p>
        <p class="roi-verdict" aria-live="polite"></p>
        <dl class="roi-facts">${fact('val', t('roi_value'))}${fact('cash', t('roi_cash'))}</dl>
        <p class="roi-imp"></p>
        <details class="more roi-fold roi-fold-src"><summary>${esc(t('roi_levers'))}</summary>
        <div class="roi-blk roi-from">
          <ul class="roi-sum">
            ${sumRow('A', `A  ${GRP.A}`)}${sumRow('B', `B  ${GRP.B}`)}${sumRow('hair', IL.haircut, ' roi-s-min')}${sumRow('C', `C  ${GRP.C}`)}${sumRow('D', `D  ${GRP.D}`)}
            ${sumRow('hard', U.hard, ' roi-s-tot')}
          </ul>
          <p class="roi-beside-h">${esc(U.beside)}</p>
          <ul class="roi-sum roi-sum-b">${sumRow('liq', U.liq)}${sumRow('int', U.int)}</ul>
        </div>
        <div class="roi-blk roi-capb">
          <div><p class="roi-h">${esc(t('roi_cap'))}</p><p class="roi-cap-s"></p></div>
          <label class="roi-sw"><input type="checkbox" data-cap><span aria-hidden="true"></span>${esc(t('roi_cap_in'))}</label>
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
          <button type="button" data-roi-print="case"><i class="ph-light ph-printer" aria-hidden="true"></i><span>${esc(t('roi_print'))}</span></button>
          <button type="button" data-roi-print="check"><i class="ph-light ph-list-checks" aria-hidden="true"></i><span>${esc(U.check)}</span></button>
          <button type="button" data-roi-reset hidden><i class="ph-light ph-arrow-counter-clockwise" aria-hidden="true"></i><span>${esc(U.reset_all)}</span></button>
          <p class="roi-free">${esc(t('roi_free'))}</p>
        </div>
        </div>
      </aside></div>
    </div>
    <p class="roi-note">${esc(t('roi_note'))}</p>
    <div class="roi-print" aria-hidden="true"></div>`;

  const q = s => host.querySelector(s), qa = s => [...host.querySelectorAll(s)];
  const rows = Object.fromEntries(M.IN.map(i => [i.k, { i, el: q(`.roi-r[data-k="${i.k}"]`), input: q(`#roi-${i.k}`) }]));
  const lines = Object.fromEntries(qa('.roi-lv').map(el => [el.dataset.lv, el]));
  const box = q('.roi-in'), more = q('[data-roi-more]');
  // (2026-12-11, Richard: "alles kollapsen") every fold starts closed; one button opens or closes them all
  const folds = () => qa('.roi-ledger-w, .roi-grp, .roi-fold-src'), allB = q('[data-roi-all]');
  const allSync = () => { const o = folds().every(d => d.open); allB.setAttribute('aria-expanded', String(o)); allB.querySelector('span').textContent = o ? U.fold_close : U.fold_open; };
  allB.addEventListener('click', () => { const o = !folds().every(d => d.open); folds().forEach(d => { d.open = o; }); allSync(); });
  folds().forEach(d => d.addEventListener('toggle', allSync)); allSync();

  // ------------------------------------------------------------------ state <-> controls
  function setControls() {
    M.IN.forEach(i => { rows[i.k].input.value = i.log ? fromRev(S[i.k]) : S[i.k]; });
    paint();
  }
  const own = () => M.changedKeys(S).length + M.switched(S).length > 0;
  function paint() {
    const m = M.model(S), range = M.range(S);
    M.IN.forEach(i => {
      const { el, input } = rows[i.k], v = S[i.k], text = fmt(i.k, v), ch = M.changed(S, i.k);
      el.querySelector('output').textContent = text;
      input.setAttribute('aria-valuetext', text);
      input.style.setProperty('--p', `${((input.value - input.min) / (input.max - input.min)) * 100}%`);
      el.querySelector('.roi-d').textContent = `${fill(U.def, { v: fmt(i.k, M.def(i.k, S.preset, S.rev)) })} · ${OWN[ownerOf(i.k)]}`;
      el.querySelector('.roi-chg').hidden = !ch; el.classList.toggle('chg', ch);
    });
    qa('[data-scope]').forEach(b => b.setAttribute('aria-pressed', String(+b.dataset.scope === S.scope)));
    qa('[data-preset]').forEach((b, n) => { const on = n === S.preset; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
    q('.roi-kept').hidden = !M.changedKeys(S).length;
    q('[data-cap]').checked = S.cap;
    q('[data-roi-reset]').hidden = !own() && !S.cap;

    // the derived chain
    const dv = { T: `${nf(Math.round(m.d.T))} ${UN.t}`, N: nf(Math.round(m.d.N)), GPO: plain(Math.round(m.d.GPO)), S: eur(m.d.S), ST: `${nf(Math.round(m.d.ST))} ${UN.t}`, O: nf(Math.round(m.d.O)) };
    qa('[data-dv]').forEach(el => { el.querySelector('dd').textContent = dv[el.dataset.dv]; });

    // the ledger
    const top = Math.max(1, ...M.LEVERS.map(l => m.lv[l.id]));
    M.LEVERS.forEach(l => {
      const el = lines[l.id], on = !!S.on[l.id], v = m.lv[l.id];
      el.classList.toggle('off', !on); el.querySelector('[data-on]').checked = on;
      el.querySelector('.roi-lv-v').textContent = on ? eur(v) : U.off;
      el.querySelector('.roi-lv-k').textContent = keyText(l.id);
      el.querySelector('.roi-lv-b').style.setProperty('--w', `${on ? (v / top) * 100 : 0}%`);
      el.querySelector('.roi-calc').textContent = `${terms(l.id, S, m)} = ${eur(M.F[l.id](S, m.d))}`;
      el.classList.toggle('chg', inputsOf(l.id).some(i => M.changed(S, i.k)) || on !== !!l.on);
    });
    qa('.roi-grp').forEach(el => { el.querySelector('summary output').textContent = eur(m.group[el.dataset.g]); });
    const hair = lines.hair;
    hair.querySelector('.roi-lv-v').textContent = eur(-m.haircut);
    hair.querySelector('.roi-lv-k').textContent = fill(U.hair_s, { p: pct(S.haircut) });
    hair.querySelector('.roi-calc').textContent = `(${eur(m.group.A)} + ${eur(m.group.B)}) × ${pct(S.haircut)} = ${eur(m.haircut)}`;
    hair.classList.toggle('chg', M.changed(S, 'haircut'));
    q('.roi-total b').textContent = eur(m.hard); q('.roi-lw-v').textContent = eur(m.hard);
    q('.roi-bar2 b').textContent = eur(m.value);
    q('.roi-liq b').textContent = eur(m.liquidity);
    const cap = lines.cap, capS = fill(t('roi_cap_s'), { f: nf(Math.round(m.capFte)), v: eur(m.capEur) });
    cap.querySelector('.roi-lv-v').textContent = eur(m.capEur);
    cap.querySelector('.roi-lv-k').textContent = fill(t('roi_time_v'), { n: nf(Math.round(DAY_MIN * S.time / 100)) });
    cap.querySelector('.roi-lv-x').textContent = `${capS}. ${fill(t('roi_time_h'), { p: pct(S.time) })}.${m.hires ? ` ${U.cap_hires}` : ''}`;
    cap.querySelector('.roi-calc').textContent = `${capTerms(S, m)} = ${eur(m.capEur)}`;
    cap.classList.toggle('chg', M.changed(S, 'time'));

    // the memo. The verdict is one sentence; every number in it comes from the model and the formatters above
    const verdict = q('.roi-verdict'); verdict.setAttribute('aria-live', 'off');
    verdict.innerHTML = fill(t('roi_verdict')[own() ? 2 : S.preset], { v: esc(eur(m.value)), w: esc(eur(m.wait)) });
    clearTimeout(paint.say); paint.say = setTimeout(() => { verdict.setAttribute('aria-live', 'polite'); verdict.innerHTML += ''; }, 600);
    const memoC = [fill(t('roi_memo_rev'), { r: eur(S.rev) }), S.scope < 100 ? fill(t('roi_memo_scope'), { x: pct(S.scope) }) : ''].filter(Boolean).join(' · ');
    qa('.roi-memo-c').forEach(el => { el.textContent = memoC; });
    const rangeS = fill(t('roi_value_s'), { a: eur(range[0]), b: eur(range[1]) }), valueL = S.scope < 100 ? U.value_scope : t('roi_value');
    q('.roi-f-val dt').textContent = valueL;
    const set = (k, b, s) => { q(`.roi-f-${k} b`).textContent = b; q(`.roi-f-${k} small`).textContent = s; };
    set('val', eur(m.value), rangeS);
    set('cash', eur(m.liquidity), t('roi_cash_s'));
    const gpShare = m.value / (m.d.R * m.d.gm) * 100;   // above a tenth of gross profit the page says so: the sliders allow more than anyone will measure
    q('.roi-imp').textContent = `${fill(U.implied, { r: pct(m.implied.rev, 1), p: nf(m.implied.pts, 2) })} ${fill(U.implied2, { o: nf(m.implied.orders, 1), m: plain(Math.round(m.implied.perOrder)) })}${gpShare > 10 && U.high ? ' ' + fill(U.high, { x: pct(gpShare, 0) }) : ''}`;
    const sums = { A: m.group.A, B: m.group.B, hair: -m.haircut, C: m.group.C, D: m.group.D, hard: m.hard, liq: m.liquidity, int: m.interest };
    Object.entries(sums).forEach(([k, v]) => { q(`.roi-s-${k} b`).textContent = eur(v); });
    q('.roi-s-hair span').textContent = `${IL.haircut}, ${pct(S.haircut)}`;
    q('.roi-cap-s').textContent = capS + (S.cap ? `, ${fill(t('roi_cap_on'), { v: eur(m.counted) })}` : '');
    q('.roi-capb').classList.toggle('on', S.cap);
    const cells = qa('.roi-yrs tbody tr');
    [m.val, m.net].forEach((arr, r) => [...cells[r].querySelectorAll('td')].forEach((td, i) => { td.textContent = eur(arr[i]); }));
    const mini = qa('.roi-mini span'), ml = t('roi_mini');
    mini[0].innerHTML = `${esc(ml[0])} <b>${esc(eur(m.value))}</b><small>${esc(rangeS)}</small>`;
    mini[1].innerHTML = `${esc(ml[1])} <b>${esc(eur(m.liquidity))}</b><small>${esc(t('roi_cash_s'))}</small>`;
  }
  // the rest of the company profile and the derived chain
  function open(all, scroll) {
    box.classList.toggle('all', all); more.setAttribute('aria-expanded', String(all));
    more.querySelector('span').textContent = all ? U.less : U.more;
    if (scroll && matchMedia('(max-width: 760px)').matches) q('.roi-b').scrollIntoView({ block: 'start' });
    else if (!all && scroll) box.scrollIntoView({ block: 'start' });
  }
  function fold(id, on) {
    const el = lines[id], b = el.querySelector('.roi-lv-b');
    b.setAttribute('aria-expanded', String(on)); el.querySelector('.roi-lv-p').hidden = !on; el.classList.toggle('open', on);
    // the sliders were laid out while hidden: their fill needs the real width only from the value, so nothing to measure
  }
  const preset = n => { S = M.withPreset(S, n); setControls(); };

  M.IN.forEach(i => rows[i.k].input.addEventListener('input', e => { const x = +e.target.value; if (i.k === 'rev') { M.setRev(S, toRev(x)); M.FOLLOW.forEach(k => { rows[k].input.value = S[k]; }); } else S[i.k] = x; paint(); })); // people and accounts follow the revenue until set
  host.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !host.contains(b)) return;
    if (b.dataset.preset) preset(+b.dataset.preset);
    else if (b.dataset.reset) { S[b.dataset.reset] = M.def(b.dataset.reset, S.preset, S.rev); setControls(); rows[b.dataset.reset].input.focus(); }
    else if (b.dataset.scope) { S.scope = +b.dataset.scope; setControls(); }
    else if (b.classList.contains('roi-lv-b')) fold(b.closest('.roi-lv').dataset.lv, b.getAttribute('aria-expanded') !== 'true');
    else if ('roiReset' in b.dataset) { S = M.defaults(S.preset); setControls(); }
    else if (b.dataset.roiPrint) print(b.dataset.roiPrint);
  });
  host.addEventListener('change', e => {
    const c = e.target; if (c.type !== 'checkbox') return;
    if (c.dataset.on) S.on[c.dataset.on] = c.checked; else if ('cap' in c.dataset) S.cap = c.checked;
    paint();
  });
  // the two cases are one radio group: arrow keys move and choose, Tab enters and leaves it once
  q('.roi-presets').addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!step) return;
    e.preventDefault(); const n = 1 - S.preset; preset(n); q(`[data-preset="${n}"]`).focus();
  });
  more.addEventListener('click', () => open(more.getAttribute('aria-expanded') !== 'true', true));

  // ------------------------------------------------------------------ share. The link carries only what differs from the defaults, nothing personal
  function link() {
    const u = new URL(location.href);
    u.search = ''; u.hash = 'roi';
    u.searchParams.set('roi', M.encode(S));
    return u.href;
  }
  const lb = q('[data-roi-link]');
  lb.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(link()); } catch (e) { history.replaceState(null, '', link()); }
    lb.querySelector('span').textContent = t('roi_copied');
    setTimeout(() => { lb.querySelector('span').textContent = t('roi_link'); }, 1800);
  });

  // ------------------------------------------------------------------ print: the value case, or the checklist for the value assessment
  // Both are written fresh into .roi-print, the only part of the section that prints (roi.css)
  const th = cols => `<thead><tr>${cols.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>`;
  const tr = (cells, cls = '') => `<tr${cls ? ` class="${cls}"` : ''}>${cells.map((c, i) => (i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`)).join('')}</tr>`;
  const caseName = () => (own() ? U.p_own : U.p_cases[S.preset]);
  const headP = title => `<header><h1>${esc(title)}</h1><p>${esc([caseName(), fill(t('roi_memo_rev'), { r: eur(S.rev) }), fill(U.scope_line, { x: pct(S.scope) }), new Date().toLocaleDateString(de ? 'de-DE' : zh ? 'zh-CN' : 'en-GB')].join(' · '))}</p></header>`;
  const footP = `<div class="pf"><p>${esc(U.foot)}</p><p>demandmatch.io · hello@demandmatch.io</p></div>`;
  function sheetCase() {
    const m = M.model(S), range = M.range(S), ch = M.changedKeys(S), sw = M.switched(S);
    const co = M.IN.filter(i => i.g === 'co').map(i => tr([IL[i.k], fmt(i.k, S[i.k]), OWN[ownerOf(i.k)]])).join('');
    const dv = { T: `${nf(Math.round(m.d.T))} ${UN.t}`, N: nf(Math.round(m.d.N)), GPO: plain(Math.round(m.d.GPO)), S: eur(m.d.S), ST: `${nf(Math.round(m.d.ST))} ${UN.t}`, O: nf(Math.round(m.d.O)) };
    const lev = M.GROUPS.map(g => tr([`${g}  ${GRP[g]}`, eur(m.group[g]), '', '', ''], 'g') +
      M.LEVERS.filter(l => l.grp === g).map(l => tr([`${LV[l.id].n} (${keyText(l.id)})`, S.on[l.id] ? eur(m.lv[l.id]) : U.off, TAG[l.t], OWN[l.o], LV[l.id].m])).join('') +
      (g === 'B' ? tr([`${IL.haircut}, ${pct(S.haircut)}`, eur(-m.haircut), '', '', '']) : '')).join('');
    return `${headP(U.p_h)}
      <section class="p2"><div><h2>${esc(U.p_totals)}</h2><table>
        ${tr([S.scope < 100 ? U.value_scope : t('roi_value'), eur(m.value)], 'tot')}
        ${tr([t('roi_presets').join(' / '), `${eur(range[0])} / ${eur(range[1])}`])}
        ${t('roi_years').map((y, i) => tr([y, eur(m.val[i])])).join('')}
        ${tr([U.p_wait, eur(m.wait)])}
        ${tr([U.liq, eur(m.liquidity)])}${tr([U.int, eur(m.interest)])}
        ${tr([t('roi_cap'), fill(t('roi_cap_s'), { f: nf(Math.round(m.capFte)), v: eur(m.capEur) }) + (S.cap ? `, ${fill(t('roi_cap_on'), { v: eur(m.counted) })}` : '')])}
      </table><p>${esc(q('.roi-imp').textContent)}</p><p>${esc(U.beside)}: ${esc(U.liq)}, ${esc(U.int)}, ${esc(t('roi_cap'))}.</p></div>
      <div><h2>${esc(U.p_company)}</h2><table>${co}${t('roi_dv').map(([k, n]) => tr([n, dv[k], U.derived])).join('')}</table></div></section>
      <h2>${esc(U.p_levers)}</h2><table class="lv">${th(U.p_cols)}<tbody>${lev}${tr([U.hard, eur(m.hard), '', '', ''], 'tot')}</tbody></table>
      <h2>${esc(U.p_changed)}</h2>${ch.length + sw.length ? `<ul>${ch.map(k => `<li>${esc(IL[k])}: ${esc(fmt(k, S[k]))} (${esc(fill(U.p_was, { v: fmt(k, M.def(k, S.preset, S.rev)) }))})</li>`).join('')}${sw.map(id => `<li>${esc(LV[id].n)}: ${esc(S.on[id] ? U.on : U.off)}</li>`).join('')}</ul>` : `<p>${esc(U.p_none)}</p>`}
      <h2>${esc(U.p_method)}</h2><ol class="how">${t('roi_formulas').map(f => `<li>${esc(f)}</li>`).join('')}</ol>${footP}`;
  }
  function sheetCheck() {
    const m = M.model(S);
    const block = (title, sub, ins) => `<tbody><tr class="g"><th scope="rowgroup" colspan="4">${esc(title)}${sub ? `<small>${esc(sub)}</small>` : ''}</th></tr>${ins.map(i => tr([IL[i.k], fmt(i.k, S[i.k]), fmt(i.k, M.def(i.k, S.preset, S.rev)), OWN[ownerOf(i.k)]], M.changed(S, i.k) ? 'chg' : '')).join('')}</tbody>`;
    return `${headP(U.check_h)}<p class="lead">${esc(U.check_s)}</p>
      <table class="ck">${th(U.c_cols)}
        ${block(U.p_company, '', inputsOf('co'))}
        ${M.LEVERS.map(l => block(`${LV[l.id].n} · ${S.on[l.id] ? eur(m.lv[l.id]) : U.off} · ${TAG[l.t]}`, `${U.c_metric}: ${LV[l.id].m}`, inputsOf(l.id))).join('')}
        ${block(IL.haircut, '', inputsOf('hair'))}${block(t('roi_cap'), `${TAG.soft}. ${fill(t('roi_time_h'), { p: pct(S.time) })}`, inputsOf('cap'))}
      </table>${footP}`;
  }
  const sheet = q('.roi-print');
  let printing = null;
  const fillPrint = mode => { printing = mode; sheet.dataset.mode = mode; sheet.innerHTML = mode === 'check' ? sheetCheck() : sheetCase(); };
  function print(mode) { fillPrint(mode); window.print(); }
  addEventListener('beforeprint', () => { if (!printing) fillPrint('case'); });   // the browser's own print command gives the value case
  addEventListener('afterprint', () => { printing = null; });

  const shared = new URLSearchParams(location.search).get('roi'), from = shared && M.decode(shared);
  if (from) {
    S = from;
    if (rest.some(i => M.changed(S, i.k))) open(true);
    // the levers the sender touched open, so the reader sees what was changed
    M.LEVERS.forEach(l => { if (inputsOf(l.id).some(i => M.changed(S, i.k))) fold(l.id, true); });
    if (M.changed(S, 'haircut')) fold('hair', true);
  }
  setControls();
  if (shared) requestAnimationFrame(() => document.getElementById('roi')?.scrollIntoView());

  // the reveal observer in site.js has already run, so this sheet reveals on its own
  const sheetEl = q('.roi-sheet');
  new IntersectionObserver(([e], io) => { if (e.isIntersecting) { sheetEl.classList.add('in'); io.disconnect(); } }, { rootMargin: '0px 0px -12% 0px' }).observe(sheetEl);
  // a memo taller than the window sticks by its bottom edge instead, so its last lines can always be read
  const out = q('.roi-out');
  const fit = () => { const h = out.offsetHeight; out.style.setProperty('--roi-top', `${Math.min(76, innerHeight - h - 16)}px`); };
  addEventListener('resize', fit); new ResizeObserver(fit).observe(out); fit();
  // PHONES (the feed, 2026-12-03): screen one is the heading, the two cases, the result and the three company figures.
  // Screen two starts at .roi-b, a snap point with its own dash on the rail (home-feed.js), exactly one screen below
  // the top: --roi-a is the height of screen one's content, the rest of that screen is margin. From there the profile,
  // the ledger and the value case scroll freely. The value case opens from a row (.roi-case); on wider screens that row
  // is hidden and the memo always shows
  const sec = document.getElementById('roi'), mark = q('.roi-b'), side = q('.roi-side'), caseB = q('.roi-case');
  const split = () => {
    const a = mark.getBoundingClientRect().top - sec.getBoundingClientRect().top - (parseFloat(getComputedStyle(mark).marginTop) || 0);
    sec.style.setProperty('--roi-a', `${Math.round(a)}px`);
  };
  new ResizeObserver(split).observe(q('.roi-g1')); sec.querySelector('.sec-h') && new ResizeObserver(split).observe(sec.querySelector('.sec-h'));
  addEventListener('resize', split); document.fonts?.ready.then(split);
  // COMPUTERS (hf-value.css): the heading and the steps are screen one, the calculator screen two. --roi-fa is how far
  // screen one's content reaches; the calculator starts one screen below the top
  const film = sec.querySelector('.roi-film');
  if (film) {
    const fa = () => { sec.style.setProperty('--roi-fa', `${Math.ceil(film.getBoundingClientRect().bottom + 8 - sec.getBoundingClientRect().top)}px`); };
    const ro = new ResizeObserver(fa); ro.observe(film); sec.querySelector('.sec-h') && ro.observe(sec.querySelector('.sec-h')); addEventListener('resize', fa); document.fonts?.ready.then(fa);
  }
  caseB.addEventListener('click', () => { const o = !side.classList.contains('open'); side.classList.toggle('open', o); caseB.setAttribute('aria-expanded', String(o)); });
  window.ROI = { model: M.model, get S() { return S; }, set S(v) { S = v; }, paint: setControls };   // paint: redraw after S was set from outside
})();
