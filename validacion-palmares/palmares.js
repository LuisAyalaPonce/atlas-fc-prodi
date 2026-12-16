document.addEventListener('dc-page-ready', function () {
/* Atlas FC · Palmarés — una sola pantalla.
   Entra la portada, espera 0.7 s, sube como banner y entran las tarjetas.
   "Ver más" abre la lista de títulos sobre la propia tarjeta. */
(function () {
  var vit = document.getElementById('vitrina');
  if (!vit) return;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var INTRO = 2500; /* fin de la última animación de entrada (palmares.css) */
  var WAIT = 700;

  function toBanner() {
    if (!vit || vit.classList.contains('is-banner')) return;
    var els = Array.prototype.slice.call(vit.querySelectorAll('.pal-vitrina__logo,.pal-vitrina__title'));
    var from = els.map(function (el) { return el.getBoundingClientRect(); });
    var cnt = vit.querySelector('.pal-counters');
    var c0 = cnt && cnt.getBoundingClientRect();
    vit.classList.add('is-banner');
    if (reduce || !vit.animate) return;
    if (cnt) {
      cnt.style.width = c0.width + 'px';
      var c1 = cnt.getBoundingClientRect();
      var x = c0.left - c1.left, y = c0.top - c1.top;
      cnt.animate([
        { visibility: 'visible', opacity: 1, transform: 'translate(' + x + 'px,' + y + 'px)' },
        { visibility: 'visible', opacity: 0, transform: 'translate(' + x + 'px,' + (y - 40) + 'px)' }
      ], { duration: 320, easing: 'ease-in' });
    }
    els.forEach(function (el, n) {
      var a = from[n], b = el.getBoundingClientRect();
      if (!a.width || !b.width) return;
      el.animate([
        { transformOrigin: '0 0', transform: 'translate(' + (a.left - b.left) + 'px,' + (a.top - b.top) + 'px) scale(' + a.width / b.width + ')' },
        { transformOrigin: '0 0', transform: 'none' }
      ], { duration: 1000, easing: 'cubic-bezier(0.65, 0, 0.2, 1)' });
    });
  }
  vit.classList.add('is-active');
  setTimeout(toBanner, reduce ? 0 : INTRO + WAIT);

  /* Tarjetas · una lista abierta a la vez.
     Escritorio: el overlay ocupa el ancho de las tres tarjetas y se revela
     con clip-path desde el rectángulo de la tarjeta (y regresa al cerrar). */
  var cards = Array.prototype.slice.call(vit.querySelectorAll('.pal-card'));
  var box = vit.querySelector('.pal-cards');
  var wide = window.matchMedia('(min-width: 768px)');
  var EASE = 'cubic-bezier(0.65, 0, 0.2, 1)';
  function clipFor(card) {
    var c = box.getBoundingClientRect(), r = card.getBoundingClientRect();
    var rad = getComputedStyle(card).borderTopLeftRadius || '0px';
    return {
      card: 'inset(' + (r.top - c.top) + 'px ' + (c.right - r.right) + 'px ' + (c.bottom - r.bottom) + 'px ' + (r.left - c.left) + 'px round ' + rad + ')',
      full: 'inset(0px 0px 0px 0px round ' + rad + ')'
    };
  }
  function othersInert(card, on) { cards.forEach(function (o) { if (o !== card) o.inert = on; }); }
  function closed(card) { card.classList.remove('is-open', 'is-closing'); othersInert(card, false); }
  function toggle(card, open, focus) {
    var isOpen = card.classList.contains('is-open') && !card.classList.contains('is-closing');
    if (isOpen === open) return;
    var btn = card.querySelector('.pal-card__btn');
    var more = card.querySelector('.pal-more');
    var motion = wide.matches && !reduce && !!more.animate;
    if (card._anim) { card._anim.cancel(); card._anim = null; }
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    card.querySelector('.pal-card__body').inert = open;
    if (open) {
      card.classList.remove('is-closing');
      card.classList.add('is-open');
      if (wide.matches) othersInert(card, true);
      card.querySelector('.pal-more__list').scrollTop = 0;
      if (motion) {
        var k = clipFor(card);
        card._anim = more.animate([{ clipPath: k.card }, { clipPath: k.full }], { duration: 650, easing: EASE });
      }
    } else if (motion) {
      card.classList.add('is-closing');
      var k2 = clipFor(card);
      var a = more.animate([{ clipPath: k2.full }, { clipPath: k2.card }], { duration: 560, delay: 90, easing: EASE, fill: 'forwards' });
      card._anim = a;
      a.onfinish = function () {
        if (card._anim !== a) return;
        card._anim = null;
        closed(card);
        a.cancel();
      };
    } else {
      closed(card);
    }
    if (focus) (open ? card.querySelector('.pal-more__close') : btn).focus({ preventScroll: true });
  }
  cards.forEach(function (card) {
    card.querySelector('.pal-card__btn').addEventListener('click', function () {
      cards.forEach(function (o) { if (o !== card) toggle(o, false); });
      toggle(card, true, true);
    });
    card.querySelector('.pal-more__close').addEventListener('click', function () { toggle(card, false, true); });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    cards.forEach(function (card) { toggle(card, false, card.contains(document.activeElement)); });
  });
  /* Al cruzar el breakpoint con una tarjeta abierta, se cierra sin animación */
  function reset() {
    cards.forEach(function (card) {
      if (card._anim) { card._anim.cancel(); card._anim = null; }
      if (!card.classList.contains('is-open')) return;
      card.querySelector('.pal-card__btn').setAttribute('aria-expanded', 'false');
      card.querySelector('.pal-card__body').inert = false;
      closed(card);
    });
  }
  if (wide.addEventListener) wide.addEventListener('change', reset);
})();

}, { once: true });
