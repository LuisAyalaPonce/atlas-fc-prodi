/* Atlas FC · Directorio de Academias — mapa + filtros (Fuerzas Básicas)
 * Requiere: mapa/academias-data.js (window.ACADEMIAS) y mapa/mapa-america.min.js (window.MapaAmerica)
 * Clases y ids con prefijo bam- para no chocar con basicas.css. Colores leídos de tokens.css.
 */
(function () {
  'use strict';
  var root = document.getElementById('bam'); if (!root || !window.MapaAmerica || !window.ACADEMIAS) return;
  var D = window.ACADEMIAS, SEDES = D.sedes;
  var GDL = { lat: 20.6767, lng: -103.3475 };
  var PIN_ZOOM = 3.2;
  var IS_PREVIEW = (function () { try { return window.self !== window.top; } catch (e) { return true; } })();
  var cs = getComputedStyle(document.documentElement), tok = function (n) { return cs.getPropertyValue(n).trim(); };
  var RED = tok('--atlas-red'), BLACK = tok('--atlas-black'), SOFT = tok('--atlas-black-soft'), RAISED = tok('--atlas-black-raised');

  var $ = function (id) { return document.getElementById(id); };
  var el = {
    stats: $('bam-stats'), q: $('bam-q'), qClear: $('bam-q-clear'), pais: $('bam-pais'), estado: $('bam-estado'),
    near: $('bam-near'), chips: $('bam-chips'), count: $('bam-count'), live: $('bam-live'), list: $('bam-list'),
    openList: $('bam-open-list'), modal: $('bam-modal'), modalClose: $('bam-modal-close'), modalList: $('bam-modal-list'), modalCount: $('bam-modal-count'),
    geo: $('bam-geo'), geoTitle: $('bam-geo-title'), geoText: $('bam-geo-text'), geoActions: $('bam-geo-actions'), toast: $('bam-toast')
  };
  /* Capas fijas fuera de cualquier contexto de apilamiento de la sección (quedan sobre la navbar) */
  [el.modal, el.geo, el.toast].forEach(function (n) { if (n && n.parentNode !== document.body) document.body.appendChild(n); });
  var state = { q: '', pais: '', estado: '', ciudad: '', near: null, active: null, fromPin: false };

  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); }
  function uniq(arr) { return arr.filter(function (v, i) { return v && arr.indexOf(v) === i; }).sort(function (a, b) { return a.localeCompare(b, 'es'); }); }
  function plural(n, one, many) { return n + ' ' + (n === 1 ? one : many); }
  function cityKey(s) { return s.ciudad + '|' + s.estado; }
  function km(a, b) {
    var R = 6371, r = Math.PI / 180, dLat = (b.lat - a.lat) * r, dLng = (b.lng - a.lng) * r;
    var h = Math.sin(dLat / 2) * Math.sin(dLat / 2) + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
    return 2 * R * Math.asin(Math.sqrt(h));
  }
  function hidden(sede, field) {
    var words = { fb: 'facebook', ig: 'instagram', tt: 'tiktok', x: 'twitter', web: 'web', map: 'mapa', phones: 'tel', emails: 'correo', address: 'direcci' }[field] || field;
    return (sede.flags || []).some(function (f) { return /^alerta/i.test(f) && norm(f).indexOf(words) > -1; });
  }
  var toastT;
  function toast(msg) { el.toast.textContent = msg; el.toast.classList.add('is-on'); clearTimeout(toastT); toastT = setTimeout(function () { el.toast.classList.remove('is-on'); }, 3800); }

  /* ---------- cifras ---------- */
  var totalOficial = parseInt(D.cifras[0].n, 10) || 0;
  var fuera = D.tambienEn.reduce(function (a, t) { return a + t.n; }, 0);
  var porPais = [{ pais: 'México', n: totalOficial - fuera }].concat(D.tambienEn);
  var tipHTML = '<span class="bam-tip" id="bam-tip-paises" role="tooltip">' + porPais.map(function (p) {
    return '<span class="bam-tip__row"><span>' + esc(p.pais) + '</span><span class="bam-tip__n">' + p.n + '</span></span>';
  }).join('') + '</span>';
  el.stats.innerHTML = D.cifras.map(function (c) {
    var isP = c.label === 'Países';
    return '<div class="bam-stats__item' + (isP ? ' bam-stats__item--info" tabindex="0" aria-describedby="bam-tip-paises"' : '"') + (c.desc ? ' title="' + esc(c.desc) + '"' : '') + '>' +
      '<dt class="bam-sr">' + esc(c.label) + '</dt><dd><span class="bam-stats__n">' + esc(c.n) + '</span>' +
      '<span class="bam-stats__l">' + esc(c.label) + (isP ? '<svg class="bam-stats__i" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="5"/><path d="M6 5.4v3M6 3.4v.1"/></svg>' : '') + '</span>' +
      (isP ? tipHTML : '') + '</dd></div>';
  }).join('');

  /* ---------- mapa ---------- */
  /* Encuadre inicial más cerrado sobre México (≈ 0.9 del área libre en desktop) */
  var fitK0 = MapaAmerica.prototype._fitK;
  if (fitK0 && !fitK0.__bam) { MapaAmerica.prototype._fitK = function (b, p) { return fitK0.call(this, b, p) * (this.w >= 768 ? 1.32 : 1.08); }; MapaAmerica.prototype._fitK.__bam = 1; }
  var mapa = new MapaAmerica('#bam-map', {
    focus: 'MEX', highlight: ['MEX', 'USA', 'CAN', 'COL'], roads: true, stateLabels: false, wheelZoom: 'ctrl', controls: false,
    colors: { background: BLACK, land: SOFT, focusLand: RAISED },
    labelFont: tok('--font-mono'),
    padLeft: function (w) { return w >= 768 ? (Math.min(Math.max(320, w * 0.34), 420) + 24) / w : 0; },
    onPinClick: function (pin) {
      state.pais = ''; state.estado = pin.estado; state.ciudad = pin.ciudad; state.active = null; state.fromPin = true;
      render(); mapa.setActivePin(pin); mapa.flyTo(pin.lng, pin.lat, PIN_ZOOM);
      return false;
    },
    onMapClick: function () {
      if (state.fromPin) { state.estado = ''; state.ciudad = ''; state.fromPin = false; }
      state.active = null; render(); mapa.reset();
    }
  });
  var groups = {};
  SEDES.forEach(function (s) {
    var k = cityKey(s);
    if (!groups[k]) groups[k] = { key: k, ciudad: s.ciudad, estado: s.estado, pais: s.pais, lat: s.lat, lng: s.lng, n: 0 };
    groups[k].n++;
  });
  var pinByKey = {};
  Object.keys(groups).forEach(function (k) {
    var g = groups[k], r = 4 + Math.min(4, g.n);
    g.size = r * 2; g.color = RED; g.title = g.ciudad;
    g.label = g.ciudad + ' · ' + plural(g.n, 'academia', 'academias');
    pinByKey[k] = g; mapa.addPin(g);
  });

  /* ---------- filtrado ---------- */
  function filtered() {
    var q = norm(state.q).trim();
    var out = SEDES.filter(function (s) {
      if (state.pais && s.pais !== state.pais) return false;
      if (state.estado && s.estado !== state.estado) return false;
      if (state.ciudad && s.ciudad !== state.ciudad) return false;
      if (q && norm([s.nombre, s.ciudad, s.estado, s.pais].join(' ')).indexOf(q) < 0) return false;
      return true;
    }).map(function (s) { return { s: s, d: state.near ? km(state.near, s) : null }; });
    if (state.near) out.sort(function (a, b) { return a.d - b.d; });
    return out;
  }
  function fillSelect(sel, emptyLabel, values, current) {
    sel.innerHTML = '<option value="">' + esc(emptyLabel) + '</option>' + values.map(function (v) {
      return '<option value="' + esc(v) + '"' + (v === current ? ' selected' : '') + '>' + esc(v) + '</option>';
    }).join('');
    sel.classList.toggle('is-set', !!current);
  }
  function syncSelects() {
    var paises = uniq(SEDES.map(function (s) { return s.pais; }));
    if (state.pais && paises.indexOf(state.pais) < 0) state.pais = '';
    var estados = uniq(SEDES.filter(function (s) { return !state.pais || s.pais === state.pais; }).map(function (s) { return s.estado; }));
    if (state.estado && estados.indexOf(state.estado) < 0) state.estado = '';
    fillSelect(el.pais, 'Países', paises, state.pais);
    fillSelect(el.estado, 'Estados', estados, state.estado);
  }
  function cardHTML(item) {
    var s = item.s, k = SEDES.indexOf(s);
    var query = s.address && !hidden(s, 'address') ? s.address : [s.nombre, s.ciudad, s.estado, s.pais].join(', ');
    var maps = s.map && !hidden(s, 'map') ? s.map : 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
    var soc = s.social || {}, links = '';
    [['fb', 'Facebook'], ['ig', 'Instagram'], ['tt', 'TikTok'], ['x', 'X'], ['web', 'Sitio web']].forEach(function (n) {
      if (soc[n[0]] && !hidden(s, n[0])) links += '<a href="' + esc(soc[n[0]]) + '" target="_blank" rel="noopener" aria-label="' + n[1] + ' de ' + esc(s.nombre) + '">' + n[1] + '</a>';
    });
    var IC_TEL = '<svg class="bam-ic" viewBox="0 0 16 16" aria-hidden="true"><path d="M5.2 2.5 3.4 2.6c-.6.1-1 .6-1 1.2.2 5.2 4.6 9.6 9.8 9.8.6 0 1.1-.4 1.2-1l.1-1.8-2.9-1.2-1.3 1.3A7.6 7.6 0 0 1 5.7 7.3L7 6 5.2 2.5Z"/></svg>';
    var IC_MAIL = '<svg class="bam-ic" viewBox="0 0 16 16" aria-hidden="true"><rect x="2" y="3.5" width="12" height="9" rx="1"/><path d="m2.5 4.5 5.5 4.2 5.5-4.2"/></svg>';
    var extra = [];
    if (s.address && !hidden(s, 'address')) extra.push('<span class="bam-card__row">' + esc(s.address) + '</span>');
    if (s.phones && s.phones.length && !hidden(s, 'phones')) extra.push('<span class="bam-card__row">' + IC_TEL + '<span>' + s.phones.map(function (p) { return '<a href="tel:' + esc(p.replace(/[^0-9+]/g, '')) + '">' + esc(p) + '</a>'; }).join(' · ') + '</span></span>');
    if (s.emails && s.emails.length && !hidden(s, 'emails')) extra.push('<span class="bam-card__row">' + IC_MAIL + '<span>' + s.emails.map(function (m) { return '<a href="mailto:' + esc(m) + '">' + esc(m) + '</a>'; }).join(' · ') + '</span></span>');
    return '<li class="bam-card' + (state.active === s ? ' is-active' : '') + '" data-i="' + k + '" tabindex="0">' +
      '<div class="bam-card__top"><h4 class="bam-card__name">' + esc(s.nombre) + '</h4><span class="bam-card__country">' + esc(s.pais) + '</span></div>' +
      '<div class="bam-card__bottom"><p class="bam-card__meta">' + esc(s.ciudad + ' · ' + s.estado) +
      (item.d != null ? ' · <span class="bam-card__dist">A ~' + Math.max(1, Math.round(item.d)).toLocaleString('es-MX') + ' km de ti</span>' : '') + '</p>' +
      '<a class="bam-card__go" href="' + maps + '" target="_blank" rel="noopener">Cómo llegar<span class="bam-sr"> (abre en una pestaña nueva)</span></a></div>' +
      (extra.length || links ? '<details class="bam-card__more"><summary>Contacto<svg viewBox="0 0 10 6" aria-hidden="true"><path d="M1 1l4 4 4-4"></path></svg></summary>' +
        (extra.length ? '<div class="bam-card__extra">' + extra.join('') + '</div>' : '') +
        (links ? '<div class="bam-card__social">' + links + '</div>' : '') + '</details>' : '') + '</li>';
  }

  var liveT;
  function render() {
    syncSelects();
    var res = filtered();
    var where = state.ciudad || state.estado || state.pais;
    var txt = plural(res.length, 'academia', 'academias') + (where ? ' en ' + where : '') + (state.near ? ' · más cercanas primero' : '');
    var html = '<strong>' + esc(plural(res.length, 'academia', 'academias')) + '</strong>' + (where ? ' en ' + esc(where) : '') + (state.near ? ' · más cercanas primero' : '');
    el.count.innerHTML = html; el.modalCount.innerHTML = html;
    el.openList.firstChild.textContent = 'Ver lista completa (' + res.length + ')';
    clearTimeout(liveT); liveT = setTimeout(function () { el.live.textContent = txt; }, 450);

    var chips = [];
    if (state.pais) chips.push(['pais', 'País', state.pais]);
    if (state.estado) chips.push(['estado', 'Estado', state.estado]);
    if (state.ciudad) chips.push(['ciudad', 'Ciudad', state.ciudad]);
    if (state.q.trim()) chips.push(['q', 'Búsqueda', '“' + state.q.trim() + '”']);
    if (state.near) chips.push(['near', '', 'Cerca de mí']);
    el.chips.innerHTML = chips.map(function (c) {
      return '<button type="button" class="bam-chip" data-chip="' + c[0] + '" aria-label="Quitar filtro ' + esc((c[1] ? c[1] + ' ' : '') + c[2]) + '">' + (c[1] ? '<b>' + c[1] + ':</b> ' : '') + esc(c[2]) + '<span aria-hidden="true">×</span></button>';
    }).join('') + (chips.length > 1 ? '<button type="button" class="bam-chip bam-chip--clear" data-chip="all">Limpiar todo</button>' : '');

    var list = res.length ? res.map(cardHTML).join('') :
      '<li class="bam-empty">Aún no llegamos a tu zona. Pregunta por abrir una franquicia del Atlas FC donde vives.<br><a href="' + esc(D.franquicias.url) + '">Abrir una academia</a></li>';
    el.list.innerHTML = list; el.modalList.innerHTML = list;
    el.qClear.classList.toggle('is-on', !!state.q);
    el.near.setAttribute('aria-pressed', state.near ? 'true' : 'false');

    var keys = {};
    res.forEach(function (r) { keys[cityKey(r.s)] = 1; });
    mapa.ready.then(function () {
      mapa.setPinsState(function (p) { return keys[p.key]; });
      var act = state.active ? pinByKey[cityKey(state.active)] : (state.ciudad && state.estado ? pinByKey[state.ciudad + '|' + state.estado] : null);
      mapa.setActivePin(act || null);
    });
  }

  /* ---------- buscador y selects ---------- */
  el.q.addEventListener('input', function () { state.q = el.q.value; state.active = null; render(); });
  el.q.addEventListener('keydown', function (e) { if (e.key === 'Escape' && el.q.value) { e.preventDefault(); clearSearch(); } });
  el.qClear.addEventListener('click', function () { clearSearch(); el.q.focus(); });
  function clearSearch() { el.q.value = ''; state.q = ''; render(); }
  el.pais.addEventListener('change', function () { state.pais = el.pais.value; state.active = null; state.fromPin = false; render(); });
  el.estado.addEventListener('change', function () { state.fromPin = false; state.estado = el.estado.value; state.ciudad = ''; state.active = null; render(); });
  el.chips.addEventListener('click', function (e) {
    var b = e.target.closest('[data-chip]'); if (!b) return;
    var c = b.dataset.chip;
    if (c === 'all') { state.q = ''; el.q.value = ''; state.pais = state.estado = state.ciudad = ''; state.near = null; }
    else if (c === 'q') { state.q = ''; el.q.value = ''; }
    else if (c === 'near') state.near = null;
    else state[c] = '';
    state.active = null; render();
  });

  /* ---------- tarjetas → mapa ---------- */
  function focusCard(li, fromModal, keepScroll) {
    var s = SEDES[+li.dataset.i]; if (!s) return;
    state.active = s;
    if (fromModal) closeModal();
    render();
    mapa.ready.then(function () { mapa.flyTo(s.lng, s.lat, Math.max(mapa.t.k / mapa.kFocus, 1.8)); });
    if (!keepScroll && window.innerWidth < 768) { var y = $('bam-map').getBoundingClientRect().top + window.scrollY - 72; window.scrollTo({ top: y, behavior: 'smooth' }); }
  }
  [el.list, el.modalList].forEach(function (ul) {
    ul.addEventListener('click', function (e) {
      if (e.target.closest('a, summary, .bam-card__extra, .bam-card__social')) return;
      var li = e.target.closest('.bam-card'); if (!li) return;
      var i = li.dataset.i, d = li.querySelector('.bam-card__more'), open = d ? !d.open : false;
      focusCard(li, ul === el.modalList, !!d);
      var nd = ul.querySelector('.bam-card[data-i="' + i + '"] .bam-card__more'); if (nd) nd.open = open;
    });
    ul.addEventListener('keydown', function (e) { if ((e.key === 'Enter' || e.key === ' ') && e.target.classList.contains('bam-card')) { e.preventDefault(); focusCard(e.target, ul === el.modalList); } });
  });

  /* ---------- diálogos (trampa de foco) ---------- */
  var lastFocus = null, openDlg = null;
  document.addEventListener('keydown', function (e) {
    if (!openDlg) return;
    if (e.key === 'Escape') { e.preventDefault(); openDlg === el.modal ? closeModal() : closeGeo(); return; }
    if (e.key !== 'Tab') return;
    var f = [].filter.call(openDlg.querySelectorAll('button,a[href],input,select,[tabindex="0"]'), function (n) { return n.offsetParent !== null; });
    if (!f.length) return;
    var first = f[0], last = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
  });
  function openLayer(node, focusEl) { lastFocus = document.activeElement; openDlg = node; node.classList.add('is-open'); document.documentElement.style.overflow = 'hidden'; (focusEl || node.querySelector('button')).focus(); }
  function closeLayer(node) { node.classList.remove('is-open'); openDlg = null; document.documentElement.style.overflow = ''; if (lastFocus && lastFocus.focus) lastFocus.focus(); }
  function closeModal() { closeLayer(el.modal); }
  el.openList.addEventListener('click', function () { openLayer(el.modal, el.modalClose); });
  el.modalClose.addEventListener('click', closeModal);
  function showGeo(title, text, actions) {
    el.geoTitle.textContent = title; el.geoText.textContent = text;
    el.geoActions.innerHTML = actions.map(function (a, i) { return '<button type="button" class="bam-btn' + (a.primary ? ' bam-btn--primary' : '') + '" data-a="' + i + '">' + esc(a.label) + '</button>'; }).join('');
    [].forEach.call(el.geoActions.children, function (b, i) { b.addEventListener('click', function () { closeGeo(); if (actions[i].run) actions[i].run(); }); });
    openLayer(el.geo);
  }
  function closeGeo() { closeLayer(el.geo); }
  el.geo.addEventListener('click', function (e) { if (e.target === el.geo) closeGeo(); });

  /* ---------- cerca de mí ----------
     Producción: HTTPS obligatorio. Si va en iframe, allow="geolocation" y sin Permissions-Policy: geolocation=(). */
  function setNear(pos, simulated) {
    el.near.removeAttribute('aria-busy');
    state.near = pos; state.active = null; render();
    var top = filtered()[0];
    if (top) mapa.ready.then(function () { mapa.flyTo(top.s.lng, top.s.lat, Math.max(mapa.t.k / mapa.kFocus, 1.4)); });
    if (simulated) toast('Vista previa: ubicación simulada en Guadalajara.');
  }
  function locate() {
    if (IS_PREVIEW) { setNear(GDL, true); return; }
    if (!navigator.geolocation) { toast('Tu navegador no comparte ubicación. Usa los filtros para encontrar tu academia.'); return; }
    el.near.setAttribute('aria-busy', 'true');
    navigator.geolocation.getCurrentPosition(function (p) { setNear({ lat: p.coords.latitude, lng: p.coords.longitude }); }, function (err) {
      el.near.removeAttribute('aria-busy');
      if (err.code === 1) blocked();
      else if (err.code === 3) toast('Se agotó el tiempo para ubicarte. Usa los filtros para encontrar tu academia.');
      else toast('Tu ubicación no está disponible. Usa los filtros para encontrar tu academia.');
    }, { enableHighAccuracy: false, timeout: 10000, maximumAge: 300000 });
  }
  function blocked() {
    showGeo('La ubicación está bloqueada', 'Para ordenar las academias por distancia, permite la ubicación desde el ícono junto a la dirección del sitio y vuelve a pulsar “Cerca de mí”. Mientras, puedes usar los filtros.', [{ label: 'Entendido', primary: true }]);
  }
  function askThenLocate() {
    showGeo('Encuentra la academia más cercana', 'Usamos tu ubicación solo para ordenar las academias por distancia. No la guardamos ni la compartimos.', [{ label: 'Usar mi ubicación', primary: true, run: locate }, { label: 'Ahora no' }]);
  }
  el.near.addEventListener('click', function () {
    if (state.near) { state.near = null; render(); return; }
    if (IS_PREVIEW || !navigator.permissions || !navigator.permissions.query) { askThenLocate(); return; }
    navigator.permissions.query({ name: 'geolocation' }).then(function (r) {
      if (r.state === 'granted') locate(); else if (r.state === 'denied') blocked(); else askThenLocate();
    }, askThenLocate);
  });

  render();
})();
