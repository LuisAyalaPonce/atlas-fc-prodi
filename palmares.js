/* Atlas FC · Palmarés — render y comportamiento.
   Requiere palmares-data.js (window.PALMARES).
   Desktop (≥1024px): recorrido horizontal, una pantalla por paso (rueda, flechas, timeline).
   Móvil/tablet: scroll vertical con snap. */
(function () {
  var P = window.PALMARES || [];
  var scroll = document.getElementById('palScroll');
  var tl = document.getElementById('palRail');
  var titles = P.filter(function (t) { return t.kind !== 'bonus'; });
  var mq = window.matchMedia('(min-width: 1024px)');
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var active = 0;
  var STAR = '<svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M6 0l1.5 4.2L12 4.5l-3.5 2.9L9.9 12 6 9.4 2.1 12l1.4-4.6L0 4.5l4.5-.3L6 0z"/></svg>';
  function heading(t) {
    var m = t.season.match(/^(Apertura|Clausura) (.+)$/);
    var words = (t.compLabel + (m ? ' ' + m[1] : '')).split(' ');
    var last = words.pop();
    return { year: m ? m[2] : t.season, title: (words.length ? words.join(' ') + ' ' : '') + '<em>' + last + '</em>' };
  }

  function slot(id, ph) {
    return '<image-slot id="' + id + '" shape="rect" fit="contain" placeholder="' + ph + '"></image-slot>';
  }
  function sparks(n) {
    var s = '';
    for (var i = 0; i < n; i++) {
      s += '<span class="pal-spark" style="left:' + (12 + Math.round(Math.random() * 76)) + '%;top:' +
        (24 + Math.round(Math.random() * 60)) + '%;animation-delay:' + (Math.random() * 6).toFixed(1) + 's"></span>';
    }
    return s;
  }

  /* Hero · fila de trofeos */
  var grid = document.getElementById('palGrid');
  titles.forEach(function (t) {
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'pal-slot';
    b.setAttribute('data-go', P.indexOf(t) + 1);
    b.setAttribute('aria-label', t.compLabel + ' ' + t.season);
    b.innerHTML = '<span class="pal-slot__fig">' + slot('pal-mini-' + t.id, 'Trofeo') + ((t.thumb || t.bg) ? '<img class="pal-slot__peek" src="' + (t.thumb || t.bg) + '" alt="" aria-hidden="true" loading="lazy">' : '') + '</span>' +
      '<span class="pal-slot__year">' + t.season.replace('Apertura ', 'AP').replace('Clausura ', 'CL') + '</span>';
    grid.appendChild(b);
  });

  function countUp(el) {
    var to = +el.getAttribute('data-to'), t0 = null;
    if (reduce) { el.textContent = to; return; }
    function step(ts) {
      if (!t0) t0 = ts + 350;
      var p = Math.max(0, Math.min(1, (ts - t0) / 1000));
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 2)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* Pantallas de trofeo + timeline superior */
  var host = document.getElementById('palShows');
  P.forEach(function (t, n) {
    var i = titles.indexOf(t);
    var cumbre = t.variant === 'cumbre';
    var s = document.createElement('section');
    s.className = 'hist-ch pal-show' + (cumbre ? ' pal-show--cumbre' : '') + (t.bg ? ' pal-show--photo' : '') + (t.bgSoft ? ' pal-show--soft' : '') + (t.bgInset ? ' pal-show--inset' : '') + (t.kind === 'bonus' ? ' pal-show--bonus' : '');
    s.id = t.id;
    s.setAttribute('data-screen-label', (n + 1 < 10 ? '0' : '') + (n + 1) + ' ' + t.compLabel + ' ' + t.season);
    s.setAttribute('aria-labelledby', 'pal-title-' + t.id);
    var media = t.id === 'cdc-2022'
      ? '<div class="pal-trio">' + slot('pal-trio-1', 'Trofeo Apertura 2021') + slot('pal-trio-2', 'Trofeo Campeón de Campeones') + slot('pal-trio-3', 'Trofeo Clausura 2022') + '</div>'
      : slot('pal-obj-' + t.id, (t.comp === 'pieza' ? 'Sable de San Martín' : 'Trofeo · ' + t.compLabel + ' ' + t.season) + ' · PNG recortado');
    var fmtDate = function (d) {
      if (!d) return '';
      var m = d.match(/^(\d+) · (\S+) · (\d{4})$/);
      return m ? m[1] + ' de ' + m[2].toLowerCase() + ' de ' + m[3] : d.replace(/ · /g, ', ');
    };
    var meta = [fmtDate(t.date), t.venue].filter(Boolean).join(', ');
    var h = heading(t);
    s.innerHTML =
      (t.bg ? '<div class="pal-show__bg"><img src="' + t.bg + '" alt="" aria-hidden="true"' + (t.bgPos ? ' style="object-position:' + t.bgPos + '"' : '') + '></div>' : cumbre ? '<div class="pal-show__bg">' + slot('pal-bg-' + t.id, 'Foto de estadio · ' + t.season) + '</div>' : '') +
      '<div class="pal-show__grid">' +
        '<div class="pal-data">' +
          '<div class="hist-ch__yearline"><p class="hist-ch__year">' + h.year + '</p></div>' +
          '<h2 class="hist-ch__title pal-title" id="pal-title-' + t.id + '">' + h.title + '</h2>' +
          (meta ? '<span class="pal-date">' + meta + '</span>' : '') +
          (t.score ? '<span class="pal-score">' + t.score + '</span>' : '') +
          '<p class="hist-ch__copy pal-context">' + t.context + '</p>' +
        '</div>' +
        (t.bg && !t.bgSoft ? '' : '<div class="pal-trophy">' +
          '<span class="pal-trophy__glow" aria-hidden="true"></span>' +
          (cumbre ? '<span class="pal-trophy__flash" aria-hidden="true"></span>' : '') +
          '<div class="pal-trophy__obj">' + media + '</div>' +
          sparks(5) +
        '</div>') +
      '</div>' +
      (i > -1 ? '<span class="pal-pos">' + (i + 1 < 10 ? '0' : '') + (i + 1) + ' / ' + titles.length + '</span>' : '');
    host.appendChild(s);

    if (i < 0 || !tl) return;
    var d = document.createElement('button');
    d.type = 'button';
    d.className = 'pal-tl__item';
    d.setAttribute('data-go', n + 1);
    d.setAttribute('aria-label', t.compLabel + ' ' + t.season);
    d.textContent = t.season.replace('Apertura ', 'AP').replace('Clausura ', 'CL');
    tl.appendChild(d);
    var twin = grid && grid.querySelector('.pal-slot[data-go="' + (n + 1) + '"]');
    if (twin) {
      d.addEventListener('mouseenter', function () { twin.classList.add('is-peek'); });
      d.addEventListener('mouseleave', function () { twin.classList.remove('is-peek'); });
    }
  });

  var sections = Array.prototype.slice.call(scroll.querySelectorAll('.hist-ch'));
  sections.forEach(function (s, i) { s.setAttribute('data-ch', i); });
  var items = tl ? Array.prototype.slice.call(tl.children) : [];

  function setActive(i) {
    if (i === active && sections[i].classList.contains('is-active')) return;
    active = i;
    sections.forEach(function (s, n) { s.classList.toggle('is-active', n === i); });
    items.forEach(function (d) {
      var on = +d.getAttribute('data-go') === i;
      d.classList.toggle('is-active', on);
      d.setAttribute('aria-current', on ? 'true' : 'false');
      if (on && !mq.matches && tl.scrollWidth > tl.clientWidth) tl.scrollTo({ left: d.offsetLeft - (tl.clientWidth - d.offsetWidth) / 2, behavior: reduce ? 'auto' : 'smooth' });
    });
    if (tl) tl.classList.toggle('is-hidden', i === 0 && !mq.matches);
    var hint = document.getElementById('palHint');
    if (hint) hint.style.opacity = i === 0 ? '' : '0';
    var id = sections[i].id;
    if (id && history.replaceState) history.replaceState(null, '', '#' + id);
    if (i === 0) Array.prototype.forEach.call(document.querySelectorAll('.pal-counter__n'), countUp);
  }

  var io = new IntersectionObserver(function (e) {
    e.forEach(function (x) {
      if (x.isIntersecting && x.intersectionRatio > 0.55) setActive(+x.target.getAttribute('data-ch'));
    });
  }, { root: scroll, threshold: [0.55] });
  sections.forEach(function (s) { io.observe(s); });

  function goTo(i, instant) {
    i = Math.max(0, Math.min(sections.length - 1, i));
    var opt = { behavior: instant || reduce ? 'auto' : 'smooth' };
    if (mq.matches) opt.left = sections[i].offsetLeft; else opt.top = sections[i].offsetTop;
    scroll.scrollTo(opt);
    setActive(i);
  }

  /* Desktop · la rueda avanza una pantalla en horizontal */
  var lock = false;
  scroll.addEventListener('wheel', function (e) {
    if (!mq.matches) return;
    var d = Math.abs(e.deltaY) > Math.abs(e.deltaX) ? e.deltaY : e.deltaX;
    e.preventDefault();
    if (lock || Math.abs(d) < 8) return;
    lock = true;
    goTo(active + (d > 0 ? 1 : -1));
    setTimeout(function () { lock = false; }, 750);
  }, { passive: false });

  document.addEventListener('click', function (ev) {
    var t = ev.target.closest ? ev.target.closest('[data-go]') : null;
    if (t) goTo(+t.getAttribute('data-go'));
  });

  document.addEventListener('keydown', function (e) {
    if (/^(ArrowDown|ArrowRight|PageDown)$/.test(e.key)) { e.preventDefault(); goTo(active + 1); }
    if (/^(ArrowUp|ArrowLeft|PageUp)$/.test(e.key)) { e.preventDefault(); goTo(active - 1); }
    if (e.key === 'Home') goTo(0);
  });

  /* Al cruzar el corte desktop/móvil se re-alinea la pantalla activa */
  mq.addEventListener('change', function () { goTo(active, true); });

  setActive(0);
  var hash = location.hash.replace('#', '');
  if (hash) {
    var n = sections.map(function (s) { return s.id; }).indexOf(hash);
    if (n > 0) goTo(n, true);
  }
})();
