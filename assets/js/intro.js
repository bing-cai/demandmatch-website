/* #intro (2026-12-16, Richard): Bing's English film on every page; subtitles in the page's language (German on /, Chinese on /zh/),
   always on where they are a translation. Before: one film per page language (Richard in German on /).
   Source project: ~/bing_richard/13_DemandMatch_Intro_Video (compositions Intro-16x9 / Intro-4x5, Intro-de-16x9 / Intro-de-4x5).
   On .in-frame (src/index.html), {lang} becomes de or en:
     data-src="assets/video/intro.{lang}.v9.mp4"             16:9, 1920x1080
     data-src-phone="assets/video/intro.{lang}.4x5.v9.mp4"   4:5, 1080x1350, for phones (the frame is 4:5 there)
     data-vtt="assets/video/intro.{lang}.vtt"                captions
   When a film changes, give it a new name (v4 ...): the CDN caches 10 minutes, and an iPhone that gets byte ranges of
   two versions of one file refuses to play it. If the phone film fails, the player falls back to the 16:9 one.
   The poster is a title card per language (poster-{lang}-v9.webp, -4x5 on phones). A tap anywhere on it plays with sound.
   AUTOPLAY ONCE: the first time a visitor scrolls the film into view it starts by itself, muted (the only way browsers allow
   it), with captions and a "Sound on" button that restarts it with sound. It counts as used only once it really plays
   (localStorage 'dm-intro-autoplay'); if the browser blocks it (iPhone Low Power Mode, data saver) the poster stays and the
   next visit tries again. After one autoplay it never starts by itself again. Never with reduced motion or blocked storage. */
(() => {
  const f = document.querySelector('.in-frame'); if (!f) return;
  // the page's language (de, en, zh) picks the poster and the subtitles; the film itself is always Bing's English one
  const lang = () => { const l = (window.UI?.lang || document.documentElement.lang || 'en').slice(0, 2); return l === 'de' || l === 'zh' ? l : 'en'; };
  const fill = s => (s || '').replace(/\{lang\}/g, 'en');
  const subs = () => lang() === 'en' ? 'assets/video/intro.en.vtt' : `assets/video/intro.en.${lang()}.vtt`;
  const translated = () => lang() !== 'en';
  const has = !!f.dataset.src;
  f.classList.toggle('has-video', has);
  const play = f.querySelector('.in-play');
  // the poster is a title card per language (poster-de / poster-en, 4:5 on phones)
  // (the headline lives in the image now, so the image carries it as alt text)
  const ALT = { de: 'Video: So funktioniert DemandMatch. Bing Cai, CEO, in einer Minute über das Problem, die Lösung und die Ergebnisse. Mit deutschen Untertiteln.',
                zh: '视频：了解 DemandMatch 如何运作。首席执行官 Bing Cai 用一分钟讲述问题、解决方案和成果。附中文字幕。',
                en: 'Video: See how DemandMatch works. Bing Cai, CEO, in one minute on the problem, the fix and the results.' };
  const LEN = { de: '1:04', en: '1:04', zh: '1:04' }; // length of each film
  const poster = () => {
    f.querySelectorAll('[data-lang-src]').forEach(el => {
      el[el.tagName === 'SOURCE' ? 'srcset' : 'src'] = (el.dataset.langSrc || '').replace(/\{lang\}/g, lang());
      if (el.tagName === 'IMG') el.alt = ALT[lang()];
    });
    const len = f.querySelector('.in-len'); if (len) len.textContent = LEN[lang()];
  };
  poster(); window.UI?.onLang?.(poster);
  if (!has) { play.disabled = true; return; }

  const SOUND = { de: 'Ton an', en: 'Sound on', zh: '开启声音' };
  const KEY = 'dm-intro-autoplay';
  let auto = null; // the pending or running autoplay: { timer, io }
  const endAuto = () => { if (!auto) return; clearTimeout(auto.timer); auto.io?.disconnect(); auto = null; };
  // phones on the sales page: the sound button and the captions sit UNDER the film, so they cover neither its logo nor its text
  const UNDER = document.body.classList.contains('sales-page') && matchMedia('(max-width: 760px)').matches;
  let under = null;
  if (UNDER) { under = document.createElement('div'); under.className = 'in-under'; under.innerHTML = '<p class="in-cap" aria-hidden="true"></p>'; f.after(under); }
  const cap = txt => { if (under) under.querySelector('.in-cap').textContent = txt; };
  const stop = () => { endAuto(); f.querySelector('.in-video')?.remove(); (under || f).querySelector('.in-unmute')?.remove(); cap(''); f.classList.remove('playing', 'big'); };

  // the player; muted + autoplay as attributes from the start, which is what iOS needs to allow a muted start
  const make = muted => {
    stop();
    const vtt = f.dataset.vtt ? f.dataset.vtt.slice(0, f.dataset.vtt.indexOf('assets/')) + subs() : ''; // keep the page's own path prefix (../, ../../)
    // English captions: on while it plays muted, a tap away otherwise. German and Chinese subtitles: always on.
    const track = vtt ? `<track kind="${translated() ? 'subtitles' : 'captions'}" srclang="${lang()}" label="${{ de: 'Deutsch', zh: '中文', en: 'English' }[lang()]}" src="${vtt}"${muted || translated() ? ' default' : ''}>` : '';
    const phone = matchMedia('(max-width: 720px)').matches && f.dataset.srcPhone;
    f.insertAdjacentHTML('beforeend', `<video class="in-video" src="${fill(phone ? f.dataset.srcPhone : f.dataset.src)}" controls playsinline preload="auto"${muted ? ' muted autoplay' : ''}>${track}</video>`);
    f.classList.add('playing');
    const v = f.querySelector('video');
    v.muted = muted;
    if (UNDER && muted) { const t = v.textTracks[0]; if (t) { t.mode = 'hidden'; t.addEventListener('cuechange', () => cap(t.mode === 'hidden' ? [...(t.activeCues || [])].map(c => c.text).join(' ') : '')); } }
    // the phone film fails: try the 16:9 one at the same point; that fails too: back to the poster, not a black box
    v.addEventListener('error', () => {
      if (phone && !v.dataset.fallback) {
        v.dataset.fallback = '1'; const at = v.currentTime || 0, run = !v.paused || !muted;
        v.src = fill(f.dataset.src); v.load();
        v.addEventListener('loadedmetadata', () => { if (at) v.currentTime = at; if (run) { const p = v.play(); if (p) p.catch(() => {}); } }, { once: true });
      } else if (v.isConnected) stop();
    });
    return v;
  };

  // the visitor pressed play: a fresh player with sound, started inside the tap
  const startByHand = () => {
    const v = make(false);
    f.classList.add('big'); // started by hand: the compact frame on the homepage takes the full width
    const p = v.play(); if (p) p.catch(() => {}); // if it is refused, the native controls stay to tap
    v.focus({ preventScroll: true });
  };
  play.addEventListener('click', startByHand);
  // a tap anywhere on the poster plays too
  f.addEventListener('click', e => { if (!f.classList.contains('playing') && !e.target.closest('.in-play')) startByHand(); });

  const startAuto = () => {
    const v = make(true);
    const a = auto = { timer: 0, io: null };
    let ok = false;
    const fail = () => { if (!ok && auto === a) stop(); }; // blocked: back to the poster, and the next visit tries again
    v.addEventListener('playing', () => {
      if (ok || auto !== a) return;
      ok = true; clearTimeout(a.timer);
      try { localStorage.setItem(KEY, '1'); } catch (err) {}
      (under || f).insertAdjacentHTML(under ? 'afterbegin' : 'beforeend', `<button class="in-unmute" type="button"><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z" fill="currentColor"/></svg></i><span>${SOUND[lang()]}</span></button>`);
      const btn = (under || f).querySelector('.in-unmute');
      const sound = () => { btn.remove(); endAuto(); const t = v.textTracks[0]; if (t && !translated()) t.mode = 'disabled'; cap(''); };
      btn.addEventListener('click', e => { e.stopPropagation(); f.classList.add('big'); v.muted = false; v.currentTime = 0; const p = v.play(); if (p) p.catch(() => {}); sound(); });
      v.addEventListener('volumechange', () => { if (!v.muted && btn.isConnected) sound(); });
      // while it runs muted, it pauses when scrolled away (it does not start again by itself)
      a.io = new IntersectionObserver(([e]) => { if (!e.isIntersecting && v.muted && !v.paused) v.pause(); }, { threshold: 0 });
      a.io.observe(f);
    }, { once: true });
    const p = v.play(); if (p) p.catch(fail);
    a.timer = setTimeout(fail, 8000); // a slow phone connection gets time to buffer
  };

  // autoplay once per browser, the first time the film is mostly in view
  let canStore = false, already = true;
  try { already = localStorage.getItem(KEY) === '1'; canStore = true; } catch (e) {}
  if (canStore && !already && !matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      if (!f.classList.contains('playing')) startAuto();
    }, { threshold: 0.6 });
    seen.observe(f);
    play.addEventListener('click', () => seen.disconnect(), { once: true }); // pressing play first means no autoplay later
  }

  // switching the language puts the poster back, so the next play has the other captions
  window.UI?.onLang?.(stop);
})();
