/* Atlas FC · Academia AGA — render de specs, diagrama, galería y ficha.
   Requiere academia-data.js (window.ACADEMIA).
   Sin librerías: IntersectionObserver + transiciones CSS. */
(function () {
  var A = window.ACADEMIA || {};
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 03 · Specs */
  var strip = document.getElementById('acaSpecs');
  A.specs.forEach(function (s) {
    var d = document.createElement('div');
    d.className = 'aca-spec';
    var val = s.n === null
      ? '<span class="aca-spec__n">' + s.text + '</span>'
      : '<span class="aca-spec__n">' + (s.prefix || '') + '<span data-count="' + s.n + '">' + (reduce ? s.n : 0) + '</span>' + (s.suffix || '') + '</span>';
    d.innerHTML = val + '<span class="aca-spec__l">' + s.label + '</span>' +
      (s.note ? '<span class="aca-spec__note">' + s.note + '</span>' : '');
    strip.appendChild(d);
  });

  /* 04 · Diagrama de convergencia · 4 nodos → hub */
  var svg = document.getElementById('acaDiagram');
  var W = 560, H = 360, cx = 380, cy = H / 2, GUT = 170;
  var ys = [56, 152, 248, 328];
  var parts = '';
  if(svg)A.nodos.forEach(function (n, i) {
    var y = ys[i], x = 96;
    parts += '<path d="M' + x + ' ' + y + ' C ' + (x + 130) + ' ' + y + ', ' + (cx - 130) + ' ' + cy + ', ' + (cx - 26) + ' ' + cy + '"></path>';
    parts += '<circle cx="' + x + '" cy="' + y + '" r="3.5"></circle>';
    parts += '<text x="' + (x - 12) + '" y="' + (y + 4) + '" text-anchor="end">' + n + '</text>';
  });
  if(svg){parts += '<circle class="aca-diagram__hub" cx="' + cx + '" cy="' + cy + '" r="6"></circle>';
  parts += '<text class="aca-diagram__hub-label" x="' + (cx + 18) + '" y="' + (cy + 4) + '">Academia AGA</text>';
  svg.setAttribute('viewBox', -GUT + ' 0 ' + (W + GUT) + ' ' + H);
  svg.innerHTML = parts;}

  /* 06 · Ficha */
  var rows = document.getElementById('acaSheetRows');
  if (rows) A.ficha.forEach(function (r) {
    var d = document.createElement('div');
    d.className = 'aca-sheet__row';
    d.innerHTML = '<span class="aca-sheet__k">' + r.k + '</span><span class="aca-sheet__v">' + r.v + '</span>';
    rows.appendChild(d);
  });

  /* 07 · Colegio */
  var _cn = document.getElementById('acaColegioName'); if (_cn) _cn.innerHTML = A.colegio.nombre;
  if (!A.colegio.pendiente) {
    var f = document.getElementById('acaColegioFlag');
    if (f) f.remove();
  }

  /* Fades y count-up al entrar */
  function countUp(el) {
    if (el.__c) return; el.__c = 1;
    var to = +el.getAttribute('data-count'), t0 = null;
    function step(ts) {
      if (!t0) t0 = ts;
      var p = Math.min(1, (ts - t0) / 1100);
      el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  window.acaCount = function (r) { Array.prototype.forEach.call(r.querySelectorAll('[data-count]'), countUp); };
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      e.target.classList.add('is-in');
      if (!reduce) Array.prototype.forEach.call(e.target.querySelectorAll('[data-count]'), countUp);
      io.unobserve(e.target);
    });
  }, { threshold: 0.2 });
  Array.prototype.forEach.call(document.querySelectorAll('.aca-in, .aca-diagram'), function (el) { io.observe(el); });
})();
