/* #roi, the value tree (2026-12-12, replaces roi.js on the main page). The same model (roi-model.js), drawn as a driver
   tree you can read in seconds: the 14 drivers on the left, each with its value bar and ONE slider for the thing
   DemandMatch changes; lines run from each driver into what it moves (revenue, margin, stock, cost) and from there into
   the value per year. Revenue, margin and stock are results here, never controls (Richard 2026-12-12: "the drivers are
   what make the difference"). The company itself (size, margin, stock) is one quiet sentence that opens to its sliders,
   because every driver is scaled by it.
   Rules that keep the picture honest (checked in check() below and in the page test):
   - the stacked bar under the value sums to the value: revenue and margin after the overlap haircut, stock, cost, and
     the freed capacity only when the visitor counts it
   - cash from stock (once) and interest saved stand beside the value, never in it
   - drivers sort by value inside their outcome, and only when a drag ends or the case switches, never during a drag
   Strings of its own are in VT below (EN/DE/ZH); the levers' explanations, formulas and owners come from site.js/zh.js. */
(() => {
  const host = document.getElementById('roi-app'), M = window.ROIModel; if (!host || !window.UI || !M) return;
  const t = k => window.UI.t(k), lang = window.UI.lang, de = lang === 'de', zh = lang === 'zh';
  const U = t('roi_u'), UN = t('roi_un'), LV = t('roi_lv'), IL = t('roi_i'), OWN = t('roi_own'), TAG = t('roi_tags'), GRP = t('roi_grp');

  const VT = {
    en: {
      co: 'Calculated for a wholesaler with {r} revenue, {m} gross margin and stock worth {s} of revenue.',
      co_b: 'Change', co_done: 'Done', co_more: 'More about your company', co_less: 'Less about your company',
      heads: ['What DemandMatch changes', 'What it moves', 'What it is worth'],
      heads_s: 'The number is each driver’s rank by value. Drag the ones you know.', grp_n: '{n} drivers',
      out: { B: ['More revenue', '+{p} revenue ({r} a year), counted as gross profit'], A: ['Better margin', '+{p} points of gross margin'],
             C: ['Less stock', '{c} of stock sold sooner'], D: ['Lower cost', 'Freight and hiring'] },
      drv: {
        a1: ['Faster price updates', '{v} sooner in your offers'], a2: ['Sell ahead of price cuts', '{v} of stock sold before a cut'],
        a3: ['Keep to price floors', '{v} of below-floor quotes fixed'], a4: ['Better-margin alternatives', '{v} of orders moved to the better option'],
        b1: ['Answer faster', '{v} of late-answer losses won back'], b2: ['Follow up every offer', '+{v} win rate on unchased offers'],
        b3: ['Win back dormant customers', '{v} of dormant customers buy again'], b4: ['Sell more to current customers', '{v} of eligible customers add a line'],
        b5: ['Keep customers', '{v} of at-risk customers kept'], c1: ['Fewer write-downs', '{v} of aged stock sold before write-down'],
        c2: ['Lower storage cost', '{v} of stock finds a buyer sooner'], d1: ['Less freight', '{v} less freight per order'],
        d2: ['Hires you no longer need', '{v} planned hires not needed'], c3: ['Interest on freed cash', '{v} interest on the cash freed']
      },
      sort: ['By outcome', 'By value'], sort_l: 'Order of the drivers', pre: '{v} before the {p} overlap', not_added: 'not added',
      key: ['Revenue', 'Margin', 'Stock', 'Cost'],
      tot: 'Value per year', range: 'conservative {a} · upside {b}', hair: 'Overlap taken off revenue and margin ({p})',
      beside: 'Beside it, never added', cash: 'Cash from stock, once', int: 'Interest saved a year', cap: 'Freed time, {p} counted',
      yrs: ['Year 1', 'Year 2', 'Year 3'], yrs_s: 'Year 1 counts half: the team learns the tool.', more: 'Overlap and freed time',
      off: 'Not counted', count: 'Count it', def: 'default {v}', what: 'What happens', rank: 'Rank {n}',
      sr: 'Value per year {v}. Revenue {b}, margin {a}, stock {c}, cost {d}, minus {h} overlap.'
    },
    de: {
      co: 'Gerechnet für einen Großhändler mit {r} Umsatz, {m} Bruttomarge und einem Bestand von {s} des Umsatzes.',
      co_b: 'Ändern', co_done: 'Fertig', co_more: 'Mehr zu Ihrem Unternehmen', co_less: 'Weniger zu Ihrem Unternehmen',
      heads: ['Was DemandMatch verändert', 'Was es bewegt', 'Was es wert ist'],
      heads_s: 'Die Zahl ist der Rang des Hebels nach Wert. Verschieben Sie, was Sie kennen.', grp_n: '{n} Hebel',
      out: { B: ['Mehr Umsatz', '+{p} Umsatz ({r} pro Jahr), als Rohertrag gerechnet'], A: ['Bessere Marge', '+{p} Prozentpunkte Bruttomarge'],
             C: ['Weniger Bestand', '{c} Bestand früher verkauft'], D: ['Weniger Kosten', 'Fracht und Einstellungen'] },
      drv: {
        a1: ['Schnellere Preisanpassung', '{v} früher in Ihren Angeboten'], a2: ['Vor Preissenkungen verkaufen', '{v} des Bestands vor der Senkung verkauft'],
        a3: ['Preisuntergrenzen halten', '{v} der Angebote unter der Grenze korrigiert'], a4: ['Alternativen mit mehr Marge', '{v} der Aufträge auf die bessere Alternative'],
        b1: ['Schneller antworten', '{v} der Verluste durch späte Antworten zurück'], b2: ['Jedes Angebot nachfassen', '+{v} Abschlussquote bei nicht nachgefassten'],
        b3: ['Ruhende Kunden zurückgewinnen', '{v} der ruhenden Kunden kaufen wieder'], b4: ['Mehr an Bestandskunden verkaufen', '{v} der Kunden mit Potenzial kaufen mehr'],
        b5: ['Kunden halten', '{v} der gefährdeten Kunden gehalten'], c1: ['Weniger Abschreibungen', '{v} der alten Ware vor der Abschreibung verkauft'],
        c2: ['Weniger Lagerkosten', '{v} des Bestands findet früher einen Käufer'], d1: ['Weniger Fracht', '{v} weniger Fracht pro Auftrag'],
        d2: ['Vermiedene Einstellungen', '{v} geplante Stellen entfallen'], c3: ['Zinsen auf frei werdende Liquidität', '{v} Zins auf die frei werdende Liquidität']
      },
      sort: ['Nach Ergebnis', 'Nach Wert'], sort_l: 'Reihenfolge der Hebel', pre: '{v} vor {p} Abschlag', not_added: 'nicht addiert',
      key: ['Umsatz', 'Marge', 'Bestand', 'Kosten'],
      tot: 'Wert pro Jahr', range: 'vorsichtig {a} · ambitioniert {b}', hair: 'Abschlag für Überschneidungen bei Umsatz und Marge ({p})',
      beside: 'Daneben, nie addiert', cash: 'Liquidität aus Bestand, einmalig', int: 'Zinsersparnis pro Jahr', cap: 'Frei werdende Zeit, {p} gezählt',
      yrs: ['Jahr 1', 'Jahr 2', 'Jahr 3'], yrs_s: 'Jahr 1 zählt halb: Das Team lernt das Werkzeug.', more: 'Überschneidungen und frei werdende Zeit',
      off: 'Nicht gezählt', count: 'Mitzählen', def: 'Standard {v}', what: 'Was passiert', rank: 'Rang {n}',
      sr: 'Wert pro Jahr {v}. Umsatz {b}, Marge {a}, Bestand {c}, Kosten {d}, abzüglich {h} Überschneidung.'
    },
    zh: {
      co: '按一家年营收 {r}、毛利率 {m}、库存占营收 {s} 的批发商计算。',
      co_b: '修改', co_done: '完成', co_more: '更多公司数据', co_less: '收起公司数据',
      heads: ['DemandMatch 改变什么', '影响什么', '每年价值'],
      heads_s: '数字是各驱动因素按价值的排名。拖动您了解的那些。', grp_n: '{n} 个驱动因素',
      out: { B: ['更多营收', '营收 +{p}（每年 {r}），按毛利计'], A: ['更高毛利', '毛利率 +{p} 个百分点'],
             C: ['更少库存', '{c} 库存提前售出'], D: ['更低成本', '运费与招聘'] },
      drv: {
        a1: ['更快调价', '报价中提前 {v}'], a2: ['降价前售出', '{v} 库存在降价前售出'],
        a3: ['守住价格底线', '{v} 低于底线的报价被纠正'], a4: ['更高毛利的替代品', '{v} 订单改用更好的替代品'],
        b1: ['更快回复', '{v} 因回复慢而丢失的报价被赢回'], b2: ['跟进每份报价', '未跟进报价的成交率 +{v}'],
        b3: ['赢回沉睡客户', '{v} 沉睡客户再次购买'], b4: ['向现有客户多卖', '{v} 有潜力的客户增加产品线'],
        b5: ['留住客户', '{v} 有流失风险的客户被留住'], c1: ['更少减值', '{v} 老库存在减值前售出'],
        c2: ['更低仓储成本', '{v} 库存更早找到买家'], d1: ['更少运费', '每单运费降低 {v}'],
        d2: ['无需招聘的岗位', '{v} 个计划岗位无需招聘'], c3: ['释放现金的利息', '释放现金按 {v} 计息']
      },
      sort: ['按结果', '按价值'], sort_l: '驱动因素的排序', pre: '扣除 {p} 重叠前为 {v}', not_added: '不计入',
      key: ['营收', '毛利', '库存', '成本'],
      tot: '每年价值', range: '保守 {a} · 乐观 {b}', hair: '营收与毛利的重叠扣除（{p}）',
      beside: '另列，不计入', cash: '库存释放的现金，一次性', int: '每年节省利息', cap: '释放的时间，计入 {p}',
      yrs: ['第 1 年', '第 2 年', '第 3 年'], yrs_s: '第 1 年按一半计：团队需要时间熟悉工具。', more: '重叠与释放的时间',
      off: '不计入', count: '计入', def: '默认 {v}', what: '具体做法', rank: '第 {n} 位',
      sr: '每年价值 {v}。营收 {b}，毛利 {a}，库存 {c}，成本 {d}，减去重叠 {h}。'
    }
  };
  const X = VT[lang] || VT.en;

  // the one input per driver that DemandMatch moves; every other input of the lever is folded under its row
  const DRIVE = { a1: 'a1days', a2: 'a2share', a3: 'a3rec', a4: 'a4share', b1: 'b1rec', b2: 'b2lift', b3: 'b3react', b4: 'b4conv',
    b5: 'b5kept', c1: 'c1clear', c2: 'freed', c3: 'fin', d1: 'd1save', d2: 'd2hires' };
  // what each group moves, in the order the visitor reads them: revenue, margin, stock, cost
  const OUTS = ['B', 'A', 'C', 'D'];
  const DRIVERS = M.LEVERS;   // all 14; c3 (interest on freed cash) is shown under stock but stands beside the value: no rank, dashed line, not in the stack
  const cash = l => l.t === 'cash';

  // ------------------------------------------------------------------ number formats (as roi.js)
  const NF = {}, nf = (v, d = 0) => (NF[d] ||= new Intl.NumberFormat(de ? 'de-DE' : 'en-US', { minimumFractionDigits: d, maximumFractionDigits: d })).format(v);
  const big = (v, unitDe, unitEn) => { const d = v >= 100 ? 0 : 1; return de ? `${nf(v, d)} ${unitDe} €` : `€${nf(v, d)}${unitEn}`; };
  const plain = v => (de ? `${nf(v)} €` : zh ? `${nf(v)} 欧元` : `€${nf(v)}`);
  const zn = v => nf(v, Math.round(v * 10) % 10 ? 1 : 0);
  const eurZh = a => (a >= 1e8 ? `${zn(Math.round(a / 1e7) / 10)} 亿欧元` : a >= 999500 ? `${nf(Math.round(a / 1e5) * 10)} 万欧元` : a >= 1e4 ? `${zn(Math.round(a / 1000) / 10)} 万欧元` : `${nf(a >= 1000 ? Math.round(a / 1000) * 1000 : Math.round(a))} 欧元`);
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
  const UNIT = {
    eur: v => (v >= 1e8 ? eur(v) : plain(v)), pct, eurt: v => (de ? `${nf(v)} €/t` : zh ? `${nf(v)} 欧元/吨` : `€${nf(v)}/t`), n: v => nf(v),
    days: v => `${num(v)} ${UN.day[v === 1 ? 0 : 1]}`, pts: v => `${num(v)} ${UN.pts}`, x: v => `${nf(v)} ${UN.x}`
  };
  const fmt = (k, v) => (k === 'people' ? `${nf(v)} ${t('roi_people_u')}` : UNIT[M.BY[k].u](v));
  // one point, one day: the singular (the shared unit words are plural)
  const one = (k, v) => { const x = fmt(k, v); return v !== 1 ? x : x.replace(/\bPunkte\b/, 'Punkt').replace(/\bpoints\b/, 'point'); };
  const LOG = M.LOG;
  const toRev = x => { const r = LOG.min * Math.pow(LOG.max / LOG.min, x / 1000); return r < 5e9 ? Math.round(r / 5e7) * 5e7 : Math.round(r / 5e8) * 5e8; };
  const fromRev = r => Math.round(1000 * Math.log(r / LOG.min) / Math.log(LOG.max / LOG.min));
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  let S = M.defaults(0);
  const ownerOf = k => { const i = M.BY[k]; return i.o || M.LEVERS.find(l => l.id === i.g)?.o || (i.g === 'cap' ? 'sales' : 'fin'); };
  const inputsOf = g => M.IN.filter(i => i.g === g);
  const keyText = (id, s = S) => { const i = inputsOf(id).find(x => x.key); return fill(LV[id].k, { v: i.k === 'd2hires' ? nf(s[i.k]) : fmt(i.k, s[i.k]) }); };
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

  // ------------------------------------------------------------------ markup
  const slider = (i, label = IL[i.k]) => `
    <div class="vt-in" data-k="${i.k}">
      <label for="vt-${i.k}">${esc(label)}</label><output for="vt-${i.k}"></output>
      <input type="range" id="vt-${i.k}" min="${i.log ? 0 : i.min}" max="${i.log ? 1000 : i.max}" step="${i.log ? 1 : i.step}">
      <small><span class="vt-def"></span><button type="button" class="vt-rst" data-reset="${i.k}" hidden>${esc(U.reset)}</button></small>
    </div>`;
  const meta = pairs => `<dl class="vt-meta">${pairs.map(([k, v, c = '']) => `<div><dt>${esc(k)}</dt><dd${c ? ` class="${c}"` : ''}>${esc(v)}</dd></div>`).join('')}</dl>`;
  const driver = l => {
    const k = DRIVE[l.id], i = M.BY[k];
    return `
    <div class="vt-r" data-lv="${l.id}" data-g="${l.grp}">
      <span class="vt-rk" aria-hidden="true"></span>
      <button type="button" class="vt-n" aria-expanded="false" aria-controls="vt-p-${l.id}"><span>${esc(X.drv[l.id][0])}</span><i class="ph-light ph-caret-down" aria-hidden="true"></i></button>
      <b class="vt-v"></b>
      <div class="vt-ctl">
        <input type="range" id="vt-${k}" data-drive="${l.id}" min="${i.min}" max="${i.max}" step="${i.step}" aria-label="${esc(X.drv[l.id][0])}">
        <label for="vt-${k}" class="vt-say"></label>
      </div>
      <span class="vt-bar" aria-hidden="true"><i></i></span>
      ${l.id === 'b5' ? `<label class="vt-sw"><input type="checkbox" data-on="${l.id}"><span aria-hidden="true"></span>${esc(X.count)}</label>` : ''}
      <div class="vt-p" id="vt-p-${l.id}" hidden>
        <p class="vt-x">${esc(LV[l.id].x)}</p>
        ${inputsOf(l.id).filter(x => x.k !== k).map(x => slider(x)).join('')}
        ${meta([[U.formula, LV[l.id].f], [U.calc, '', 'vt-calc'], [U.owner, OWN[l.o]], [U.metric, LV[l.id].m]])}
      </div>
    </div>`;
  };
  const out = g => `
    <div class="vt-o" data-g="${g}">
      <p class="vt-o-k">${esc(X.out[g][0])}</p>
      <b class="vt-o-v"></b>
      ${g === 'A' || g === 'B' ? '<small class="vt-o-pre"></small>' : ''}
      <span class="vt-o-bar" aria-hidden="true"><i></i></span>
      <small class="vt-o-s"></small>
    </div>`;
  const first = M.IN.filter(i => i.first), rest = M.IN.filter(i => i.g === 'co' && !i.first);

  host.innerHTML = `
    <div class="vt rv">
      <div class="vt-top">
        <p class="vt-co"><span class="vt-co-t"></span> <button type="button" class="vt-co-b" aria-expanded="false" aria-controls="vt-co-p"><span>${esc(X.co_b)}</span><i class="ph-light ph-pencil-simple" aria-hidden="true"></i></button></p>
        <div class="vt-case" role="radiogroup" aria-label="${esc(t('roi_presets_label'))}">
          ${t('roi_presets').map((n, i) => `<button type="button" role="radio" data-preset="${i}">${esc(n)}</button>`).join('')}
        </div>
      </div>
      <div class="vt-co-p" id="vt-co-p" hidden>
        <div class="vt-co-g">${first.map(i => slider(i)).join('')}</div>
        <details class="vt-co-x"><summary>${esc(X.co_more)}</summary><div class="vt-co-g">${rest.map(i => slider(i)).join('')}</div></details>
      </div>
      <div class="vt-heads"><p><b>${esc(X.heads[0])}</b><span>${esc(X.heads_s)}</span>
        <span class="vt-sort" role="radiogroup" aria-label="${esc(X.sort_l)}">${X.sort.map((n, i) => `<button type="button" role="radio" data-sort="${i ? 'rank' : 'tree'}" aria-checked="${!i}"${i ? ' tabindex="-1"' : ''}>${esc(n)}</button>`).join('')}</span></p><p><b>${esc(X.heads[1])}</b></p><p><b>${esc(X.heads[2])}</b></p></div>
      <div class="vt-tree">
        <svg class="vt-lines" aria-hidden="true"></svg>
        <div class="vt-drv">
          <div class="vt-flat"></div>
          ${OUTS.map((g, gi) => `<div class="vt-grp shut" data-g="${g}"><button type="button" class="vt-gh" aria-expanded="false" data-g="${g}"><span class="vt-gh-k"><b>${esc(X.out[g][0])}</b><small>${esc(fill(X.grp_n, { n: DRIVERS.filter(l => l.grp === g).length }))}</small></span><b class="vt-gh-v"></b><i class="vt-gh-c" aria-hidden="true"></i></button>${out(g).replace('vt-o"', 'vt-o vt-o-in"')}${DRIVERS.filter(l => l.grp === g).map(driver).join('')}</div>`).join('')}
        </div>
        <div class="vt-outs">${OUTS.map(out).join('')}</div>
        <div class="vt-tot">
          <p class="vt-t-k">${esc(X.tot)}</p>
          <p class="vt-t-v" aria-live="polite"><b></b></p>
          <small class="vt-t-r"></small>
          <div class="vt-stack" aria-hidden="true">${OUTS.map(g => `<i data-g="${g}"></i>`).join('')}<i data-g="cap"></i></div>
          <p class="vt-key" aria-hidden="true">${OUTS.map((g, i) => `<span data-g="${g}">${esc(X.key[i])}</span>`).join('')}</p>
          <p class="vt-hair"><span>${esc(fill(X.hair, { p: pct(S.haircut) }))}</span><b></b></p>
          <div class="vt-yrs" aria-hidden="true">${X.yrs.map(y => `<div><i></i><b></b><span>${esc(y)}</span></div>`).join('')}</div>
          <p class="vt-yrs-s">${esc(X.yrs_s)}</p>
          <p class="vt-bes-h">${esc(X.beside)}</p>
          <dl class="vt-bes"><div><dt>${esc(X.cash)}</dt><dd data-b="liq"></dd></div><div><dt>${esc(X.int)}</dt><dd data-b="int"></dd></div></dl>
          <details class="vt-more"><summary>${esc(X.more)}</summary>
            ${slider(M.BY.haircut)}
            <div class="vt-capb"><p class="vt-cap-s"></p><label class="vt-sw"><input type="checkbox" data-cap><span aria-hidden="true"></span>${esc(t('roi_cap_in'))}</label></div>
            ${slider(M.BY.time)}
          </details>
          <div class="vt-act">
            <button type="button" data-roi-link><i class="ph-light ph-link-simple" aria-hidden="true"></i><span>${esc(t('roi_link'))}</span></button>
            <button type="button" data-roi-print="case"><i class="ph-light ph-printer" aria-hidden="true"></i><span>${esc(t('roi_print'))}</span></button>
            <button type="button" data-roi-print="check"><i class="ph-light ph-list-checks" aria-hidden="true"></i><span>${esc(U.check)}</span></button>
            <button type="button" data-roi-reset hidden><i class="ph-light ph-arrow-counter-clockwise" aria-hidden="true"></i><span>${esc(U.reset_all)}</span></button>
          </div>
        </div>
      </div>
      <p class="vt-note">${esc(t('roi_note'))}</p>
    </div>
    <div class="roi-print" aria-hidden="true"></div>`;

  const q = s => host.querySelector(s), qa = s => [...host.querySelectorAll(s)];
  const tree = q('.vt-tree'), svg = q('.vt-lines'), drv = q('.vt-drv');
  const rowOf = Object.fromEntries(qa('.vt-r').map(el => [el.dataset.lv, el]));
  const inputs = Object.fromEntries(qa('input[type=range]').map(el => [el.id.slice(3), el]));

  // ------------------------------------------------------------------ the numbers the picture shows
  // pre-haircut group values per outcome; the haircut and the counted capacity are their own parts of the stack
  function figures() {
    const m = M.model(S), keep = 1 - S.haircut / 100;
    const seg = { B: m.group.B * keep, A: m.group.A * keep, C: m.group.C, D: m.group.D, cap: m.counted };
    return { m, keep, seg };
  }
  // the stack must add up to the value; if it ever does not, say so in the console (the page test reads it)
  const check = f => { const sum = Object.values(f.seg).reduce((a, b) => a + b, 0); if (Math.abs(sum - f.m.value) > 1) console.error('[vt] stack', sum, '≠ value', f.m.value); return sum; };

  const own = () => M.changedKeys(S).length + M.switched(S).length > 0;
  function setControls() {
    Object.entries(inputs).forEach(([k, el]) => { const i = M.BY[k]; el.value = i.log ? fromRev(S[k]) : S[k]; });
    paint(); sort(); requestAnimationFrame(draw);
  }
  let scaleTop = 0;     // the bar scale: the biggest driver at the last sort, so bars grow and shrink during a drag
  function paint() {
    const f = figures(), m = f.m, range = M.range(S);
    // every slider: value, fill, the default tick, and a way back
    Object.entries(inputs).forEach(([k, el]) => {
      const i = M.BY[k], v = S[k], text = fmt(k, v), dv = M.def(k, S.preset, S.rev), ch = M.changed(S, k);
      const p = x => ((i.log ? fromRev(x) : x) - el.min) / (el.max - el.min) * 100;
      el.setAttribute('aria-valuetext', text);
      el.style.setProperty('--pf', String(p(v) / 100)); el.style.setProperty('--df', String(p(dv) / 100));
      const box = el.closest('.vt-in');
      if (box) {
        box.querySelector('output').textContent = text;
        box.querySelector('.vt-def').textContent = `${fill(X.def, { v: fmt(k, dv) })} · ${OWN[ownerOf(k)]}`;
        box.querySelector('.vt-rst').hidden = !ch; box.classList.toggle('chg', ch);
      }
    });
    // the drivers
    if (!scaleTop) scaleTop = Math.max(1, ...DRIVERS.map(l => m.lv[l.id]));
    DRIVERS.forEach(l => {
      const el = rowOf[l.id], on = !!S.on[l.id], v = m.lv[l.id], k = DRIVE[l.id];
      el.classList.toggle('off', !on || v <= 0); el.classList.toggle('cash', cash(l));
      el.querySelector('.vt-v').textContent = !on ? X.off : cash(l) ? `${eur(v)} · ${X.not_added}` : eur(v);
      el.querySelector('.vt-bar i').style.setProperty('--w', `${on ? Math.min(100, v / scaleTop * 100) : 0}%`);
      el.querySelector('.vt-say').innerHTML = fill(esc(X.drv[l.id][1]), { v: `<b>${esc(k === 'd2hires' ? nf(S[k]) : one(k, S[k]))}</b>` });
      const sw = el.querySelector('[data-on]'); if (sw) sw.checked = on;
      el.querySelector('.vt-calc').textContent = `${terms(l.id, S, m)} = ${eur(M.F[l.id](S, m.d))}`;
      el.classList.toggle('chg', inputsOf(l.id).some(i => M.changed(S, i.k)) || on !== !!l.on);
    });
    // the outcomes: each in euros, and in its own terms
    // A and B after the overlap haircut, so the four cards (and freed time, if counted) add up to the value;
    // the same basis as the printed value case (m.implied)
    const R = m.d.R, gm = m.d.gm, card = f.seg, top = Math.max(...OUTS.map(g => card[g]), 1);
    const sub = {
      B: fill(X.out.B[1], { p: pct(m.implied.rev, 1), r: eur(gm ? card.B / gm : 0) }),
      A: fill(X.out.A[1], { p: nf(m.implied.pts, 2) }),
      C: fill(X.out.C[1], { c: eur(m.liquidity) }),
      D: X.out.D[1]
    };
    qa('.vt-o').forEach(el => {
      const g = el.dataset.g;
      el.querySelector('.vt-o-v').textContent = eur(card[g]);
      el.querySelector('.vt-o-bar i').style.setProperty('--w', `${card[g] / top * 100}%`);
      const pre = el.querySelector('.vt-o-pre'); if (pre) pre.textContent = fill(X.pre, { v: eur(m.group[g]), p: pct(S.haircut) });
      el.querySelector('.vt-o-s').textContent = sub[g];
    });
    // the value: the number, the range, the stack, the overlap, the years, what stands beside it
    q('.vt-t-v b').textContent = eur(m.value);
    q('.vt-t-r').textContent = fill(X.range, { a: eur(range[0]), b: eur(range[1]) });
    const sum = check(f);
    qa('.vt-stack i').forEach(el => { el.style.flexGrow = String(Math.max(0, f.seg[el.dataset.g] / (sum || 1))); });
    q('.vt-hair span').textContent = fill(X.hair, { p: pct(S.haircut) });
    q('.vt-hair b').textContent = eur(-m.haircut);
    const yMax = Math.max(...m.val, 1);
    qa('.vt-yrs > div').forEach((el, i) => { el.querySelector('i').style.setProperty('--h', `${m.val[i] / yMax * 100}%`); el.querySelector('b').textContent = eur(m.val[i]); });
    q('[data-b="liq"]').textContent = eur(m.liquidity);
    q('[data-b="int"]').textContent = eur(m.interest);
    q('.vt-cap-s').textContent = fill(t('roi_cap_s'), { f: nf(Math.round(m.capFte)), v: eur(m.capEur) }) + (S.cap ? `, ${fill(t('roi_cap_on'), { v: eur(m.counted) })}` : '');
    q('[data-cap]').checked = S.cap;
    q('.vt-t-v').setAttribute('aria-label', fill(X.sr, { v: eur(m.value), b: eur(m.group.B), a: eur(m.group.A), c: eur(m.group.C), d: eur(m.group.D), h: eur(m.haircut) }));
    // the company sentence and the case
    q('.vt-co-t').textContent = fill(X.co, { r: eur(S.rev), m: pct(S.gm), s: pct(S.stock) });
    qa('[data-preset]').forEach((b, n) => { const on = n === S.preset; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
    q('[data-roi-reset]').hidden = !own() && !S.cap;
    paint.m = m; paint.f = f;
  }

  // ------------------------------------------------------------------ ranking: biggest first inside each outcome, a rank across all
  // Rows move with a short slide (FLIP). Never during a drag: on release, on a case switch, on a company change
  function sort() {
    const m = M.model(S);
    scaleTop = Math.max(1, ...DRIVERS.map(l => m.lv[l.id]));
    const val = l => (S.on[l.id] && !cash(l) ? m.lv[l.id] : -1);
    const ranked = [...DRIVERS].sort((a, b) => val(b) - val(a));
    const af = document.activeElement;
    ranked.forEach((l, i) => { const r = rowOf[l.id].querySelector('.vt-rk'); r.textContent = val(l) > 0 ? String(i + 1) : '–'; r.title = val(l) > 0 ? fill(X.rank, { n: i + 1 }) : ''; });
    const before = new Map(DRIVERS.map(l => [l.id, rowOf[l.id].getBoundingClientRect().top]));
    let moved = false;
    const put = (box, rows) => rows.forEach((r, i) => { const cur = [...box.querySelectorAll(':scope > .vt-r')]; if (cur[i] !== r) { moved = true; (cur[i] ? cur[i].before(r) : box.append(r)); } });
    if (mode === 'rank') put(q('.vt-flat'), ranked.map(l => rowOf[l.id]));
    else qa('.vt-grp').forEach(g => put(g, DRIVERS.filter(l => l.grp === g.dataset.g).sort((a, b) => val(b) - val(a)).map(l => rowOf[l.id])));
    // a row moved with the focus inside it: give the focus back, so arrow keys keep working
    if (af && host.contains(af) && document.activeElement !== af) af.focus({ preventScroll: true });
    paint();
    if (moved && !reduce.matches) DRIVERS.forEach(l => {
      const el = rowOf[l.id], dy = before.get(l.id) - el.getBoundingClientRect().top; if (!dy) return;
      el.animate([{ transform: `translateY(${dy}px)` }, { transform: 'none' }], { duration: 360, easing: 'cubic-bezier(.2, .8, .2, 1)' });
    });
    requestAnimationFrame(draw);
  }
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let mode = 'tree', sortT = 0;
  const setMode = n => {
    mode = n; q('.vt').classList.toggle('rank', n === 'rank');
    qa('[data-sort]').forEach(b => { const on = b.dataset.sort === n; b.setAttribute('aria-checked', String(on)); b.tabIndex = on ? 0 : -1; });
    sort();
  };

  // ------------------------------------------------------------------ the lines: driver bar -> outcome -> value
  // Computers only (the tree has three columns). Each outcome card sits level with its group of drivers; the lines are
  // drawn from the live boxes, so an opened row or a new font just redraws them
  const wide = matchMedia('(min-width: 1100px)');
  function place() {
    const outs = qa('.vt-outs .vt-o'), tb = tree.getBoundingClientRect(), tot = q('.vt-tot');
    // the value card sticks under the header, or by its bottom edge when it is taller than the window
    const hdr = parseFloat(getComputedStyle(document.body).getPropertyValue('--hdr')) || 88;
    tot.style.top = `${Math.min(hdr + 16, innerHeight - tot.offsetHeight - 16)}px`;
    if (!wide.matches || mode === 'rank') { outs.forEach(o => { o.style.top = ''; }); q('.vt-outs').style.minHeight = ''; return; }
    let floor = 0;
    outs.forEach(o => {
      const g = q(`.vt-grp[data-g="${o.dataset.g}"]`).getBoundingClientRect();
      const mid = (g.top + g.bottom) / 2 - tb.top, h = o.offsetHeight;
      const top = Math.max(floor, mid - h / 2); o.style.top = `${top}px`; floor = top + h + 14;
    });
    q('.vt-outs').style.minHeight = `${floor}px`;
  }
  function draw() {
    place();
    if (!wide.matches || mode === 'rank') { svg.innerHTML = ''; return; }
    const tb = tree.getBoundingClientRect(), m = paint.m || M.model(S);
    svg.setAttribute('viewBox', `0 0 ${tb.width} ${tb.height}`); svg.setAttribute('width', tb.width); svg.setAttribute('height', tb.height);
    const P = [], tot = q('.vt-tot').getBoundingClientRect(), stack = q('.vt-stack').getBoundingClientRect();
    OUTS.forEach((g, gi) => {
      const card = q(`.vt-outs .vt-o[data-g="${g}"]`).getBoundingClientRect();
      const rows = DRIVERS.filter(l => l.grp === g).map(l => rowOf[l.id]).filter(r => r.offsetParent).sort((a, b) => a.getBoundingClientRect().top - b.getBoundingClientRect().top);
      const gh = q(`.vt-gh[data-g="${g}"]`), ghv = gh.querySelector('.vt-gh-v'); ghv.textContent = q(`.vt-outs .vt-o[data-g="${g}"] .vt-o-v`).textContent;
      if (!rows.length) { const h = gh.getBoundingClientRect(), x2h = card.left - tb.left, cyh = (card.top + card.bottom) / 2 - tb.top, y1 = (h.top + h.bottom) / 2 - tb.top, x1 = h.right - tb.left, mxh = x1 + (x2h - x1) * .55;
        P.push(`<path class="vt-l" data-g="${g}" d="M${x1},${y1} C${mxh},${y1} ${mxh},${cyh} ${x2h},${cyh}"/>`); }
      const x2 = card.left - tb.left, cy = (card.top + card.bottom) / 2 - tb.top;
      rows.forEach((r, i) => {
        const bar = r.querySelector('.vt-bar').getBoundingClientRect(), fillEl = r.querySelector('.vt-bar i').getBoundingClientRect();
        const x1 = Math.max(fillEl.right, bar.left) - tb.left + 3, y1 = (bar.top + bar.bottom) / 2 - tb.top;
        const y2 = cy + (i - (rows.length - 1) / 2) * 5, mx = bar.right - tb.left + (x2 - (bar.right - tb.left)) * .55;
        const off = r.classList.contains('off') || r.classList.contains('cash');
        P.push(`<path class="vt-l${off ? ' off' : ''}" data-g="${g}" data-lv="${r.dataset.lv}" d="M${x1},${y1} H${bar.right - tb.left + 8} C${mx},${y1} ${mx},${y2} ${x2},${y2}"/>`);
      });
      // outcome -> value: into the value number's left edge, fanned a little
      const x3 = card.right - tb.left, x4 = tot.left - tb.left, y4 = (stack.top + stack.bottom) / 2 - tb.top + (gi - 1.5) * 3, mx2 = (x3 + x4) / 2;
      const w = Math.max(1.5, Math.min(7, (paint.f?.seg[g] ?? m.group[g]) / Math.max(1, m.value) * 14));
      P.push(`<path class="vt-l vt-l2" data-g="${g}" style="stroke-width:${w}px" d="M${x3},${cy} C${mx2},${cy} ${mx2},${y4} ${x4},${y4}"/>`);
    });
    svg.innerHTML = P.join('');
  }
  new ResizeObserver(() => requestAnimationFrame(draw)).observe(tree);
  addEventListener('resize', () => requestAnimationFrame(draw));
  // the value card is sticky on computers: while the tree scrolls past, the lines into it follow
  let ticking = false;
  addEventListener('scroll', () => { if (!wide.matches || ticking) return; ticking = true; requestAnimationFrame(() => { ticking = false; const r = tree.getBoundingClientRect(); if (r.bottom > 0 && r.top < innerHeight) draw(); }); }, { passive: true });
  document.fonts?.ready.then(() => requestAnimationFrame(draw));
  // phones and tablets: each outcome card heads its own group of drivers (.vt-o-in), the column of cards is hidden

  // a driver hovered or focused: its line and its outcome light up
  const hl = (id, on) => {
    const r = rowOf[id]; if (!r) return;
    svg.querySelectorAll(`[data-lv="${id}"], .vt-l2[data-g="${r.dataset.g}"]`).forEach(p => p.classList.toggle('hl', on));
    q(`.vt-outs .vt-o[data-g="${r.dataset.g}"]`)?.classList.toggle('hl', on);
  };
  drv.addEventListener('pointerover', e => { const r = e.target.closest('.vt-r'); if (r) hl(r.dataset.lv, true); });
  drv.addEventListener('pointerout', e => { const r = e.target.closest('.vt-r'); if (r && !r.contains(e.relatedTarget)) hl(r.dataset.lv, false); });
  drv.addEventListener('focusin', e => { const r = e.target.closest('.vt-r'); if (r) hl(r.dataset.lv, true); });
  drv.addEventListener('focusout', e => { const r = e.target.closest('.vt-r'); if (r && !r.contains(e.relatedTarget)) hl(r.dataset.lv, false); });

  // ------------------------------------------------------------------ input
  host.addEventListener('input', e => {
    const el = e.target; if (el.type !== 'range') return;
    const k = el.id.slice(3), x = +el.value;
    if (k === 'rev') M.setRev(S, toRev(x)); else S[k] = x;
    paint(); draw();
  });
  // a drag ends (or a key changed the value): now the order may change
  host.addEventListener('change', e => {
    const c = e.target;
    if (c.type === 'range') { M.FOLLOW.forEach(k => { inputs[k].value = S[k]; }); clearTimeout(sortT); sortT = setTimeout(sort, 450); return; }
    if (c.type !== 'checkbox') return;
    if (c.dataset.on) {
      S.on[c.dataset.on] = c.checked;
      // a driver at zero that is switched on gets something to count: one planned hire
      if (c.checked && c.dataset.on === 'd2' && !S.d2hires) { S.d2hires = 1; inputs.d2hires.value = 1; }
    } else if ('cap' in c.dataset) S.cap = c.checked;
    sort();
  });
  host.addEventListener('click', e => {
    const b = e.target.closest('button'); if (!b || !host.contains(b)) return;
    if (b.dataset.preset) { S = M.withPreset(S, +b.dataset.preset); setControls(); }
    else if (b.dataset.sort) setMode(b.dataset.sort);
    else if (b.dataset.reset) { const k = b.dataset.reset; S[k] = M.def(k, S.preset, S.rev); setControls(); inputs[k].focus(); }
    else if (b.classList.contains('vt-n')) {
      const o = b.getAttribute('aria-expanded') !== 'true', r = b.closest('.vt-r');
      b.setAttribute('aria-expanded', String(o)); r.querySelector('.vt-p').hidden = !o; r.classList.toggle('open', o);
    } else if (b.classList.contains('vt-co-b')) {
      const o = b.getAttribute('aria-expanded') !== 'true';
      b.setAttribute('aria-expanded', String(o)); q('.vt-co-p').hidden = !o; b.querySelector('span').textContent = o ? X.co_done : X.co_b;
    } else if ('roiReset' in b.dataset) { S = M.defaults(S.preset); setControls(); }
    else if (b.dataset.roiPrint) print(b.dataset.roiPrint);
  });
  q('.vt-sort').addEventListener('keydown', e => {
    if (!{ ArrowRight: 1, ArrowDown: 1, ArrowLeft: 1, ArrowUp: 1 }[e.key]) return;
    e.preventDefault(); const n = mode === 'tree' ? 'rank' : 'tree'; setMode(n); q(`[data-sort="${n}"]`).focus();
  });
  q('.vt-case').addEventListener('keydown', e => {
    const step = { ArrowRight: 1, ArrowDown: 1, ArrowLeft: -1, ArrowUp: -1 }[e.key]; if (!step) return;
    e.preventDefault(); const n = 1 - S.preset; S = M.withPreset(S, n); setControls(); q(`[data-preset="${n}"]`).focus();
  });

  // ------------------------------------------------------------------ share: only what differs from the defaults, nothing personal
  const link = () => { const u = new URL(location.href); u.search = ''; u.hash = 'roi'; u.searchParams.set('roi', M.encode(S)); return u.href; };
  const lb = q('[data-roi-link]');
  lb.addEventListener('click', async () => {
    try { await navigator.clipboard.writeText(link()); } catch (e) { history.replaceState(null, '', link()); }
    lb.querySelector('span').textContent = t('roi_copied');
    setTimeout(() => { lb.querySelector('span').textContent = t('roi_link'); }, 1800);
  });

  // ------------------------------------------------------------------ print: the value case, or the checklist (as roi.js; styles in roi.css)
  const th = cols => `<thead><tr>${cols.map(c => `<th scope="col">${esc(c)}</th>`).join('')}</tr></thead>`;
  const tr = (cells, cls = '') => `<tr${cls ? ` class="${cls}"` : ''}>${cells.map((c, i) => (i ? `<td>${esc(c)}</td>` : `<th scope="row">${esc(c)}</th>`)).join('')}</tr>`;
  const caseName = () => (own() ? U.p_own : U.p_cases[S.preset]);
  const headP = title => `<header><h1>${esc(title)}</h1><p>${esc([caseName(), fill(t('roi_memo_rev'), { r: eur(S.rev) }), fill(U.scope_line, { x: pct(S.scope) }), new Date().toLocaleDateString(de ? 'de-DE' : zh ? 'zh-CN' : 'en-GB')].join(' · '))}</p></header>`;
  const footP = `<div class="pf"><p>${esc(U.foot)}</p><p>demandmatch.io · hello@demandmatch.io</p></div>`;
  const implied = m => `${fill(U.implied, { r: pct(m.implied.rev, 1), p: nf(m.implied.pts, 2) })} ${fill(U.implied2, { o: nf(m.implied.orders, 1), m: plain(Math.round(m.implied.perOrder)) })}`;
  function sheetCase() {
    const m = M.model(S), range = M.range(S), ch = M.changedKeys(S), sw = M.switched(S);
    const co = M.IN.filter(i => i.g === 'co').map(i => tr([IL[i.k], fmt(i.k, S[i.k]), OWN[ownerOf(i.k)]])).join('');
    const lev = OUTS.map(g => tr([X.out[g][0], eur(m.group[g]), '', '', ''], 'g') +
      M.LEVERS.filter(l => l.grp === g).map(l => tr([`${X.drv[l.id]?.[0] || LV[l.id].n} (${keyText(l.id)})`, S.on[l.id] ? eur(m.lv[l.id]) : U.off, TAG[l.t], OWN[l.o], LV[l.id].m])).join('')).join('') +
      tr([`${IL.haircut}, ${pct(S.haircut)}`, eur(-m.haircut), '', '', '']);
    return `${headP(U.p_h)}
      <section class="p2"><div><h2>${esc(U.p_totals)}</h2><table>
        ${tr([S.scope < 100 ? U.value_scope : t('roi_value'), eur(m.value)], 'tot')}
        ${tr([t('roi_presets').join(' / '), `${eur(range[0])} / ${eur(range[1])}`])}
        ${t('roi_years').map((y, i) => tr([y, eur(m.val[i])])).join('')}
        ${tr([U.p_wait, eur(m.wait)])}
        ${tr([U.liq, eur(m.liquidity)])}${tr([U.int, eur(m.interest)])}
        ${tr([t('roi_cap'), fill(t('roi_cap_s'), { f: nf(Math.round(m.capFte)), v: eur(m.capEur) }) + (S.cap ? `, ${fill(t('roi_cap_on'), { v: eur(m.counted) })}` : '')])}
      </table><p>${esc(implied(m))}</p><p>${esc(U.beside)}: ${esc(U.liq)}, ${esc(U.int)}, ${esc(t('roi_cap'))}.</p></div>
      <div><h2>${esc(U.p_company)}</h2><table>${co}</table></div></section>
      <h2>${esc(U.p_levers)}</h2><table class="lv">${th(U.p_cols)}<tbody>${lev}${tr([U.hard, eur(m.hard), '', '', ''], 'tot')}</tbody></table>
      <h2>${esc(U.p_changed)}</h2>${ch.length + sw.length ? `<ul>${ch.map(k => `<li>${esc(IL[k])}: ${esc(fmt(k, S[k]))} (${esc(fill(U.p_was, { v: fmt(k, M.def(k, S.preset, S.rev)) }))})</li>`).join('')}${sw.map(id => `<li>${esc(LV[id].n)}: ${esc(S.on[id] ? U.on : U.off)}</li>`).join('')}</ul>` : `<p>${esc(U.p_none)}</p>`}
      <h2>${esc(U.p_method)}</h2><ol class="how">${t('roi_formulas').map(f => `<li>${esc(f)}</li>`).join('')}</ol>${footP}`;
  }
  function sheetCheck() {
    const m = M.model(S);
    const block = (title, sub, ins) => `<tbody><tr class="g"><th scope="rowgroup" colspan="4">${esc(title)}${sub ? `<small>${esc(sub)}</small>` : ''}</th></tr>${ins.map(i => tr([IL[i.k], fmt(i.k, S[i.k]), fmt(i.k, M.def(i.k, S.preset, S.rev)), OWN[ownerOf(i.k)]])).join('')}</tbody>`;
    return `${headP(U.check_h)}<p class="lead">${esc(U.check_s)}</p>
      <table class="ck">${th(U.c_cols)}
        ${block(U.p_company, '', inputsOf('co'))}
        ${M.LEVERS.map(l => block(`${X.drv[l.id]?.[0] || LV[l.id].n} · ${S.on[l.id] ? eur(m.lv[l.id]) : U.off} · ${TAG[l.t]}`, `${U.c_metric}: ${LV[l.id].m}`, inputsOf(l.id))).join('')}
        ${block(IL.haircut, '', inputsOf('hair'))}${block(t('roi_cap'), `${TAG.soft}. ${fill(t('roi_time_h'), { p: pct(S.time) })}`, inputsOf('cap'))}
      </table>${footP}`;
  }
  const sheet = q('.roi-print');
  let printing = null;
  const fillPrint = mode => { printing = mode; sheet.dataset.mode = mode; sheet.innerHTML = mode === 'check' ? sheetCheck() : sheetCase(); };
  function print(mode) { fillPrint(mode); window.print(); }
  addEventListener('beforeprint', () => { if (!printing) fillPrint('case'); });
  addEventListener('afterprint', () => { printing = null; });

  // ------------------------------------------------------------------ start: a shared link opens with the sender's numbers
  const shared = new URLSearchParams(location.search).get('roi'), from = shared && M.decode(shared);
  if (from) {
    S = from;
    if (M.changedKeys(S).some(k => M.BY[k].g === 'co')) { const b = q('.vt-co-b'); b.click(); if (rest.some(i => M.changed(S, i.k))) q('.vt-co-x').open = true; }
    DRIVERS.forEach(l => { if (inputsOf(l.id).some(i => i.k !== DRIVE[l.id] && M.changed(S, i.k))) rowOf[l.id].querySelector('.vt-n').click(); });
  }
  setControls();
  if (shared) requestAnimationFrame(() => document.getElementById('roi')?.scrollIntoView());

  // first sight: the bars grow and the lines draw once, by time, when the tree comes into view (never by scroll)
  const vt = q('.vt');
  new IntersectionObserver(([e], io) => { if (e.isIntersecting) { vt.classList.add('in'); io.disconnect(); } }, { threshold: .15 }).observe(tree);

  // the four groups fold (Richard, 2026-12-13: "vertically too long"). One is open at a time, the first to start with.
  // They open on a click or tap only (Richard, 2026-12-13: no more opening by themselves); hover was ruled out because the
  // rows move while groups open and close, so a hover would set off the next one. A click on an outcome card opens its group too
  const grps = qa('.vt-grp');
  let openG = -1, cyc = 0, stopped = false; // all groups start shut: the total and the four groups first, drivers on a click (Richard, 2026-12-16)
  const openOnly = i => {
    openG = i;
    grps.forEach((g, k) => { g.classList.toggle('shut', k !== i); g.querySelector('.vt-gh').setAttribute('aria-expanded', String(k === i)); });
    requestAnimationFrame(draw);
  };
  // keep the height of the tallest group open, so nothing below moves while they cycle
  const reserve = () => {
    drv.style.minHeight = ''; if (mode === 'rank' || openG < 0) return;
    const keep = openG; let hi = 0;
    grps.forEach((g, i) => { grps.forEach((h, k) => h.classList.toggle('shut', k !== i)); hi = Math.max(hi, drv.offsetHeight); });
    openOnly(keep); drv.style.minHeight = `${hi}px`;
  };
  const stop = () => { stopped = true; clearInterval(cyc); cyc = 0; };
  grps.forEach((g, i) => g.querySelector('.vt-gh').addEventListener('click', () => { stop(); openOnly(openG === i && !g.classList.contains('shut') ? -1 : i); }));
  ['pointerdown', 'keydown', 'input'].forEach(ev => host.addEventListener(ev, e => { if (!e.target.closest('.vt-gh')) stop(); }, { passive: true }));
  qa('[data-sort]').forEach(b => b.addEventListener('click', () => requestAnimationFrame(reserve)));
  addEventListener('resize', () => requestAnimationFrame(reserve));
  if (document.fonts) document.fonts.ready.then(reserve); else reserve();
  qa('.vt-outs .vt-o').forEach(o => o.addEventListener('click', () => { const i = grps.findIndex(g => g.dataset.g === o.dataset.g); if (i > -1) { stop(); openOnly(i); } }));
  addEventListener('beforeprint', () => grps.forEach(g => g.classList.remove('shut')));
  addEventListener('afterprint', () => openOnly(openG));
  window.ROI = { model: M.model, get S() { return S; }, set S(v) { S = v; }, paint: setControls };
})();
