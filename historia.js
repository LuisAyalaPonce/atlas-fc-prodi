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
    try { history.replaceState(null, '', '#' + CH[i].id); } catch (e) {}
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

  /* ── Texto fijo · año en ruleta y título que se reacomoda ─────
     Un solo bloque encima de las fotos. Su contenido sale de la posición
     del scroll: entre dos capítulos, cada dígito del año sube o baja hasta
     el siguiente; el segundo año y el título cambian con fade. Portada y cierre conservan su propio texto. */
  var hud = document.createElement('div');
  hud.className = 'hist-hud is-off';
  hud.innerHTML =
    '<div class="hist-ch__yearline" aria-hidden="true"><p class="hist-ch__year"><span class="hist-y1"></span><span class="hist-y2"></span></p><span class="hist-ch__star is-hidden">' + STAR + '</span></div>' +
    '<p class="hist-ch__title" aria-hidden="true"></p>' +
    '<p class="hist-hud__sr" aria-live="polite"></p>' +
    '<p class="hist-ch__copy"></p>' +
    '<div class="hist-ch__actions">' +
      '<div class="hist-share-wrap"><button type="button" class="hist-round" data-share aria-label="Compartir este capítulo">' +
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12v7a1 1 0 001 1h14a1 1 0 001-1v-7"/><path d="M12 16V4"/><path d="M8 8l4-4 4 4"/></svg>' +
      '</button></div></div>';
  scroll.parentNode.insertBefore(hud, scroll.nextSibling);
  var hY1 = hud.querySelector('.hist-y1');
  var hY2 = hud.querySelector('.hist-y2');
  var hStar = hud.querySelector('.hist-ch__star');
  var hTitle = hud.querySelector('.hist-ch__title');
  var hSr = hud.querySelector('.hist-hud__sr');
  var hCopy = hud.querySelector('.hist-ch__copy');
  var hActs = hud.querySelector('.hist-ch__actions');
  var hShare = hud.querySelector('[data-share]');

  function isChapter(c) { return c && !c.kind; }
  function flat(html) {
    return String(html).replace(/<br\s*\/?>\s*/gi, '\n').replace(/<[^>]+>/g, '')
      .replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').toUpperCase();
  }
  var TXT = CH.map(function (c) {
    return isChapter(c) ? { year: plain(c.year), title: flat(c.era), star: !!c.star } : null;
  });
  var EMPTY = { year: '', title: '', star: false };
  function rnd(a, b) { var x = Math.sin(a * 12.9898 + b * 78.233) * 43758.5453; return x - Math.floor(x); }
  function ease(t) { return t < 0 ? 0 : t > 1 ? 1 : t * t * (3 - 2 * t); }

  /* Primer año: cada dígito rueda en su propio tramo del paso (orden al azar,
     fijo por capítulo). El segundo año no rueda dígito a dígito: sale con fade
     y el nuevo entra con fade contando desde unos años antes. */
  function splitYear(y) { var k = y.indexOf('-'); return k < 0 ? [y, ''] : [y.slice(0, k), y.slice(k + 1)]; }
  function rollFirst(a, b, f, seg) {
    var n = Math.max(a.length, b.length), out = '';
    for (var k = 0; k < n; k++) {
      var ca = a.charAt(k), cb = b.charAt(k);
      var s0 = 0.05 + rnd(k + 1, seg) * 0.4, t = ease((f - s0) / 0.5);
      if (/[0-9]/.test(cb)) {
        var from = /[0-9]/.test(ca) ? +ca : 0;
        out += String(Math.round(from + (+cb - from) * t));
      } else out += t < 0.5 ? ca : cb;
    }
    return out;
  }
  var RUN = 6; /* años que recorre el segundo año al entrar */
  function setYear(a, b, f, seg) {
    var A = splitYear(a), B = splitYear(b), t;
    hY1.textContent = f ? rollFirst(A[0], B[0], f, seg) : A[0];
    if (!f) { hY2.textContent = A[1] ? '-' + A[1] : ''; hY2.style.opacity = ''; return; }
    if (f < 0.5) {
      t = ease(f / 0.4);
      hY2.textContent = A[1] ? '-' + A[1] : '';
      hY2.style.opacity = String(1 - t);
    } else {
      t = ease((f - 0.5) / 0.45);
      hY2.textContent = B[1] ? '-' + (+B[1] - Math.round((1 - t) * RUN)) : '';
      hY2.style.opacity = String(t);
    }
  }

  /* Título y descripción: fade out de los actuales y fade in de los siguientes, en la misma posición */
  function setTitle(c, op) {
    if (hTitle._c !== c) { hTitle._c = c; hTitle.innerHTML = c ? c.era : ''; hCopy.innerHTML = c ? c.copy : ''; }
    hTitle.style.opacity = op;
    hCopy.style.opacity = op;
  }

  var shown = -2, hudIdx = -1;
  function settle(i) {
    if (shown === i) return;
    shown = i;
    var c = CH[i];
    if (!isChapter(c)) return;
    setYear(plain(c.year), '', 0, i);
    setTitle(c, '');
    hStar.classList.toggle('is-hidden', !c.star);
    hSr.textContent = plain(c.year) + ' · ' + plain(c.era);
  }
  function setHudChapter(i) {
    if (hudIdx === i) return;
    hudIdx = i;
    var c = CH[i];
    if (!isChapter(c)) return;
    hShare.setAttribute('data-share', c.id);
    var pop = hud.querySelector('.hist-share-pop');
    if (pop) pop.parentNode.removeChild(pop);
  }

  /* El texto sigue al scroll a la mitad de su velocidad: cada cambio de
     capítulo tarda STEP ms aunque la foto llegue antes */
  var STEP = 1300, shownPos = null, lastT = 0, hudFrame = 0;
  function targetPos() { return scroll.scrollTop / (scroll.clientHeight || 1); }
  function tickHud(now) {
    hudFrame = 0;
    var target = targetPos();
    if (shownPos === null || noMotion) shownPos = target;
    var dt = lastT ? Math.min(64, now - lastT) : 16;
    lastT = now;
    var gap = target - shownPos, rate = Math.max(1, Math.abs(gap) * 2) / STEP;
    shownPos = Math.abs(gap) <= rate * dt ? target : shownPos + Math.sign(gap) * rate * dt;
    renderHud(shownPos);
    if (shownPos !== target) hudFrame = requestAnimationFrame(tickHud); else lastT = 0;
  }
  function kickHud() { if (!hudFrame) hudFrame = requestAnimationFrame(tickHud); }

  function renderHud(pos) {
    if (pos === undefined) pos = shownPos === null ? targetPos() : shownPos;
    var i = Math.floor(pos + 0.002), f = pos - i;
    if (f < 0.004 || f > 0.996 || noMotion) { i = Math.round(pos); f = 0; }
    i = Math.max(0, Math.min(CH.length - 1, i));
    var A = TXT[i], B = f ? TXT[i + 1] : null;
    if (!f) {
      hud.classList.toggle('is-off', !A);
      hud.style.opacity = A ? '' : '0';
      hActs.style.opacity = '';
      hActs.classList.remove('is-busy');
      if (A) { settle(i); setHudChapter(i); }
      return;
    }
    shown = -2;
    var a = A || EMPTY, b = B || EMPTY;
    hud.classList.remove('is-off');
    hud.style.opacity = A && B ? '' : String(A ? 1 - ease(f / 0.7) : ease((f - 0.3) / 0.7));
    setYear(a.year, b.year, f, i);
    if (f < 0.5) setTitle(A ? CH[i] : null, String(1 - ease(f / 0.4)));
    else setTitle(B ? CH[i + 1] : null, String(ease((f - 0.5) / 0.4)));
    hStar.classList.toggle('is-hidden', !(f < 0.5 ? a.star : b.star));
    hActs.style.opacity = String(Math.abs(f - 0.5) * 2);
    hActs.classList.add('is-busy');
    setHudChapter(f < 0.5 ? i : i + 1);
  }


  scroll.addEventListener('scroll', kickHud, { passive: true });
  window.addEventListener('resize', function () { shownPos = null; kickHud(); });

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
  shownPos = targetPos();
  renderHud();
})();
