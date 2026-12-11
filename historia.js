/* Atlas FC · Historia — render y comportamiento
   Requiere historia-data.js (window.HISTORIA) cargado antes.
   Sin dependencias: scroll-snap + IntersectionObserver + audio HTML5,
   todo portable a Webflow. */
(function () {
  var CH = window.HISTORIA || [];
  var scroll = document.getElementById('histScroll');
  var rail = document.getElementById('histRail');
  var idxGrid = document.getElementById('histIndexGrid');
  var progress = document.getElementById('histProgressBar');
  var read = document.getElementById('histRead');
  var index = document.getElementById('histIndex');
  var gate = document.getElementById('histGate');
  var audio = document.getElementById('histAudio');
  var audioBtn = document.getElementById('histAudioBtn');
  var ARROW = '<svg viewBox="0 0 13 6" fill="none" aria-hidden="true"><path d="M13 2.96903L9.30172 5.93807V3.3976H0V2.54046H9.30172V0L13 2.96903Z" fill="currentColor"/></svg>';
  var STAR = '<svg viewBox="0 0 12 12" fill="currentColor" aria-hidden="true"><path d="M6 0l1.5 4.2L12 4.5l-3.5 2.9L9.9 12 6 9.4 2.1 12l1.4-4.6L0 4.5l4.5-.3L6 0z"/></svg>';
  var active = 0;

  function plain(html) { return String(html).replace(/<[^>]+>/g, ''); }

  /* ── Render de capítulos ──────────────────────────────────── */
  CH.forEach(function (c, i) {
    var s = document.createElement('section');
    s.className = 'hist-ch hist-ch--' + (c.media === 'video' ? 'video' : 'photo') +
      (c.grade && c.grade !== 'none' ? ' hist-ch--' + c.grade : '') +
      (c.kind ? ' hist-ch--' + c.kind : '');
    s.id = c.id;
    s.setAttribute('data-ch', i);
    s.setAttribute('data-screen-label', (i < 10 ? '0' : '') + i + ' ' + plain(c.era));
    s.setAttribute('aria-labelledby', 'ch-title-' + c.id);

    var media = c.pos && c.src
      ? '<div class="hist-ch__media" style="transform-origin:' + c.pos + '"><img src="' + c.src + '" alt="" style="object-position:' + c.pos + '"></div>'
      : '<div class="hist-ch__media"><image-slot id="hist-' + c.id + '" shape="rect" ' +
      (c.src ? 'src="' + c.src + '" ' : '') +
      'placeholder="' + (c.media === 'video' ? 'Video de archivo · ' : 'Foto de archivo · ') + plain(c.year) + '"></image-slot></div>';

    var head = c.kind === 'outro'
      ? '<img class="hist-outro__logo" src="assets/logo-110-2.svg" alt="110 años del Atlas FC">' +
        '<h2 class="hist-ch__title" id="ch-title-' + c.id + '">' + c.era + '</h2>' +
        '<p class="hist-ch__copy">' + c.copy + '</p>'
      : c.kind === 'cover'
      ? '<img class="hist-cover__shield" src="assets/logo-110-crop.svg" alt="110 años del Atlas FC">' +
        '<h1 class="hist-ch__title" id="ch-title-' + c.id + '">' + c.era + '</h1>' +
        '<p class="hist-ch__year">' + c.year + '</p>' +
        '<p class="hist-ch__copy">' + c.copy + '</p>'
      : '<div class="hist-ch__yearline"><p class="hist-ch__year">' + c.year + '</p>' +
        (c.star ? '<span class="hist-ch__star">' + STAR + '</span>' : '') + '</div>' +
        '<h2 class="hist-ch__title" id="ch-title-' + c.id + '">' + c.era + '</h2>' +
        (c.draft ? '<span class="hist-draft">Borrador</span>' : '') +
        '<p class="hist-ch__copy">' + c.copy + '</p>';

    var actions = '';
    if (c.kind === 'outro') {
      actions = '<div class="hist-ch__ctas">' + (c.ctas || []).map(function (t) {
        return '<a class="hist-cta-card" href="' + t.href + '">' +
          '<span class="hist-cta-card__label">' + t.label + ARROW + '</span>' +
          '<span class="hist-cta-card__meta">' + t.meta + '</span></a>';
      }).join('') + '</div>';
    } else if (c.kind !== 'cover') {
      actions = '<div class="hist-ch__actions">' +
        '<button type="button" class="hist-btn" data-read="' + c.id + '" aria-expanded="false" aria-controls="full-' + c.id + '"><span>Conocer más</span></button>' +
        '<div class="hist-share-wrap">' +
        '<button type="button" class="hist-round" data-share="' + c.id + '" aria-label="Compartir este capítulo">' +
        '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7"/><path d="M12 16V4"/><path d="M8 8l4-4 4 4"/></svg>' +
        '</button></div></div>';
    }

    s.innerHTML = media + '<div class="hist-ch__body">' + head +
      (c.full && c.kind !== 'cover' && c.kind !== 'outro' ? '<div class="hist-ch__full" id="full-' + c.id + '">' + c.full + '</div>' : '') +
      actions + '</div>';
    scroll.appendChild(s);

    /* Rail */
    var dot = document.createElement('button');
    dot.type = 'button';
    dot.className = 'hist-rail__dot' + (c.star ? ' hist-rail__dot--star' : '');
    dot.setAttribute('aria-label', plain(c.year) + ' · ' + plain(c.era));
    dot.setAttribute('data-go', i);
    dot.innerHTML = (c.star ? STAR : '') + '<span class="hist-rail__tip">' + plain(c.year) + '</span>';
    rail.appendChild(dot);

  });

  var sections = Array.prototype.slice.call(scroll.querySelectorAll('.hist-ch'));
  var dots = Array.prototype.slice.call(rail.children);
  var items = idxGrid ? Array.prototype.slice.call(idxGrid.children) : [];

  /* ── Números que ruedan hasta la fecha ────────────────────── */
  var noMotion = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var prevYear = null;
  function rollYear(el) {
    if (!el || noMotion) return;
    if (!el.hasAttribute('data-year')) el.setAttribute('data-year', el.textContent);
    var text = el.getAttribute('data-year');
    if (el.getAttribute('data-rolled') === '1') { prevYear = text; return; }
    el.setAttribute('data-rolled', '1');
    var from = prevYear;
    prevYear = text;
    if (!from) return;
    var chars = text.split('');
    var spans = [];
    el.textContent = '';
    chars.forEach(function (ch, i) {
      var sp = document.createElement('span');
      if (/[0-9]/.test(ch)) {
        sp.className = 'hist-digit';
        var start = /[0-9]/.test(from.charAt(i)) ? +from.charAt(i) : +ch;
        sp.textContent = String(start);
        if (start !== +ch) spans.push({ el: sp, from: start, to: +ch });
      } else sp.textContent = ch;
      el.appendChild(sp);
    });
    spans.forEach(function (d, n) {
      var v = d.from, steps = (d.to - d.from + 10) % 10;
      setTimeout(function () {
        var id = setInterval(function () {
          v = (v + 1) % 10;
          d.el.textContent = String(v);
          if (v === d.to) clearInterval(id);
        }, 60);
      }, n * 70);
      void steps;
    });
  }

  function setActive(i) {
    active = i;
    var yr = sections[i] && sections[i].querySelector('.hist-ch__year');
    if (yr) rollYear(yr);
    sections.forEach(function (s, n) {
      s.classList.toggle('is-active', n === i);
      if (n !== i && s.classList.contains('is-reading')) {
        s.classList.remove('is-reading');
        var b = s.querySelector('[data-read]');
        if (b) { b.setAttribute('aria-expanded', 'false'); b.querySelector('span').textContent = 'Conocer más'; }
      }
    });
    dots.forEach(function (d, n) { d.classList.toggle('is-active', n === i); });
    items.forEach(function (d, n) { d.classList.toggle('is-active', n === i); });
    progress.style.width = ((i + 1) / sections.length * 100) + '%';
    document.body.classList.toggle('hist-at-cover', i === 0);
    var hint = document.getElementById('histHint');
    if (hint) hint.style.opacity = i === 0 ? '1' : '0';
    if (history.replaceState) history.replaceState(null, '', '#' + CH[i].id);
  }

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting && e.intersectionRatio > 0.55) setActive(+e.target.getAttribute('data-ch'));
    });
  }, { root: scroll, threshold: [0.55] });
  sections.forEach(function (s) { io.observe(s); });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    var r = scroll.querySelector('.hist-ch.is-reading [data-read]');
    if (r) r.click();
  });

  function goTo(i) {
    i = Math.max(0, Math.min(sections.length - 1, i));
    sections[i].scrollIntoView ? scroll.scrollTo({ top: sections[i].offsetTop, behavior: 'smooth' })
      : (scroll.scrollTop = sections[i].offsetTop);
  }

  /* ── Overlays ─────────────────────────────────────────────── */
  var lastFocus = null;
  function open(el) {
    lastFocus = document.activeElement;
    el.classList.add('is-open');
    var f = el.querySelector('button, a, [tabindex]');
    if (f) f.focus();
  }
  function close(el) {
    el.classList.remove('is-open');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }
  function anyOpen() { return document.querySelector('.hist-overlay.is-open:not(#histGate)'); }

  document.addEventListener('click', function (ev) {
    var t = ev.target.closest ? ev.target.closest('[data-go],[data-read],[data-share],[data-close]') : null;
    if (!t) {
      var pop = document.querySelector('.hist-share-pop.is-open');
      if (pop) pop.classList.remove('is-open');
      return;
    }
    if (t.hasAttribute('data-go')) {
      var open2 = anyOpen();
      if (open2) close(open2);
      goTo(+t.getAttribute('data-go'));
    } else if (t.hasAttribute('data-read')) {
      /* Lectura en la misma pantalla: el título sube, el texto se amplía y el fondo se desenfoca */
      var sec = t.closest('.hist-ch'), on = !sec.classList.contains('is-reading');
      toggleRead(sec, t, on);
      if (false) {
      var c = CH.filter(function (x) { return x.id === t.getAttribute('data-read'); })[0];
      read.querySelector('#histReadYear').textContent = plain(c.year);
      read.querySelector('#histReadTitle').innerHTML = c.era;
      read.querySelector('#histReadBody').innerHTML = c.full;
      open(read);
      }
    } else if (t.hasAttribute('data-share')) {
      share(t);
    } else if (t.hasAttribute('data-close')) {
      close(t.closest('.hist-overlay'));
    }
  });

  /* Lectura ampliada · salida suave del texto actual, el bloque crece con altura animada y entra el texto nuevo */
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function toggleRead(sec, btn, on) {
    if (sec._readBusy) return;
    var body = sec.querySelector('.hist-ch__body');
    var label = btn.querySelector('span');
    var swap = function () {
      var h0 = body.offsetHeight;
      sec.classList.toggle('is-reading', on);
      btn.setAttribute('aria-expanded', String(on));
      label.textContent = on ? 'Ver menos' : 'Conocer más';
      sec.classList.remove('is-read-out');
      if (RM) return;
      if (!on) { sec.classList.add('is-read-back'); setTimeout(function () { sec.classList.remove('is-read-back'); }, 600); }
      var h1 = body.offsetHeight;
      body.style.height = h0 + 'px';
      body.offsetHeight;
      body.classList.add('is-resizing');
      body.style.height = h1 + 'px';
      sec._readBusy = true;
      setTimeout(function () { body.classList.remove('is-resizing'); body.style.height = ''; sec._readBusy = false; }, 560);
    };
    if (RM) { swap(); return; }
    sec.classList.add('is-read-out');
    setTimeout(swap, 180);
  }

  var yearsBtn = document.getElementById('histYearsBtn');
  if (yearsBtn && index) yearsBtn.addEventListener('click', function () { open(index); });

  /* ── Compartir ────────────────────────────────────────────── */
  function share(btn) {
    var c = CH.filter(function (x) { return x.id === btn.getAttribute('data-share'); })[0];
    var url = location.href.split('#')[0] + '#' + c.id;
    var title = 'Atlas FC · ' + plain(c.year) + ' — ' + plain(c.era);
    if (navigator.share) { navigator.share({ title: title, url: url }).catch(function () {}); return; }
    var wrap = btn.parentNode;
    var pop = wrap.querySelector('.hist-share-pop');
    if (!pop) {
      pop = document.createElement('div');
      pop.className = 'hist-share-pop';
      pop.innerHTML = '<button type="button" data-copy>Copiar link</button>' +
        '<a href="https://twitter.com/intent/tweet?url=' + encodeURIComponent(url) + '&text=' + encodeURIComponent(title) + '" target="_blank" rel="noopener">X</a>' +
        '<a href="https://www.facebook.com/sharer/sharer.php?u=' + encodeURIComponent(url) + '" target="_blank" rel="noopener">Facebook</a>' +
        '<a href="https://wa.me/?text=' + encodeURIComponent(title + ' ' + url) + '" target="_blank" rel="noopener">WhatsApp</a>';
      pop.querySelector('[data-copy]').addEventListener('click', function (e) {
        if (navigator.clipboard) navigator.clipboard.writeText(url);
        e.currentTarget.textContent = 'Link copiado';
      });
      wrap.appendChild(pop);
    }
    pop.classList.toggle('is-open');
  }

  /* ── Audio ────────────────────────────────────────────────── */
  var soundOn = false;
  function setSound(on) {
    soundOn = on;
    var src = audio.getAttribute('data-src');
    if (on && src && !audio.src) audio.src = src;
    audioBtn.setAttribute('aria-pressed', String(on));
    audioBtn.querySelector('[data-on]').style.display = on ? '' : 'none';
    audioBtn.querySelector('[data-off]').style.display = on ? 'none' : '';
    if (on && audio.src) { audio.volume = 0.25; audio.play().catch(function () {}); } else if (audio.src) { audio.pause(); }
  }
  audioBtn.addEventListener('click', function () { setSound(!soundOn); });

  document.getElementById('histGateSound').addEventListener('click', function () { setSound(true); dismissGate(); });
  document.getElementById('histGateSilent').addEventListener('click', function () { setSound(false); dismissGate(); });
  function dismissGate() {
    gate.classList.remove('is-open');
    document.body.classList.add('hist-started');
    try { sessionStorage.setItem('atlas-historia-gate', '1'); } catch (e) {}
  }

  /* ── Teclado ──────────────────────────────────────────────── */
  document.addEventListener('keydown', function (e) {
    var op = document.querySelector('.hist-overlay.is-open');
    if (e.key === 'Escape') {
      if (op) { close(op); } else if (index) { open(index); }
      return;
    }
    if (op) return;
    if (e.key === 'ArrowDown' || e.key === 'PageDown') { e.preventDefault(); goTo(active + 1); }
    if (e.key === 'ArrowUp' || e.key === 'PageUp') { e.preventDefault(); goTo(active - 1); }
  });

  /* ── Arranque · deep link + gate ──────────────────────────── */
  setActive(0);
  var hash = location.hash.replace('#', '');
  if (hash) {
    var n = CH.map(function (c) { return c.id; }).indexOf(hash);
    if (n > 0) { scroll.scrollTop = sections[n].offsetTop; setActive(n); }
  }
  var seen = false;
  try { seen = sessionStorage.getItem('atlas-historia-gate') === '1'; } catch (e) {}
  if (!seen) gate.classList.add('is-open');
  else document.body.classList.add('hist-started');
})();
