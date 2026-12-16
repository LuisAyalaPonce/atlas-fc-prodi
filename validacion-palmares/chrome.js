document.addEventListener('dc-page-ready', function () {
/* Atlas FC · nav + menú + footer compartidos.
   Cargar en toda página que use el chrome global (todas menos Historia,
   que es experiencia inmersiva). El markup vive en cada HTML; aquí solo
   el comportamiento: apertura del menú, paneles contextuales, tema del
   nav según sección y auto-ocultado de acciones móviles al bajar. */
(function () {
      var nav = document.querySelector('.nav');
      if (!nav) return;
      var sections = document.querySelectorAll('[data-nav-theme]');
      if (!sections.length) return;

      function apply(theme) {
        nav.classList.toggle('nav--on-light', theme === 'light');
      }

      var observer = new IntersectionObserver(function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) apply(entry.target.dataset.navTheme);
        });
      }, { rootMargin: '-40% 0px -55% 0px', threshold: 0 });

      sections.forEach(function (s) { observer.observe(s); });

      /* ── Scroll direction: oculta botones móviles al bajar, los muestra al subir ── */
      var lastY = window.pageYOffset || 0;
      var ticking = false;
      function onScroll() {
        var y = window.pageYOffset || 0;
        var delta = y - lastY;
        if (y < 80) {
          nav.classList.remove('nav--actions-hidden');       // cerca del tope: visibles
        } else if (delta > 6) {
          nav.classList.add('nav--actions-hidden');          // bajando → ocultar
        } else if (delta < -6) {
          nav.classList.remove('nav--actions-hidden');       // subiendo → mostrar
        }
        lastY = y;
        ticking = false;
      }
      window.addEventListener('scroll', function () {
        if (!ticking) { window.requestAnimationFrame(onScroll); ticking = true; }
      }, { passive: true });
    })();

    /* ───── Carril paginable de Boletos / Abonos ─────
       Avanza de a una card. Las flechas se deshabilitan en los
       extremos y el rail entero se marca estático si no hay
       desbordamiento que paginar. */

(function () {
      var menu     = document.getElementById('site-menu');
      var openBtn  = document.querySelector('.nav__hamburger');
      if (!menu || !openBtn) return;
      var closeBtn = menu.querySelector('[data-menu-close]');
      var items    = Array.prototype.slice.call(menu.querySelectorAll('.menu__item'));
      var panels   = Array.prototype.slice.call(menu.querySelectorAll('[data-menu-panel]'));
      var primary  = menu.querySelector('.menu__primary');

      function isTouchish() { return window.matchMedia('(max-width: 1023px)').matches; }

      // Bloqueo de scroll de fondo (robusto en móvil/iOS via position:fixed)
      var _scrollY = 0;
      function lockScroll() {
        _scrollY = window.scrollY || window.pageYOffset || 0;
        document.body.style.top = (-_scrollY) + 'px';
        document.body.classList.add('menu-scroll-lock');
      }
      function unlockScroll() {
        document.body.classList.remove('menu-scroll-lock');
        document.body.style.top = '';
        window.scrollTo(0, _scrollY);
      }

      function showPanel(name) {
        panels.forEach(function (p) {
          p.classList.toggle('is-active', p.dataset.menuPanel === name);
        });
      }
      function setActiveItem(name) {
        items.forEach(function (i) {
          i.classList.toggle('is-active', i.dataset.menuItem === name);
        });
      }
      function resetToIdle() {
        items.forEach(function (i) { i.classList.remove('is-active'); });
        showPanel('idle');
      }

      function openMenu() {
        menu.classList.add('is-open');
        menu.setAttribute('aria-hidden', 'false');
        menu.removeAttribute('inert');
        document.body.classList.add('menu-open');
        lockScroll();
        resetToIdle();
      }
      function closeMenu() {
        menu.classList.remove('is-open');
        menu.setAttribute('aria-hidden', 'true');
        menu.setAttribute('inert', '');
        document.body.classList.remove('menu-open');
        unlockScroll();
        resetToIdle();
      }

      openBtn.addEventListener('click', openMenu);
      if (closeBtn) closeBtn.addEventListener('click', closeMenu);
      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && menu.classList.contains('is-open')) closeMenu();
      });

      // Items
      items.forEach(function (item) {
        var name = item.dataset.menuItem;
        var trigger = item.querySelector('button, a');
        if (!trigger || !name) return;

        // Desktop: hover muestra panel sub.
        item.addEventListener('mouseenter', function () {
          if (isTouchish()) return;
          setActiveItem(name);
          showPanel(name);
        });

        // Mobile/tablet: tap en botones toggle panel sub
        if (trigger.tagName === 'BUTTON') {
          trigger.addEventListener('click', function () {
            var href = item.getAttribute('data-mobile-href');
            if (href) { var ir = document.createElement('a'); ir.href = href; document.body.appendChild(ir); ir.click(); ir.remove(); return; }
            if (!isTouchish()) return;
            if (item.classList.contains('is-active')) {
              resetToIdle();
            } else {
              setActiveItem(name);
              showPanel(name);
            }
          });
        }
      });

      // Desktop: salir del área completa (labels + panel) regresa a IDLE.
      // Se escucha en .menu__body (no solo en .menu__primary) para que mover
      // el cursor del título hacia las opciones del panel NO cierre el sub-menú.
      var bodyZone = menu.querySelector('.menu__body');
      if (bodyZone) {
        bodyZone.addEventListener('mouseleave', function () {
          if (isTouchish()) return;
          resetToIdle();
        });
      }
    })();

}, { once: true });
