/* Atlas FC · Visorias — render de convocatorias, pasos, FAQ y forms.
   Requiere visorias-data.js (window.VISORIAS).
   El modo (con convocatorias / vacío) se deriva de los datos. */
(function () {
  var V = window.VISORIAS || {};
  var ARROW = '<svg viewBox="0 0 13 6" fill="none" aria-hidden="true"><path d="M13 2.96903L9.30172 5.93807V3.3976H0V2.54046H9.30172V0L13 2.96903Z" fill="currentColor"/></svg>';
  var MES = ['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
  var DIA = ['domingo','lunes','martes','mi&eacute;rcoles','jueves','viernes','s&aacute;bado'];
  void MES; void DIA;

  function fechaLarga(iso) {
    var d = new Date(iso);
    return DIA[d.getDay()] + ' ' + d.getDate() + ' de ' + MES[d.getMonth()] + ', ' + d.getFullYear();
  }
  function hora(iso) {
    var d = new Date(iso);
    return String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0') + ' h';
  }

  /* ── 03 · Convocatorias ───────────────────────────────────── */
  var host = document.getElementById('visConvos');
  var convos = V.convocatorias || [];
  var activas = convos.filter(function (c) { return c.estado === 'activa'; });
  var visibles = convos.filter(function (c) { return c.estado !== 'cerrada'; });

  if (activas.length) {
    host.className = 'vis-convos';
    host.innerHTML = visibles.map(function (c) {
      var open = c.estado === 'activa';
      var dir = c.sedeDireccion || '';
      var maps = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent((c.sedeNombre ? c.sedeNombre + ', ' : '') + dir);
      var cats = c.categorias || [];
      var shareTxt = 'Visoria oficial Atlas FC · ' + (c.fecha || '') + ' · ' + (c.sedeNombre || '') + '. Entrada gratuita. #ParaLaFielPorLaFielYConLaFiel';
      return '<article class="vis-convo vis-convo--wide" data-convo="' + c.id + '">' +
        '<div class="vis-convo__tags">' +
          (open ? '<span class="vis-tag vis-tag--open">Registro abierto</span>'
                : '<span class="vis-tag vis-tag--soon">Pr&oacute;ximamente</span>') +
          (c.gratuita ? '<span class="vis-tag vis-tag--free">Visoria gratuita</span>' : '') +
          (c.posiciones ? '<span class="vis-tag">' + c.posiciones + '</span>' : '') +
        '</div>' +
        '<h3 class="vis-convo__cat">' + (c.fecha || 'Fecha por confirmar') + '</h3>' +
        '<div class="vis-convo__rows">' +
          '<div class="vis-convo__row"><span class="vis-convo__k">Sede</span><span class="vis-convo__v">' + (c.sedeNombre || '') + '</span></div>' +
          '<div class="vis-convo__row"><span class="vis-convo__k">Direcci&oacute;n</span><span class="vis-convo__v">' + dir + '</span></div>' +
        '</div>' +
        (cats.length ?
          '<div class="vis-cats">' +
            '<table class="vis-cats__table"><thead><tr><th>Nacidos</th><th>Horario</th></tr></thead><tbody>' +
              cats.map(function (g, i) {
                return '<tr data-cat="' + i + '"><td>' + g.nacidos + '</td><td>' + g.horario + '</td></tr>';
              }).join('') +
            '</tbody></table>' +
          '</div>' : '') +
        '<div class="vis-convo__actions">' +
          '<span class="vis-convo__links">' +
            '<a class="vis-link vis-link--maps" href="' + maps + '" target="_blank" rel="noopener">C&oacute;mo llegar' + ARROW + '</a>' +
            '<button type="button" class="vis-link" data-share="' + encodeURIComponent(shareTxt) + '">Compartir' + ARROW + '</button>' +
          '</span>' +
        '</div>' +
        (c.pendiente ? '<span class="vis-flag">Fecha pendiente de confirmar</span>' : '') +
      '</article>';
    }).join('');
  } else {
    /* MODO VACÍO · el vacío captura el lead */
    host.className = '';
    host.innerHTML = '<div class="vis-empty">' +
      '<svg class="vis-empty__mark" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
        '<rect x="6" y="10" width="36" height="32" rx="3"/><path d="M6 20h36M16 4v8M32 4v8"/><path d="M18 31h12"/>' +
      '</svg>' +
      '<h3 class="vis-empty__title">Sin visorias activas por ahora</h3>' +
      '<p>Las convocatorias se publican aqu&iacute; y en las redes oficiales del club. D&eacute;janos tu correo y te avisamos en cuanto se abra la siguiente.</p>' +
      '<form class="vis-empty__form" id="visNotify">' +
        '<input class="vis-input" type="email" required placeholder="tu@correo.com" aria-label="Correo electr&oacute;nico">' +
        '<button type="submit" class="vis-btn vis-btn--red"><span>Av&iacute;same</span>' + ARROW + '</button>' +
      '</form>' +
      '<p class="vis-form__msg" id="visNotifyMsg"></p>' +
    '</div>';
    var nf = document.getElementById('visNotify');
    nf.addEventListener('submit', function (e) {
      e.preventDefault();
      document.getElementById('visNotifyMsg').textContent = 'Listo. Te avisamos en cuanto se publique la siguiente convocatoria.';
      nf.reset();
    });
  }

  /* Compartir convocatoria */
  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-share]') : null;
    if (!b) return;
    var txt = decodeURIComponent(b.getAttribute('data-share'));
    if (navigator.share) { navigator.share({ text: txt, url: location.href }).catch(function () {}); return; }
    window.open('https://wa.me/?text=' + encodeURIComponent(txt + ' ' + location.href), '_blank', 'noopener');
  });

  /* Registro · mock (la plataforma real es fase 2) */
  document.addEventListener('click', function (e) {
    var b = e.target.closest ? e.target.closest('[data-reg]') : null;
    if (!b) return;
    var msg = document.getElementById('visRegMsg');
    msg.textContent = 'Prototipo: la mecánica de registro está por definirse con el club.';
    msg.scrollIntoView ? null : null;
  });

  /* ── 04 · Pasos ───────────────────────────────────────────── */
  var stepsEl = document.getElementById('visSteps');
  stepsEl.innerHTML = (V.pasos || []).map(function (p, i) {
    return '<div class="vis-step" style="--i:' + i + '">' +
      '<span class="vis-step__n">' + p.n + '</span>' +
      '<h3 class="vis-step__t">' + p.t + '</h3>' +
      '<p class="vis-step__c">' + p.c + '</p>' +
    '</div>';
  }).join('');
  /* Entrada en secuencia 1 → 2 → 3 */
  if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    stepsEl.classList.add('is-armed');
    var sio = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { stepsEl.classList.add('is-play'); sio.disconnect(); } });
    }, { threshold: 0.35 });
    sio.observe(stepsEl);
  }

  /* ── 05 · Requisitos ──────────────────────────────────────── */
  var ICONS = {
    doc: '<path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8l-5-5z"/><path d="M14 3v5h5"/><path d="M9 14h6M9 17h4"/>',
    id: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="11" r="2.2"/><path d="M14 10h4M14 14h4M6 16.5c.7-1.4 1.9-2 3-2s2.3.6 3 2"/>',
    short: '<path d="M6 4h12l1 16h-6l-1-7-1 7H5L6 4z"/>',
    socks: '<path d="M9 3h5v8l3.4 3.4a3.4 3.4 0 0 1-4.8 4.8L9 15V3z"/>',
    shoes: '<path d="M2.5 16V9.5a1 1 0 0 1 1-1h3.2l1.7 2.3 2.3-.9 1.6 1.7c2.7.4 6.4 1.2 8 2.5.6.5.7 1.1.7 1.9v1H2.5z"/><path d="M5 16v2.5M9.5 16v2.5M14 16v2.5M18.5 16v2.5"/>',
    shin: '<path d="M12 2.8l7.5 2.7v6c0 4.6-3.2 8.2-7.5 9.7-4.3-1.5-7.5-5.1-7.5-9.7v-6L12 2.8z"/><path d="M12 7.5v9M8.2 10c1.2.5 2.5.8 3.8.8s2.6-.3 3.8-.8"/>',
    ball: '<circle cx="12" cy="12" r="9"/><path d="M12 7l3.2 2.3-1.2 3.8h-4l-1.2-3.8L12 7z"/><path d="M12 3v4M4.5 9.5l3.3 1M19.5 9.5l-3.3 1M7 20l1.8-3.3M17 20l-1.8-3.3"/>',
    jersey: '<path d="M8.5 3.5L3.5 6l-1 4.5 3 1V20.5h13V11.5l3-1-1-4.5-5-2.5a3.5 3.5 0 0 1-7 0z"/>',
    water: '<path d="M9 3h6v3l-1 14a1.5 1.5 0 0 1-1.5 1.4h-1a1.5 1.5 0 0 1-1.5-1.4L9 6V3z"/><path d="M9.4 10h5.2"/>',
    dflt: '<circle cx="12" cy="12" r="9"/><path d="M8.5 12.4l2.4 2.4 4.6-5"/>'
  };
  function iconFor(txt) {
    var t = txt.toLowerCase();
    if (t.indexOf('responsiva') > -1 || t.indexOf('carta') > -1 || t.indexOf('acta') > -1 || t.indexOf('comprobante') > -1) return ICONS.doc;
    if (t.indexOf('identificaci') > -1 || /\bine\b/.test(t) || t.indexOf('credencial') > -1) return ICONS.id;
    if (t.indexOf('playera') > -1 || t.indexOf('vestimenta') > -1 || t.indexOf('jersey') > -1 || t.indexOf('camiseta') > -1 || t.indexOf('uniforme') > -1) return ICONS.jersey;
    if (t.indexOf('short') > -1) return ICONS.short;
    if (t.indexOf('media') > -1 || t.indexOf('calceta') > -1) return ICONS.socks;
    if (t.indexOf('taco') > -1 || t.indexOf('tenis') > -1 || t.indexOf('zapato') > -1 || t.indexOf('calzado') > -1) return ICONS.shoes;
    if (t.indexOf('espinill') > -1 || t.indexOf('caniller') > -1) return ICONS.shin;
    if (t.indexOf('bal') > -1) return ICONS.ball;
    if (t.indexOf('agua') > -1 || t.indexOf('hidrat') > -1) return ICONS.water;
    return ICONS.dflt;
  }
  function list(items) {
    return '<ul class="vis-check">' + items.map(function (i) {
      return '<li><span class="vis-check__ico" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">' + iconFor(i) + '</svg></span><span>' + i + '</span></li>';
    }).join('') + '</ul>';
  }
  /* ── 05 · Requisitos — desde requisitos[] de las convocatorias activas ── */
  var reqs = [];
  activas.forEach(function (c) {
    (c.requisitos || []).forEach(function (r) { if (reqs.indexOf(r) === -1) reqs.push(r); });
  });
  function esDoc(t) {
    t = t.toLowerCase();
    return t.indexOf('responsiva') > -1 || t.indexOf('identificaci') > -1 || t.indexOf('acta') > -1 || t.indexOf('comprobante') > -1;
  }
  document.getElementById('visDocs').innerHTML = list(reqs.filter(esDoc));
  document.getElementById('visGear').innerHTML = list(reqs.filter(function (r) { return !esDoc(r); }));


  /* Denuncia */
  var den = document.getElementById('visDenuncia');
  den.querySelector('.vis-denuncia__btn').addEventListener('click', function () {
    var open = den.classList.toggle('is-open');
    this.setAttribute('aria-expanded', String(open));
  });
  document.getElementById('visDenunciaForm').addEventListener('submit', function (e) {
    e.preventDefault();
    document.getElementById('visDenunciaMsg').textContent = 'Reporte recibido. El club da seguimiento por canales oficiales.';
    this.reset();
  });

  /* ── 07 · FAQ ─────────────────────────────────────────────── */
  var faqHost = document.getElementById('visFaq');
  var schema = { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: [] };
  var tmp = document.createElement('div');
  function plain(s) { tmp.innerHTML = s; return tmp.textContent; }

  (V.faq || []).forEach(function (f, i) {
    var pend = !f.a;
    var answer = pend
      ? '<p>Respuesta pendiente de definir con el club.</p>'
      : '<p>' + f.a + '</p>';
    faqHost.insertAdjacentHTML('beforeend',
      '<div class="vis-faq__item' + (pend ? ' is-pending' : '') + '">' +
        '<button type="button" class="vis-faq__q" aria-expanded="false">' + f.q +
          '<svg class="vis-faq__chev" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6 6-6"/></svg>' +
        '</button>' +
        '<div class="vis-faq__a">' + answer + (pend ? '<span class="vis-flag" style="margin-top:10px">Pendiente de Atlas</span>' : '') + '</div>' +
      '</div>');
    if (!pend) schema.mainEntity.push({ '@type': 'Question', name: plain(f.q), acceptedAnswer: { '@type': 'Answer', text: plain(f.a) } });
  });
  Array.prototype.forEach.call(faqHost.querySelectorAll('.vis-faq__q'), function (b) {
    b.addEventListener('click', function () {
      var it = b.parentNode;
      var willOpen = !it.classList.contains('is-open');
      Array.prototype.forEach.call(faqHost.querySelectorAll('.vis-faq__item.is-open'), function (other) {
        if (other === it) return;
        other.classList.remove('is-open');
        var ob = other.querySelector('.vis-faq__q');
        if (ob) ob.setAttribute('aria-expanded', 'false');
      });
      it.classList.toggle('is-open', willOpen);
      b.setAttribute('aria-expanded', String(willOpen));
    });
  });
  /* FAQPage: 'visorias atlas' tiene mucho fraude posicionado, los rich
     results de la página oficial ayudan a desplazarlo. */
  var sc = document.createElement('script');
  sc.type = 'application/ld+json';
  sc.textContent = JSON.stringify(schema);
  document.head.appendChild(sc);

  /* Galería · abre cualquier foto con [data-lb], navega con flechas */
  var lb = document.getElementById('visLb');
  if (lb) {
    var lbImg = lb.querySelector('.vis-lb__img'), lbCap = lb.querySelector('.vis-lb__cap');
    var shots = Array.prototype.slice.call(document.querySelectorAll('[data-lb]'));
    var cur = 0, lastFocus = null;
    var paint = function () {
      var im = shots[cur].querySelector('img');
      lb.classList.remove('is-swap'); void lb.offsetWidth; lb.classList.add('is-swap');
      lbImg.src = im.currentSrc || im.src; lbImg.alt = im.alt;
    };
    var lbY = 0;
    var lock = function () {
      lbY = window.scrollY || window.pageYOffset || 0;
      document.body.style.top = (-lbY) + 'px';
      document.documentElement.classList.add('m2-lock'); document.body.classList.add('m2-lock', 'menu-scroll-lock');
      if (window.lenis && window.lenis.stop) window.lenis.stop();
    };
    var unlock = function () {
      document.documentElement.classList.remove('m2-lock'); document.body.classList.remove('m2-lock', 'menu-scroll-lock');
      document.body.style.top = '';
      window.scrollTo({ top: lbY, behavior: 'instant' });
      if (window.lenis && window.lenis.start) window.lenis.start();
    };
    var openLb = function (i) { cur = i; lastFocus = document.activeElement; paint(); lock(); lb.classList.add('is-open'); lb.setAttribute('aria-hidden', 'false'); lb.querySelector('.vis-lb__close').focus({ preventScroll: true }); };
    var closeLb = function () { if (!lb.classList.contains('is-open')) return; lb.classList.remove('is-open'); lb.setAttribute('aria-hidden', 'true'); unlock(); if (lastFocus) lastFocus.focus({ preventScroll: true }); };
    lb.addEventListener('wheel', function (e) { e.preventDefault(); }, { passive: false });
    lb.addEventListener('touchmove', function (e) { e.preventDefault(); }, { passive: false });
    var step = function (d) { cur = (cur + d + shots.length) % shots.length; paint(); };
    shots.forEach(function (s, i) { s.addEventListener('click', function () { openLb(i); }); });
    lb.addEventListener('click', function (e) {
      if (e.target.closest('[data-lb-prev]')) return step(-1);
      if (e.target.closest('[data-lb-next]')) return step(1);
      if (e.target.closest('[data-lb-close]') || e.target === lb || e.target.classList.contains('vis-lb__fig')) closeLb();
    });
    document.addEventListener('keydown', function (e) {
      if (!lb.classList.contains('is-open')) return;
      if (e.key === 'Escape') closeLb();
      if (e.key === 'ArrowLeft') step(-1);
      if (e.key === 'ArrowRight') step(1);
    });
    var tx = null;
    lb.addEventListener('touchstart', function (e) { tx = e.touches[0].clientX; }, { passive: true });
    lb.addEventListener('touchend', function (e) { if (tx === null) return; var dx = e.changedTouches[0].clientX - tx; tx = null; if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1); }, { passive: true });
  }

  /* Fades */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  Array.prototype.forEach.call(document.querySelectorAll('.vis-in'), function (el) { io.observe(el); });

  /* Apariciones sutiles y escalonadas en el resto de la landing */
  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    ['.vis-convos > .vis-convo', '.vis-req__col', '.vis-check li',
     '.vis-faq__item',
     '.vis-camino > .vis-cnode', '.vis-cta__card', '.vis-alert', '.vis-denuncia'
    ].forEach(function (sel) {
      Array.prototype.forEach.call(document.querySelectorAll(sel), function (el, i) {
        if (el.classList.contains('vis-in')) return;
        el.classList.add('vis-in');
        el.style.transitionDelay = Math.min(i, 6) * 70 + 'ms';
        io.observe(el);
      });
    });
  }
})();
