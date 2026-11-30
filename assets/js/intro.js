/* #intro: the founders' thirty seconds, one film in German and one in English. The frame holds a poster until they exist.
   To put them in, set on .in-frame (in src/index.html):
     data-src="assets/video/intro.{lang}.mp4"     (H.264 MP4, 1920x1080, about 8 MB each: intro.de.mp4, intro.en.mp4)
     data-src-phone="assets/video/intro.{lang}.4x5.mp4"   (the 4:5 cut for phones, 1080x1350; the frame is 4:5 there)
     data-vtt="assets/video/intro.{lang}.vtt"     (optional captions in the film's own language, for watching muted)
   Film once in landscape with both people close together in the middle 45% of the frame, then export a 16:9 and a 4:5 cut.
   {lang} becomes the page language (de or en), so each page plays its own film. The play button then swaps the poster
   for the video and plays it with sound; the "coming soon" stamp disappears. */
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
  f.addEventListener('click', e => { if (f.classList.contains('has-video') && !f.classList.contains('playing') && !e.target.closest('.in-play, video')) play.click(); });
  if (!has) { play.disabled = true; return; }
  play.addEventListener('click', () => {
    const vtt = fill(f.dataset.vtt);
    const track = vtt ? `<track kind="captions" srclang="${lang()}" label="${lang() === 'de' ? 'Deutsch' : 'English'}" src="${vtt}"${lang() === 'de' ? ' default' : ''}>` : ''; // the film is in English: German captions on by default, English ones a tap away
    f.querySelector('.in-video')?.remove();
    const phone = matchMedia('(max-width: 720px)').matches && f.dataset.srcPhone;
    f.insertAdjacentHTML('beforeend', `<video class="in-video" src="${fill(phone ? f.dataset.srcPhone : f.dataset.src)}" controls autoplay playsinline preload="auto">${track}</video>`);
    f.classList.add('playing');
    f.querySelector('video').focus();
  });
  // switching the language while it plays puts the poster back, so the next play is the other film
  window.UI?.onLang?.(() => { f.querySelector('.in-video')?.remove(); f.classList.remove('playing'); });
})();
