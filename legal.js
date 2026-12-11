/* Atlas FC · Documentación oficial: arma el índice desde las secciones y marca la actual */
(function () {
  var list = document.querySelector('.lg-toc__list');
  var secs = Array.prototype.slice.call(document.querySelectorAll('.lg-sec'));
  if (!list || !secs.length) return;
  list.innerHTML = secs.map(function (s, i) {
    var n = String(i + 1).padStart(2, '0');
    var t = s.querySelector('.lg-sec__t').lastChild.textContent;
    s.querySelector('.lg-sec__n').textContent = n;
    return '<li><a class="lg-toc__link" href="#' + s.id + '"><span class="lg-toc__n">' + n + '</span><span>' + t + '</span></a></li>';
  }).join('');
  var links = Array.prototype.slice.call(list.querySelectorAll('.lg-toc__link'));
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (!e.isIntersecting) return;
        links.forEach(function (a) { a.classList.toggle('is-current', a.getAttribute('href') === '#' + e.target.id); });
      });
    }, { rootMargin: '-30% 0px -60% 0px' });
    secs.forEach(function (s) { io.observe(s); });
  }
  links.forEach(function (a) {
    a.addEventListener('click', function (e) {
      var t = document.querySelector(a.getAttribute('href'));
      if (!t) return;
      e.preventDefault();
      var y = t.getBoundingClientRect().top + window.scrollY - (window.innerWidth < 768 ? 72 : 110);
      window.scrollTo({ top: y, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    });
  });
})();
