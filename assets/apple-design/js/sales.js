/* The sales page: three small pieces of the product to touch.
   0. The laptop film (hero): a pause button for film.js.
   4. The request rack (#requests, now gone: its kinds of mail sit as tags on the use-case cards, #cases); kept for safety.
   1. The day (#day): a short film of a full wholesale day on a laptop; DemandMatch prepares 16 of 20, 4 stay with you.
   2. The offer screen (#trust): "Change a number in the draft" swaps the price in our reply for one the offer does not
      contain; the check fails and approval locks, as in the product. Pressed again, it is undone.
   All text comes from site.js (s_*), so the page stays in one language per file. */
(() => {
  const t = k => window.UI.t(k);

  // ---------------------------------------------------------------- the desk under the promise (fifth round, after vesence.com):
  // between the first screen and the desk's own snap point, --p runs from 0 to 1 and the desktop grows to the full width;
  // on phones (feed.css, 2026-12-03) the same run opens the desk from a card in the first screen to the full screen
  // 2026-12-08 (Richard, local try: "make nothing stick anymore, all the animation should run by themselves"): the desk is
  // no longer held under the header and --p no longer follows the scroll. Once most of the desk is in view it opens by
  // itself (about 1.4 s); when it has almost left the screen it closes again, so it opens again on the next visit.
  // grow(el, prop, media): prop runs from 0 to 1 on el by time (about 1.4 s) once most of el is in view, and back to 0
  // (quicker) when it has almost left or, coming back up, its top sits in the lower half of the screen; outside media or
  // with reduced motion it simply stands at 1
  const grow = (el, prop, media) => {
    const big = matchMedia(media), still = matchMedia('(prefers-reduced-motion: reduce)');
    const ease = x => 1 - Math.pow(1 - x, 4);
    let p = 0, from = 0, goal = 0, t0 = 0, raf = 0, q = 0;
    const paint = v => el.style.setProperty(prop, v.toFixed(4));
    const step = now => { raf = 0;
      const dur = goal ? 1400 : 500, k = Math.min(1, (now - t0) / dur);
      p = from + (goal - from) * ease(k); paint(p);
      if (k < 1) raf = requestAnimationFrame(step); };
    const to = g => { if (g === goal) return; goal = g; from = p; t0 = performance.now(); raf ||= requestAnimationFrame(step); };
    const check = () => { q = 0;
      if (!big.matches || still.matches) { cancelAnimationFrame(raf); raf = 0; goal = p = 1; paint(1); return; }
      const r = el.getBoundingClientRect(), scr = innerHeight - 64;
      const vis = (Math.min(r.bottom, innerHeight) - Math.max(r.top, 64)) / Math.max(1, Math.min(r.height, scr));
      to(goal ? (vis > .2 && r.top < 64 + scr * .5 ? 1 : 0) : (vis > .6 ? 1 : 0)); };
    paint(0);
    addEventListener('scroll', () => { q ||= requestAnimationFrame(check); }, { passive: true });
    addEventListener('resize', check); big.addEventListener?.('change', check); still.addEventListener?.('change', check); check();
  };
  const run = document.querySelector('.s-desk-run');
  if (run) grow(run, '--p', '(min-width: 1100px) and (min-height: 620px), (max-width: 760px)');
  // the product after "Everything on one list" (Richard 2026-12-08: "the screen gets big like in the hero, the background
  // black, click and try our product; scroll on and it goes on"): --g grows the window from the laptop's size to the full
  // width and turns the section black (sales-flow.css); computers only, phones show the film on black
  const prod = document.getElementById('product');
  if (prod) grow(prod, '--g', '(min-width: 1100px) and (min-height: 620px)');

  // ---------------------------------------------------------------- phones (feed.css, 2026-12-03): the page as a feed of screens.
  // The screen in view gets .here (its parts lift in), and a thin rail at the right edge shows which of the screens it is.
  {
    const phone = matchMedia('(max-width: 760px)');
    const marks = [document.querySelector('.s-hero > .hero'), document.querySelector('.s-desk-run'), ...document.querySelectorAll('main > section:not(.s-desk-run)'), document.querySelector('.foot')].filter(Boolean);
    const secs = [...document.querySelectorAll('main > section:not(.s-desk-run)')];
    // computers (Richard 2026-12-03: "make the side bar, and let it roll better"): the rail is a small navigation. Each
    // tick is a button to its screen with the screen's name beside it on hover, and an ink thumb rolls along the ticks
    // with the scroll itself instead of jumping from one to the next. On phones it stays a quiet indicator.
    const KEY = { cases: 's_nav_cases', systems: 's_nav_before', product: 's_nav_product', video: 's_nav_video', day: 's_nav_day', requests: 's_nav_req', value: 's_nav_value', faq: 's_nav_faq' };
    const lg = () => window.UI?.lang || document.documentElement.lang || 'de', de = () => lg() === 'de', W3 = (d, e, z) => (lg() === 'de' ? d : lg() === 'zh' ? z : e);
    const name = m => {
      if (m.matches('.s-hero > .hero')) return 'Start';
      if (m.matches('.s-desk-run')) return W3('Ihr Morgen', 'Your morning', '您的上午');
      if (m.matches('.foot')) return W3('Ende', 'End', '结尾');
      if (KEY[m.id] && window.UI?.t) return window.UI.t(KEY[m.id]);
      if (m.id === 'contact') return W3('Fit-Check', 'Fit check', '初谈');
      if (m.id === 'trust') return W3('Kontrolle', 'Control', '把关');
      const h = m.querySelector('h2'); return (h?.textContent || m.id).trim().replace(/\s+/g, ' ').slice(0, 34);
    };
    const rail = document.createElement('nav'); rail.className = 's-rail';
    rail.innerHTML = marks.map(() => '<button type="button" class="s-rail-b"><i></i><span></span></button>').join('') + '<b class="s-rail-k" aria-hidden="true"></b>';
    document.body.append(rail);
    const btns = [...rail.querySelectorAll('.s-rail-b')], thumb = rail.querySelector('.s-rail-k');
    const label = () => { rail.setAttribute('aria-label', W3('Abschnitte', 'Sections', '章节'));
      btns.forEach((b, k) => { const n = name(marks[k]); b.querySelector('span').textContent = n; b.setAttribute('aria-label', n); }); };
    label(); window.UI?.onLang?.(label);
    btns.forEach((b, k) => b.addEventListener('click', () => {
      const y = marks[k].getBoundingClientRect().top + scrollY - 64;
      scrollTo({ top: Math.max(0, y), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }));
    const ticks = btns;
    // the thumb: where between two ticks the page is, from the tops of the screens
    const roll = () => {
      const tops = marks.map(m => m.getBoundingClientRect().top - 64); let f = 0;
      for (let k = 0; k < tops.length; k++) { if (tops[k] <= 1) { const nx = tops[k + 1]; f = k + (nx != null && nx > 1 ? Math.min(1, -tops[k] / Math.max(1, nx - tops[k])) : 0); } }
      const a = btns[Math.floor(f)], b2 = btns[Math.min(btns.length - 1, Math.floor(f) + 1)]; if (!a) return;
      const ya = a.offsetTop + a.offsetHeight / 2, yb = b2.offsetTop + b2.offsetHeight / 2, y = ya + (yb - ya) * (f - Math.floor(f));
      thumb.style.transform = `translate3d(0, ${(y - thumb.offsetHeight / 2).toFixed(1)}px, 0)`;
    };
    let q = 0, cur = -1;
    const set = () => { q = 0;
      document.documentElement.classList.toggle('feed-on', phone.matches);
      roll();
      const line = 64 + innerHeight * .45;
      let i = 0; marks.forEach((m, k) => { if (m.getBoundingClientRect().top <= line) i = k; });
      // nothing snaps now (2026-12-08), so two screens can share the view: every section on screen is .here (its parts lift
      // in as it enters), and it lets go only once it is out of view, so the lift plays again on the next visit
      if (phone.matches) secs.forEach(s => { const r = s.getBoundingClientRect(); s.classList.toggle('here', r.top < innerHeight * .85 && r.bottom > 64 + 40); });
      if (i === cur) return; cur = i;
      ticks.forEach((t, k) => { t.classList.toggle('on', k === i); t.firstChild.classList.toggle('on', k === i); if (k === i) t.setAttribute('aria-current', 'true'); else t.removeAttribute('aria-current'); }); // the rail: on phones and computers (Richard 2026-12-03)
      if (!phone.matches) return;
      document.documentElement.classList.toggle('feed-end', i >= marks.length - 2); // the close and the footer: no thumb bar
    };
    addEventListener('scroll', () => { q ||= requestAnimationFrame(set); }, { passive: true });
    addEventListener('resize', () => { cur = -1; set(); }); phone.addEventListener?.('change', () => { cur = -1; set(); }); set();
  }

  // ---------------------------------------------------------------- 0. the laptop film (film.js plays it by itself and stops it
  // off screen): a pause button, since it runs longer than five seconds; with reduced motion it starts as a still frame
  const film = document.getElementById('film');
  const btn = document.querySelector('[data-film-toggle]');
  if (film && btn && film.hold) {
    let wanted = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sync = () => {
      film.hold(!wanted);
      btn.innerHTML = `<i class="ph-light ph-${wanted ? 'pause' : 'play'}" aria-hidden="true"></i>`;
      btn.setAttribute('aria-label', t(wanted ? 's_film_pause' : 's_film_play')); btn.title = btn.getAttribute('aria-label');
    };
    btn.addEventListener('click', () => { wanted = !wanted; sync(); });
    sync();
  }

  // a folded chapter opens again when a link, the menu or a button leads into it (audit: folded chapters swallowed CTAs)
  const unfold = sec => { if (!sec?.classList.contains('shut')) return; sec.classList.remove('shut'); sec.querySelector('.s-ch-x')?.setAttribute('aria-expanded', 'true'); };
  document.addEventListener('click', e => {
    const a = e.target.closest('a[href*="#"], [data-play-intro]'); if (!a) return;
    const id = a.hasAttribute('data-play-intro') ? 'video' : (a.getAttribute('href').split('#')[1] || '');
    if (id) unfold(document.getElementById(id)?.closest('section'));
  }, true);
  addEventListener('hashchange', () => unfold(document.getElementById(location.hash.slice(1))?.closest('section')));
  if (location.hash) unfold(document.getElementById(location.hash.slice(1))?.closest('section'));

  // ---------------------------------------------------------------- 0b. "Watch the video" (hero button, first path card): scroll to
  // the film and start it with sound. The play happens inside the click itself, so the browser counts it as the visitor's own
  document.addEventListener('click', e => {
    const a = e.target.closest('[data-play-intro]'); if (!a) return;
    const sec = document.getElementById('video'), frame = sec?.querySelector('.in-frame'); if (!frame) return;
    e.preventDefault();
    sec.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'center' });
    if (!frame.classList.contains('playing')) frame.querySelector('.in-play')?.click();
  });

  // ---------------------------------------------------------------- 1. the day: a short film of a full wholesale day on a laptop
  // (Remotion, 13_DemandMatch_Intro_Video/src/day). {lang} in data-src becomes de or en; phones (<= 720px) get the 4:5 cut
  // (day.<lang>.4x5.mp4) and its poster. It loads when it comes near, plays muted and looped only while in view and pauses
  // off screen; with reduced motion it stays on the poster (the end frame) until the button is pressed.
  const dayv = document.querySelector('[data-dayv]');
  if (dayv) {
    const v = dayv.querySelector('video'), btn = dayv.querySelector('[data-dayv-toggle]'), sum = dayv.querySelector('[data-dayv-sum]');
    const phone = matchMedia('(max-width: 720px)'), still = matchMedia('(prefers-reduced-motion: reduce)');
    const lang = () => (window.UI?.lang || document.documentElement.lang || 'de').slice(0, 2) === 'de' ? 'de' : 'en'; // Chinese pages show the English film
    const ALT = { de: 'Film: Ein Tag im Vertrieb füllt sich mit 20 Aufgaben. DemandMatch bereitet 16 davon vor, 4 bleiben bei Ihnen.',
                  en: 'Film: a day in sales fills up with 20 tasks. DemandMatch prepares 16 of them, 4 stay with you.' };
    let wanted = !still.matches, near = false, inView = false;
    const files = () => {
      const l = lang(), mp4 = dayv.dataset.src.replace('{lang}', l), dir = mp4.slice(0, mp4.lastIndexOf('/') + 1);
      return phone.matches ? { mp4: mp4.replace(/\.mp4$/, '.4x5.mp4'), poster: `${dir}day-${l}-4x5.webp`, w: 1080, h: 1350 }
                           : { mp4, poster: `${dir}day-${l}.webp`, w: 1920, h: 1080 };
    };
    const show = () => {
      const f = files();
      dayv.classList.toggle('tall', phone.matches);
      v.width = f.w; v.height = f.h; if (near) v.poster = f.poster; // the poster too waits until the film comes near
      v.setAttribute('aria-label', ALT[lang()]);
      // the summary under the film, counted from the day itself: "20 tasks in one day. DemandMatch prepares 16. 4 stay with you."
      const all = (t('s_busy') || []).flatMap(([, l]) => l), dm = all.filter(x => x[3]).length;
      sum.textContent = (t('s_busy_sum') || '').replace('{a}', all.length).replace('{b}', dm).replace('{c}', all.length - dm);
      if (near && v.getAttribute('src') !== f.mp4) { v.src = f.mp4; v.load(); }
      sync();
    };
    const label = () => {
      const on = !v.paused;
      btn.innerHTML = `<i class="ph-light ph-${on ? 'pause' : 'play'}" aria-hidden="true"></i>`;
      btn.setAttribute('aria-label', t(on ? 's_film_pause' : 's_film_play')); btn.title = btn.getAttribute('aria-label');
    };
    function sync() {
      if (wanted && inView && v.getAttribute('src')) { const pr = v.play(); if (pr) pr.catch(() => label()); } else v.pause();
      label();
    }
    v.addEventListener('play', label); v.addEventListener('pause', label);
    // a phone film that fails falls back to the 16:9 one
    v.addEventListener('error', () => { if (/\.4x5\.mp4$/.test(v.getAttribute('src') || '')) { v.src = v.getAttribute('src').replace(/\.4x5\.mp4$/, '.mp4'); v.load(); sync(); } });
    btn.hidden = false;
    btn.addEventListener('click', () => {
      wanted = v.paused;
      if (wanted && !v.getAttribute('src')) { near = true; show(); }
      inView = inView || wanted; sync();
    });
    new IntersectionObserver(([e]) => { if (e.isIntersecting && !near) { near = true; show(); } }, { rootMargin: '600px 0px' }).observe(dayv);
    new IntersectionObserver(([e]) => { inView = e.isIntersecting; sync(); }, { threshold: .35 }).observe(v);
    phone.addEventListener('change', show);
    still.addEventListener('change', () => { wanted = !still.matches; sync(); });
    window.UI?.onLang?.(show);
    show();
  }

  // ---------------------------------------------------------------- the section bars: fold a section down to its tag
  document.addEventListener('click', e => {
    const b = e.target.closest('.s-ch-x'); if (!b) return;
    const sec = b.closest('section'), open = b.getAttribute('aria-expanded') === 'true';
    b.setAttribute('aria-expanded', String(!open)); sec.classList.toggle('shut', open);
    if (open) sec.querySelectorAll('video').forEach(v => v.pause());
  });

  // ---------------------------------------------------------------- 4. the request rack: pick a tag, the label shows
  // what DemandMatch prepares for it (texts sit on the tag's data attributes, written by the build)
  const rack = document.querySelector('[data-rack]');
  if (rack) {
    const d = rack.querySelector('.s-rd'), tags = [...rack.querySelectorAll('.s-tag2')];
    const pick = b => {
      tags.forEach(x => x.setAttribute('aria-pressed', String(x === b)));
      d.style.setProperty('--c', `var(--${b.dataset.c})`);
      d.querySelector('[data-rd-h]').textContent = b.dataset.h;
      d.querySelector('[data-rd-p]').textContent = b.dataset.p;
      d.querySelector('[data-rd-a]').textContent = b.dataset.a;
      d.querySelector('.s-rd-att i').className = `ph-light ${/\.pdf$/.test(b.dataset.a) ? 'ph-file-pdf' : 'ph-database'}`;
      d.classList.remove('swap'); void d.offsetWidth; d.classList.add('swap');
      place(b);
      if (phone.matches && !small.matches && !feed.matches) d.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    };
    // phones: the label opens right under the row of the tag picked; wider screens keep it beside the rack
    const phone = matchMedia('(max-width: 1000px)');
    // small phones (2026-12-03, Richard: "a slider here", "everything on one phone screen"): the four groups are a sideways
    // slider and the label sits under it
    const small = matchMedia('(max-width: 720px)');
    const under = () => { const r = rack.querySelector('.s-rack-rows'), n = r.nextElementSibling; return n?.classList.contains('s-dots') ? n : r; }; // after the slider's dots
    // the phone feed (2026-12-03, Richard: "design it better"): the four groups are tabs over one card, the group's requests
    // are rows in it and the label opens right under the row picked
    const feed = matchMedia('(max-width: 760px)'), groups = [...rack.querySelectorAll('.s-rr')];
    const tabs = () => groups.forEach(g => { const h = g.querySelector('.s-rr-t'); if (feed.matches) { h.setAttribute('role', 'button'); h.tabIndex = 0; } else { h.removeAttribute('role'); h.removeAttribute('tabindex'); } });
    const place = b => {
      groups.forEach(g => g.classList.toggle('on', g === b.closest('.s-rr')));
      if (feed.matches) { if (d.previousElementSibling !== b) b.after(d); }
      else if (phone.matches && !small.matches) b.closest('.s-rr').after(d); else if (d.previousElementSibling !== under()) under().after(d);
    };
    feed.addEventListener('change', () => { tabs(); place(rack.querySelector('.s-tag2[aria-pressed="true"]')); }); tabs();
    const openTab = e => { const h = feed.matches && e.target.closest('.s-rr-t'); if (!h) return false; const g = h.closest('.s-rr'); if (!g.classList.contains('on')) pick(g.querySelector('.s-tag2')); return true; };
    rack.addEventListener('keydown', e => { if ((e.key === 'Enter' || e.key === ' ') && openTab(e)) e.preventDefault(); });
    small.addEventListener('change', () => place(rack.querySelector('.s-tag2[aria-pressed="true"]')));
    place(rack.querySelector('.s-tag2[aria-pressed="true"]'));
    phone.addEventListener('change', () => place(rack.querySelector('.s-tag2[aria-pressed="true"]')));
    rack.addEventListener('click', e => { if (openTab(e)) return; const b = e.target.closest('.s-tag2'); if (b) pick(b); });

    // the phone feed (2026-12-04, Richard: "swipeable left and right, with motion"): the card follows the finger sideways and
    // flies out, the next group's card comes in from the other side, its rows one after the other; arrows and a segment bar
    // under it; the first time the chapter is in view the card nudges once with a hand, to show it can be swiped
    const still = matchMedia('(prefers-reduced-motion: reduce)'), EASE = 'cubic-bezier(.16, 1, .3, 1)';
    const cur = () => Math.max(0, groups.findIndex(g => g.classList.contains('on')));
    const card = () => groups[cur()].querySelector('.s-rr-c');
    const nav = document.createElement('div'); nav.className = 's-rq-nav';
    nav.innerHTML = `<button class="s-rq-ar" type="button" data-d="-1" aria-label="${t('s_req_prev')}"><i class="ph-light ph-arrow-left" aria-hidden="true"></i></button>` +
      `<span class="s-rq-seg" aria-hidden="true">${groups.map(g => `<i style="--c:${g.style.getPropertyValue('--c')}"></i>`).join('')}</span>` +
      `<span class="s-rq-n" aria-hidden="true"></span>` +
      `<button class="s-rq-ar" type="button" data-d="1" aria-label="${t('s_req_next')}"><i class="ph-light ph-arrow-right" aria-hidden="true"></i></button>`;
    rack.append(nav);
    const sync = () => { const i = cur(); [...nav.querySelector('.s-rq-seg').children].forEach((x, k) => x.classList.toggle('on', k === i));
      nav.querySelector('.s-rq-n').textContent = `${String(i + 1).padStart(2, '0')} / ${String(groups.length).padStart(2, '0')}`;
      nav.style.setProperty('--c', groups[i].style.getPropertyValue('--c'));
      nav.querySelectorAll('.s-rq-ar').forEach(b => { b.disabled = (+b.dataset.d < 0 && i === 0) || (+b.dataset.d > 0 && i === groups.length - 1); }); };
    const enter = (g, dir) => {
      g.querySelectorAll('.s-tag2').forEach((b, k) => b.style.setProperty('--i', k));
      g.classList.remove('enter'); void g.offsetWidth; g.classList.add('enter');
      if (!still.matches && dir) g.querySelector('.s-rr-c').animate([{ transform: `translateX(${dir * 55}%) rotate(${dir * 2.5}deg)`, opacity: 0 }, { transform: 'none', opacity: 1 }], { duration: 480, easing: EASE });
      sync();
    };
    let busy = false;
    const back = (c, from) => { c.style.transform = ''; if (from && !still.matches) c.animate([{ transform: `translateX(${from}px) rotate(${from * .02}deg)` }, { transform: 'none' }], { duration: 420, easing: EASE }); };
    const to = (n, from = 0) => {
      const i = cur(), c = card(), dir = Math.sign(n - i);
      if (n < 0 || n >= groups.length || !dir) return back(c, from);
      if (busy) return; busy = true; hand(false);
      const done = () => { c.style.transform = ''; pick(groups[n].querySelector('.s-tag2')); enter(groups[n], dir); busy = false; };
      if (still.matches) return done();
      c.animate([{ transform: `translateX(${from}px) rotate(${from * .02}deg)`, opacity: 1 }, { transform: `translateX(${-dir * 110}%) rotate(${-dir * 4}deg)`, opacity: 0 }],
        { duration: from ? 200 : 240, easing: 'cubic-bezier(.4, 0, 1, 1)' }).finished.then(done, done);
    };
    nav.addEventListener('click', e => { const b = e.target.closest('.s-rq-ar'); if (b) to(cur() + +b.dataset.d); });
    // a tap on another tab: the same flight, in the direction of the tab
    rack.addEventListener('click', e => { const h = feed.matches && e.target.closest('.s-rr-t'); if (!h) return; const n = groups.indexOf(h.closest('.s-rr'));
      if (n !== cur()) { e.stopImmediatePropagation(); to(n); } }, true);
    rack.addEventListener('keydown', e => { if (!feed.matches || !/^Arrow(Left|Right)$/.test(e.key) || !e.target.closest('.s-rr-t, .s-tag2')) return; e.preventDefault(); to(cur() + (e.key === 'ArrowRight' ? 1 : -1)); });
    // the finger: sideways moves the card (rubber at the ends), up and down stays the page's
    let drag = null, dragged = false;
    rack.addEventListener('pointerdown', e => { if (!feed.matches || busy || e.button > 0 || e.target.closest('.s-rq-nav')) return; drag = { x: e.clientX, y: e.clientY, t: performance.now(), on: false, id: e.pointerId, dx: 0 }; });
    rack.addEventListener('pointermove', e => {
      if (!drag || e.pointerId !== drag.id) return;
      const dx = e.clientX - drag.x, dy = e.clientY - drag.y;
      if (!drag.on) { if (Math.abs(dx) > 10 && Math.abs(dx) > Math.abs(dy) * 1.2) { drag.on = true; drag.c = card(); drag.x = e.clientX; drag.t = performance.now(); hand(false); try { rack.setPointerCapture(e.pointerId); } catch (err) {} } else if (Math.abs(dy) > 10) drag = null; return; }
      const d = e.clientX - drag.x, i = cur(), edge = (d > 0 && i === 0) || (d < 0 && i === groups.length - 1);
      drag.dx = edge ? d * .28 : d; drag.v = (e.clientX - (drag.px ?? drag.x)) / Math.max(1, performance.now() - (drag.pt ?? drag.t)); drag.px = e.clientX; drag.pt = performance.now();
      drag.c.style.transform = `translateX(${drag.dx}px) rotate(${drag.dx * .02}deg)`;
    });
    const end = e => { if (!drag || e.pointerId !== drag.id) return; const d = drag; drag = null; if (!d.on) return;
      dragged = true; setTimeout(() => { dragged = false; }, 60);
      const w = d.c.offsetWidth, dir = (d.dx < -w * .22 || (d.v || 0) < -.45) ? 1 : (d.dx > w * .22 || (d.v || 0) > .45) ? -1 : 0;
      if (e.type === 'pointercancel' || !dir) back(d.c, d.dx); else to(cur() + dir, d.dx); };
    rack.addEventListener('pointerup', end); rack.addEventListener('pointercancel', end);
    rack.addEventListener('click', e => { if (dragged) { e.stopImmediatePropagation(); e.preventDefault(); } }, true);
    // the hand: once, the first time the chapter is mostly in view
    const handEl = document.createElement('span'); handEl.className = 's-rq-hand'; handEl.setAttribute('aria-hidden', 'true'); handEl.innerHTML = '<i class="ph-light ph-hand-tap"></i>';
    rack.append(handEl);
    let taught = false;
    function hand(on) { taught = taught || !on; rack.classList.toggle('teach', !!on); }
    if ('IntersectionObserver' in window) { const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting || taught || !feed.matches || still.matches) return; io.disconnect();
      setTimeout(() => { if (taught) return; rack.classList.add('teach'); const c = card();
        c.animate([{ transform: 'none' }, { transform: 'translateX(-38px) rotate(-1.2deg)', offset: .35 }, { transform: 'translateX(6px)', offset: .7 }, { transform: 'none' }], { duration: 1100, easing: 'ease-in-out', delay: 450 });
        setTimeout(() => hand(false), 2600); }, 500);
    }, { threshold: .6 }); io.observe(rack); }
    sync(); enter(groups[cur()], 0);
  }

  // ---------------------------------------------------------------- sideways sliders on phones (05 groups, 06 rules):
  // a row of dots under each one shows where you are; a tap on a dot goes there
  document.querySelectorAll('[data-slide]').forEach(sl => {
    sl.tabIndex = 0; // keyboard: arrow keys scroll the slider
    const items = [...sl.children].filter(x => !x.matches('.s-rd')), dots = document.createElement('div'); dots.className = 's-dots'; dots.setAttribute('aria-hidden', 'true');
    dots.innerHTML = items.map(() => '<i></i>').join(''); sl.after(dots);
    const mark = () => { const w = sl.clientWidth, i = Math.round(sl.scrollLeft / Math.max(1, items[0].getBoundingClientRect().width + 12)); [...dots.children].forEach((x, k) => x.classList.toggle('on', k === Math.min(items.length - 1, i))); };
    sl.addEventListener('scroll', mark, { passive: true }); mark();
    dots.addEventListener('click', e => { const k = [...dots.children].indexOf(e.target); if (k >= 0) items[k].scrollIntoView({ inline: 'start', block: 'nearest', behavior: 'smooth' }); });
  });

  // ---------------------------------------------------------------- 2. the checker
  const offer = document.querySelector('[data-offer]');
  if (offer) {
    const brk = offer.querySelector('[data-break]'), price = offer.querySelector('[data-price]'), chk = offer.querySelector('[data-chk]');
    const ok = offer.querySelector('[data-approve-demo]'), why = offer.querySelector('[data-why]');
    function set(broken) {
      offer.classList.toggle('broken', broken);
      brk.setAttribute('aria-pressed', String(broken));
      brk.querySelector('span').textContent = t(broken ? 's_of_fix' : 's_of_break');
      price.textContent = t(broken ? 's_of_pw' : 's_of_p');
      chk.innerHTML = `<i class="ph-light ph-${broken ? 'warning-circle' : 'check-circle'}" aria-hidden="true"></i><span>${t(broken ? 's_of_bad' : 's_of_ok')}</span>`;
      ok.disabled = broken; why.hidden = !broken;
      if (broken) { ok.classList.remove('done'); ok.innerHTML = `<span>${t('s_ok')}</span>`; }
    }
    brk.addEventListener('click', () => { set(brk.getAttribute('aria-pressed') !== 'true');
      // phones: the three panels are a slider; show the decision, where approval locks or opens again
      const sl = offer.querySelector('.s-offer'); if (matchMedia('(max-width: 720px)').matches) sl.scrollTo({ left: sl.scrollWidth, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' }); });
    ok.addEventListener('click', () => {
      if (ok.disabled || ok.classList.contains('done')) return;
      ok.classList.add('done');
      ok.innerHTML = `<i class="ph-light ph-check" aria-hidden="true"></i><span>${t('s_ok_done')}</span>`;
    });
  }

  // 07 on phones: each role's moment in the product builds itself when its card is in view, and again on the next visit
  // (feed.css .ui-run / .go); with reduced motion or on bigger screens it simply stands there
  const roles = document.querySelector('.s-roles2');
  if (roles && matchMedia('(max-width: 760px) and (prefers-reduced-motion: no-preference)').matches && 'IntersectionObserver' in window) {
    roles.classList.add('ui-run');
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.intersectionRatio >= .6) e.target.classList.add('go'); else if (!e.isIntersecting) e.target.classList.remove('go');
    }), { threshold: [0, .6] });
    roles.querySelectorAll('.s-rc').forEach(c => io.observe(c));
  }

})();
