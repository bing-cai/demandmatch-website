/* "Try our product" (2026-12-14, Richard agreed: a public taste, the full product behind a personal link). The window plays a
   40-second film of the real product with sample data (recorded from the /play build) while it is in view; people who prefer
   less motion get the poster and the play button. Below it, a request for one's own demo link: until a form service is
   set (ENDPOINT), it opens the visitor's email app with the request written out, like the fit check. */
(() => {
  const EMAIL = 'hello@demandmatch.io';
  const ENDPOINT = '';
  const lang = (document.documentElement.lang || 'en').slice(0, 2) === 'de' ? 'de' : 'en';

  const v = document.querySelector('.try-film');
  if (v) {
    v.poster = v.dataset.langSrc.replace('{lang}', lang);
    const src = v.dataset.src.replace('{lang}', lang);
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let loaded = false;
    const load = () => { if (!loaded) { loaded = true; v.src = src; } };
    v.addEventListener('play', load, { once: true });
    const io = new IntersectionObserver((es) => {
      for (const e of es) {
        if (e.isIntersecting && !still) { load(); v.play().catch(() => {}); }
        else if (!e.isIntersecting && !v.paused) v.pause();
      }
    }, { threshold: 0.4 });
    io.observe(v);
    // "See the product" (2026-12-16): the links to #tour start the film as they land on it
    document.querySelectorAll('a[href="#tour"]').forEach((l) => l.addEventListener('click', () => { load(); v.play().catch(() => {}); }));
  }

  const f = document.querySelector('[data-try-ask]');
  if (!f) return;
  const msg = f.querySelector('.try-msg');
  f.addEventListener('submit', async (e) => {
    e.preventDefault();
    const d = Object.fromEntries(new FormData(f));
    for (const k in d) d[k] = String(d[k]).trim();
    const ok = d.name && d.company && /^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(d.email);
    f.querySelectorAll('input').forEach((i) => i.setAttribute('aria-invalid', String(!i.value.trim() || (i.type === 'email' && !/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(i.value.trim())))));
    if (!ok) { msg.textContent = msgFor('need'); f.querySelector('[aria-invalid="true"]')?.focus(); return; }
    const subject = `${msgFor('subject')}: ${d.company}`;
    const body = `${msgFor('body')}\n\n${d.name}\n${d.company}\n${d.email}\n`;
    if (ENDPOINT) {
      try {
        const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ subject, ...d }) });
        if (r.ok) { msg.textContent = msgFor('sent'); f.reset(); return; }
      } catch (err) { /* falls back to the email app */ }
    }
    location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    msg.textContent = msgFor('sent');
  });
  function msgFor(k) { return f.querySelector(`[data-t="try_ask_${k}"]`)?.textContent || ''; }
})();
