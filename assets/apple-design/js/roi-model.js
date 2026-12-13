/* The value calculator's model: every input, every lever, the totals and the share link. No DOM in here, so the same
   file runs in the page (window.ROIModel, before roi.js) and in the tests (node --test tests/).

   The value is built bottom-up from 14 levers in four groups. Each lever is a formula over numbers somebody at the
   customer already knows; each input has a default, a unit and an owner (who knows the number).
     A  margin per tonne   a1 price-round lag, a2 selling ahead of a falling market, a3 price floors, a4 grade mix
     B  more orders        b1 response speed, b2 follow-ups, b3 dormant win-back, b4 cross-sell, b5 retention (off)
     C  inventory          c1 avoided write-downs, c2 storage cost, c3 interest on freed cash (cash, beside the value)
     D  cost               d1 freight, d2 avoided hires (0 by default)
   Rules: "value per year" sums the hard levers only. Cash (liquidity once, interest a year) and soft (freed capacity)
   stand beside it and are never added, except capacity at 25% when the visitor asks for it. A visible haircut (20%)
   comes off the sum of A and B for overlap. The scope scales revenue, accounts and headcount, so every lever is shown
   in scope. Year 1 counts half. */
(function (root, factory) {
  const m = factory();
  if (typeof module === 'object' && module.exports) module.exports = m; else root.ROIModel = m;
})(typeof self !== 'undefined' ? self : this, function () {
  const RAMP = .5, CAP_SHARE = .25, PILOT_SCOPE = 12.5;
  const LOG = { min: 1e9, max: 2e10 };   // revenue runs on a log scale, €1bn (where we start) to €20bn

  // u: unit (eur, pct, eurt = € per tonne, n = count, days, pts = percentage points, x = times a year)
  // o: owner. v: the default, or [cautious, expected]. g: 'co' = the company, first = on the first step
  const IN = [
    { k: 'rev', g: 'co', first: 1, u: 'eur', o: 'fin', v: 1.2e9, min: LOG.min, max: LOG.max, log: 1 },
    { k: 'gm', g: 'co', first: 1, u: 'pct', o: 'fin', v: 12, min: 5, max: 30, step: .5 },
    { k: 'stock', g: 'co', first: 1, u: 'pct', o: 'fin', v: 12, min: 5, max: 25, step: .5 },
    { k: 'people', g: 'co', u: 'n', o: 'sales', v: 400, min: 20, max: 7000, step: 10 },
    { k: 'order', g: 'co', u: 'eur', o: 'ctrl', v: 10000, min: 1000, max: 100000, step: 500 },
    { k: 'price', g: 'co', u: 'eurt', o: 'pricing', v: 1800, min: 500, max: 5000, step: 50 },
    { k: 'acc', g: 'co', u: 'n', o: 'sales', v: 6000, min: 500, max: 100000, step: 100 },
    { k: 'inq', g: 'co', u: 'pct', o: 'sales', v: 50, min: 10, max: 100, step: 5 },
    { k: 'win', g: 'co', u: 'pct', o: 'sales', v: 25, min: 5, max: 60, step: 1 },
    { k: 'wd', g: 'co', u: 'days', o: 'fixed', v: 250, min: 200, max: 260, step: 1 },
    { k: 'scope', g: 'co', u: 'pct', o: 'mgmt', v: 100, min: 5, max: 100, step: 2.5 },

    { k: 'a1open', g: 'a1', u: 'pct', v: [20, 20], min: 0, max: 50, step: 1 },
    { k: 'a1days', g: 'a1', u: 'days', v: [2, 4], min: 0, max: 10, step: .5, key: 1 },
    { k: 'a1inc', g: 'a1', u: 'eurt', v: [80, 120], min: 0, max: 300, step: 5 },
    { k: 'a1n', g: 'a1', u: 'x', v: [4, 6], min: 0, max: 12, step: 1 },

    { k: 'a2share', g: 'a2', u: 'pct', v: [2, 4], min: 0, max: 15, step: .5, key: 1 },
    { k: 'a2drop', g: 'a2', u: 'eurt', v: [60, 100], min: 0, max: 300, step: 5 },
    { k: 'a2n', g: 'a2', u: 'x', v: [2, 3], min: 0, max: 12, step: 1 },

    { k: 'a3below', g: 'a3', u: 'pct', v: [5, 10], min: 0, max: 30, step: 1, key: 1 },
    { k: 'a3gap', g: 'a3', u: 'eurt', v: [20, 30], min: 0, max: 100, step: 5 },
    { k: 'a3rec', g: 'a3', u: 'pct', v: [25, 40], min: 0, max: 100, step: 5 },

    { k: 'a4share', g: 'a4', u: 'pct', v: [1, 3], min: 0, max: 10, step: .5, key: 1 },
    { k: 'a4diff', g: 'a4', u: 'eur', v: [50, 100], min: 0, max: 500, step: 10 },

    { k: 'b1lost', g: 'b1', u: 'pct', v: [2, 3], min: 0, max: 15, step: .5, key: 1 },
    { k: 'b1rec', g: 'b1', u: 'pct', v: [15, 30], min: 0, max: 100, step: 5 },

    { k: 'b2none', g: 'b2', u: 'pct', v: [20, 30], min: 0, max: 80, step: 5, key: 1 },
    { k: 'b2lift', g: 'b2', u: 'pts', v: [.5, 1], min: 0, max: 5, step: .1 },

    { k: 'b3dorm', g: 'b3', u: 'pct', v: [10, 10], min: 0, max: 40, step: 1 },
    { k: 'b3react', g: 'b3', u: 'pct', v: [5, 8], min: 0, max: 30, step: 1, key: 1 },
    { k: 'b3gp', g: 'b3', u: 'eur', v: [10000, 10000], min: 1000, max: 50000, step: 500 },

    { k: 'b4elig', g: 'b4', u: 'pct', v: [20, 20], min: 0, max: 60, step: 1 },
    { k: 'b4conv', g: 'b4', u: 'pct', v: [2, 4], min: 0, max: 20, step: .5, key: 1 },
    { k: 'b4gp', g: 'b4', u: 'eur', v: [5000, 5000], min: 500, max: 30000, step: 500 },

    { k: 'b5risk', g: 'b5', u: 'pct', v: [5, 5], min: 0, max: 20, step: .5 },
    { k: 'b5kept', g: 'b5', u: 'pct', v: [2, 5], min: 0, max: 30, step: 1, key: 1 },
    { k: 'b5gp', g: 'b5', u: 'eur', v: [10000, 10000], min: 1000, max: 50000, step: 500 },

    { k: 'haircut', g: 'hair', u: 'pct', v: [20, 20], min: 0, max: 50, step: 1 },

    { k: 'c1aged', g: 'c1', u: 'pct', v: [15, 15], min: 0, max: 50, step: 1 },
    { k: 'c1rate', g: 'c1', u: 'pct', v: [20, 20], min: 0, max: 60, step: 1 },
    { k: 'c1clear', g: 'c1', u: 'pct', v: [10, 20], min: 0, max: 60, step: 1, key: 1 },

    { k: 'freed', g: 'c2', u: 'pct', v: [3.5, 10.5], min: 0, max: 20, step: .5, key: 1 },
    { k: 'store', g: 'c2', u: 'pct', v: [5, 5], min: 1, max: 15, step: .5 },

    { k: 'fin', g: 'c3', u: 'pct', v: [4.5, 4.5], min: 0, max: 12, step: .25, key: 1 },

    { k: 'd1cost', g: 'd1', u: 'eur', v: [250, 250], min: 50, max: 1500, step: 10 },
    { k: 'd1save', g: 'd1', u: 'pct', v: [1, 1.5], min: 0, max: 10, step: .25, key: 1 },

    { k: 'd2hires', g: 'd2', u: 'n', v: [0, 0], min: 0, max: 50, step: 1, key: 1 },
    { k: 'pcost', g: 'd2', u: 'eur', v: [85000, 85000], min: 50000, max: 150000, step: 1000 },

    { k: 'time', g: 'cap', u: 'pct', v: [10, 20], min: 0, max: 40, step: 1, key: 1 }
  ];
  const BY = Object.fromEntries(IN.map(i => [i.k, i]));

  // the levers. t: hard | cash | soft. o: owner. on: counted by default
  const LEVERS = [
    { id: 'a1', grp: 'A', t: 'hard', o: 'pricing', on: 1 },
    { id: 'a2', grp: 'A', t: 'hard', o: 'ctrl', on: 1 },
    { id: 'a3', grp: 'A', t: 'hard', o: 'sales', on: 1 },
    { id: 'a4', grp: 'A', t: 'hard', o: 'pm', on: 1 },
    { id: 'b1', grp: 'B', t: 'hard', o: 'sales', on: 1 },
    { id: 'b2', grp: 'B', t: 'hard', o: 'sales', on: 1 },
    { id: 'b3', grp: 'B', t: 'hard', o: 'sales', on: 1 },
    { id: 'b4', grp: 'B', t: 'hard', o: 'sales', on: 1 },
    { id: 'b5', grp: 'B', t: 'hard', o: 'sales', on: 0 },
    { id: 'c1', grp: 'C', t: 'hard', o: 'ctrl', on: 1 },
    { id: 'c2', grp: 'C', t: 'hard', o: 'log', on: 1 },
    { id: 'c3', grp: 'C', t: 'cash', o: 'fin', on: 1 },
    { id: 'd1', grp: 'D', t: 'hard', o: 'log', on: 1 },
    { id: 'd2', grp: 'D', t: 'hard', o: 'hr', on: 1 }
  ];
  const GROUPS = ['A', 'B', 'C', 'D'];
  const HAIRCUT_ON = ['A', 'B'];           // the groups the overlap haircut comes off

  // People in sales and active accounts follow the revenue until the visitor sets them: the page asks for three figures
  // only, and a company four times the size does not sell with the same 400 people to the same 6,000 accounts. Their
  // defaults are the standard company's (400 and 6,000 at €1.2bn) in proportion, rounded to the input's step.
  const FOLLOW = ['people', 'acc'];
  const def = (k, preset, rev) => {
    const i = BY[k], v = i.v;
    if (rev && FOLLOW.includes(k)) return Math.min(i.max, Math.max(i.min, Math.round(v * rev / BY.rev.v / i.step) * i.step));
    return Array.isArray(v) ? v[preset ? 1 : 0] : v;
  };
  function defaults(preset = 0) {
    const s = { preset: preset ? 1 : 0, cap: false, on: Object.fromEntries(LEVERS.map(l => [l.id, !!l.on])) };
    IN.forEach(i => { s[i.k] = def(i.k, preset); });
    return s;
  }
  const changed = (s, k) => s[k] !== def(k, s.preset, s.rev);
  // a new revenue: the figures that follow it move with it, unless the visitor has set them
  function setRev(s, rev) {
    const free = FOLLOW.filter(k => !changed(s, k));
    s.rev = rev; free.forEach(k => { s[k] = def(k, s.preset, rev); });
    return s;
  }
  const changedKeys = s => IN.filter(i => changed(s, i.k)).map(i => i.k);
  const switched = s => LEVERS.filter(l => !!s.on[l.id] !== !!l.on).map(l => l.id);
  // the other case: every default moves, every figure the visitor set stays
  function withPreset(s, preset) {
    const n = { ...s, on: { ...s.on }, preset: preset ? 1 : 0 };
    IN.forEach(i => { if (!changed(s, i.k)) n[i.k] = def(i.k, n.preset, s.rev); });
    return n;
  }
  const clamp = (k, v) => Math.min(BY[k].max, Math.max(BY[k].min, v));

  // ------------------------------------------------------------------ the chain of derived figures, in scope
  function derive(s) {
    const scope = s.scope / 100, gm = s.gm / 100;
    const R = s.rev * scope, ACC = s.acc * scope, HC = s.people * scope;
    const T = R / s.price;                       // tonnes a year
    const N = R / s.order;                       // orders a year
    const GPO = s.order * gm;                    // gross profit per order
    const S = R * s.stock / 100;                 // stock value
    const ST = S / (s.price * (1 - gm));         // tonnes in stock: stock is carried at cost
    const O = N * (s.inq / 100) / (s.win / 100); // offers a year
    return { scope, gm, R, ACC, HC, T, N, GPO, S, ST, O, perDay: T / s.wd };
  }

  // ------------------------------------------------------------------ one formula per lever (before the on/off switch)
  const P = v => v / 100;
  const F = {
    a1: (s, d) => d.perDay * P(s.a1open) * s.a1days * s.a1inc * s.a1n,
    a2: (s, d) => d.ST * P(s.a2share) * s.a2drop * s.a2n,
    a3: (s, d) => d.T * P(s.a3below) * s.a3gap * P(s.a3rec),
    a4: (s, d) => d.N * P(s.a4share) * s.a4diff,
    b1: (s, d) => d.O * P(s.b1lost) * P(s.b1rec) * P(s.win) * d.GPO,
    b2: (s, d) => d.O * P(s.b2none) * P(s.b2lift) * d.GPO,
    b3: (s, d) => d.ACC * P(s.b3dorm) * P(s.b3react) * s.b3gp,
    b4: (s, d) => d.ACC * P(s.b4elig) * P(s.b4conv) * s.b4gp,
    b5: (s, d) => d.ACC * P(s.b5risk) * P(s.b5kept) * s.b5gp,
    c1: (s, d) => d.S * P(s.c1aged) * P(s.c1rate) * P(s.c1clear),
    c2: (s, d) => d.S * P(s.freed) * P(s.store),               // physical storage only: capital cost lives in c3
    c3: (s, d) => d.S * P(s.freed) * P(s.fin),                 // interest a year on the cash freed once
    d1: (s, d) => d.N * s.d1cost * P(s.d1save),
    d2: s => s.d2hires * s.pcost
  };

  function model(s) {
    const d = derive(s), on = s.on || {};
    const lv = {}; LEVERS.forEach(l => { lv[l.id] = on[l.id] ? F[l.id](s, d) : 0; });
    const sumOf = f => LEVERS.filter(f).reduce((x, l) => x + lv[l.id], 0);
    const group = Object.fromEntries(GROUPS.map(g => [g, sumOf(l => l.grp === g && l.t === 'hard')]));
    const sub = group.A + group.B, haircut = sub * P(s.haircut);
    const hard = sub - haircut + group.C + group.D;
    // beside the value, never added
    const liquidity = d.S * P(s.freed);                          // once: the stock itself, sold earlier
    const interest = lv.c3;
    // freed capacity: hires already counted as avoided (d2) cannot be counted as capacity too
    const hires = on.d2 ? s.d2hires : 0;
    const capFte = Math.max(0, d.HC * P(s.time) - hires), capEur = capFte * s.pcost;
    const counted = s.cap ? capEur * CAP_SHARE : 0;
    const value = hard + counted;
    const keep = 1 - P(s.haircut);
    const implied = {
      rev: d.R ? group.B * keep / d.gm / d.R * 100 : 0,          // extra revenue, %
      pts: d.R ? group.A * keep / d.R * 100 : 0,                 // margin uplift, percentage points
      orders: d.HC && d.GPO ? group.B * keep / d.GPO / d.HC : 0  // extra orders per person in sales a year
    };
    implied.perOrder = implied.pts / 100 * s.order;              // margin uplift on an average order, €
    const val = [value * RAMP, value, value]; let cum = 0; const net = val.map(v => (cum += v));
    return { d, lv, group, sub, haircut, hard, value, counted, liquidity, interest, capFte, capEur, hires, implied, wait: value / 12, val, net };
  }
  // the same company in the two cases, for the range under the value
  const range = s => [0, 1].map(p => model(withPreset(s, p)).value);

  // ------------------------------------------------------------------ the share link: only what differs from the default
  // v3_<case>_<capacity>_<key>-<value>..., lever switches as on<id>-<0|1>. Nothing personal is in it
  function encode(s) {
    const parts = ['v3', s.preset ? 1 : 0, s.cap ? 1 : 0];
    changedKeys(s).forEach(k => parts.push(`${k}-${s[k]}`));
    switched(s).forEach(id => parts.push(`on${id}-${s.on[id] ? 1 : 0}`));
    return parts.join('_');
  }
  // links from the calculator before the levers: the company figures, the stock sold earlier and the time freed carry
  // over. Its extra revenue %, margin points and 9% holding cost have no counterpart here and fall to the defaults
  const V2 = ['rev', 'gm', 'stock', 'people', 'order', 'scope', 'hold', 'pcost', 'sales', 'margin', 'freed', 'time'];
  const V2_KEEP = ['rev', 'gm', 'stock', 'people', 'order', 'scope', 'pcost', 'freed', 'time'];
  function decode(str) {
    if (typeof str !== 'string') return null;
    const p = str.split('_');
    if (p[0] === 'v3') {
      const s = defaults(p[1] === '1' ? 1 : 0); s.cap = p[2] === '1';
      const pairs = p.slice(3), rv = pairs.find(x => x.startsWith('rev-'));
      if (rv && Number.isFinite(Number(rv.slice(4)))) setRev(s, clamp('rev', Number(rv.slice(4)))); // first, so what follows the revenue does
      pairs.forEach(x => {
        const i = x.indexOf('-'); if (i < 1) return;
        const k = x.slice(0, i), v = Number(x.slice(i + 1)); if (!Number.isFinite(v)) return;
        if (k === 'rev') return;
        if (BY[k]) s[k] = clamp(k, v);
        else if (k.startsWith('on') && k.slice(2) in s.on) s.on[k.slice(2)] = v === 1;
      });
      return s;
    }
    if (p[0] === 'v2') {
      const v = p.slice(1).map(Number);
      if (v.length !== V2.length + 2 || !v.every(Number.isFinite)) return null;
      const s = defaults(v[V2.length + 1] === 1 ? 1 : 0); s.cap = v[V2.length] === 1;
      V2.forEach((k, i) => { if (V2_KEEP.includes(k) && !(k === 'pcost' && v[i] === 84000)) s[k] = clamp(k, v[i]); });
      return s;
    }
    return null;
  }

  return { IN, BY, LEVERS, GROUPS, HAIRCUT_ON, LOG, RAMP, CAP_SHARE, PILOT_SCOPE, FOLLOW, F, def, setRev, defaults, changed, changedKeys, switched, withPreset, clamp, derive, model, range, encode, decode };
});
