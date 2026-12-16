/* Motion through the whole page (2026-12-13, Richard: "animations throughout the entire page"). Each group below plays once, by time,
   when it scrolls into view: its parts come in one after another. Never scrubbed by scroll, never pinned. A thin bar at the top shows how
   far down the page you are. The look of the motion lives in the page's own sheet (arcade.css: stepped, retro; apple-design motion.css:
   smooth). Under reduced motion nothing is hidden and nothing moves. No libraries. */
(() => {
  const root = document.documentElement;
  if (!('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const GROUPS = '.wb-four, .wb-qs, .wb-rules, .wb-films, .wb-two, .wb-after, .wb-aes, .wb-far, .wb-steps, .wb-rl, .wb-pv-main, .wb-sw, .wb-back, .pl-st, .team-l, .faq-l, .close-in, .cta-row';
  const groups = [...document.querySelectorAll(GROUPS)];
  groups.forEach(g => { [...g.children].forEach((c, i) => c.style.setProperty('--mi', i)); g.classList.add('mo-g'); });
  // anything already above the fold or scrolled past (a #link jump) shows at once
  const io = new IntersectionObserver(es => es.forEach(e => {
    if (e.isIntersecting || e.boundingClientRect.bottom < 0) { e.target.classList.add('mo-in'); io.unobserve(e.target); }
  }), { rootMargin: '0px 0px -10% 0px', threshold: 0.12 });
  groups.forEach(g => io.observe(g));
  root.classList.add('mo');
  // a safety net: nothing may stay hidden if an observer never fires (printing, odd embeds)
  addEventListener('beforeprint', () => groups.forEach(g => g.classList.add('mo-in')));

  // how far down the page: a thin bar under the header's top edge
  const bar = document.createElement('div');
  bar.className = 'mo-prog'; bar.setAttribute('aria-hidden', 'true');
  document.body.append(bar);
  const stepped = root.classList.contains('mo-steps') || !!document.querySelector('link[href*="arcade.css"]');
  let ticking = false;
  const draw = () => {
    ticking = false;
    const max = document.documentElement.scrollHeight - innerHeight;
    let p = max > 0 ? Math.min(1, Math.max(0, scrollY / max)) : 0;
    if (stepped) p = Math.round(p * 48) / 48; // the retro look moves in whole blocks
    bar.style.transform = 'scaleX(' + p + ')';
  };
  addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(draw); } }, { passive: true });
  addEventListener('resize', draw, { passive: true });
  draw();
})();

/* Motion while the visitor uses the page (2026-12-13, Richard picked all six ideas from the canvas "Live animations while you use the
   site"). 1 cards lift and press, 2 the four inputs pulse into the engine: both CSS only (arcade.css / apple-design motion.css).
   Here: 3 matches keep happening in the engine card, 4 the calculator counts like a score, 5 approving an offer in the demo scores
   its gross profit, 6 the hero's match circles lean toward the cursor. Nothing loops forever; reduced motion runs none of it. */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const lang = (document.documentElement.lang || 'en').slice(0, 2);
  const T = {
    en: { n: 'Matched while you read', gp: 'Gross profit won', sent: 'Offer sent', offers: 'offers',
      p: [['Request: 2 t by Friday', 'Stock: 2.4 t in Hamburg'], ['Call: the usual reorder', 'Inbound: lands Tuesday'], ['Email: price for 500 pcs', 'Stock: 640 pcs'], ['Text: 3 pallets, urgent', 'Stock: the last 3 pallets'], ['Request: a sample', 'Stock: sample lot ready']] },
    de: { n: 'Zugeordnet, während Sie lesen', gp: 'Gewonnener Rohertrag', sent: 'Angebot gesendet', offers: 'Angebote',
      p: [['Anfrage: 2 t bis Freitag', 'Lager: 2,4 t in Hamburg'], ['Anruf: die übliche Nachbestellung', 'Zulauf: kommt Dienstag'], ['E-Mail: Preis für 500 Stück', 'Lager: 640 Stück'], ['SMS: 3 Paletten, eilig', 'Lager: die letzten 3 Paletten'], ['Anfrage: ein Muster', 'Lager: Musterlos bereit']] },
    zh: { n: '阅读期间已匹配', gp: '已赢得毛利', sent: '报价已发送', offers: '份报价',
      p: [['询价：周五前 2 吨', '库存：汉堡 2.4 吨'], ['来电：常规补货', '在途：周二到货'], ['邮件：500 件报价', '库存：640 件'], ['短信：3 托盘，加急', '库存：最后 3 托盘'], ['询价：样品', '库存：样品批次已备好']] }
  }[lang] || null;
  const L = T || { n: 'Matched while you read', gp: 'Gross profit won', sent: 'Offer sent', offers: 'offers', p: [] };
  const el = (tag, cls, txt) => { const e = document.createElement(tag); e.className = cls; if (txt != null) e.textContent = txt; return e; };

  // 3: in the engine card of "How it's different", a request and a stock line slide in and pair up, five times while in view
  const brain = document.querySelector('.wb-four .wb-brain');
  if (brain && L.p.length && !brain.hasAttribute('data-no-tick')) {
    const box = el('div', 'mo-tick'); box.setAttribute('aria-hidden', 'true');
    const a = el('span', 'mo-ta'), b = el('span', 'mo-tb'), cnt = el('small', 'mo-tn');
    box.append(a, b); brain.append(box, cnt);
    let i = 0, t = 0, seen = false;
    const step = () => {
      if (!seen || i >= L.p.length) { t = 0; return; }
      const [x, y] = L.p[i++];
      box.classList.remove('go', 'hit'); void box.offsetWidth;
      a.textContent = x; b.textContent = y; box.classList.add('go');
      setTimeout(() => { box.classList.add('hit'); cnt.textContent = L.n + ': ' + i; }, 700);
      t = setTimeout(step, 2600);
    };
    new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !t) t = setTimeout(step, 900); }, { threshold: .5 }).observe(brain);
  }

  // 4: the calculator's value per year bumps like a score and a +€ floats off it when a lever moves
  const tot = document.querySelector('#roi .vt-t-v');
  const num = s => { s = String(s || ''); const m = s.match(/(\d+(?:[.,]\d+)?)/); if (!m) return null; let v = parseFloat(m[1].replace(',', '.'));
    if (/万/.test(s)) v *= 10; else if (/m|mio/i.test(s)) v *= 1000; return v; }; // in thousands
  const short = k => { const a = Math.abs(k); const s = a >= 1000 ? (a / 1000).toFixed(1).replace(/\.0$/, '') + 'm' : Math.round(a) + 'k'; return (lang === 'de' ? s.replace('.', ',') : s); };
  if (tot) {
    let last = null, acc = 0, tm = 0;
    const read = () => num(tot.querySelector('b')?.textContent);
    setTimeout(() => { last = read(); }, 1500);
    document.querySelector('#roi')?.addEventListener('input', () => requestAnimationFrame(() => {
      const now = read(); if (now == null) return; if (last == null) { last = now; return; }
      acc += now - last; last = now; clearTimeout(tm);
      tm = setTimeout(() => {
        if (Math.abs(acc) < 1) { acc = 0; return; }
        const c = el('span', 'mo-coin ' + (acc > 0 ? 'up' : 'down'), (acc > 0 ? '+€' : '−€') + short(acc)); c.setAttribute('aria-hidden', 'true');
        tot.append(c); setTimeout(() => c.remove(), 1000); acc = 0;
        tot.classList.remove('mo-bump'); void tot.offsetWidth; tot.classList.add('mo-bump');
      }, 120);
    }));
  }

  // 5: in the product demo, sending an offer scores its gross profit
  const app = document.querySelector('[data-inline-app]');
  if (app) {
    let won = 0, n = 0; const score = el('div', 'mo-score'); score.setAttribute('aria-hidden', 'true');
    app.addEventListener('click', e => {
      const btn = e.target.closest('[data-act="send"], [data-act="sendall"], [data-act="docsend"]'); if (!btn) return;
      const ctx = (btn.closest('.bfa-detail, .mf, tr, .bfa-card') || app).textContent;
      const m = ctx.match(/(Gross profit|Rohertrag|毛利)[^€\d]{0,40}(€\s?\d+(?:[.,]\d+)?\s?(?:k|m|Mio\.?|Tsd\.?)?|\d+(?:[.,]\d+)?\s?(?:k|m|Mio\.?|Tsd\.?)?\s?€)/i);
      const k = m ? num(m[2]) : null; n++; if (k) won += k;
      const r = btn.getBoundingClientRect();
      const c = el('span', 'mo-coin up mo-fix', k ? '+€' + short(k) : L.sent); c.style.left = (r.left + r.width / 2) + 'px'; c.style.top = (r.top - 8) + 'px';
      document.body.append(c); setTimeout(() => c.remove(), 1000);
      score.textContent = (won ? L.gp + ': €' + short(won) + ' · ' : '') + n + ' ' + L.offers;
      if (!score.isConnected) app.append(score);
      score.classList.remove('mo-bump'); void score.offsetWidth; score.classList.add('mo-bump');
    }, true);
  }

  // 6: the hero's match circles lean toward the cursor, and the overlap grows near the middle (fine pointers only)
  const stage = document.querySelector('.vn-stage');
  if (stage && matchMedia('(hover: hover) and (pointer: fine)').matches) {
    const svg = stage.querySelector('.vn-rings'); let raf = 0, px = 0, py = 0;
    const set = (x, y) => { const near = Math.max(0, 1 - Math.hypot(x, y) * 2.2);
      svg.style.setProperty('--mx', (x * 14).toFixed(1) + 'px'); svg.style.setProperty('--my', (y * 10).toFixed(1) + 'px');
      svg.style.setProperty('--mn', near.toFixed(3)); };
    stage.addEventListener('pointermove', e => { const b = stage.getBoundingClientRect(); px = (e.clientX - b.left) / b.width - .5; py = (e.clientY - b.top) / b.height - .5;
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; set(px, py); }); });
    stage.addEventListener('pointerleave', () => set(0, 0));
  }
})();
