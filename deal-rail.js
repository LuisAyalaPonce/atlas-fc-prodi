/* ═══════════════════════════════════════════════════════════════
   CARRIL DE BOLETOS / ABONOS · compartido por Varonil, Femenil y Afición
   ═══════════════════════════════════════════════════════════════ */
/* ───── Carril paginable de Boletos / Abonos ─────
   Avanza de a una card. Las flechas se deshabilitan en los
   extremos y el rail entero se marca estático si no hay
   desbordamiento que paginar. */
(function () {
  var rails = document.querySelectorAll('.deal-rail, .prog-rail');
  if (!rails.length) return;

  rails.forEach(function (rail) {
    var track = rail.querySelector('.view-cards, .prog-grid');
    var prev  = rail.querySelector('[data-deal-prev]');
    var next  = rail.querySelector('[data-deal-next]');
    var count = rail.querySelector('[data-deal-count]');
    if (!track || !prev || !next) return;

    if (count) {
      /* La card fantasma ocupa un hueco, no es un artículo */
      var total = track.querySelectorAll('.deal-card:not(.deal-card--ghost), .prog-card').length;
      count.innerHTML = '<b>' + total + '</b> ' +
        (total === 1 ? 'artículo disponible' : 'artículos disponibles');
    }

    function step() {
      var card = track.querySelector('.deal-card, .prog-card');
      if (!card) return track.clientWidth;
      var gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      return card.getBoundingClientRect().width + gap;
    }

    function sync() {
      var max = track.scrollWidth - track.clientWidth;
      rail.toggleAttribute('data-deal-static', max <= 1);
      var cs = getComputedStyle(track);
      var padL = parseFloat(cs.paddingLeft) || 0;
      var padR = parseFloat(cs.paddingRight) || 0;
      prev.disabled = track.scrollLeft <= padL + 2;
      next.disabled = track.scrollLeft >= max - (padR + 2);
    }

    prev.addEventListener('click', function () {
      track.scrollBy({ left: -step(), behavior: 'smooth' });
    });
    next.addEventListener('click', function () {
      track.scrollBy({ left: step(), behavior: 'smooth' });
    });

    track.addEventListener('scroll', sync, { passive: true });
    window.addEventListener('resize', sync);
    /* Al cambiar de tab el rail pasa de display:none a visible y
       recién entonces tiene medidas útiles */
    new MutationObserver(sync).observe(track, {
      attributes: true, attributeFilter: ['class']
    });
    sync();
  });

  /* Conteos fuera de un carril (Packs): mismo formato, sin flechas */
  document.querySelectorAll('.view-cards > [data-deal-count]').forEach(function (count) {
    var total = count.parentElement.querySelectorAll('.deal-card:not(.deal-card--ghost)').length;
    count.innerHTML = '<b>' + total + '</b> ' +
      (total === 1 ? 'artículo disponible' : 'artículos disponibles');
  });
})();
