/* THE ICONS GO INTO THE BRAIN (Richard, 2026-12-16: "create animations with the icons going into the matching engine").
   When #diff comes into view, each input's icon tiles fly one after another into the match engine in pixel steps: demand from
   the left, stock from the right, company from above, market from below. The brain bumps once as each one lands. One round each
   time the section comes into view, never a loop; nothing moves under reduced motion. */
(() => {
  const four = document.querySelector('#diff .wb-four'); if (!four || !four.animate) return;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const brain = four.querySelector('.wb-brainpx'); if (!brain) return;
  const pick = s => [...four.querySelectorAll(s + ' .wb-tl')].filter(t => t.offsetParent);
  let busy = false;
  const round = () => {
    if (busy) return; busy = true;
    const tiles = [], dem = pick('.wb-dem'), sup = pick('.wb-sup'), co = pick('.wb-co'), mk = pick('.wb-mk');
    const n = Math.max(dem.length, sup.length, co.length, mk.length);
    for (let i = 0; i < n; i++) [dem[i], sup[i], co[i], mk[i]].forEach(t => t && tiles.push(t)); // take turns: left, right, top, bottom
    const box = four.getBoundingClientRect(), b = brain.getBoundingClientRect();
    const bx = b.left + b.width / 2 - box.left, by = b.top + b.height / 2 - box.top;
    tiles.forEach((t, i) => setTimeout(() => {
      const r = t.getBoundingClientRect(), f = four.getBoundingClientRect();
      const c = t.cloneNode(true); c.classList.add('bf-fly'); c.removeAttribute('id'); c.setAttribute('aria-hidden', 'true');
      Object.assign(c.style, { left: (r.left - f.left) + 'px', top: (r.top - f.top) + 'px', width: r.width + 'px', height: r.height + 'px' });
      four.append(c);
      const dx = bx - (r.left - f.left + r.width / 2), dy = by - (r.top - f.top + r.height / 2);
      const a = c.animate([
        { transform: 'translate(0,0) scale(1)', opacity: 1 },
        { transform: `translate(${dx * .85}px,${dy * .85}px) scale(.7)`, opacity: 1, offset: .85 },
        { transform: `translate(${dx}px,${dy}px) scale(.3)`, opacity: 0 }
      ], { duration: 1100, easing: 'steps(11, end)', fill: 'forwards' });
      a.onfinish = () => { c.remove(); brain.animate([{ transform: 'scale(1)' }, { transform: 'scale(1.05)' }, { transform: 'scale(1)' }], { duration: 240, easing: 'steps(2, end)' }); };
    }, 400 + i * 520));
    setTimeout(() => { busy = false; }, 400 + tiles.length * 520 + 1200);
  };
  new IntersectionObserver(([e]) => { if (e.isIntersecting) round(); }, { threshold: .45 }).observe(four);
})();
