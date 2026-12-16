document.addEventListener('dc-page-ready', function () {
/* Menú v2 · desktop: drawer + submenú lateral en hover · móvil: pantalla completa + submenú que entra encima */
(function () {
  var ARW = '<svg viewBox="0 0 13 6" fill="none" aria-hidden="true"><path d="M13 2.96903L9.30172 5.93807V3.3976H0V2.54046H9.30172V0L13 2.96903Z" fill="currentColor"/></svg>';
  var CHEV = '<svg class="m2__chev" viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M9 6l6 6-6 6" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  var DATA = [
    { id: 'varonil', label: 'Varonil', href: 'Main.dc.html', sub: [['Boletos','Aficion.dc.html#boletos'],['Calendario','Main.dc.html#calendario'],['Métricas y Estadísticas','Main.dc.html#stats'],['Plantel','Main.dc.html#plantel'],['Noticias Varonil','Blog.dc.html']] },
    { id: 'femenil', label: 'Femenil', href: 'Femenil.dc.html', sub: [['Boletos','Femenil.dc.html#agenda'],['Calendario','Aficion.dc.html#calendario'],['Métricas y Estadísticas','Femenil.dc.html#stats'],['Plantel','Femenil.dc.html#plantel'],['Noticias Femenil','Blog.dc.html']] },
    { id: 'aficion', label: 'Afición', href: 'Aficion.dc.html', sub: [['Boletos','Aficion.dc.html#boletos'],['Pase Rojinegro','Aficion.dc.html#programas'],['Experiencias para Empresas','Aficion.dc.html#programas'],['Atlas FC Kids','Aficion.dc.html#programas'],['Visorías','Visorias.dc.html'],['Manual del Aficionado','Aficion.dc.html#programas'],['Estadio Seguro','Aficion.dc.html#estadio']] },
    { id: 'estadio', label: 'Nuevo Estadio', href: '#', sub: [['El proyecto','#'],['Avances de obra','#'],['Ubicación y accesos','#'],['Noticias del estadio','Blog.dc.html'],['Preguntas frecuentes','#']] },
    { id: 'noticias', label: 'Noticias', href: 'Blog.dc.html', sub: [['Últimas noticias','Blog.dc.html'],['Únete a la Fiel','Unete.dc.html']] },
    { id: 'tienda', label: 'Tienda', href: '#', sub: [['Novedades','#'],['Jerseys','#'],['Lo más vendido','#'],['Ofertas','#']] },
    { id: 'academia', label: 'Academia', href: 'Academia.dc.html', sub: [['Academia AGA','Academia.dc.html'],['Fuerzas básicas','Basicas.dc.html'],['Visorías','Visorias.dc.html']] },
    { id: 'historia', label: 'Historia', href: 'Historia.dc.html', sub: [['Historia','Historia.dc.html'],['Palmarés','Palmares.dc.html'],['Valores','Valores.dc.html']] },
    { id: 'internacional', label: 'Internacional', href: 'Internacional.dc.html', sub: [['Leagues Cup y giras','Internacional.dc.html'],['CUJ','CUJ.dc.html']] },
    { id: 'patrocinadores', label: 'Patrocinadores', href: 'Patrocinadores.dc.html', sub: [['Todos los patrocinadores','Patrocinadores.dc.html'],['Patrocinadores Varonil','Main.dc.html#patrocinadores'],['Patrocinadores Femenil','Femenil.dc.html#patrocinadores']] }
  ];

  var html = '<div class="m2" id="m2" aria-hidden="true"><div class="m2__scrim" data-m2-close></div><div class="m2__shell" role="dialog" aria-modal="true" aria-label="Menú">' +
    '<div class="m2__main"><div class="m2__top"><a class="m2__brand" href="Main.dc.html" aria-label="Atlas FC · Inicio"><img src="assets/atlas-escudo.avif" alt=""><span class="m2__brand-sep" aria-hidden="true"></span><img class="m2__anniv" src="assets/logo-110.svg" alt=""></a>' +
    '<button class="m2__close" type="button" aria-label="Cerrar menú" data-m2-close><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button></div>' +
    '<nav class="m2__nav" aria-label="Secciones"><ul class="m2__list">' +
    DATA.map(function (d, i) {
      return '<li class="m2__item" data-m2="' + d.id + '" style="animation-delay:' + (120 + i * 40) + 'ms"><a class="m2__link" href="' + d.href + '"><span class="m2__label">' + d.label + (d.tag ? '<span class="m2__tag">' + d.tag + '</span>' : '') + '</span>' + CHEV + '</a>' +
        '<button class="m2__more" type="button" aria-expanded="false" aria-label="Ver secciones de ' + d.label + '"><span class="m2__more-icon" aria-hidden="true"></span></button>' +
        '<div class="m2__drop"><ul>' + d.sub.map(function (s) { return '<li><a class="m2__droplink" href="' + s[1] + '"><span>' + s[0] + '</span>' + ARW + '</a></li>'; }).join('') + '</ul></div></li>';
    }).join('') + '</ul>' +
    '<div class="m2__foot"><ul class="m2__legal"><li>© 2026 Atlas FC</li><li>Powered by Nuclea Studio</li></ul></div></nav></div>' +
    '<div class="m2__sub"><div class="m2__back"><button class="m2__back-btn" type="button" data-m2-back>' + CHEV.replace('m2__chev','') + 'Volver</button><button class="m2__close" type="button" aria-label="Cerrar menú" data-m2-close><svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg></button></div>' + DATA.map(function (d) {
      return '<section class="m2__panel" data-m2-panel="' + d.id + '"><p class="m2__eyebrow">' + d.label + '</p><ul class="m2__sublist">' +
        d.sub.map(function (s, i) { return '<li style="animation-delay:' + (i * 45) + 'ms"><a class="m2__sublink" href="' + s[1] + '"><span>' + s[0] + '</span>' + ARW + '</a></li>'; }).join('') + '</ul></section>';
    }).join('') + '</div></div></div>';

  document.body.insertAdjacentHTML('beforeend', html);
  var root = document.getElementById('m2');
  var items = root.querySelectorAll('.m2__item');
  var panels = root.querySelectorAll('.m2__panel');
  var list = root.querySelector('.m2__list');
  var lastFocus = null, leaveT = null, _y = 0;

  function isDesktop() { return window.matchMedia('(min-width: 1024px)').matches; }
  function activate(id) {
    clearTimeout(leaveT);
    items.forEach(function (it) { it.classList.toggle('is-active', it.dataset.m2 === id); });
    panels.forEach(function (p) { p.classList.toggle('is-active', p.dataset.m2Panel === id); });
    list.classList.toggle('has-active', !!id);
    root.classList.toggle('has-sub', !!id);
  }
  function open() {
    lastFocus = document.activeElement;
    root.classList.add('is-open'); root.setAttribute('aria-hidden', 'false');
    _y = window.scrollY || window.pageYOffset || 0;
    document.body.style.top = (-_y) + 'px';
    document.documentElement.classList.add('m2-lock'); document.body.classList.add('m2-lock', 'menu-scroll-lock');
    if (window.lenis && window.lenis.stop) window.lenis.stop();
    setTimeout(function () { root.querySelector('.m2__close').focus({ preventScroll: true }); }, 60);
  }
  function close() {
    root.classList.remove('is-open'); root.setAttribute('aria-hidden', 'true');
    document.documentElement.classList.remove('m2-lock'); document.body.classList.remove('m2-lock', 'menu-scroll-lock');
    document.body.style.top = '';
    window.scrollTo({ top: _y, behavior: 'instant' });
    if (window.lenis && window.lenis.start) window.lenis.start();
    activate(null);
    items.forEach(function (o) { o.classList.remove('is-expanded'); o.querySelector('.m2__more').setAttribute('aria-expanded', 'false'); });
    items.forEach(function (it) { it.style.animation = 'none'; void it.offsetWidth; it.style.animation = ''; });
    if (lastFocus) lastFocus.focus({ preventScroll: true });
  }

  items.forEach(function (it) {
    it.addEventListener('mouseenter', function () { if (isDesktop()) activate(it.dataset.m2); });
    var more = it.querySelector('.m2__more');
    more.addEventListener('click', function () {
      var open = !it.classList.contains('is-expanded');
      items.forEach(function (o) { o.classList.remove('is-expanded'); o.querySelector('.m2__more').setAttribute('aria-expanded', 'false'); });
      if (open) { it.classList.add('is-expanded'); more.setAttribute('aria-expanded', 'true'); }
    });
    it.querySelector('.m2__link').addEventListener('focus', function () { if (isDesktop()) activate(it.dataset.m2); });
  });
  root.querySelector('.m2__shell').addEventListener('mouseleave', function () { if (!isDesktop()) return; leaveT = setTimeout(function () { activate(null); }, 260); });
  root.querySelector('.m2__sub').addEventListener('mouseenter', function () { clearTimeout(leaveT); });
  root.addEventListener('touchmove', function (e) { if (!e.target.closest('.m2__nav, .m2__sub')) e.preventDefault(); }, { passive: false });
  root.addEventListener('wheel', function (e) { if (!e.target.closest('.m2__nav, .m2__sub')) e.preventDefault(); }, { passive: false });
  root.querySelector('[data-m2-back]').addEventListener('click', function () { activate(null); });
  root.querySelectorAll('[data-m2-close]').forEach(function (b) { b.addEventListener('click', close); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && root.classList.contains('is-open')) close(); });

  // Intercepta el botón Menú solo en desktop; en móvil sigue el menú anterior
  window.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.nav__hamburger');
    if (!btn) return;
    e.preventDefault(); e.stopImmediatePropagation();
    open();
  }, true);

})();

}, { once: true });
