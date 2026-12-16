document.addEventListener('dc-page-ready', function () {
/* ═══════════════════════════════════════════════════════════════
   REVEAL · aparición sutil de elementos al entrar en viewport.
   Desktop y móvil. Regla de oro: nada puede quedarse invisible.
   · Los hijos de carruseles horizontales NO se animan (salen fuera
     de pantalla en el eje X y parecerían cards sin cargar).
   · Red de seguridad: en cada scroll/resize se revela todo lo que
     ya esté a la altura del viewport, aunque el observer falle.
   ═══════════════════════════════════════════════════════════════ */
(function () {
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduced || !('IntersectionObserver' in window)) return;

  var GROUPS = [
    '.section-divider',
    '.hero__inner > *',
    '.cal-band__text, .cal-band__btn',
    '[class$="__head"] > *', '[class$="__head-text"] > *',
    '.eyebrow',
    '.view-cards:not([style*="overflow"]) > *',
    '.news-grid > *',
    '.stats-grid > *', '.stat-card',
    '.sponsors__head > *', '.sponsor-tile',
    '.cta-rojinegro__inner > *', '.cta-rojinegro__ads > li',
    '.shop__grid > li', '.shop__foot',
    '.social__grid > li', '.social__foot',
    '.blog-news__text > *', '.blog-news__btn',
    '.afi-head > *', '.reventa-step', '.afi-honor__body > *', '.zona-legend__cuj', '.zona-banner', '.seguro-grid > li', '.faq-item', '.zona-legend > *',
    '.info-card', '.step-card', '.value-card', '.fact-card',
    '[class*="__grid"] > li', '[class*="__grid"] > article',
    '[class*="__intro"] > *', '[class*="__lead"]',
    '.footer__top > *', '.footer-col', '.footer__bottom > *',
    /* Blog y detalle de nota */
    '.blog-sec__head > *', '.blog-latest__grid > *', '.blog-latest__side > *',
    '.blog-grid > .blog-card', '.blog-more__cta', '.blog-news__foot',
    '.ticker', '.blog-tags', '.blog-search', '.promo-rotator', '.blog-pager', '.blog__aside-head',
    '.art-col > p', '.art-lead', '.art-quote', '.art-figure', '.art-foot',
    '.art-more__head > *', '.art-more__grid > .blog-card',
    /* Únete a la Fiel · formulario */
    '.join__form > *', '.join__success > *',
    /* Patrocinadores */
    '.sp-hero__inner > *', '.sp-grid > .sp-card', '.spz-group__k', '.spz-row', '.sp-footnote',
    /* Blog · cabecera y bloques */
    '.blog__head > *', '.blog-latest__tabs', '.blog-more__head > *'
  ];

  /* ¿el elemento vive dentro de un contenedor con scroll horizontal? */
  function inHorizontalScroller(el) {
    for (var n = el.parentElement; n && n !== document.body; n = n.parentElement) {
      var cs = getComputedStyle(n);
      var ox = cs.overflowX;
      if ((ox === 'auto' || ox === 'scroll') && n.scrollWidth > n.clientWidth + 4) return true;
      if (cs.scrollSnapType && cs.scrollSnapType.indexOf('x') === 0) return true;
    }
    return false;
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      io.unobserve(e.target);
    });
  }, { rootMargin: '0px 0px -6% 0px', threshold: 0.06 });

  var watched = [];

  function register() {
    GROUPS.forEach(function (sel) {
      var els;
      try { els = document.querySelectorAll(sel); } catch (err) { return; }
      Array.prototype.forEach.call(els, function (el, i) {
        if (el.hasAttribute('data-reveal') || el.hasAttribute('data-no-reveal')) return;
        if (inHorizontalScroller(el)) return;
        el.setAttribute('data-reveal', '');
        /* Escalonado por hermanos; en la primera pantalla, títulos y textos
           entran primero y las cards después */
        var sib = Array.prototype.indexOf.call(el.parentNode.children, el);
        var d = Math.min(sib, 6) * 70;
        var top = el.getBoundingClientRect().top;
        if (top < window.innerHeight && !el.closest('[class*="__head"], [class*="__inner"], [class*="__intro"]')) d += 320;
        el.style.setProperty('--reveal-delay', d + 'ms');
        io.observe(el);
        watched.push(el);
      });
    });
    /* El primer barrido espera dos frames: si se añade data-reveal y is-in
       en la misma tarea, el navegador no interpola y lo de arriba del fold
       aparece sin animación. */
    requestAnimationFrame(function () { document.documentElement.classList.remove('reveal-pending'); requestAnimationFrame(function () { setTimeout(sweep, 120); }); });
  }

  /* Red de seguridad: revela lo que ya está a la vista */
  function sweep() {
    var limit = window.innerHeight * 1.05;
    watched = watched.filter(function (el) {
      if (el.classList.contains('is-in')) return false;
      if (!el.isConnected) return false;
      var r = el.getBoundingClientRect();
      if (r.top < limit && r.bottom > -80) { el.classList.add('is-in'); io.unobserve(el); return false; }
      return true;
    });
  }

  var t;
  function onScroll() { clearTimeout(t); t = setTimeout(sweep, 120); }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  (document.readyState==='complete'?setTimeout(sweep,0):window.addEventListener('load',sweep));

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', register);
  } else {
    register();
  }
})();

}, { once: true });
