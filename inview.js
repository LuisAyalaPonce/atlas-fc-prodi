/* Activa las entradas animadas compartidas (home.css) en páginas secundarias */
(function () {
  var sel = '.proximos, .squad, .cta-rojinegro, #newsletter, .hvis, .sponsors, .afi-programs, .afi-recursos, .asesor-grid';
  var els = Array.prototype.slice.call(document.querySelectorAll(sel)).filter(function (s) { return !s.classList.contains('is-inview'); });
  if (!els.length) return;
  if (!('IntersectionObserver' in window)) { els.forEach(function (s) { s.classList.add('is-inview'); }); return; }
  var t0 = Date.now();
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      var s = e.target;
      if (s.classList.contains('proximos') && Date.now() - t0 < 600) { s.classList.add('is-intro'); setTimeout(function () { s.classList.remove('is-intro'); }, 2400); }
      s.classList.add('is-inview'); io.unobserve(s);
    });
  }, { threshold: 0.15 });
  els.forEach(function (s) { io.observe(s); });
})();
