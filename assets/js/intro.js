/* #intro: Bing's one-minute film (English), with captions per page language. Source project: ~/bing_richard/13_DemandMatch_Intro_Video.
   On .in-frame (src/index.html):
     data-src="assets/video/intro.en.mp4"             16:9, 1920x1080
     data-src-phone="assets/video/intro.en.4x5.mp4"   4:5, 1080x1350, for phones (the frame is 4:5 there)
     data-vtt="assets/video/intro.{lang}.vtt"         captions; {lang} becomes de or en
   The poster is a title card per language (poster-{lang}.webp, -4x5 on phones). A click anywhere on it plays with sound.
   AUTOPLAY ONCE: the first time a visitor scrolls the film into view it starts by itself, once per browser (localStorage
   'dm-intro-autoplay'). Browsers only allow that muted, so it plays muted with captions and a "Sound on" button that
   restarts it from the top with sound. After that it never starts by itself again; the visitor presses play.
   No autoplay with reduced motion, or when storage is blocked (then "only once" can't be kept). */
(() => {
  const f = document.querySelector('.in-frame'); if (!f) return;
  const lang = () => (window.UI?.lang || document.documentElement.lang || 'en').slice(0, 2) === 'de' ? 'de' : 'en';
  const fill = s => (s || '').replace(/\{lang\}/g, lang());
  const has = !!f.dataset.src;
  f.classList.toggle('has-video', has);
  const play = f.querySelector('.in-play');
  // the poster is a title card per language (poster-de / poster-en, 4:5 on phones)
  // (the headline lives in the image now, so the image carries it as alt text)
  const ALT = { de: 'Video: So funktioniert DemandMatch. Bing Cai, CEO, in einer Minute über das Problem, die Lösung und die Ergebnisse.',
                en: 'Video: See how DemandMatch works. Bing Cai, CEO, in one minute on the problem, the fix and the results.' };
  const poster = () => f.querySelectorAll('[data-lang-src]').forEach(el => {
    el[el.tagName === 'SOURCE' ? 'srcset' : 'src'] = fill(el.dataset.langSrc);
    if (el.tagName === 'IMG') el.alt = ALT[lang()];
  });
  poster(); window.UI?.onLang?.(poster);
  // a click anywhere on the poster plays, not only on the button
  f.addEventListener('click', e => { if (f.classList.contains('has-video') && !f.classList.contains('playing') && !e.target.closest('.in-play, .in-unmute, video')) play.click(); });
  if (!has) { play.disabled = true; return; }

  const SOUND = { de: 'Ton an', en: 'Sound on' };
  const stop = () => { f.querySelector('.in-video')?.remove(); f.querySelector('.in-unmute')?.remove(); f.classList.remove('playing'); };

  // builds the player; auto = started by scrolling (may have to run muted), otherwise by the visitor (with sound)
  const start = auto => {
    stop();
    const vtt = fill(f.dataset.vtt);
    // the film is in English: German captions on by default, English ones a tap away
    const track = vtt ? `<track kind="captions" srclang="${lang()}" label="${lang() === 'de' ? 'Deutsch' : 'English'}" src="${vtt}"${lang() === 'de' ? ' default' : ''}>` : '';
    const phone = matchMedia('(max-width: 720px)').matches && f.dataset.srcPhone;
    f.insertAdjacentHTML('beforeend', `<video class="in-video" src="${fill(phone ? f.dataset.srcPhone : f.dataset.src)}" controls playsinline preload="auto">${track}</video>`);
    f.classList.add('playing');
    const v = f.querySelector('video');
    if (!auto) { v.play().catch(() => {}); v.focus(); return; }
    v.play().catch(() => {
      // no sound allowed without a click: play muted, captions on, and offer sound
      v.muted = true;
      v.play().catch(stop);
      const tr = v.textTracks[0]; if (tr) tr.mode = 'showing';
      f.insertAdjacentHTML('beforeend', `<button class="in-unmute" type="button"><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M4 9v6h4l5 4V5L8 9H4zm12.5 3a4.5 4.5 0 0 0-2.5-4v8a4.5 4.5 0 0 0 2.5-4zM14 3.2v2.1a7 7 0 0 1 0 13.4v2.1a9 9 0 0 0 0-17.6z" fill="currentColor"/></svg></i><span>${SOUND[lang()]}</span></button>`);
      const btn = f.querySelector('.in-unmute');
      const done = () => { btn.remove(); const t = v.textTracks[0]; if (t && lang() !== 'de') t.mode = 'disabled'; };
      btn.addEventListener('click', () => { v.muted = false; v.currentTime = 0; v.play().catch(() => {}); done(); v.focus(); });
      v.addEventListener('volumechange', () => { if (!v.muted && btn.isConnected) done(); });
    });
    // a muted autoplay pauses when it is scrolled away (it does not start again by itself)
    const io = new IntersectionObserver(([e]) => { if (!e.isIntersecting && v.muted && !v.paused) v.pause(); }, { threshold: 0 });
    io.observe(f);
    v.addEventListener('emptied', () => io.disconnect(), { once: true });
  };
  play.addEventListener('click', () => start(false));

  // autoplay once per browser, the first time the film is mostly in view
  const KEY = 'dm-intro-autoplay';
  let canStore = false, already = true;
  try { already = localStorage.getItem(KEY) === '1'; canStore = true; } catch (e) {}
  if (canStore && !already && !matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
    const seen = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      seen.disconnect();
      try { localStorage.setItem(KEY, '1'); } catch (err) {}
      if (!f.classList.contains('playing')) start(true);
    }, { threshold: 0.6 });
    seen.observe(f);
  }

  // switching the language while it plays puts the poster back, so the next play has the other captions
  window.UI?.onLang?.(stop);
})();
