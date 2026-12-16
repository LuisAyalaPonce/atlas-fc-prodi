document.addEventListener('dc-page-ready', function () {
try {


    /* ───── Menú móvil · botón "+" por entrada → dropdown con las
       opciones secundarias. El título sigue navegando directo. ───── */
    (function () {
      var menu = document.getElementById('site-menu');
      if (!menu) return;
      var items = Array.prototype.slice.call(menu.querySelectorAll('.menu__item'));
      items.forEach(function (item) {
        var more = item.querySelector('.menu__more');
        var name = item.dataset.menuItem;
        if (!more) return;
        var panel = menu.querySelector('[data-menu-panel="' + name + '"] .menu__sub-list');
        if (!panel) { more.style.display = 'none'; return; }
        more.addEventListener('click', function (e) {
          e.preventDefault();
          e.stopPropagation();
          var drop = item.querySelector('.menu__drop');
          if (!drop) {
            drop = document.createElement('div');
            drop.className = 'menu__drop';
            drop.appendChild(panel.cloneNode(true));
            item.appendChild(drop);
          }
          var open = item.classList.contains('is-expanded');
          items.forEach(function (o) {
            if (o === item) return;
            o.classList.remove('is-expanded');
            var b = o.querySelector('.menu__more');
            if (b) b.setAttribute('aria-expanded', 'false');
          });
          item.classList.toggle('is-expanded', !open);
          more.setAttribute('aria-expanded', open ? 'false' : 'true');
        });
      });
    })();
  
} catch (e) { console.error(e); }
}, { once: true });
