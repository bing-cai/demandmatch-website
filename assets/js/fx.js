/* Extra motion, local try (Richard, 2026-12-19). Two effects: the key words of a section heading type themselves (the rest of the
   heading shows as before), and a deeper sky (sky.js reads window.dmFx). ?fx=off turns both off, ?fx=type or ?fx=sky shows one.
   No wording changes: the letters are wrapped while they play and the heading's own markup is put back afterwards. */
(() => {
  const q = new URLSearchParams(location.search).get('fx');
  const on = q === 'off' ? [] : q ? q.split(',') : ['type', 'sky'];
  window.dmFx = on;
  if (!on.includes('type') || matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  // the key words of each heading, per language, picked by hand (Chinese has no spaces, so no rule would work)
  const KEY = {
    en: { wb_diff_h: 'different', wb_uc_h: 'earns you margin', wb_silo_h: 'more than any person can know', wb_ops_h: "the board's numbers", roi_h: 'worth per year', wb_easy_h: 'Easy', wb_cu_h: 'two things', st_h: 'your decision', team_h: 'work with', td_h: 'one enterprise partner', faq_h: 'should know', end_h: 'already in your inbox' },
    de: { wb_diff_h: 'anders', wb_uc_h: 'Marge bringt', wb_silo_h: 'mehr Wissen, als ein Mensch haben kann', wb_ops_h: 'Zahlen des Vorstands', roi_h: 'pro Jahr wert', wb_easy_h: 'Einfach', wb_cu_h: 'Zwei Dinge', st_h: 'entscheiden Sie', team_h: 'arbeiten', ge_h: 'deutsche Unternehmen', td_h: 'Enterprise-Partner', faq_h: 'wissen sollten', end_h: 'liegt schon in Ihrem Postfach' },
    zh: { wb_diff_h: '不同之处', wb_uc_h: '赢得利润', wb_silo_h: '远超任何人所能掌握', wb_ops_h: '董事会的数字', roi_h: '每年值多少', wb_easy_h: '简单', wb_cu_h: '两样东西', st_h: '由您做决定', team_h: '与您合作', td_h: '企业合作伙伴', faq_h: '应该了解', end_h: '已经在收件箱里了' }
  };
  const lang = (document.documentElement.lang || 'en').slice(0, 2), keys = KEY[lang] || KEY.en;
  const seen = (el, fn) => { const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { io.disconnect(); fn(); } }), { rootMargin: '0px 0px -12% 0px' }); io.observe(el); };

  // wrap the letters of the key phrase only, whichever text nodes it spans
  const wrap = (h, phrase) => {
    const at = h.textContent.indexOf(phrase); if (at < 0) return [];
    const end = at + phrase.length, cs = [], ts = [], wk = document.createTreeWalker(h, NodeFilter.SHOW_TEXT); let t, pos = 0;
    while ((t = wk.nextNode())) ts.push(t);
    ts.forEach(t => {
      const s = pos, e = pos + t.nodeValue.length; pos = e;
      if (e <= at || s >= end) return;
      const f = document.createDocumentFragment();
      [...t.nodeValue].forEach((ch, i) => {
        if (s + i < at || s + i >= end || /\s/.test(ch)) return f.append(ch);
        const sp = document.createElement('span'); sp.className = 'fx-c'; sp.textContent = ch; f.append(sp); cs.push(sp);
      });
      t.replaceWith(f);
    });
    return cs;
  };
  const type = h => {
    const phrase = keys[h.dataset.t || h.dataset.th]; if (!phrase) return;
    const html = h.innerHTML, cs = wrap(h, phrase); if (!cs.length) return;
    const k = document.createElement('i'); k.className = 'fx-k'; k.setAttribute('aria-hidden', 'true');
    const per = Math.max(1, Math.ceil(cs.length / 14)); let i = 0; // at most 14 ticks of 40ms
    const tick = () => {
      if (!cs[0].isConnected) return; // the language was switched meanwhile: the new words stand
      for (let n = 0; n < per && i < cs.length; n++) cs[i++].classList.add('on');
      cs[i - 1].after(k);
      if (i < cs.length) setTimeout(tick, 40); else setTimeout(() => { if (cs[0].isConnected) h.innerHTML = html; }, 480);
    };
    seen(h, () => setTimeout(tick, 250)); // after the heading itself has risen in
  };
  const start = () => document.querySelectorAll('section .h2').forEach(h => { if (!h.closest('#hero') && h.getBoundingClientRect().top > innerHeight * .88) type(h); });
  document.readyState === 'complete' ? start() : addEventListener('load', start);
})();
