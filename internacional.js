/* Atlas FC · Internacional — render de hero, gira, mapa, archivo.
   Requiere internacional-data.js, d3 y topojson-client.
   Los dos modos (campaña / archivo) se derivan de los datos:
   el modo se lee de I.modo y el hero cambia en consecuencia. */
(function () {
  var I = window.INTERNACIONAL || {};
  var P = (I.partidos || []).slice();
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var ARROW = '<svg viewBox="0 0 13 6" fill="none" aria-hidden="true"><path d="M13 2.96903L9.30172 5.93807V3.3976H0V2.54046H9.30172V0L13 2.96903Z" fill="currentColor"/></svg>';
  var MES = ['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];

  function d(p) { return new Date(p.date); }
  function fecha(p) { var x = d(p); return x.getDate() + ' ' + MES[x.getMonth()] + ' ' + x.getFullYear(); }
  function hora(x) { return String(x.getHours()).padStart(2, '0') + ':' + String(x.getMinutes()).padStart(2, '0'); }
  function rival(p) { return p.atlas === 'home' ? p.away : p.home; }
  function gf(p) { return (p.atlas === 'home' ? p.home : p.away).goals; }
  function ga(p) { return (p.atlas === 'home' ? p.away : p.home).goals; }
  function compLabel(id) {
    var c = (I.competencias || []).filter(function (x) { return x.id === id; })[0];
    return c ? c.label : id;
  }
  P.sort(function (a, b) { return d(b) - d(a); });

  var year2026 = P.filter(function (p) { return d(p).getFullYear() === 2026; }).slice().sort(function (a, b) { return d(b) - d(a); });
  var proximo = P.filter(function (p) { return p.estado === 'proximo'; }).sort(function (a, b) { return d(a) - d(b); })[0];
  var ultimo = P.filter(function (p) { return p.estado === 'jugado'; })[0];

  /* ── 01 · Hero · estado de la campaña ─────────────────────── */
  var host = document.getElementById('intlStatus');
  var acts = document.getElementById('intlHeroActions');

  if (I.modo === 'campana' && proximo) {
    /* Doble zona horaria: hora local de la sede y hora del Centro de México */
    var local = d(proximo);
    var cdmx = new Date(local.toLocaleString('en-US', { timeZone: 'America/Mexico_City' }));
    host.innerHTML =
      '<span class="intl-status__label">Pr&oacute;ximo partido</span>' +
      '<span class="intl-status__match">' + proximo.home.short + ' <span class="intl-red">vs</span> ' + proximo.away.short + '</span>' +
      '<div class="intl-count" id="intlCountdown"></div>' +
      '<div class="intl-tz">' +
        '<span class="intl-tz__row">' + hora(local) + ' <span class="intl-tz__zone">hora local &middot; ' + proximo.city + '</span></span>' +
        '<span class="intl-tz__row">' + hora(cdmx) + ' <span class="intl-tz__zone">centro de M&eacute;xico</span></span>' +
      '</div>' +
      '<span class="intl-status__meta">' + fecha(proximo) + ' &middot; ' + proximo.venue + '</span>';
    if (proximo.links && proximo.links.boletos) {
      acts.insertAdjacentHTML('beforeend', '<a class="intl-btn intl-btn--red" href="' + proximo.links.boletos + '"><span>Boletos</span>' + ARROW + '</a>');
    }
    /* Countdown */
    var cd = document.getElementById('intlCountdown');
    function tick() {
      var ms = local - new Date();
      if (ms < 0) ms = 0;
      var s = Math.floor(ms / 1000);
      var units = [
        { n: Math.floor(s / 86400), l: 'd&iacute;as' },
        { n: Math.floor(s % 86400 / 3600), l: 'horas' },
        { n: Math.floor(s % 3600 / 60), l: 'min' },
        { n: s % 60, l: 'seg' }
      ];
      cd.innerHTML = units.map(function (u) {
        return '<span class="intl-count__cell"><span class="intl-count__n">' + String(u.n).padStart(2, '0') +
          '</span><span class="intl-count__l">' + u.l + '</span></span>';
      }).join('');
    }
    tick();
    if (!reduce) setInterval(tick, 1000);
  } else if (ultimo) {
    var win = gf(ultimo) > ga(ultimo);
    host.innerHTML =
      '<span class="intl-status__label">&Uacute;ltimo resultado</span>' +
      '<span class="intl-status__match">' + ultimo.home.short + ' <span class="intl-red">vs</span> ' + ultimo.away.short + '</span>' +
      '<span class="intl-status__score">' + (function () {
        var h = ultimo.home.goals, a = ultimo.away.goals, w = function (x, y) { return x > y ? '<span class="intl-red">' + x + '</span>' : x; };
        return w(h, a) + ' &ndash; ' + w(a, h);
      })() + '</span>' +
      '<span class="intl-status__meta">' + fecha(ultimo) + ' &middot; ' + ultimo.venue + ' &middot; ' + ultimo.city + '</span>' +
      (I.campana ? '<span class="intl-status__summary">Gira ' + d(ultimo).getFullYear() + ' &middot; ' + I.campana.resumen + '</span>' : '') +
      (win ? '' : '');
  }

  /* ── 02 · La gira ─────────────────────────────────────────── */
  var gira = document.getElementById('intlGira');
  year2026.forEach(function (p) {
    var art = document.createElement('article');
    art.className = 'intl-match';
    art.setAttribute('itemscope', '');
    art.setAttribute('itemtype', 'https://schema.org/SportsEvent');
    var win = gf(p) > ga(p), draw = gf(p) === ga(p);
    var tag = p.estado === 'proximo'
      ? '<span class="intl-tag intl-tag--next">Pr&oacute;ximo</span>'
      : win ? '<span class="intl-tag intl-tag--win">&#10003; Victoria</span>'
      : draw ? '<span class="intl-tag">Empate</span>'
      : '<span class="intl-tag intl-tag--loss">Derrota</span>';
    var mid = p.estado === 'proximo'
      ? '<div class="intl-tz">' +
          '<span class="intl-tz__row">' + hora(d(p)) + ' <span class="intl-tz__zone">local</span></span>' +
          '<span class="intl-tz__row">' + hora(new Date(d(p).toLocaleString('en-US', { timeZone: 'America/Mexico_City' }))) + ' <span class="intl-tz__zone">CDMX</span></span>' +
        '</div>'
      : '<span class="intl-match__score">' + (p.home.goals > p.away.goals ? '<span class="intl-red">' + p.home.goals + '</span>' : p.home.goals) + ' &ndash; ' + (p.away.goals > p.home.goals ? '<span class="intl-red">' + p.away.goals + '</span>' : p.away.goals) + '</span>' +
        (p.pens ? '<span class="intl-match__pens">' + p.pens.home + '-' + p.pens.away + ' pen</span>' : '');
    var right = p.estado === 'proximo'
      ? (p.links && p.links.boletos ? '<a class="intl-btn intl-btn--red" href="' + p.links.boletos + '"><span>Boletos</span>' + ARROW + '</a>' : '')
      : ((p.links && p.links.oficial ? '<a class="intl-link" href="' + p.links.oficial + '" target="_blank" rel="noopener">Ficha oficial<span class="intl-sr" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)"> (abre en una pesta&ntilde;a nueva)</span>' + ARROW + '</a>' : '') +
         (p.links && p.links.cronica ? '<a class="intl-link" href="' + p.links.cronica + '">Cr&oacute;nica' + ARROW + '</a>' : '') +
         (p.links && p.links.galeria ? '<a class="intl-link" href="' + p.links.galeria + '">Galer&iacute;a' + ARROW + '</a>' : ''));
    art.innerHTML =
      '<div class="intl-match__left">' +
        '<div class="intl-match__tags"><span class="intl-tag">' + compLabel(p.comp) + '</span>' + tag + '</div>' +
        '<h3 class="intl-match__teams" itemprop="name">' + p.home.short + ' <span style="color:var(--atlas-red)">vs</span> ' + p.away.short + '</h3>' +
        '<span class="intl-match__venue">' + fecha(p) + ' &middot; ' + p.venue + ' &middot; ' + p.city + ', ' + p.region + '</span>' +
        (p.scorers ? '<span class="intl-match__scorers">' + p.scorers.join(' &middot; ') + '</span>' : '') +
      '</div>' +
      '<div class="intl-match__mid">' + mid + '</div>' +
      '<div class="intl-match__right">' + right + '</div>';
    gira.appendChild(art);
  });

  /* ── 03 · Mapa · ciudades ─────────────────────────────────── */
  var byCity = {};
  P.forEach(function (p) {
    var k = p.city;
    (byCity[k] = byCity[k] || { city: p.city, region: p.region, country: p.country, lat: p.lat, lng: p.lng, games: [] });
    byCity[k].games.push(p);
  });
  var cities = Object.keys(byCity).map(function (k) { return byCity[k]; });
  var activeCity = year2026.length ? year2026[year2026.length - 1].city : null;

  var rows = document.getElementById('intlCities');
  cities.slice().sort(function (a, b) { return b.games.length - a.games.length || a.city.localeCompare(b.city); })
    .forEach(function (c) {
      var r = document.createElement('div');
      r.className = 'intl-cities__row';
      r.innerHTML = '<span>' + c.city + (c.country === 'Canad&aacute;' ? ' &middot; CA' : '') + '</span>' +
        '<span class="intl-cities__n">' + c.games.length + ' partido' + (c.games.length === 1 ? '' : 's') + '</span>';
      rows.appendChild(r);
    });
  document.getElementById('intlCityCount').textContent = cities.length;

  var toggle = document.getElementById('intlCitiesToggle');
  toggle.addEventListener('click', function () {
    toggle.classList.toggle('is-open');
    rows.classList.toggle('is-open');
  });

  /* Mapa estático · mismo motor y estilo que el directorio de Fuerzas Básicas (mapa/mapa-america.min.js).
     Encuadre fijo a las sedes de EUA; sin arrastre ni zoom. */
  var tip = document.getElementById('intlTip');
  var box = document.getElementById('intlMapCanvas');
  var usa = cities.filter(function (c) { return /Estados Unidos/.test(c.country) && c.lat != null; });
  if (window.MapaAmerica && box) {
    var cs = getComputedStyle(document.documentElement), tok = function (n) { return cs.getPropertyValue(n).trim(); };
    var mapa = new MapaAmerica(box, {
      focus: 'USA', highlight: ['USA'], roads: true, stateLabels: false, countryLabels: false,
      wheelZoom: false, controls: false, lazy: true,
      padLeft: function (w) { return w >= 768 ? (Math.min(Math.max(320, w * 0.34), 420) + 24) / w : 0; },
      colors: { background: tok('--atlas-black'), land: tok('--atlas-black-soft'), focusLand: tok('--atlas-black-raised') },
      labelFont: tok('--font-mono'),
      onPinClick: function (pin) { showTip(pin); return false; },
      onMapClick: function () { tip.classList.remove('is-on'); mapa.setActivePin(null); }
    });
    usa.forEach(function (c) {
      var n = c.games.length;
      mapa.addPin({ key: c.city, lng: c.lng, lat: c.lat, size: 8 + Math.min(4, n * 2), color: tok('--atlas-red'), title: c.city,
        label: c.city + ' · ' + n + ' partido' + (n === 1 ? '' : 's'), city: c });
    });
    var frame = function () {
      if (!mapa.projection) return;
      /* Encuadre fijo a EUA continental, centrado en vertical con la columna de info */
      var a = mapa.projection([-124.8, 49.4]), b = mapa.projection([-66.9, 24.5]);
      var x0 = a[0], x1 = b[0], y0 = a[1], y1 = b[1], nav = 96;
      var k = Math.min(((mapa.w - mapa.padPx) * 0.9) / Math.max(1, x1 - x0), ((mapa.h - nav) * 0.86) / Math.max(1, y1 - y0));
      var sec = box.closest('section'), col = sec && sec.querySelector('.bam-panel'), off = nav / 2;
      if (col && mapa.w >= 768) {
        var br = box.getBoundingClientRect(), kids = col.querySelectorAll('.bam-panel__head > *, .bam-panel__body > *'), top = Infinity, bot = -Infinity;
        for (var i = 0; i < kids.length; i++) { var r = kids[i].getBoundingClientRect(); if (!r.height) continue; top = Math.min(top, r.top); bot = Math.max(bot, r.bottom); }
        if (isFinite(top)) off = ((top + bot) / 2 - br.top) - mapa.h / 2;
      }
      var cy = (y0 + y1) / 2 - off / k;
      var ll = mapa.projection.invert([(x0 + x1) / 2, cy]);
      mapa.flyTo(ll[0], ll[1], k / mapa.kFocus, 0);
    };
    mapa.ready.then(function () {
      frame();
      if (activeCity) { var a = usa.filter(function (c) { return c.city === activeCity; })[0]; if (a) mapa.setActivePin(mapa.pins.filter(function (r) { return r.pin.key === a.city; })[0].pin); }
      if (window.ResizeObserver) { var t; new ResizeObserver(function () { clearTimeout(t); t = setTimeout(frame, 60); }).observe(box); }
    });
    var showTip = function (pin) {
      var c = pin.city, xy = mapa._xy(pin);
      tip.innerHTML = '<h4>' + c.city + '</h4><ul>' + c.games.map(function (m) {
        return '<li>' + m.home.short + ' ' + (m.home.goals == null ? '' : m.home.goals + '-' + m.away.goals + ' ') + m.away.short + ' &middot; ' + d(m).getFullYear() + '</li>';
      }).join('') + '</ul>';
      tip.style.left = xy[0] + 'px'; tip.style.top = xy[1] + 'px';
      tip.classList.add('is-on'); mapa.setActivePin(pin);
    };
  }
  /* Mapa SVG anterior (sin uso): se conserva como referencia */
  function drawMapLegacy(world) {
    var box = document.getElementById('intlMapCanvas');
    var W = 800, H = 500;
    var feats = topojson.feature(world, world.objects.countries).features;
    var focus = ['United States of America', 'Canada', 'Mexico'];
    /* El encuadre se deriva de las SEDES, no de los polígonos de país: fijarlo
       a EUA+Canadá metía Alaska y el Ártico y dejaba los pines en un 19% del
       lienzo. Así el marco se reajusta solo cuando se agregan sedes.
       No usar geoAlbersUsa: solo está definida para territorio de EUA. */
    /* MultiPoint, no un anillo de Polygon: un ring construido a mano se lee
       como el complemento esférico de la caja y fitExtent acaba encuadrando el
       mundo entero. El margen lo da el inset del fitExtent. */
    var frame = { type: 'MultiPoint', coordinates: cities.map(function (c) { return [c.lng, c.lat]; }) };
    var proj = d3.geoMercator().fitExtent([[56, 56], [W - 56, H - 56]], frame);
    var path = d3.geoPath(proj);
    var s = d3.select(box).append('svg').attr('viewBox', '0 0 ' + W + ' ' + H)
      .attr('role', 'img').attr('aria-label', 'Mapa de las ciudades donde el Atlas ha jugado en Estados Unidos');
    s.append('g').selectAll('path').data(feats).join('path')
      .attr('d', path)
      .attr('class', function (f) { return 'intl-map__land' + (focus.indexOf(f.properties.name) > -1 ? ' intl-map__land--focus' : ''); });
    var g = s.append('g');
    cities.forEach(function (c) {
      var p = proj([c.lng, c.lat]);
      if (!p) return; /* geoAlbersUsa recorta fuera de EUA (Toronto va en la lista) */
      g.append('circle')
        .attr('class', 'intl-pin' + (c.city === activeCity ? ' intl-pin--active' : ''))
        .attr('cx', p[0]).attr('cy', p[1]).attr('r', 6)
        .on('mouseenter', function () {
          tip.innerHTML = '<h4>' + c.city + '</h4><ul>' + c.games.map(function (m) {
            return '<li>' + m.home.short + ' ' + m.home.goals + '-' + m.away.goals + ' ' + m.away.short + ' &middot; ' + d(m).getFullYear() + '</li>';
          }).join('') + '</ul>';
          var r = box.getBoundingClientRect();
          tip.style.left = (p[0] / W * r.width) + 'px';
          tip.style.top = (p[1] / H * r.height) + 'px';
          tip.classList.add('is-on');
        })
        .on('mouseleave', function () { tip.classList.remove('is-on'); });
    });
  }
  void drawMapLegacy;

  /* ── 04 · Colapsable ──────────────────────────────────────── */
  var what = document.getElementById('intlWhat');
  if (what) what.querySelector('.intl-what__btn').addEventListener('click', function () {
    var open = what.classList.toggle('is-open');
    this.setAttribute('aria-expanded', String(open));
  });

  /* ── 05 · Historial filtrable ─────────────────────────────── */
  var arch = document.getElementById('intlArchive');
  var chipsHost = document.getElementById('intlFilters');
  var filter = 'all';

  function result(p) {
    var atlasHome = p.atlas === 'home';
    return '<article class="intl-result" itemscope itemtype="https://schema.org/SportsEvent">' +
      '<span class="intl-result__comp">' + compLabel(p.comp) + '</span>' +
      '<div class="intl-result__row">' +
        '<div class="intl-result__side">' +
          '<span class="intl-result__team' + (atlasHome ? ' intl-result__team--atlas' : '') + '" itemprop="homeTeam">' + p.home.name + '</span>' +
          '<span class="intl-result__team' + (!atlasHome ? ' intl-result__team--atlas' : '') + '" itemprop="awayTeam">' + p.away.name + '</span>' +
        '</div>' +
        '<div class="intl-result__nums">' +
          '<span class="' + (p.home.goals < p.away.goals ? 'intl-result__num--dim' : '') + (p.home.goals > p.away.goals || (p.home.goals === p.away.goals && p.pens && p.pens.home > p.pens.away) ? ' intl-result__num--win' : '') + '">' + p.home.goals + (p.pens ? ' (' + p.pens.home + ')' : '') + '</span>' +
          '<span class="' + (p.away.goals < p.home.goals ? 'intl-result__num--dim' : '') + (p.away.goals > p.home.goals || (p.home.goals === p.away.goals && p.pens && p.pens.away > p.pens.home) ? ' intl-result__num--win' : '') + '">' + p.away.goals + (p.pens ? ' (' + p.pens.away + ')' : '') + '</span>' +
        '</div>' +
      '</div>' +
      (p.note ? '<span class="intl-result__note">' + p.note + '</span>' : '') +
      '<div class="intl-result__foot"><span>' + p.city + ', ' + p.region + '</span><span>' + fecha(p) + '</span></div>' +
    '</article>';
  }
  function renderArchive() {
    var out = P.filter(function (p) { return p.estado === 'jugado' && (filter === 'all' || p.comp === filter); });
    arch.innerHTML = out.map(result).join('');
    document.getElementById('intlArchCount').textContent = out.length + ' partido' + (out.length === 1 ? '' : 's');
  }
  (I.competencias || []).forEach(function (c, i) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'intl-chip' + (i === 0 ? ' is-on' : '');
    b.textContent = c.label;
    b.addEventListener('click', function () {
      filter = c.id;
      Array.prototype.forEach.call(chipsHost.children, function (x) { x.classList.toggle('is-on', x === b); });
      renderArchive();
    });
    chipsHost.appendChild(b);
  });
  renderArchive();

  /* ── 06 · Historias ───────────────────────────────────────── */
  var st = document.getElementById('intlStories');
  (I.historias || []).forEach(function (h, i) {
    var IMG = ['assets/afi-hero-fiel-2026.avif', 'assets/news-1-players.avif', 'assets/news-2-celebracion.avif'];
    st.insertAdjacentHTML('beforeend',
      '<article class="news-card">' +
        '<a class="news-card__media" href="' + h.href + '" aria-label="Leer art&iacute;culo">' +
          '<img class="news-card__img" src="' + (h.img || IMG[i % IMG.length]) + '" alt="">' +
          '<span class="news-card__tag">Atlas FC</span>' +
        '</a>' +
        '<div class="news-card__body">' +
          '<div class="news-card__meta">Gira internacional</div>' +
          '<h3 class="news-card__title">' + h.title + '</h3>' +
          '<p class="news-card__desc">' + h.copy + '</p>' +
          '<a class="news-card__cta" href="' + h.href + '">Leer art&iacute;culo ' + ARROW + '</a>' +
        '</div>' +
      '</article>');
  });

  /* Noticias (desktop): fija la altura de reposo de cada card para que el hover no la haga crecer */
  (function () {
    var mq = window.matchMedia('(min-width: 1024px)');
    var lock = function () {
      var cards = Array.prototype.slice.call(document.querySelectorAll('.intl-news .news-card'));
      cards.forEach(function (c) { c.classList.remove('is-locked'); c.style.height = ''; });
      if (!mq.matches) return;
      var h = cards.map(function (c) { return c.getBoundingClientRect().height; });
      cards.forEach(function (c, i) { c.style.height = h[i] + 'px'; c.classList.add('is-locked'); });
    };
    var t; window.addEventListener('resize', function () { clearTimeout(t); t = setTimeout(lock, 120); });
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(lock); else lock();
    window.addEventListener('load', lock);
  })();

  /* Fades */
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  Array.prototype.forEach.call(document.querySelectorAll('.intl-in'), function (el) { io.observe(el); });
})();
