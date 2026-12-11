/* Atlas FC · Avisos — pop-up al cargar (una vez por sesión) + reapertura desde la micro sección */
(function () {
  var pop = document.getElementById('avisoPop');
  var band = document.getElementById('aviso');
  if (!pop) return;
  var key = 'atlas-aviso-visto:' + ((band && band.getAttribute('data-aviso-id')) || 'aviso');
  var y = 0, lastFocus = null;
  function lock() {
    y = window.scrollY || window.pageYOffset || 0;
    document.body.style.top = (-y) + 'px';
    document.documentElement.classList.add('m2-lock'); document.body.classList.add('m2-lock', 'menu-scroll-lock');
    if (window.lenis && window.lenis.stop) window.lenis.stop();
  }
  function unlock() {
    document.documentElement.classList.remove('m2-lock'); document.body.classList.remove('m2-lock', 'menu-scroll-lock');
    document.body.style.top = '';
    window.scrollTo({ top: y, behavior: 'instant' });
    if (window.lenis && window.lenis.start) window.lenis.start();
  }
  function open() {
    if (pop.classList.contains('is-open')) return;
    lastFocus = document.activeElement;
    lock();
    pop.classList.add('is-open'); pop.setAttribute('aria-hidden', 'false');
    setTimeout(function () { pop.querySelector('.aviso-pop__close').focus({ preventScroll: true }); }, 60);
  }
  function close() {
    if (!pop.classList.contains('is-open')) return;
    pop.classList.remove('is-open'); pop.setAttribute('aria-hidden', 'true');
    unlock();
    try { sessionStorage.setItem(key, '1'); } catch (e) {}
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  pop.addEventListener('click', function (e) {
    if (e.target === pop || e.target.closest('[data-aviso-close]')) close();
  });
  pop.addEventListener('wheel', function (e) { if (!e.target.closest('.aviso-pop__card')) e.preventDefault(); }, { passive: false });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') close();
    if ((e.key === 'Enter' || e.key === ' ') && e.target.matches && e.target.matches('[data-aviso-open]')) { e.preventDefault(); open(); }
  });
  document.addEventListener('click', function (e) { if (e.target.closest && e.target.closest('[data-aviso-open]')) open(); });
  var seen = false;
  try { seen = sessionStorage.getItem(key) === '1'; } catch (e) {}
  if (!seen) setTimeout(open, 1200);
})();
