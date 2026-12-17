/* Phones (Richard, 2026-12-17): #silo becomes left/right swipers that move on by themselves.
   CSS does the swiping (scroll-snap, sky.css); this adds the dots and the autoplay. Autoplay stops for good once the
   visitor touches the strip, and never runs with reduced motion. */
(function () {
  var mq = window.matchMedia('(max-width: 760px)');
  var still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function setup(strip, every) {
    if (!strip || strip.dataset.swipe) return;
    strip.dataset.swipe = '1';
    var slides = Array.prototype.filter.call(strip.children, function (c) { return c.nodeType === 1 && getComputedStyle(c).display !== 'none'; });
    if (slides.length < 2) return;
    slides.sort(function (a, b) { return a.offsetLeft - b.offsetLeft; });
    var dots = document.createElement('div');
    dots.className = 'ow-dots';
    dots.setAttribute('aria-hidden', 'true');
    slides.forEach(function (s, i) {
      var b = document.createElement('i');
      b.addEventListener('click', function () { stop(); go(i); });
      dots.appendChild(b);
    });
    strip.parentNode.insertBefore(dots, strip.nextSibling);
    function at() { var w = strip.clientWidth || 1, best = 0, d = 1e9; slides.forEach(function (s, i) { var x = Math.abs(s.offsetLeft - strip.offsetLeft - strip.scrollLeft - (strip.clientWidth - s.clientWidth) / 2); if (x < d) { d = x; best = i; } }); return best; }
    function mark() { var k = at(); Array.prototype.forEach.call(dots.children, function (b, i) { b.classList.toggle('on', i === k); }); }
    function go(i) { var s = slides[i]; strip.scrollTo({ left: s.offsetLeft - strip.offsetLeft - (strip.clientWidth - s.clientWidth) / 2, behavior: still ? 'auto' : 'smooth' }); }
    var timer = null, seen = false;
    function stop() { clearInterval(timer); timer = null; strip.dataset.swipe = 'held'; }
    function run() { if (still || timer || strip.dataset.swipe === 'held' || !seen) return; timer = setInterval(function () { go((at() + 1) % slides.length); }, every); }
    strip.addEventListener('scroll', function () { requestAnimationFrame(mark); }, { passive: true });
    ['touchstart', 'pointerdown', 'wheel', 'focusin'].forEach(function (e) { strip.addEventListener(e, stop, { passive: true }); });
    new IntersectionObserver(function (es) { es.forEach(function (e) { seen = e.isIntersecting; if (seen) run(); else { clearInterval(timer); timer = null; } }); }, { threshold: 0.5 }).observe(strip);
    mark();
  }
  function init() {
    if (!mq.matches) return;
    setup(document.querySelector('#silo .wb-two'), 6000);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
  mq.addEventListener && mq.addEventListener('change', init);
})();
