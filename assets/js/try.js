/* "Try our product" (2026-12-14, Richard: "use the product from the demandmatch.io/play page"). The window holds the same
   build and recording as /play (assets/try/, copied from the product's console/demo). It loads when the window comes near,
   signed in as the demo's first account executive and in the page's language, and takes no clicks until "Click to try it".
   The corner button makes it fullscreen. */
(() => {
  const win = document.querySelector('[data-try]'); if (!win) return;
  const frame = win.querySelector('.try-frame'), go = win.querySelector('.win-try'), full = win.querySelector('.win-full');
  const load = () => {
    if (frame.src) return;
    try { sessionStorage.setItem('dm.token', 'dev-ae-01'); localStorage.setItem('dm.lang', document.documentElement.lang === 'de' ? 'de' : 'en'); } catch (e) {}
    frame.src = frame.dataset.src;
  };
  const io = new IntersectionObserver(es => { if (es.some(e => e.isIntersecting)) { io.disconnect(); load(); } }, { rootMargin: '100% 0px' });
  io.observe(win);
  go.addEventListener('click', () => { load(); win.classList.add('on'); frame.removeAttribute('tabindex'); frame.focus(); });
  full.addEventListener('click', async () => { try { document.fullscreenElement ? await document.exitFullscreen() : await win.requestFullscreen(); } catch (e) {} });
  document.addEventListener('fullscreenchange', () => { full.innerHTML = `<i class="ph-light ph-corners-${document.fullscreenElement ? 'in' : 'out'}" aria-hidden="true"></i>`; if (document.fullscreenElement) { win.classList.add('on'); frame.removeAttribute('tabindex'); } });
})();
