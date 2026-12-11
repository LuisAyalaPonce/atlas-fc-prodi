/* Atlas FC · Fuerzas Básicas y Academias — pipeline, mapa y finder.
   Requiere academias-data.js (window.ACADEMIAS), d3 y topojson-client.
   El mapa usa geometría real (Natural Earth vía world-atlas): las sedes
   se plotean por lat/lng de ciudad, nada se dibuja a mano.
   Portable a Webflow: embed JS + CMS collection (ver README). */
(function () {
  /* ── Aviso de ubicación (compartido) ─────────────────────── */
  var dlg, onOk, opener;
  var PIN = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 21s7-6.3 7-11a7 7 0 10-14 0c0 4.7 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/></svg>';
  var COPY = {
    prompt: { t: 'Encuentra la academia m&aacute;s cercana', b: 'Usamos tu ubicaci&oacute;n solo para ordenar las academias por distancia. No la guardamos ni la compartimos.', n: 'Tu navegador te pedir&aacute; confirmar. Puedes retirar el permiso cuando quieras desde su configuraci&oacute;n.', ok: 'Permitir ubicaci&oacute;n', no: 'Ahora no' },
    denied: { t: 'La ubicaci&oacute;n est&aacute; bloqueada', b: 'Tu navegador tiene bloqueado el acceso a la ubicaci&oacute;n para este sitio.', n: 'Para activarlo, toca el &iacute;cono junto a la direcci&oacute;n web, permite &ldquo;Ubicaci&oacute;n&rdquo; y vuelve a intentarlo. Mientras tanto, usa los filtros.', ok: 'Entendido', no: '' }
  };
  function build() {
    dlg = document.createElement('dialog');
    dlg.className = 'bas-geo-dlg';
    dlg.setAttribute('aria-labelledby', 'basGeoDlgT');
    dlg.setAttribute('aria-describedby', 'basGeoDlgB');
    dlg.innerHTML = '<span class="bas-geo-dlg__ic">' + PIN + '</span><p class="bas-geo-dlg__eb">Ubicaci&oacute;n</p><h2 class="bas-geo-dlg__t" id="basGeoDlgT"></h2><p class="bas-geo-dlg__b" id="basGeoDlgB"></p><p class="bas-geo-dlg__n"></p><div class="bas-geo-dlg__actions"><button type="button" class="bas-geo-dlg__btn bas-geo-dlg__btn--ghost" data-act="no"></button><button type="button" class="bas-geo-dlg__btn" data-act="ok"></button></div>';
    document.body.appendChild(dlg);
    dlg.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]');
      if (b) { close(b.getAttribute('data-act') === 'ok'); return; }
      if (e.target === dlg) close(false);
    });
    dlg.addEventListener('cancel', function (e) { e.preventDefault(); close(false); });
  }
  function close(ok) {
    dlg.close();
    if (opener) opener.focus();
    if (ok && onOk) onOk();
  }
  window.basGeoDialog = function (kind, cb) {
    if (!dlg) build();
    var c = COPY[kind]; onOk = cb || null; opener = document.activeElement;
    dlg.querySelector('.bas-geo-dlg__t').innerHTML = c.t;
    dlg.querySelector('.bas-geo-dlg__b').innerHTML = c.b;
    dlg.querySelector('.bas-geo-dlg__n').innerHTML = c.n;
    dlg.querySelector('[data-act="ok"]').innerHTML = c.ok;
    var no = dlg.querySelector('[data-act="no"]'); no.innerHTML = c.no; no.hidden = !c.no;
    if (dlg.showModal) dlg.showModal(); else dlg.setAttribute('open', '');
    dlg.querySelector('[data-act="ok"]').focus();
  };
})();
function geoDialog(kind, cb) { window.basGeoDialog(kind, cb); }
(function () {
  var A = window.ACADEMIAS || {};
  /* Dataset del mapa (mapa/academias-data.js): cifras/tambienEn → stats/intl para el bento */
  if (!A.stats && A.cifras) A.stats = A.cifras.map(function (c) { return { n: parseInt(c.n, 10) || 0, suffix: /\+/.test(c.n) ? '+' : '', label: c.label, desc: c.desc }; });
  if (!A.intl && A.tambienEn) A.intl = A.tambienEn.map(function (t) { return { country: t.pais, n: t.n }; });
  var S = A.sedes || [];
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ARROW = '<svg viewBox="0 0 13 6" fill="none" aria-hidden="true"><path d="M13 2.96903L9.30172 5.93807V3.3976H0V2.54046H9.30172V0L13 2.96903Z" fill="currentColor"/></svg>';

  /* ── Stats strip ──────────────────────────────────────────── */
  var strip = document.getElementById('basStats');
  A.stats.forEach(function (s) {
    var d = document.createElement('div');
    d.className = 'bas-intl__card bas-bento__cell'; d.tabIndex = 0;
    d.innerHTML = '<span class="bas-intl__n"><span data-count="' + s.n + '">' + (reduce ? s.n : 0) + '</span>' +
      (s.suffix || '') + '</span><span class="bas-intl__l">' + s.label + '</span>' +
      '<div class="bas-bento__more">' + (s.desc ? '<p class="bas-bento__desc">' + s.desc + '</p>' : '') + '</div>';
    if (/^pa/i.test(s.label.replace(/<[^>]*>|&[a-z]+;/gi, '').trim())) { d.classList.add('bas-bento__cell--paises'); d.querySelector('.bas-bento__more').insertAdjacentHTML('beforeend', '<ul class="bas-bento__list"><li>Canad&aacute;</li><li>Colombia</li><li>Estados Unidos</li><li>M&eacute;xico</li></ul>'); }
    strip.appendChild(d);
  });

  /* ── Línea del pipeline ───────────────────────────────────── */
  var line = document.querySelector('.bas-camino__line svg');
  if (line) line.innerHTML = '<path d="M0 1 H2000"></path>';
  var camino = document.querySelector('.bas-camino__track');
  if (camino && 'IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) camino.classList.add('is-armed');

  /* ── Filtros ──────────────────────────────────────────────── */
  function initFinder(sfx) {
  if (!document.getElementById('basList' + sfx)) return;
  var $id = function (k) { return document.getElementById(k + sfx); };
  var elCountry = $id('basCountry');
  var elState = $id('basState');
  var elCity = $id('basCity');
  var elQ = $id('basQ');
  var elList = $id('basList');
  var elCount = $id('basCountLabel');
  var elNear = $id('basNear');
  var elGeoMsg = $id('basGeoMsg');
  var here = null;
  var elChips = $id('basChips');
  var elReset = $id('basReset');
  var elQClear = $id('basQClear');
  var elLive = $id('basLive');
  /* Móvil · lista en hoja completa */
  var elSheet = $id('basSheet'), elSheetOpen = $id('basSheetOpen'), elSheetX = $id('basSheetClose');
  if (elSheet && elSheetOpen) {
    var sheetKey = function (e) {
      if (e.key === 'Escape') { sheetClose(); return; }
      if (e.key !== 'Tab') return;
      var f = elSheet.querySelectorAll('button, a[href], [tabindex="0"]'); if (!f.length) return;
      var a = f[0], z = f[f.length - 1];
      if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
      else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
    };
    var sheetHome = document.createComment('bas-sheet'), sheetHost = null;
    var sheetClose = function () {
      elSheet.classList.remove('is-open'); elSheet.removeAttribute('role'); elSheet.removeAttribute('aria-modal');
      if (sheetHome.parentNode) { sheetHome.parentNode.insertBefore(elSheet, sheetHome); sheetHome.remove(); }
      if (sheetHost) { sheetHost.remove(); sheetHost = null; }
      document.documentElement.classList.remove('bas-sheet-lock');
      elSheetOpen.setAttribute('aria-expanded', 'false');
      document.removeEventListener('keydown', sheetKey);
      elSheetOpen.focus();
    };
    elSheetOpen.addEventListener('click', function () {
      $id('basSheetT').textContent = elCount.textContent || 'Academias';
      /* Se monta en <body> para que ningún ancestro con filter/transform limite el position:fixed */
      elSheet.parentNode.insertBefore(sheetHome, elSheet);
      sheetHost = document.createElement('div');
      sheetHost.className = 'aca--dark bas-dir--float bas-sheet-host';
      sheetHost.appendChild(elSheet);
      document.body.appendChild(sheetHost);
      elSheet.classList.add('is-open'); elSheet.setAttribute('role', 'dialog'); elSheet.setAttribute('aria-modal', 'true');
      document.documentElement.classList.add('bas-sheet-lock');
      elSheetOpen.setAttribute('aria-expanded', 'true');
      document.addEventListener('keydown', sheetKey);
      elList.scrollTop = 0; elSheetX.focus();
    });
    elSheetX.addEventListener('click', sheetClose);
  }
  var XS = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg>';
  var NEW_TAB = '<span class="bas-sr"> (abre en una pesta&ntilde;a nueva)</span>';
  var liveT;
  function esc(v) { return String(v).replace(/[&<>"']/g, function (m) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]; }); }

  function uniq(arr) { return arr.filter(function (v, i) { return v && arr.indexOf(v) === i; }).sort(); }
  function fill(sel, vals, all) {
    sel.innerHTML = '<option value="">' + all + '</option>' +
      vals.map(function (v) { return '<option value="' + v + '">' + v + '</option>'; }).join('');
  }
  var V2 = !!elList.closest('.bas-dir--float');
  var LBL = V2 ? ['Pa&iacute;ses', 'Estados', 'Ciudades'] : ['Todos los pa&iacute;ses', 'Todos los estados', 'Todas las ciudades'];
  fill(elCountry, uniq(S.map(function (s) { return s.country; })), LBL[0]);
  fill(elState, uniq(S.map(function (s) { return s.state; })), LBL[1]);
  fill(elCity, uniq(S.map(function (s) { return s.city; })), LBL[2]);

  /* Cascada: país → estado → ciudad */
  function cascade() {
    var c = elCountry.value, st = elState.value;
    var pool = S.filter(function (s) { return !c || s.country === c; });
    var keepSt = elState.value;
    fill(elState, uniq(pool.map(function (s) { return s.state; })), LBL[1]);
    elState.value = pool.some(function (s) { return s.state === keepSt; }) ? keepSt : '';
    st = elState.value;
    var pool2 = pool.filter(function (s) { return !st || s.state === st; });
    var keepCity = elCity.value;
    fill(elCity, uniq(pool2.map(function (s) { return s.city; })), LBL[2]);
    elCity.value = pool2.some(function (s) { return s.city === keepCity; }) ? keepCity : '';
  }

  /* ── Distancia · haversine ────────────────────────────────── */
  function dist(a, b) {
    var R = 6371, dLat = (b.lat - a.lat) * Math.PI / 180, dLng = (b.lng - a.lng) * Math.PI / 180;
    var la1 = a.lat * Math.PI / 180, la2 = b.lat * Math.PI / 180;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(la1) * Math.cos(la2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return Math.round(2 * R * Math.asin(Math.sqrt(h)));
  }

  /* ── Render de resultados ─────────────────────────────────── */
  var IG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none"/></svg>';
  var FB = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M14 9h3V6h-3c-2.2 0-4 1.8-4 4v2H8v3h2v7h3v-7h2.5l.5-3H13v-2c0-.6.4-1 1-1z"/></svg>';
  var X = '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 4h4.5l4 5.6L17.5 4H21l-6.6 8L21 20h-4.5l-4.2-5.9L7 20H4l6.9-8.3L4 4z"/></svg>';

  function ok(s, flag) { return !(s.flags || []).some(function (f) { return f.indexOf(flag) > -1; }); }

  function card(s) {
    var social = '';
    if (s.social) {
      if (s.social.ig) social += '<a href="' + s.social.ig + '" target="_blank" rel="noopener" aria-label="Instagram de ' + s.name + ' (abre en una pesta&ntilde;a nueva)">' + IG + '</a>';
      if (s.social.fb && ok(s, 'Facebook')) social += '<a href="' + s.social.fb + '" target="_blank" rel="noopener" aria-label="Facebook de ' + s.name + ' (abre en una pesta&ntilde;a nueva)">' + FB + '</a>';
      if (s.social.x) social += '<a href="' + s.social.x + '" target="_blank" rel="noopener" aria-label="X de ' + s.name + ' (abre en una pesta&ntilde;a nueva)">' + X + '</a>';
    }
    var maps = 'https://www.google.com/maps/search/?api=1&query=' +
      encodeURIComponent(s.address ? s.address + ', ' + s.city + ', ' + s.state : s.name + ', ' + s.city + ', ' + s.state + ', ' + s.country);
    var rows = '';
    if (s.address) rows += '<span class="bas-card__row">' + s.address + '</span>';
    if (s.contact) rows += '<span class="bas-card__row">' + s.contact + '</span>';
    (s.phones || []).forEach(function (p) {
      rows += '<span class="bas-card__row"><a href="tel:' + p.replace(/[^0-9+]/g, '') + '">' + p + '</a></span>';
    });
    (s.emails || []).forEach(function (m) {
      rows += '<span class="bas-card__row"><a href="mailto:' + m + '">' + m + '</a></span>';
    });
    return '<article class="bas-card" itemscope itemtype="https://schema.org/SportsActivityLocation">' +
      '<div class="bas-card__top"><div>' +
        '<h3 class="bas-card__name" itemprop="name">' + s.name + '</h3>' +
        '<div class="bas-card__place" itemprop="address">' + s.city + ' &middot; ' + s.state + ' &middot; ' + s.country + '</div>' +
      '</div>' + (s._d != null ? '<span class="bas-card__dist">A ~' + s._d + ' km de ti</span>' : (s.seed ? '<span class="bas-seed">Semilla</span>' : '')) + '</div>' +
      (rows ? '<div class="bas-card__rows">' + rows + '</div>' : '') +
      '<div class="bas-card__foot">' +
        '<a class="bas-link" href="' + maps + '" target="_blank" rel="noopener">C&oacute;mo llegar<span class="bas-sr"> a ' + s.name + '</span>' + NEW_TAB + ARROW + '</a>' +
        (social ? '<div class="bas-card__social">' + social + '</div>' : '') +
      '</div></article>';
  }

  function results() {
    var c = elCountry.value, st = elState.value, ci = elCity.value;
    var q = (elQ.value || '').trim().toLowerCase();
    var out = S.filter(function (s) {
      if (c && s.country !== c) return false;
      if (st && s.state !== st) return false;
      if (ci && s.city !== ci) return false;
      if (q && (s.name + ' ' + s.city + ' ' + s.state + ' ' + s.country).toLowerCase().indexOf(q) < 0) return false;
      return true;
    });
    if (here) {
      out = out.map(function (s) { s._d = dist(here, s); return s; })
        .sort(function (a, b) { return a._d - b._d; });
    } else {
      out.forEach(function (s) { delete s._d; });
    }
    return out;
  }

  function render() {
    var out = results();
    var st = elState.value, c = elCountry.value, ci = elCity.value;
    var where = ci || st || c;
    var label = out.length
      ? out.length + ' academia' + (out.length === 1 ? '' : 's') + (where ? ' en ' + where : '') + (here ? ' &middot; m&aacute;s cercanas primero' : '')
      : 'Sin resultados';
    elCount.innerHTML = label;
    clearTimeout(liveT);
    liveT = setTimeout(function () { elLive.innerHTML = label.replace(' &middot; ', ', '); }, 450);
    chips();
    elList.innerHTML = out.length
      ? out.map(card).join('')
      : '<div class="bas-empty"><p>A&uacute;n no llegamos a tu zona. Pregunta por abrir una franquicia del Atlas donde vives.</p>' +
        '<a class="bas-link" href="#franquicias">Abrir una academia' + ARROW + '</a></div>';
    paintDots(out);
  }

  /* Filtros activos como chips removibles */
  function chips() {
    var a = [];
    if (elCountry.value) a.push(['country', 'Pa\u00eds', elCountry.value]);
    if (elState.value) a.push(['state', 'Estado', elState.value]);
    if (elCity.value) a.push(['city', 'Ciudad', elCity.value]);
    var q = elQ.value.trim();
    if (q) a.push(['q', 'B\u00fasqueda', '\u201c' + q + '\u201d']);
    if (here) a.push(['near', 'Orden', 'Cerca de m\u00ed']);
    elChips.innerHTML = a.map(function (c) {
      return '<li><button type="button" class="bas-chip" data-k="' + c[0] + '" aria-label="Quitar filtro ' + c[1] + ': ' + esc(c[2]) + '"><span>' + esc(c[2]) + '</span>' + XS + '</button></li>';
    }).join('');
    elReset.hidden = !a.length;
    elQClear.hidden = !elQ.value;
  }
  function clearNear() {
    here = null;
    elNear.classList.remove('is-on');
    elNear.setAttribute('aria-pressed', 'false');
    elGeoMsg.textContent = '';
  }
  function clearIntl() {
    if (panFn) panFn('');
    var box = $id('basIntl');
    if (box) Array.prototype.forEach.call(box.children, function (x) { x.classList.remove('is-on'); x.setAttribute('aria-pressed', 'false'); });
  }
  elChips.addEventListener('click', function (e) {
    var b = e.target.closest('.bas-chip'); if (!b) return;
    var k = b.getAttribute('data-k');
    var i = Array.prototype.indexOf.call(elChips.querySelectorAll('.bas-chip'), b);
    if (k === 'country') { elCountry.value = ''; clearIntl(); }
    if (k === 'state') elState.value = '';
    if (k === 'city') elCity.value = '';
    if (k === 'q') elQ.value = '';
    if (k === 'near') clearNear();
    cascade(); render();
    var left = elChips.querySelectorAll('.bas-chip');
    (left[Math.min(i, left.length - 1)] || elQ).focus();
  });

  [elCountry, elState, elCity].forEach(function (el) {
    el.addEventListener('change', function () { if (el === elCountry) clearIntl(); cascade(); render(); });
  });
  elQ.addEventListener('input', render);
  elQ.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && elQ.value) { e.preventDefault(); elQ.value = ''; render(); }
  });
  elQClear.addEventListener('click', function () { elQ.value = ''; render(); elQ.focus(); });
  $id('basForm').addEventListener('submit', function (e) { e.preventDefault(); render(); });
  elReset.addEventListener('click', function () {
    elCountry.value = ''; elState.value = ''; elCity.value = ''; elQ.value = '';
    clearIntl(); clearNear();
    cascade(); render();
    elQ.focus();
  });

  /* ── Cerca de mí ──────────────────────────────────────────────
     Producción: requiere HTTPS (contexto seguro). Si la página se
     incrusta en un iframe (p. ej. embed de Webflow), el iframe necesita
     allow="geolocation" y el servidor no debe enviar
     Permissions-Policy: geolocation=(). Flujo: aviso propio → prompt
     del navegador → orden por cercanía. La ubicación no se guarda. */
  var GEO_DEMO = window.self !== window.top; /* solo en la vista previa embebida */
  function useHere(lat, lng, msg) {
    here = { lat: lat, lng: lng };
    elNear.classList.add('is-on'); elNear.setAttribute('aria-pressed', 'true');
    elGeoMsg.innerHTML = msg;
    render();
  }
  function locate() {
    elGeoMsg.innerHTML = 'Buscando tu ubicaci&oacute;n&hellip;';
    elNear.setAttribute('aria-busy', 'true');
    navigator.geolocation.getCurrentPosition(function (pos) {
      elNear.removeAttribute('aria-busy');
      useHere(pos.coords.latitude, pos.coords.longitude, 'Ordenado por cercan&iacute;a a tu ubicaci&oacute;n.');
    }, function (err) {
      elNear.removeAttribute('aria-busy');
      if (GEO_DEMO) { useHere(20.6767, -103.3475, 'Vista previa: simulando Guadalajara. En el sitio publicado se usa tu ubicaci&oacute;n real.'); return; }
      if (err.code === 1) { elGeoMsg.innerHTML = ''; geoDialog('denied'); return; }
      elGeoMsg.innerHTML = err.code === 3 ? 'La ubicaci&oacute;n tard&oacute; demasiado. Int&eacute;ntalo de nuevo o usa los filtros.' : 'No pudimos obtener tu ubicaci&oacute;n. Usa los filtros.';
    }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 });
  }
  elNear.addEventListener('click', function () {
    if (here) { clearNear(); render(); return; }
    if (!('geolocation' in navigator)) { elGeoMsg.innerHTML = 'Tu navegador no comparte ubicaci&oacute;n. Usa los filtros.'; return; }
    if (!window.isSecureContext && !GEO_DEMO) { elGeoMsg.innerHTML = 'La ubicaci&oacute;n solo funciona en una conexi&oacute;n segura (https).'; return; }
    var ask = function () { geoDialog('prompt', locate); };
    if (navigator.permissions && navigator.permissions.query) {
      navigator.permissions.query({ name: 'geolocation' }).then(function (p) {
        if (p.state === 'granted') locate();
        else if (p.state === 'denied' && !GEO_DEMO) geoDialog('denied');
        else ask();
      }, ask);
    } else ask();
  });

  /* ── Tarjetas internacionales ─────────────────────────────── */
  var intl = $id('basIntl');
  A.intl.forEach(function (t) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'bas-intl__card';
    b.setAttribute('aria-pressed', 'false');
    b.setAttribute('aria-controls', 'basList');
    b.innerHTML = '<span class="bas-intl__n">' + t.n + '</span><span class="bas-intl__l">' + t.country + '</span>';
    b.addEventListener('click', function () {
      var name = t.country.replace('&aacute;', 'á');
      var on = elCountry.value === name;
      elCountry.value = on ? '' : name;
      Array.prototype.forEach.call(intl.children, function (x) { var v = x === b && !on; x.classList.toggle('is-on', v); x.setAttribute('aria-pressed', v ? 'true' : 'false'); });
      elState.value = ''; elCity.value = '';
      if (panFn) panFn(on ? '' : name);
      cascade(); render();
    });
    intl.appendChild(b);
  });

  /* ── Mapa · geometría real ────────────────────────────────── */
  var svg, proj, gDots, panFn = null, tip = $id('basTip');
  function paintDots(visible) {
    if (!gDots) return;
    var ids = visible.map(function (s) { return s.name; });
    Array.prototype.forEach.call(gDots.querySelectorAll('circle'), function (c) {
      c.classList.toggle('is-off', ids.indexOf(c.getAttribute('data-name')) < 0);
    });
  }

  function drawMap(world) {
    var box = $id('basMapCanvas');
    var W = +box.dataset.w || 800, H = +box.dataset.h || 600, PL = +box.dataset.padl || 0;
    var countries = topojson.feature(world, world.objects.countries).features;
    var focus = ['Mexico', 'United States of America', 'Canada', 'Colombia'];
    var mx = countries.filter(function (f) { return f.properties.name === 'Mexico'; });
    proj = d3.geoMercator().fitExtent([[24 + W * PL, 24], [W - 24, H - 24]], { type: 'FeatureCollection', features: mx });
    var path = d3.geoPath(proj);
    var s = d3.select(box).append('svg').attr('viewBox', '0 0 ' + W + ' ' + H).attr('role', 'img')
      .attr('aria-label', 'Mapa con la ubicación de las academias del Atlas FC');
    var gPan = s.append('g').attr('class', 'bas-map__pan');
    gPan.append('g').selectAll('path').data(countries).join('path')
      .attr('d', path)
      .attr('class', function (d) { return 'bas-map__land' + (focus.indexOf(d.properties.name) > -1 ? ' bas-map__land--focus' : ''); });
    gDots = gPan.append('g').node();
    var off = [0, 0];
    if (box.dataset.pan) {
      var home = [(24 + W * PL + W - 24) / 2, H / 2];
      panFn = function (country) {
        var pts = S.filter(function (x) { return country && x.country === country; }).map(function (x) { return proj([x.lng, x.lat]); }).filter(Boolean);
        if (!pts.length) off = [0, 0];
        else {
          var cx = d3.mean(pts, function (p) { return p[0]; }), cy = d3.mean(pts, function (p) { return p[1]; });
          off = [home[0] - cx, home[1] - cy];
        }
        gPan.style('transform', 'translate(' + off[0] + 'px,' + off[1] + 'px)');
      };
    }

    /* Agrupar por ciudad para el conteo del dot */
    var byCity = {};
    S.forEach(function (x) {
      var k = x.city + '|' + x.state;
      (byCity[k] = byCity[k] || { city: x.city, state: x.state, lat: x.lat, lng: x.lng, n: 0, names: [] });
      byCity[k].n++; byCity[k].names.push(x.name);
    });
    Object.keys(byCity).forEach(function (k) {
      var g = byCity[k], p = proj([g.lng, g.lat]);
      if (!p) return;
      g.names.forEach(function (nm, i) {
        if (i > 0) return;
        d3.select(gDots).append('circle')
          .attr('class', 'bas-dot')
          .attr('cx', p[0]).attr('cy', p[1])
          .attr('r', 4 + Math.min(4, g.n))
          .attr('fill-opacity', 0.85)
          .attr('data-name', nm)
          .on('mouseenter', function () {
            tip.innerHTML = g.city + ' &middot; ' + g.n + ' academia' + (g.n === 1 ? '' : 's');
            var r = box.getBoundingClientRect();
            tip.style.left = ((p[0] + off[0]) / W * r.width) + 'px';
            tip.style.top = ((p[1] + off[1]) / H * r.height) + 'px';
            tip.classList.add('is-on');
          })
          .on('mouseleave', function () { tip.classList.remove('is-on'); })
          .on('click', function () {
            elCountry.value = ''; cascade();
            elState.value = g.state; cascade();
            elCity.value = g.city;
            render();
          });
      });
    });
    render();
  }

  if (window.d3 && window.topojson) {
    d3.json('https://cdn.jsdelivr.net/npm/world-atlas@2.0.2/countries-110m.json')
      .then(drawMap)
      .catch(function () {
        $id('basMapCanvas').innerHTML =
          '<p style="padding:24px;font-family:var(--font-mono);font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:var(--atlas-ink-3)">Mapa no disponible sin conexi&oacute;n; usa los filtros</p>';
        render();
      });
  } else { render(); }
  }
  initFinder('');
  initFinder('2');
  initFinder('3');

  /* ── Fades y count-up ────────────────────────────────────── */
  function countUp(el) {
    var to = +el.getAttribute('data-count'), t0 = null;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / 1100);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      if (!reduce) Array.prototype.forEach.call(e.target.querySelectorAll('[data-count]'), countUp);
      io.unobserve(e.target);
    });
  }, { threshold: 0.2 });
  Array.prototype.forEach.call(document.querySelectorAll('.aca-in, .bas-camino__track, #basStats'), function (el) { io.observe(el); });
})();
