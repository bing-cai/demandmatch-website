/* #board as three pixel pictures (Richard, 2026-12-18, from mockups/board-pixel): 1 the board slams the number on the table,
   2 the brain eats it, chews, has an idea and spits out the lists, 3 the lists land on Anna's desk and her offers are ready.
   The pictures are drawn here; the words are in the page. The clock is CSS (bp.css) and runs only while the pictures are in view. */
(() => {
  const bp = document.querySelector('[data-bp]'); if (!bp) return;
  const R = (x, y, w, h, f, a = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}"${a}/>`;
  const G = (inner, a = '') => `<g ${a}>${inner}</g>`;
  const A = (inner, cls, style = '') => G(G(inner, `class="a ${cls}"${style ? ` style="${style}"` : ''}`)); // outer g keeps the place, inner g moves

  // the number on the block, in a tiny pixel font
  const FONT = { '€': [' ###', '#   ', '### ', '#   ', ' ###'], '1': [' # ', '## ', ' # ', ' # ', '###'], '2': ['## ', '  #', ' # ', '#  ', '###'],
    'm': ['     ', '## # ', '# # #', '# # #', '# # #'], '5': ['###', '#  ', '## ', '  #', '## '], '8': ['###', '# #', '###', '# #', '###'],
    '0': ['###', '# #', '# #', '# #', '###'], 't': [' # ', '###', ' # ', ' # ', ' ##'], '%': ['#   #', '   # ', '  #  ', ' #   ', '#   #'] };
  const width = str => [...str].reduce((w, ch) => w + FONT[ch][0].length + 1, -1);
  const text = (str, x, y, f) => { let s = '', cx = x; for (const ch of str) { const g = FONT[ch]; g.forEach((row, j) => [...row].forEach((c, k) => { if (c === '#') s += R(cx + k, y + j, 1, 1, f); })); cx += g[0].length + 1; } return s; };
  // the board's three numbers (example): revenue, margin, volume, each a block in its own colour
  const NUMS = [{ t: '€12m', c: '#f8b800', hi: '#ffd84d', lo: '#d9a800', ink: '#0f1f3d' }, { t: '5%', c: '#12852f', hi: '#3ea24b', lo: '#0b5a1f', ink: '#ffffff' },
    { t: '8000t', c: '#2563b8', hi: '#4a84d4', lo: '#1a4a8c', ink: '#ffffff' }];
  const block = (x, y, n = NUMS[0]) => R(x, y, 26, 16, '#0f1f3d') + R(x + 1, y + 1, 24, 14, n.c) + R(x + 1, y + 1, 24, 2, n.hi) + R(x + 1, y + 13, 24, 2, n.lo)
    + R(x + 2, y + 3, 1, 4, 'rgba(255,255,255,.55)') + text(n.t, x + Math.round((26 - width(n.t)) / 2), y + 6, n.ink);
  const paper = (x, y, c) => R(x, y, 12, 15, '#0f1f3d') + R(x + 1, y + 1, 10, 13, '#fff') + R(x + 1, y + 1, 10, 2, c) + R(x + 3, y + 5, 6, 1, '#c9ced6') + R(x + 3, y + 8, 5, 1, '#c9ced6') + R(x + 3, y + 11, 6, 1, '#c9ced6');
  const member = (x, y, o) => G(R(0, -16, 12, 16, o.j) + R(4, -16, 4, 7, '#fff') + R(5, -15, 2, 6, o.t)
    + R(1, -27, 10, 11, o.k) + R(1, -27, 10, 3, o.h) + R(0, -26, 1, 5, o.h) + R(11, -26, 1, 5, o.h) + (o.long ? R(0, -26, 2, 11, o.h) + R(10, -26, 2, 11, o.h) : '')
    + R(3, -22, 2, 2, '#0f1f3d') + R(7, -22, 2, 2, '#0f1f3d') + R(4, -18, 4, 1, '#9a0a17'), `transform="translate(${x},${y})"`);

  // 1 · the board: the chair holds the number up, slams it on the table, the others hop, then the number flies off
  function board() {
    let s = R(0, 0, 160, 120, '#f4ead6') + R(0, 0, 160, 3, '#e2d3b4');
    for (let x = 8; x < 160; x += 24) s += R(x, 3, 1, 89, '#ebdfc6');
    s += R(10, 12, 34, 28, '#8a5a2b') + R(12, 14, 30, 24, '#fbd38a') + R(22, 26, 9, 9, '#f0a020') + R(26, 14, 2, 24, '#8a5a2b') + R(12, 25, 30, 2, '#8a5a2b');
    s += R(116, 12, 34, 26, '#0f1f3d') + R(117, 13, 32, 24, '#fff') + [4, 8, 12, 17].map((h, k) => R(120 + k * 7, 33 - h, 5, h, k === 3 ? '#12852f' : '#8ecdf5')).join('')
      + R(119, 15, 22, 1, '#f8b800') + R(141, 12, 1, 6, '#0f1f3d') + R(142, 12, 4, 3, '#d0021b');
    s += A(member(30, 92, { j: '#4a3a6b', t: '#4a3a6b', k: '#d9a072', h: '#3a2214', long: true }), 'hop');
    s += A(member(118, 92, { j: '#2b3a55', t: '#12852f', k: '#f6d3b0', h: '#8f96a3' }), 'hop', 'animation-delay:-.05s');
    const K = '#f2c9a0', J = '#2b3a55';
    s += G(R(-1, -30, 14, 22, J) + R(4, -30, 4, 9, '#fff') + R(5, -29, 2, 8, '#d0021b')
      + R(1, -42, 10, 12, K) + R(1, -42, 10, 3, '#c9ced6') + R(0, -41, 1, 5, '#c9ced6') + R(11, -41, 1, 5, '#c9ced6')
      + R(3, -37, 2, 2, '#0f1f3d') + R(7, -37, 2, 2, '#0f1f3d') + R(2, -38, 8, 1, '#0f1f3d') + R(4, -33, 4, 1, '#9a0a17')
      + G(R(-4, -46, 3, 18, J) + R(13, -46, 3, 18, J) + R(-4, -49, 3, 3, K) + R(13, -49, 3, 3, K), 'class="a up st"')
      + G(R(-4, -28, 3, 14, J) + R(13, -28, 3, 14, J) + R(-4, -14, 3, 3, K) + R(13, -14, 3, 3, K), 'class="a dn st"'), 'transform="translate(74,100)"');
    s += A(R(6, 92, 148, 6, '#8a5a2b') + R(6, 92, 148, 1, '#a8743c') + R(10, 98, 140, 22, '#6b4320') + R(10, 98, 140, 1, '#4f3016'), 'shake');
    // the three numbers land on the table one after another, then hop off to the brain one after another
    NUMS.forEach((n, k) => s += A(block([38, 67, 96][k], 76, n), `blk b${k}`));
    [[-10, 56], [10, 96], [-6, 60], [8, 92]].forEach(([dx, x]) => s += A(R(x, 88, 6, 4, '#fff') + R(x + 1, 87, 4, 1, '#fff'), 'dust', `--dx:${dx}px`));
    s += A(R(100, 58, 2, 8, '#d0021b') + R(100, 68, 2, 2, '#d0021b') + R(104, 60, 2, 6, '#d0021b') + R(104, 68, 2, 2, '#d0021b'), 'bang');
    return s;
  }

  // 2 · the brain (the site's logo): asleep, the number falls in, it chews and steams, has an idea, spits out four lists
  function brain() {
    let s = '';
    ['#2f4d8f', '#36579c', '#3e62a8', '#476cb3', '#5177bd', '#5a80c4'].forEach((c, k) => s += R(0, k * 20, 160, 20, c));
    s += R(132, 10, 12, 12, '#fff3b8') + R(128, 8, 10, 10, '#2f4d8f');
    [[14, 12], [36, 30], [62, 8], [104, 18], [148, 40], [10, 58], [150, 70], [24, 96], [140, 102]].forEach(([x, y], k) => s += R(x, y, 2, 2, '#fff', ` class="tw" style="animation-delay:-${k * .4}s"`));
    s += A('<g transform="translate(48,40) scale(4)"><use href="#dm-brain" width="16" height="12"/></g>', 'brain');
    s += G(R(116, 34, 5, 1, '#fff') + R(119, 35, 1, 1, '#fff') + R(118, 36, 1, 1, '#fff') + R(117, 37, 1, 1, '#fff') + R(116, 38, 5, 1, '#fff')
      + R(124, 26, 4, 1, '#fff') + R(126, 27, 1, 1, '#fff') + R(125, 28, 1, 1, '#fff') + R(124, 29, 4, 1, '#fff'), 'class="a zz st"');
    NUMS.forEach((n, k) => s += A(block(67 + [-8, 0, 8][k], 48, n), `fall f${k}`));
    [[56, 34], [80, 30], [100, 34]].forEach(([x, y], k) => s += A(R(x, y, 6, 4, '#fff') + R(x + 1, y - 1, 4, 1, '#fff'), 'steam', `animation-delay:-${k * .18}s`));
    s += A(R(76, 10, 8, 8, '#ffd84d') + R(75, 11, 10, 6, '#ffd84d') + R(77, 18, 6, 3, '#c9ced6') + R(78, 11, 2, 3, '#fff') + R(70, 12, 3, 1, '#ffd84d') + R(87, 12, 3, 1, '#ffd84d') + R(79, 5, 2, 3, '#ffd84d'), 'bulb');
    [['#d0021b', -24, -18], ['#12852f', 0, 6], ['#2563b8', 22, 16], ['#f0a020', 40, 30]].forEach(([c, dx, r]) => s += A(paper(74, 74, c), 'spit', `--dx:${dx}px;--r:${r}deg`));
    return s;
  }

  // 3 · 07:00: the lists land on Anna's desk (the red salesperson from #silo, with long hair), her screen fills, thumbs up
  function anna() {
    let s = '';
    ['#8ecdf5', '#a5d8f7', '#bde2f9', '#d2ebfb'].forEach((c, k) => s += R(0, k * 18, 160, 18, c));
    s += R(126, 10, 18, 16, '#f8b800') + R(122, 14, 26, 8, '#f8b800') + R(128, 8, 14, 2, '#ffd84d');
    s += R(14, 14, 28, 6, '#fff') + R(20, 10, 12, 4, '#fff') + R(78, 22, 22, 5, '#fff');
    s += R(0, 72, 160, 48, '#3ea24b') + R(0, 72, 160, 3, '#2f8a3c');
    [[10, 112], [44, 116], [128, 110], [150, 116], [110, 114]].forEach(([x, y], k) => s += R(x, y, 2, 3, '#2f8a3c') + R(x - 1, y - 3, 4, 3, ['#f9d967', '#f08ab0', '#fff', '#d0021b', '#f9d967'][k]));
    const S = '#d0021b', H = '#3a2214', K = '#f2c9a0';
    const hair = R(7, -50, 3, 13, H) + R(8, -51, 9, 2, H);
    const headA = R(8, -50, 10, 10, K) + R(8, -50, 10, 3, H) + R(8, -47, 2, 3, H) + hair + R(14, -46, 3, 1, '#0f1f3d') + R(13, -44, 4, 2, '#9a0a17') + R(13, -44, 4, 1, '#fff') + R(12, -44, 2, 2, '#f6a5a5');
    const headB = R(8, -50, 10, 10, K) + R(8, -50, 10, 3, H) + hair + R(10, -46, 2, 2, '#0f1f3d') + R(14, -46, 2, 2, '#0f1f3d') + R(10, -43, 6, 1, '#9a0a17') + R(9, -44, 1, 1, '#9a0a17') + R(16, -44, 1, 1, '#9a0a17') + R(9, -45, 1, 1, '#f6a5a5') + R(16, -45, 1, 1, '#f6a5a5');
    const thumb = R(16, -34, 6, 3, S) + R(20, -42, 3, 8, S) + R(19, -47, 6, 5, K) + R(20, -45, 4, 1, '#d9a982') + R(20, -43, 4, 1, '#d9a982') + R(19, -51, 2, 4, K);
    const rows = [0, 1, 2, 3, 4, 5].map(k => G(R(50, -47 + k * 2.4, 6 + (k * 5 % 9), 1.4, k ? '#7fd38a' : '#f9d967'), `class="a row r${k} st"`)).join('');
    let a = R(2, -30, 4, 30, '#5a5f6b') + R(2, -20, 20, 4, '#5a5f6b') + R(10, -16, 4, 16, '#5a5f6b')
      + R(30, -26, 40, 4, '#8a5a2b') + R(64, -22, 4, 22, '#6b4320') + R(32, -22, 3, 22, '#6b4320')
      + R(12, -22, 14, 5, '#2b3a55') + R(22, -22, 5, 22, '#2b3a55') + R(20, -2, 9, 2, '#1a1f2b') + R(8, -38, 10, 18, S)
      + G(headA + G(R(16, -32, 18, 4, S) + R(34, -32, 4, 4, K), 'class="type"'), 'class="a pa st"') + G(headB + thumb, 'class="a pb st"')
      + R(36, -28, 12, 2, '#c9ced6') + R(46, -52, 24, 20, '#e9e1cf') + R(56, -32, 4, 6, '#c8bea6') + R(52, -27, 12, 1, '#c8bea6') + R(48, -50, 20, 16, '#0b4a1c') + rows;
    [['#d0021b', -6, 0], ['#12852f', 3, 1], ['#2563b8', -3, 2]].forEach(([c, r, k]) => a += A(paper(38 + k * 2, -41 - k * 2, c), 'drop', `--r:${r}deg;animation-delay:${k * .12}s`));
    [['#f08ab0', 6, 0], ['#d0021b', 13, .25], ['#f08ab0', 20, .5]].forEach(([c, x, d]) => a += A(R(x, -60, 2, 2, c) + R(x + 3, -60, 2, 2, c) + R(x, -59, 5, 2, c) + R(x + 1, -57, 3, 1, c) + R(x + 2, -56, 1, 1, c), 'heart', `animation-delay:${d}s`));
    return s + G(a, 'transform="translate(40,110)"');
  }

  const draw = { 1: board, 2: brain, 3: anna };
  bp.querySelectorAll('[data-bp-s]').forEach(svg => { svg.innerHTML = draw[svg.dataset.bpS](); });
  if ('IntersectionObserver' in window) new IntersectionObserver(es => es.forEach(e => bp.classList.toggle('go', e.isIntersecting)), { threshold: .3 }).observe(bp);
  else bp.classList.add('go');
})();
