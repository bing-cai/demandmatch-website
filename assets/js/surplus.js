/* #surplus: stock nobody has bought yet, and the customers it fits. The rows come from the page text (sp_rows),
   the lines are drawn from the lot card to each row (measured, so they follow any layout), and small pellets
   travel along the lines that fit. Plays once when the board is in view; pellets only run while it is on screen.
   Reduced motion: lines drawn, no pellets, nothing moves. */
(() => {
  const board = document.getElementById('sp-board'); if (!board) return;
  const svg = board.querySelector('.sp-flow'), list = board.querySelector('.sp-list'), lot = board.querySelector('.sp-lot');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const wide = matchMedia('(min-width: 1001px)');
  // computers (the first screen holds the promise and the picture, hf-hero.css): the lines run through DemandMatch, a freight
  // label between the stock and the customers. hero-run.js turns that into a scroll story; without it, it simply stands there
  const CMP = matchMedia('(min-width: 1100px) and (min-height: 620px)');
  const t = k => window.UI.t(k);
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

  // the hero with the ship: each customer that fits gets a colour of the painting; a header counts them as they are found
  const COL = ['var(--navy)', 'var(--racing)', 'var(--bordeaux)']; // the tokens in freight.css; the lines read them back resolved
  function rows() {
    let c = 0;
    const head = sail ? `<li class="sp-found" aria-hidden="true"><b data-count>${board.classList.contains('play') ? t('sp_rows').filter(r => r[1] !== 'no').length : 0}</b><span>${esc(t('sp_list_label'))}</span></li>` : '';
    list.innerHTML = head + t('sp_rows').map(([name, k, why, src, qty], i) => `
      <li class="sp-row ${k}" style="--i:${i}; --c:${k === 'no' ? 'var(--ink-3)' : COL[c++ % 3]}">
        <span class="sp-pin" aria-hidden="true" data-n="${i + 1}"></span>
        <div class="sp-who"><b>${esc(name)}</b><p>${esc(why)}</p>${src ? `<small>${esc(src)}</small>` : ''}</div>
        <div class="sp-out">${qty ? `<b>${esc(qty)}</b>` : ''}<em>${esc(t('sp_' + k))}</em></div>
      </li>`).join('');
    requestAnimationFrame(draw);
  }

  // Where the painted container is, in the painting's own pixels, from the painting's data-art attribute (w h outX outY tieX tieY):
  // its right edge (where the pellets leave) and its lower right corner (where the lot tag's string is tied).
  const img = document.querySelector('.gallery-wallpaper img');
  // data-art="none": the painting is not behind the board; the lot stands on its own and the lines leave the lot card
  const free = img.dataset.art === 'none';
  const sail = !!img.closest('.sail');
  // sail: the container itself, in painting pixels (left top right bottom), framed as "your stock". Phones and tablets show
  // another painting (the warehouse, a <source> in the picture) with its own size and box: data-art-phone, data-box-phone
  const nums = s => (s || '').split(' ').map(Number);
  let BOX = nums(img.dataset.box);
  function placeMark() {
    const [x1, y1] = fromArt([BOX[0], BOX[1]]), [x2, y2] = fromArt([BOX[2], BOX[3]]), f = n => n.toFixed(1);
    // important: the reduced-motion rule in site.css sets transform: none !important on .sp-lot, which would drop the frame at 0 0
    lot.style.setProperty('transform', `translate3d(${f(x1)}px, ${f(y1)}px, 0)`, 'important');
    lot.style.width = `${f(x2 - x1)}px`; lot.style.height = `${f(y2 - y1)}px`;
    board.classList.add('anchored');
  }
  const [aw, ah, ox, oy, tx0, ty0] = (free ? '1536 1024 472 648 452 692' : img.dataset.art || '1536 1024 472 648 452 692').split(' ').map(Number);
  const ART = { w: aw, h: ah, out: [ox, oy], tie: [tx0, ty0] };
  const phoneArt = sail && img.dataset.artPhone ? nums(img.dataset.artPhone) : null;
  function pickArt() {
    if (!phoneArt) return;
    const ph = !wide.matches;
    [ART.w, ART.h] = ph ? phoneArt : [aw, ah];
    BOX = nums(ph ? img.dataset.boxPhone : img.dataset.box);
  }
  // map a painting pixel to board coordinates, from where the image really is (object-fit: cover, its object-position in %)
  function fromArt([ax, ay]) {
    const r = img.getBoundingClientRect(), b = board.getBoundingClientRect(), fit = getComputedStyle(img).objectFit === 'contain' ? Math.min : Math.max, k = fit(r.width / ART.w, r.height / ART.h);
    const [px, py] = getComputedStyle(img).objectPosition.split(' ').map(v => (parseFloat(v) || 0) / 100);
    return [r.left - b.left + (r.width - ART.w * k) * px + ax * k, r.top - b.top + (r.height - ART.h * k) * py + ay * k];
  }
  // layout positions (offset*), so cards that are still sliding in do not bend the lines
  const pos = el => { let x = 0, y = 0; for (let n = el; n && n !== board; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; } return [x, y]; };

  // narrow screens: no lines; the tag sits in the flow under the container, on a short string (CSS)
  function placeNarrow() {
    lot.style.marginTop = lot.style.marginLeft = '';
    if (free) { board.classList.add('anchored'); return; }
    const [tx, ty] = pos(lot), [ax, ay] = fromArt(ART.tie), room = board.clientWidth - lot.offsetWidth - 2 * tx;
    lot.style.marginTop = `${Math.max(0, Math.round(ay + 34 - ty))}px`;
    lot.style.marginLeft = `${Math.max(0, Math.min(room, Math.round(ax - 22 - tx)))}px`;
    board.classList.add('anchored');
  }

  // phones: the warehouse, the red pallet framed as "your stock", and the customers who fit as three labels side by side
  // under it (hero.css). One line fans out from under the pallet to the top of each label, in the customer's colour (the
  // maybe dashed), small containers riding it. The left out are not shown here; the count sits under the labels.
  const LAND = 1200, STEP = 260; // phones: each line lands on its customer at LAND + k * STEP ms after play (hero.css agrees)
  function drawNarrow() {
    svg.setAttribute('viewBox', `0 0 ${board.clientWidth} ${board.clientHeight}`);
    const f = n => n.toFixed(1), [b1x] = fromArt([BOX[0], BOX[1]]), [b2x, b2y] = fromArt([BOX[2], BOX[3]]);
    const fits = [...list.querySelectorAll('.sp-row:not(.no)')], xc = (b1x + b2x) / 2, y0 = b2y + 7; // y0: just under the frame
    let html = '';
    fits.forEach((li, c) => {
      const i = +getComputedStyle(li).getPropertyValue('--i'), col = getComputedStyle(li).getPropertyValue('--c'), k = li.classList.contains('maybe') ? 'maybe' : 'fit';
      const [lx, ly] = pos(li), x0 = xc + (c - (fits.length - 1) / 2) * 7, x1 = lx + li.offsetWidth / 2, y1 = ly - 2, my = (y0 + y1) / 2;
      const d = `M${f(x0)} ${f(y0)} C${f(x0)} ${f(my + 12)} ${f(x1)} ${f(my - 12)} ${f(x1)} ${f(y1)}`;
      li.style.setProperty('--k', c); li.style.setProperty('--at', `${LAND + c * STEP}ms`); li.dataset.k = c;
      html += `<path class="ln ${k}" data-k="${c}" d="${d}" pathLength="1" style="--i:${i}; --k:${c}; stroke: ${col}"/>`;
      // the maybe reads dashed: white gaps laid over its line once it is drawn
      if (k === 'maybe') html += `<path class="gaps" data-k="${c}" d="${d}" style="--k:${c}"/>`;
      if (!reduced) for (let j = 0; j < (k === 'fit' ? 3 : 2); j++) html += `<rect class="pel box" data-k="${c}" x="-5" y="-3" width="10" height="6" rx="1" style="offset-path: path('${d}'); offset-rotate: 0deg; fill: ${col}; --j:${j}; --n:${k === 'fit' ? 3 : 2}; --i:${i}"/>`;
    });
    svg.innerHTML = html;
    focus(board.dataset.focus ?? null);
    board.classList.add('anchored');
  }

  function draw() {
    pickArt();
    lot.style.transform = '';
    if (sail) placeMark();
    if (!wide.matches) { board.classList.remove('routed'); if (sail) drawNarrow(); else { svg.innerHTML = ''; if (!sail) placeNarrow(); } return; }
    lot.style.marginTop = lot.style.marginLeft = '';
    board.classList.remove('routed');
    list.querySelectorAll('.sp-row').forEach(li => li.style.removeProperty('--at'));
    svg.setAttribute('viewBox', `0 0 ${board.clientWidth} ${board.clientHeight}`);
    const f = n => n.toFixed(1);
    let html = '', x0, y0;
    if (free) {
      // the lot card on the left, level with the middle of the list; the lines leave its right edge
      const [, ly0] = pos(list), lx = parseFloat(getComputedStyle(board).paddingLeft) || 0, ly = Math.max(0, ly0 + (list.offsetHeight - lot.offsetHeight) / 2);
      lot.style.transform = `translate3d(${f(lx)}px, ${f(ly)}px, 0)`;
      x0 = lx + lot.offsetWidth; y0 = ly + lot.offsetHeight / 2;
    } else if (sail) {
      [x0, y0] = fromArt(ART.out);
      html += `<circle class="src-ring" cx="${f(x0)}" cy="${f(y0)}" r="6"/>`;
      if (node && CMP.matches) { svg.innerHTML = html; routed(x0, y0); return; }
    } else {
      [x0, y0] = fromArt(ART.out);
      // the lot tag hangs below the container, its string tied to the container's lower corner
      const [kx, ky] = fromArt(ART.tie), lx = kx - 34, ly = ky + 46, hx = lx + 22, hy = ly + 14;
      lot.style.transform = `translate3d(${f(lx)}px, ${f(ly)}px, 0)`;
      html += `<path class="string" d=""M${f(kx)} ${f(ky)} Q${f((kx + hx) / 2 + 6)} ${f((ky + hy) / 2)} ${f(hx)} ${f(hy)}"/><circle class="knot" cx="${f(kx)}" cy="${f(ky)}" r="2.5"/>`;
    }
    [...list.querySelectorAll('.sp-row')].forEach((li, i) => {
      const pin = li.querySelector('.sp-pin'), [px, py] = pos(pin);
      const x1 = px + (sail ? -4 : pin.offsetWidth / 2), y1 = py + pin.offsetHeight / 2, mx = x0 + (x1 - x0) * .55;
      const d = `M${f(x0)} ${f(y0)} C${f(mx)} ${f(y0)} ${f(mx)} ${f(y1)} ${f(x1)} ${f(y1)}`;
      const k = li.classList.contains('no') ? 'no' : li.classList.contains('maybe') ? 'maybe' : 'fit';
      html += `<path class="ln ${k}" d="${d}" pathLength="1" style="--i:${i}${sail ? '; stroke: ' + getComputedStyle(li).getPropertyValue('--c') : ''}"/>`;
      if (sail && k !== 'no' && !reduced) {
        // small containers in the customer's colour travel from the ship to it
        const c = getComputedStyle(li).getPropertyValue('--c'), n = k === 'fit' ? 4 : 2;
        for (let j = 0; j < n; j++) html += `<rect class="pel box" x="-6" y="-3.5" width="12" height="7" rx="1.2" style="offset-path: path('${d}'); fill: ${c}; --j:${j}; --n:${n}; --i:${i}"/>`;
      } else if (k !== 'no' && !reduced) {
        // pellets: evenly spaced in time along the same curve (CSS offset-path)
        const n = k === 'fit' ? 5 : 3;
        for (let j = 0; j < n; j++) html += `<circle class="pel ${k}" r="${k === 'fit' ? 4 : 3.4}" style="offset-path: path('${d}'); --j:${j}; --n:${n}; --i:${i}"/>`;
      }
    });
    svg.innerHTML = html;
    board.classList.add('anchored');
  }

  // computers: one trunk from the container into DemandMatch, then a line from DemandMatch to each customer. The small
  // containers ride the whole way, through the label, to the customers who fit
  function routed(x0, y0) {
    const f = n => n.toFixed(1), b = board.getBoundingClientRect(), [lx, ly] = pos(list), cta = document.querySelector('.sail > .hero .cta-row');
    board.classList.add('routed'); // shows the label, so it can be measured
    const nw = node.offsetWidth, nh = node.offsetHeight;
    const pins = [...list.querySelectorAll('.sp-row')].map(li => { const pin = li.querySelector('.sp-pin'), [px, py] = pos(pin); return [px - 4, py + pin.offsetHeight / 2]; });
    const ymid = pins.length ? (pins[0][1] + pins[pins.length - 1][1]) / 2 : ly + list.offsetHeight / 2;
    // a little past half way across, well up towards the customers; never on the buttons, never on the ship
    const lab = lot.querySelector('.sp-label')?.getBoundingClientRect();
    const nx = Math.round(Math.max(x0 + (lx - x0) * .54, lab ? lab.right - b.left + 44 + nw / 2 : 0));
    // clear of the buttons; once it stands right of them, only clear of the lead above them
    const btn = cta ? Math.max(...[...cta.children].map(c => c.getBoundingClientRect().right)) - b.left : 0, lead = cta?.previousElementSibling;
    const floor = !cta ? 0 : nx - nw / 2 > btn + 40 && lead ? lead.getBoundingClientRect().bottom - b.top + 36 + nh / 2 : cta.getBoundingClientRect().bottom - b.top + 40 + nh / 2;
    const ny = Math.round(Math.max(floor, Math.min(y0 - 90, ymid + (y0 - ymid) * .32)));
    node.style.left = `${Math.round(nx - nw / 2)}px`; node.style.top = `${Math.round(ny - nh / 2)}px`;
    const nL = nx - nw / 2 - 2, nR = nx + nw / 2 + 2, n = pins.length;
    let html = svg.innerHTML;
    // the trunk keeps low along the ship until it is past the "Your stock" label, then rises into DemandMatch
    const span = nL - x0, c1 = Math.min(nL - 20, Math.max(x0 + span * .55, lab ? lab.right - b.left + 50 : 0));
    const trunk = `M${f(x0)} ${f(y0)} C${f(c1)} ${f(y0)} ${f(nL - span * .3)} ${f(ny)} ${f(nL)} ${f(ny)}`;
    html += `<path class="ln trunk" d="${trunk}" pathLength="1"/>`;
    html += `<rect class="port" x="${f(nL - 4)}" y="${f(ny - 3)}" width="6" height="6"/><rect class="port" x="${f(nR - 2)}" y="${f(ny - 3)}" width="6" height="6"/>`;
    [...list.querySelectorAll('.sp-row')].forEach((li, i) => {
      const [x1, y1] = pins[i], sy = ny + (i - (n - 1) / 2) * 3, mx = nR + (x1 - nR) * .5;
      const fan = `C${f(mx)} ${f(sy)} ${f(mx)} ${f(y1)} ${f(x1)} ${f(y1)}`, d = `M${f(nR + 4)} ${f(sy)} ${fan}`;
      const k = li.classList.contains('no') ? 'no' : li.classList.contains('maybe') ? 'maybe' : 'fit', c = getComputedStyle(li).getPropertyValue('--c');
      html += `<path class="ln fan ${k}" d="${d}" pathLength="1" data-i="${i}" style="--i:${i}; stroke: ${c}"/>`;
      if (k !== 'no' && !reduced) {
        const all = `${trunk} L${f(nR + 4)} ${f(sy)} ${fan}`, m = k === 'fit' ? 3 : 2;
        for (let j = 0; j < m; j++) html += `<rect class="pel box" x="-6" y="-3.5" width="12" height="7" rx="1.2" style="offset-path: path('${all}'); fill: ${c}; --j:${j}; --n:${m}; --i:${i}"/>`;
      }
    });
    svg.innerHTML = html;
    board.classList.add('anchored', 'routed');
    board.dispatchEvent(new Event('sp:drawn'));
  }

  // the DemandMatch label: the header's own logo (its two arcs, demand and supply, close when the stock is read) and the name
  let node = null;
  if (sail) {
    node = document.createElement('div'); node.className = 'sp-node'; node.setAttribute('aria-hidden', 'true');
    const mk = document.querySelector('.brand-mark svg');
    node.innerHTML = `<span class="sp-node-mark">${mk ? mk.outerHTML : ''}</span><b>DemandMatch</b>`;
    board.append(node);
  }
  board.spDraw = () => draw();

  rows();
  window.UI.onLang(rows);
  let tm, lastW = innerWidth; addEventListener('resize', () => { if (!wide.matches && innerWidth === lastW) return; lastW = innerWidth; clearTimeout(tm); tm = setTimeout(draw, 120); });
  wide.addEventListener('change', draw); CMP.addEventListener('change', draw);
  document.fonts?.ready.then(draw);
  // also when the picture swaps painting (crossing the phone/desktop width loads the other one)
  img.addEventListener('load', draw);

  // the ship sails in first (hero.css); the lines are measured and drawn once it has arrived
  const arrived = new Promise(res => {
    if (reduced || !img.closest('.sail')) return res();
    let fin = false; const done = () => { if (fin) return; fin = true; draw(); res(); };
    img.addEventListener('transitionend', e => { if (e.propertyName === 'transform') done(); }, { once: true });
    // the sail may already be over before this listener exists (fast load): go as soon as nothing runs. Phones go when the
    // ship is within 3px of its place (the ease has a long tail); the redraw at transitionend settles the last pixels
    img.addEventListener('transitionend', e => { if (e.propertyName === 'transform' && fin) draw(); });
    const poll = setInterval(() => { if (fin) return clearInterval(poll); if (img.closest('.ready') && img.complete && (!img.getAnimations().length || (!wide.matches && Math.abs(new DOMMatrix(getComputedStyle(img).transform).m41) < 3))) { clearInterval(poll); done(); } }, 150);
    setTimeout(done, 3200);
  });
  // play: the lines draw, each customer is found as its line lands, the count goes up. Phones: the small containers start
  // riding the lines once they are drawn (.flow)
  let timers = [];
  function play() {
    if (board.classList.contains('play')) return;
    board.classList.add('play');
    if (board.classList.contains('hr')) return; // computers: the scroll is the clock (hero-run.js)
    if (!wide.matches) timers.push(setTimeout(() => board.classList.add('flow'), reduced ? 0 : LAND + 200));
    const el = list.querySelector('[data-count]'); if (!el) return;
    [...list.querySelectorAll('.sp-row:not(.no)')].forEach((li, n) => {
      const i = +getComputedStyle(li).getPropertyValue('--i');
      const at = parseFloat(li.style.getPropertyValue('--at'));
      timers.push(setTimeout(() => { el.textContent = n + 1; el.classList.remove('tick'); void el.offsetWidth; el.classList.add('tick'); }, reduced ? 0 : Number.isNaN(at) ? 1150 + i * 170 : at));
    });
  }
  // phones: tap the framed stock to play it again
  function replay() {
    timers.forEach(clearTimeout); timers = []; focus(null);
    board.classList.remove('play', 'flow');
    const el = list.querySelector('[data-count]'); if (el) el.textContent = 0;
    void board.offsetWidth; requestAnimationFrame(() => requestAnimationFrame(play));
  }
  // play once when well in view; pellets run only while the board is visible
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && (wide.matches || !sail)) arrived.then(play);
    // phones: the framed stock and its label already show in the peek on the first screen, a teaser to swipe (Richard 2026-12-03)
    if (e.isIntersecting && sail && !wide.matches) arrived.then(() => board.classList.add('framed'));
    board.classList.toggle('run', e.isIntersecting);
  }, { threshold: .2 }).observe(board);
  // phones and tablets: the painting peeks into the first screen (hf-phone.css), so the play waits until the board's top is
  // above 62% of the screen, i.e. the visitor is swiping to it; it then plays once, in view, never twice
  // (Richard 2026-12-03: the customers showed, vanished on arrival and came again after an empty pause)
  if (sail) new IntersectionObserver(([e]) => { if (e.isIntersecting && !wide.matches) arrived.then(play); }, { rootMargin: '0px 0px -38% 0px' }).observe(board);

  // phones: tap a customer to follow its line (its line and containers to the front, the others step back); tap it again,
  // or anywhere else, to let go
  function focus(k) {
    const on = k !== null && k !== undefined && k !== '';
    board.classList.toggle('focus', on);
    if (on) board.dataset.focus = k; else delete board.dataset.focus;
    board.querySelectorAll('[data-k]').forEach(n => {
      const me = on && n.dataset.k === String(k);
      n.classList.toggle('on', me);
      if (n.matches('.sp-row')) n.setAttribute('aria-pressed', me);
    });
  }
  const de = () => document.documentElement.lang === 'de';
  function wire() {
    const ph = !wide.matches && sail;
    list.querySelectorAll('.sp-row:not(.no)').forEach(li => {
      if (ph) { li.tabIndex = 0; li.setAttribute('role', 'button'); li.setAttribute('aria-pressed', li.classList.contains('on')); }
      else { li.removeAttribute('tabindex'); li.removeAttribute('role'); li.removeAttribute('aria-pressed'); }
    });
    if (ph) { lot.tabIndex = 0; lot.setAttribute('role', 'button'); const zh = document.documentElement.lang === 'zh'; lot.setAttribute('aria-label', de() ? 'Animation erneut abspielen' : zh ? '重新播放动画' : 'Play the animation again'); list.dataset.hint = de() ? 'Kunden antippen' : zh ? '点按一位客户' : 'Tap a customer'; }
    else { lot.removeAttribute('tabindex'); lot.removeAttribute('role'); lot.removeAttribute('aria-label'); delete list.dataset.hint; if (board.classList.contains('focus')) focus(null); }
  }
  const pick = li => { if (wide.matches || !li) return; focus(board.dataset.focus === li.dataset.k ? null : li.dataset.k); };
  list.addEventListener('click', e => pick(e.target.closest('.sp-row:not(.no)')));
  list.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { const li = e.target.closest('.sp-row:not(.no)'); if (li) { e.preventDefault(); pick(li); } } });
  lot.addEventListener('click', () => { if (!wide.matches) replay(); });
  lot.addEventListener('keydown', e => { if (!wide.matches && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); replay(); } });
  document.addEventListener('click', e => { if (board.classList.contains('focus') && !e.target.closest('.sp-row')) focus(null); });
  new MutationObserver(wire).observe(list, { childList: true }); wire(); wide.addEventListener('change', wire);

  // "See it in the product": open the push screen with this very stock
  document.querySelector('[data-open-push]')?.addEventListener('click', e => {
    e.preventDefault();
    document.dispatchEvent(new CustomEvent('dm:open', { detail: { page: 'push', push: 'hdpe' } }));
  });
})();
