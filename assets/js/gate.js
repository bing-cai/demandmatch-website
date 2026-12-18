/* #germany as a little scene (Richard, 2026-12-18, from mockups/germany-gate): pick a point on the list, the person in the
   customer's house who asks about it steps onto the platform with their question, our red salesperson (the one from #silo)
   answers with the point's text, and the row gets a tick. WAI-ARIA tabs: arrow keys, Home, End. The figures are pixel
   pictures drawn here; the text is in the page. */
(() => {
  const gg = document.querySelector('[data-gg]'); if (!gg) return;
  const tabs = [...gg.querySelectorAll('.gg-tab')], panels = [...gg.querySelectorAll('.gg-p')];
  const scene = gg.querySelector('.gg-scene'), nEl = gg.querySelector('[data-gg-n]'), score = gg.querySelector('.gg-score');

  // one character per pixel, drawn as rects
  const svg = (rows, pal, s, style = '', cls = '') => {
    const w = Math.max(...rows.map(r => r.length)), h = rows.length;
    let out = '';
    rows.forEach((r, y) => [...r].forEach((c, x) => { if (pal[c]) out += `<rect x="${x}" y="${y}" width="1" height="1" fill="${pal[c]}"/>`; }));
    return `<svg class="gg-px ${cls}" viewBox="0 0 ${w} ${h}" width="${w * s}" height="${h * s}" shape-rendering="crispEdges" aria-hidden="true" focusable="false"${style ? ` style="${style}"` : ''}>${out}</svg>`;
  };
  // a person, 10 x 18; long hair, glasses, tie or a headset tell them apart
  const person = ({ hair, shirt, long = false, glasses = false, tie = null, headset = false }) => {
    const L = long ? 'H.' : '..';
    const rows = ['...HHHH...', headset ? '.kHHHHHH..' : '..HHHHHH..', (headset ? '.kHSSSSH' : '.HHSSSSH') + L,
      '.H' + (glasses ? 'gEggEg' : 'SESSES') + L, (headset ? '.k' : '..') + 'SSSSSS' + L, '...SSSS...',
      tie ? '..RRTTRR..' : '..RRRRRR..', tie ? '.RRRTTRRR.' : '.RRRRRRRR.', tie ? '.RRRTTRRR.' : '.RRRRRRRR.',
      '.SRRRRRRS.', '.SRRRRRRS.', '..RRRRRR..', '..PPPPPP..', '..PPPPPP..', '..PP..PP..', '..PP..PP..', '..PP..PP..', '.BBB..BBB.'];
    return svg(rows, { H: hair, S: '#f2c9a0', E: '#0f1f3d', g: '#5a6475', R: shirt, T: tie, P: '#2b3a55', B: '#1a1f2b', k: '#1a1f2b' }, 6);
  };
  const abs = (html, style) => `<span style="position:absolute;${style}">${html}</span>`;
  const rel = (html, style = '') => `<span style="position:relative;display:block;${style}">${html}</span>`;
  const SIGN = svg(['wwwwwwwwwwww', 'wllllllllllw', 'wwwwwwwwwwww', 'wlllllllwwww', 'wwwwwwwwwwww', '.....pp.....', '.....pp.....', '.....pp.....', '.....pp.....'], { w: '#ffffff', l: '#8c9bb0', p: '#8a5a2b' }, 6);
  const SHIELD = svg(['.BBBBBBBB.', 'BBBBBBBBBB', 'BBBBBBBBYB', 'BBBBBBBYBB', 'BYBBBBYBBB', 'BBYBBYBBBB', '.BBYYBBBB.', '..BBYBBB..', '...BBBB...', '....BB....'], { B: '#2563b8', Y: '#f9d967' }, 7);
  const RACK = svg(['GGGGGGGG', 'GddddddG', 'GdlddrdG', 'GddddddG', 'GGGGGGGG', 'GddddddG', 'GdlldddG', 'GddddddG', 'GGGGGGGG', 'GddddddG', 'GdldddlG', 'GddddddG',
    'GGGGGGGG', 'GddddddG', 'GdlddddG', 'GddddddG', 'GGGGGGGG', '.k....k.'], { G: '#7a7f88', d: '#2b3a55', l: '#3fae49', r: '#d0021b', k: '#1a1f2b' }, 6);
  const LOCK = svg(['..YYY..', '.Y...Y.', '.Y...Y.', 'YYYYYYY', 'YYYkYYY', 'YYYkYYY', 'YYYYYYY'], { Y: '#f9d967', k: '#8a4a1c' }, 6);
  const POSTBOX = svg(['.YYYYYYYY.', 'YYYYYYYYYY', 'YkkkkkkkkY', 'YYYYYYYYYY', 'YYYYYYYYYY', 'YYYkkkkYYY', 'YYkYYYYkYY', 'YYYkkkkYYY', 'YYYYYYYYYY', 'YYYYYYYYYY',
    '.YYYYYYYY.', '....gg....', '....gg....', '....gg....', '....gg....', '...gggg...'], { Y: '#f9d967', k: '#c98d00', g: '#5a6475' }, 6);
  const LETTER = svg(['wwwwwwww', 'wlwwwwlw', 'wwlwwlww', 'wwwllwww', 'wwwwwwww'], { w: '#ffffff', l: '#8c9bb0' }, 5);
  const FLAG = (a, b, c, pole) => svg(['pAAAAAAAA', 'pAAAAAAAA', 'pBBBBBBBB', 'pBBBBBBBB', 'pCCCCCCCC', 'pCCCCCCCC'].concat(Array(pole).fill('p........'), ['ppp......']),
    { p: '#5a6475', A: a, B: b, C: c }, 6);
  const STAIRS = svg(['............bbbb', '............cccc', '............CCCC', '........bbbbCCCC', '........ccccCCCC', '........CCCCCCCC', '....bbbbCCCCCCCC',
    '....ccccCCCCCCCC', '....CCCCCCCCCCCC', 'bbbbCCCCCCCCCCCC', 'ccccCCCCCCCCCCCC', 'CCCCCCCCCCCCCCCC'], { b: '#3fae49', c: '#2f8f3a', C: '#c77a3a' }, 9);
  const COIN = svg(['.YYY.', 'YYwYY', 'YYwYY', 'YYwYY', '.YYY.'], { Y: '#f8b800', w: '#fff3b0' }, 5);
  const FOLDER = svg(['BBB.....', 'BBBBBBBB', 'BwwwwwwB', 'BBBBBBBB', 'BBBBBBBB', 'BBBBBBBB'], { B: '#2563b8', w: '#ffffff' }, 5);
  const PALE = '#dfe8f2';
  // the six people, in the order of T.ge_items: works council, data protection officer, IT, head of sales, management, finance
  const CAST = [
    () => person({ hair: '#1a1f2b', shirt: '#12852f' }) + rel(person({ hair: '#c9a14a', shirt: '#f08a00', long: true }) + abs(SIGN, 'left:-6px;bottom:118px')) + person({ hair: '#8a5a2b', shirt: '#2563b8' }),
    () => person({ hair: '#1a1f2b', shirt: '#2563b8', long: true, glasses: true }) + rel(SHIELD, 'margin-bottom:14px'),
    () => rel(RACK + abs(LOCK, 'left:3px;bottom:118px')) + person({ hair: '#3a2a1e', shirt: '#5a6475', headset: true }),
    () => person({ hair: '#6b3a1e', shirt: '#f08a00', long: true }) + rel(POSTBOX + abs(LETTER, 'left:-4px;bottom:104px') + abs(LETTER, 'left:30px;bottom:122px')),
    () => person({ hair: '#8c9bb0', shirt: '#2b3a55', tie: '#d0021b' }) + FLAG('#1a1f2b', '#d0021b', '#f9d967', 15) + FLAG(PALE, PALE, PALE, 9) + FLAG(PALE, PALE, PALE, 5),
    () => person({ hair: '#1a1f2b', shirt: '#12852f', glasses: true, long: true }) + rel(STAIRS + abs(COIN, 'left:8px;bottom:120px') + abs(COIN, 'left:44px;bottom:156px') + abs(COIN, 'left:80px;bottom:192px'))
  ];
  const HERO = person({ hair: '#6b3a1e', shirt: '#d0021b' }) + abs(FOLDER, 'left:-22px;bottom:40px');
  const TAIL = svg(['wwwwww', '.wwww.', '..ww..'], { w: '#ffffff' }, 6);
  const CLOUD = svg(['....wwww....', '..wwwwwwww..', 'wwwwwwwwwwww', '.ssssssssss.'], { w: '#ffffff', s: '#e3f1fb' }, 10, '', 'gg-cloud');

  panels.forEach((p, i) => {
    p.querySelector('.gg-cast').innerHTML = (CAST[i] || CAST[0])();
    p.querySelector('.gg-hero').innerHTML = HERO;
    p.querySelector('.gg-q').insertAdjacentHTML('afterend', `<span class="gg-tail gg-qt">${TAIL}</span>`);
    p.querySelector('.gg-a').insertAdjacentHTML('afterend', `<span class="gg-tail gg-at">${TAIL}</span>`);
    p.insertAdjacentHTML('afterbegin', CLOUD);
  });
  // the answer's tail hangs under the answer, whose height follows its text
  const placeTail = p => { const a = p.querySelector('.gg-a'), t = p.querySelector('.gg-at'); t.style.top = getComputedStyle(a).position === 'absolute' ? (a.offsetTop + a.offsetHeight - 1) + 'px' : ''; };

  const seen = new Set([0]);
  let cur = 0;
  function show(i, focus) {
    if (i !== cur) {
      cur = i;
      tabs.forEach((t, k) => { const on = k === i; t.setAttribute('aria-selected', on); t.tabIndex = on ? 0 : -1; t.classList.remove('just'); });
      panels.forEach((p, k) => p.classList.toggle('on', k === i));
      if (!seen.has(i)) { seen.add(i); tabs[i].classList.add('done', 'just'); }
      nEl.textContent = seen.size;
      score.classList.toggle('full', seen.size === tabs.length);
      scene.classList.remove('go'); void scene.offsetWidth; scene.classList.add('go');
    }
    placeTail(panels[i]);
    if (focus) tabs[i].focus();
  }
  tabs.forEach((t, i) => {
    t.addEventListener('click', () => show(i));
    t.addEventListener('keydown', e => {
      const n = tabs.length, k = { ArrowDown: cur + 1, ArrowRight: cur + 1, ArrowUp: cur - 1, ArrowLeft: cur - 1, Home: 0, End: n - 1 }[e.key];
      if (k === undefined) return;
      e.preventDefault(); show((k + n) % n, true);
    });
  });
  addEventListener('resize', () => placeTail(panels[cur]));
  document.fonts?.ready.then(() => placeTail(panels[cur]));
  placeTail(panels[0]);
  gg.classList.add('js');
})();
