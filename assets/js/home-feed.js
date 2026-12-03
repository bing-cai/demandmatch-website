/* THE MAIN PAGE AS A FEED OF SCREENS (2026-12-03, Richard: the sales page's readability and mobile-first feel on the main page:
   "scrollable, easygoing, flowing", every part one screen, the bars like on the sales page). home-feed.css does the layout;
   this file only says which screen is in view:
   - html.feed-on on phones (up to 760px), so the feed rules can wait for the script where they must;
   - .here on the screen in view (its parts lift in), on phones and computers;
   - the dash rail at the right edge (one dash per screen, the one in view long and dark), as on the sales page;
   - html.feed-end on the close and the footer, where the thumb bar steps aside for the big fit check button. */
(() => {
  const phone = matchMedia('(max-width: 760px)');
  const marks = [document.querySelector('.hr-run:not(.off)') ? null : document.querySelector('.hero-gallery > .hero'), document.getElementById('match'), ...document.querySelectorAll('.hr-run > .hr-snap'),
    ...document.querySelectorAll('main > section, #why .ln-end' + (phone.matches ? ', #roi .roi-b, #systems.sy-run .sy-run-snap' : matchMedia('(min-width: 1100px) and (min-height: 620px)').matches ? ', #roi > #roi-app' : '')), document.querySelector('.foot')].filter(Boolean);
  if (marks.length < 3) return;
  const rail = document.createElement('div'); rail.className = 'h-rail'; rail.setAttribute('aria-hidden', 'true');
  rail.innerHTML = marks.map(() => '<i></i>').join(''); document.body.append(rail);
  const ticks = [...rail.children];
  let q = 0, cur = -1;
  const set = () => {
    q = 0;
    document.documentElement.classList.toggle('feed-on', phone.matches);
    const line = 64 + innerHeight * .45;
    let i = 0; marks.forEach((m, k) => { if (m.getBoundingClientRect().top <= line) i = k; });
    if (i === cur) return; cur = i;
    ticks.forEach((t, k) => t.classList.toggle('on', k === i));
    marks.forEach(m => m.classList.toggle('here', m === marks[i] || m.contains(marks[i]))); // a second screen inside a section (#why, #roi, the systems run) keeps its section in view
    document.documentElement.classList.toggle('feed-end', i >= marks.length - 2);
  };
  addEventListener('scroll', () => { q ||= requestAnimationFrame(set); }, { passive: true });
  addEventListener('resize', () => { cur = -1; set(); });
  phone.addEventListener?.('change', () => { cur = -1; set(); });
  set();
})();
