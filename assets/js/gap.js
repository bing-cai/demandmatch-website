/* #why: the gap. The picture waits (requests and stock unanswered, the gap marked) until the last line, "DemandMatch brings
   them together", comes up the screen; then the lines draw across and the labels turn to matched. Scrolling back up above
   the picture sets it waiting again. Without scripts the picture stands matched. */
(() => {
  const gp = document.querySelector('[data-gap]'), end = document.querySelector('#why .ln-end'); if (!gp || !end) return;
  gp.classList.add('wait');
  const check = () => gp.classList.toggle('wait', end.getBoundingClientRect().top > innerHeight * .8);
  new IntersectionObserver(check, { rootMargin: '0px 0px -20% 0px', threshold: [0, 1] }).observe(end);
  addEventListener('scroll', () => requestAnimationFrame(check), { passive: true });
  check();
})();
