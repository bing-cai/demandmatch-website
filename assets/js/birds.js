/* MIGRATING BIRDS (Richard, 2026-12-17: "ein paar Zugvögel, ganz klein, nicht zu störend"): now and then a small V of pixel birds
   crosses the sky behind the page, slowly, wings flapping in two frames. Behind every band and box; nothing under reduced motion. */
(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  const layer = document.createElement('div'); layer.className = 'ow-birds'; layer.setAttribute('aria-hidden', 'true');
  const sky = document.getElementById('dm-sky'); if (sky) sky.after(layer); else document.body.prepend(layer); // above the cloud canvas, below the page
  const bird = '<svg viewBox="0 0 7 3" shape-rendering="crispEdges"><g class="ow-up"><rect x="0" y="0" width="1" height="1"/><rect x="1" y="1" width="1" height="1"/><rect x="2" y="2" width="3" height="1"/><rect x="5" y="1" width="1" height="1"/><rect x="6" y="0" width="1" height="1"/></g><g class="ow-dn"><rect x="0" y="2" width="2" height="1"/><rect x="2" y="1" width="3" height="1"/><rect x="5" y="2" width="2" height="1"/></g></svg>';
  const V = [[0, 0], [-14, -8], [-14, 8], [-28, -16], [-28, 16]];
  const flock = () => {
    const n = 3 + Math.floor(Math.random() * 3), f = document.createElement('div'); f.className = 'ow-flock';
    const rtl = Math.random() < .5; if (rtl) f.classList.add('ow-rtl');
    f.style.top = (8 + Math.random() * 50) + 'vh';
    f.style.animationDuration = (38 + Math.random() * 18) + 's';
    for (let i = 0; i < n; i++) {
      const b = document.createElement('i'); b.innerHTML = bird;
      b.style.left = (rtl ? -V[i][0] : V[i][0]) + 'px'; b.style.top = V[i][1] + 'px'; b.style.animationDelay = (-Math.random()) + 's';
      f.append(b);
    }
    f.addEventListener('animationend', () => f.remove());
    layer.append(f);
  };
  /* a small pixel plane now and then (Richard, 2026-12-17), with a short white trail */
  const planeSvg = '<svg viewBox="0 0 24 8" shape-rendering="crispEdges"><rect x="0" y="1" width="2" height="3" fill="#d0021b"/><rect x="1" y="4" width="20" height="3" fill="#ffffff"/><rect x="21" y="5" width="2" height="2" fill="#ffffff"/><rect x="23" y="6" width="1" height="1" fill="#c9ced6"/><rect x="1" y="6" width="20" height="1" fill="#c9ced6"/><rect x="5" y="5" width="1" height="1" fill="#2563b8"/><rect x="8" y="5" width="1" height="1" fill="#2563b8"/><rect x="11" y="5" width="1" height="1" fill="#2563b8"/><rect x="14" y="5" width="1" height="1" fill="#2563b8"/><rect x="17" y="5" width="1" height="1" fill="#2563b8"/><rect x="20" y="5" width="1" height="1" fill="#0f1f3d"/><rect x="9" y="7" width="6" height="1" fill="#9aa0aa"/><rect x="10" y="2" width="4" height="2" fill="#c9ced6"/></svg>';
  const plane = () => {
    const f = document.createElement('div'), rtl = Math.random() < .5; f.className = 'ow-plane' + (rtl ? ' ow-rtl' : '');
    f.style.top = (6 + Math.random() * 30) + 'vh'; f.style.animationDuration = (55 + Math.random() * 15) + 's';
    f.innerHTML = '<span class="ow-trail"></span>' + planeSvg;
    f.addEventListener('animationend', () => f.remove()); layer.append(f);
  };
  setTimeout(plane, 9000);
  setInterval(() => { if (!document.hidden && !layer.querySelector('.ow-plane')) plane(); }, 75000);
  setTimeout(flock, 2500);
  setInterval(() => { if (!document.hidden && layer.childElementCount < 2) flock(); }, 22000);
})();
