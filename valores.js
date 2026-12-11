/* Atlas FC · Valores — bento de 4 cards.
   Requiere valores-data.js (window.VALORES).
   Card 1 alta a la izquierda; 2 y 3 arriba; 4 ancha abajo. */
(function () {
  var V = window.VALORES || [];
  var host = document.getElementById('valPanels');
  if (!host) return;
  V.forEach(function (v, i) {
    var c = document.createElement('article');
    c.className = 'vb-card vb-card--' + (i + 1);
    c.id = v.id;
    c.tabIndex = 0;
    c.setAttribute('data-screen-label', v.num + ' ' + v.plain);
    c.innerHTML =
      '<div class="vb-card__media"><img src="' + v.img + '" alt="Afición del Atlas FC · ' + v.plain + '" loading="lazy" decoding="async" style="object-position:' + v.pos + '"></div>' +
      '<div class="vb-card__body">' +
        '<div class="vb-card__tags"><span class="vb-tag">' + v.tag + '</span>' + (i === 0 ? '<span class="vb-tag vb-tag--line">Desde 1916</span>' : '') + '</div>' +
        '<h2 class="vb-card__word">' + v.word + '</h2>' +
        '<div class="vb-card__more"><div>' +
          '<p class="vb-card__copy">' + v.copy + '</p>' +
        '</div></div>' +
      '</div>';
    host.appendChild(c);
  });
  /* Táctil: sin hover, se activa solo la card que cruza el centro de la pantalla */
  if (window.matchMedia('(hover: none) and (max-width: 1099px)').matches && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { e.target.classList.toggle('is-active', e.isIntersecting); });
    }, { rootMargin: '-45% 0px -45% 0px' });
    host.querySelectorAll('.vb-card').forEach(function (el) { io.observe(el); });
  }
})();
