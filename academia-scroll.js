/* Atlas FC · Academia AGA — capa de scroll. Requiere GSAP + ScrollTrigger.
   ScrollTriggers: apertura (fotos, texto, titular), galería (parallax),
   domo (clip-path), marquesinas (timeScale por velocidad), flecha de scroll. */
(function () {
  var root = document.documentElement;
  if (!window.gsap || !window.ScrollTrigger) { root.classList.remove('js-intro', 'js-intro-lock'); return; }
  gsap.registerPlugin(ScrollTrigger);
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var vh = function () { return window.innerHeight; };
  (function () {
    var gate = document.getElementById('acqGate'), acq = document.getElementById('acqPart2'), go = document.getElementById('acpGo');
    if (!gate || !acq || !go) return;
    var oOpen = 0, open = reduce, busy = false, fixY = 0, lastY = window.scrollY;
    var H = function () { return gate.offsetHeight; };
    var top = function () { return gate.getBoundingClientRect().top + window.scrollY; };
    var lockY = function () { var o = Math.max(0, (vh() - H()) / 2); return Math.max(0, top() - o); };
    var setH = function () { document.querySelector('.aca').style.setProperty('--acp-h', H() + 'px'); };
    var pad = function (on) { root.classList.toggle('is-gated-page', on); ScrollTrigger.refresh(); gate.style.marginBottom = on ? Math.max(0, (vh() - H()) / 2) + 'px' : '0px'; };
    setH(); window.addEventListener('resize', function () { setH(); if (!open && !busy) pad(true); });
    if (open) return;
    acq.classList.add('is-gated'); pad(true);
    var openIt = function () {
      busy = true; fixY = lockY(); oOpen = Math.max(0, (vh() - H()) / 2); document.querySelector('.aca').style.setProperty('--acp-h', (H() + oOpen) + 'px');
      gsap.set(acq, { xPercent: 100 });
      acq.classList.remove('is-gated'); pad(false);
      gsap.to(acq, { xPercent: 0, duration: 1.3, ease: 'expo.inOut', onComplete: function () {
        gsap.set(acq, { clearProps: 'transform' }); acq.classList.add('is-open');
        window.scrollTo(0, top() + H()); lastY = window.scrollY; open = true; busy = false; ScrollTrigger.refresh();
      } });
    };
    var closeIt = function () {
      busy = true; open = false;
      acq.classList.remove('is-open');
      fixY = lockY(); window.scrollTo(0, fixY);
      ScrollTrigger.refresh();
      gsap.fromTo(acq, { xPercent: 0 }, { xPercent: 100, duration: 1.3, ease: 'expo.inOut', onComplete: function () {
        gsap.set(acq, { clearProps: 'transform' }); acq.classList.add('is-gated'); setH(); pad(true); busy = false;
      } });
    };
    window.addEventListener('scroll', function () {
      var y = window.scrollY;
      if (busy) { if (Math.abs(y - fixY) > 1) window.scrollTo(0, fixY); return; }
      if (!open) { if (y > lockY()) window.scrollTo(0, lockY()); }
      else if (y < lastY && y < top() + H() - 2) closeIt();
      lastY = window.scrollY;
    }, { passive: true });
    var keys = { 32: 1, 34: 1, 35: 1, 40: 1 };
    window.addEventListener('keydown', function (e) { if (!open && keys[e.keyCode] && window.scrollY >= lockY() - 2) e.preventDefault(); });
    go.addEventListener('click', function (e) {
      e.preventDefault(); if (open || busy) return;
      var dy = lockY() - window.scrollY;
      if (Math.abs(dy) > 2) { window.scrollTo({ top: lockY(), behavior: 'smooth' }); setTimeout(openIt, 500); } else openIt();
    });
  })();
  var acp = document.querySelector('.acp__steps');
  if (acp && 'IntersectionObserver' in window && !reduce) {
    acp.classList.add('is-armed');
    var aio = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { acp.classList.add('is-play'); aio.disconnect(); } }); }, { threshold: 0.35 });
    aio.observe(acp);
  }

  /* Apertura · loader → reveal */
  var I = document.querySelector('.acs-intro');
  if (I && root.classList.contains('js-intro')) {
    var q = function (x) { return I.querySelector(x); };
    var nav = document.querySelector('.nav');
    var m = gsap.timeline({ onComplete: function () { root.classList.remove('js-intro-lock'); ScrollTrigger.refresh(); } });
    m.fromTo([q('.acs-headline'), q('.acs-intro__rule'), q('.acs-intro__text')], { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.6, stagger: 0.08, ease: 'power2.out' }, 1.0);
    m.to(q('.acs-intro__vline'), { scale: 1, duration: 0.9, ease: 'expo.out' }, 1.0);
    m.to(q('.acs-intro__hline'), { scale: 1, duration: 0.9, ease: 'expo.out' }, 1.0);
    m.to(q('.acs-intro__dot'), { scale: 1, duration: 0.5, ease: 'back.out(2)' }, 1.2);
    m.to(q('.acs-intro__frame'), { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', duration: 1.4, ease: 'expo.inOut' }, 1.8);
    m.to(q('.acs-intro__pin'), { '--acs-glow': 1, duration: 1.2, ease: 'power2.out' }, 2.4);
    m.to(q('.acs-intro__bg'), { clipPath: 'polygon(0 0, 100% 0, 100% 100%, 0 100%)', duration: 1.4, ease: 'expo.inOut' }, 1.95);
    m.fromTo(q('.acs-intro__sharp'), { scale: 1.15 }, { scale: 1, duration: 2, ease: 'expo.out' }, 1.8);
  }

  /* Apertura → Manifiesto · el cruce de líneas viaja a la esquina sup. izq. */
  if (I && !reduce) {
    var P = I.querySelector('.acs-intro__pin'), sc = I.querySelector('.acs-scene');
    var mob = function () { return window.innerWidth < 768; };
    var padX = function () { return mob() ? 16 : 32; };
    var tl0 = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: I, start: 'top top', end: function () { return '+=' + (I.offsetHeight - 2 * window.innerHeight); }, scrub: 0.6, invalidateOnRefresh: true, onEnter: function () { if (window.acaCount) window.acaCount(sc); } } });
    var toX = function () { return -(window.innerWidth * 0.66667 - padX()); };
    var toY = function () { return -(P.offsetHeight / 3 - 88); };
    tl0.to(I.querySelector('.acs-intro__vline'), { x: toX, duration: 0.45, ease: 'power2.inOut' }, 0)
       .to(I.querySelector('.acs-intro__dot'), { x: toX, y: toY, duration: 0.45, ease: 'power2.inOut' }, 0)
       .to(I.querySelector('.acs-intro__hline'), { y: toY, duration: 0.45, ease: 'power2.inOut' }, 0)
       .to(I.querySelectorAll('.acs-intro__bg, .acs-intro__frame, .acs-intro__grain, .acs-headline, .acs-intro__rule, .acs-intro__text'), { opacity: 0, duration: 0.3 }, 0.1)
       .to(P, { '--acs-glow': 0, duration: 0.3 }, 0.1)
       .to(sc, { opacity: 1, duration: 0.01 }, 0.42)
       .fromTo(sc.querySelectorAll('.acs-scene__text > *, .aca-spec'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.04, ease: 'power2.out' }, 0.45)
       .to({}, { duration: 0.2 });
  }

  /* Cuna de talentos · scroll narrativo (imagen activa → capítulo) */
  var cu = document.querySelector('.acf');
  if (cu) {
    var imgs = $('.acf__img', cu), chs = $('.acf__chapter', cu), txs = $('.acf__text', cu), col = cu.querySelector('.acf__roll-col'), N = imgs.length, cur = -1, dur = reduce ? 0 : 0.5;
    chs.forEach(function (h) {
      var words = h.textContent.trim().split(/\s+/);
      h.setAttribute('aria-label', h.textContent.trim());
      h.innerHTML = words.map(function (w) { return '<span class="acf__mask" aria-hidden="true"><span class="acf__word">' + w + '</span></span>'; }).join('');
    });
    imgs.forEach(function (im) {
      if (reduce) return;
      gsap.fromTo(im.firstElementChild, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: im, start: 'top bottom', end: 'bottom top', scrub: true } });
    });
    var show = function (i) {
      if (i === cur) return;
      var prev = cur; cur = i;
      imgs.forEach(function (im, k) { im.classList.toggle('is-active', k === i); });
      if (col) gsap.to(col, { yPercent: -100 * i / N, duration: 0.5 * dur, ease: 'power2.inOut' });
      var enter = function () {
        chs[i].classList.add('is-on'); txs[i].classList.add('is-on');
        gsap.fromTo(chs[i].querySelectorAll('.acf__word'), { yPercent: 110 }, { yPercent: 0, duration: 0.8 * dur, stagger: 0.08 * dur, ease: 'power3.out', overwrite: true });
        gsap.fromTo(txs[i], { opacity: 0, y: 20 }, { opacity: 1, y: 0, duration: 0.6 * dur, delay: 0, ease: 'power2.out', overwrite: true });
      };
      if (prev < 0) { enter(); return; }
      var pc = chs[prev], pt = txs[prev];
      gsap.to(pc.querySelectorAll('.acf__word'), { yPercent: -110, duration: 0.6 * dur, stagger: 0.05 * dur, ease: 'power3.in', overwrite: true, onComplete: function () { pc.classList.remove('is-on'); if (cur === i) enter(); } });
      gsap.to(pt, { opacity: 0, duration: 0.3 * dur, overwrite: true, onComplete: function () { pt.classList.remove('is-on'); } });
      if (reduce) { pc.classList.remove('is-on'); pt.classList.remove('is-on'); enter(); }
    };
    var pick = function () {
      var r = cu.getBoundingClientRect(), mid = window.innerHeight / 2;
      if (r.top > mid || r.bottom < mid) { return; }
      var best = 0, bd = 1e9;
      imgs.forEach(function (im, k) { var b = im.getBoundingClientRect(), d = Math.abs(b.top + b.height / 2 - mid); if (d < bd) { bd = d; best = k; } });
      show(best);
    };
    gsap.set(chs.concat(txs), { clearProps: 'opacity' });
    ScrollTrigger.create({ trigger: cu, start: 'top bottom', end: 'bottom top', onUpdate: pick, onRefresh: pick });
    window.addEventListener('load', pick);
    if (!reduce) {
      var tk = cu.querySelector('.acf__track'), hh = function () { return vh() * 0.06; };
      var setExtra = function () { cu.style.setProperty('--acf-extra', (2 * hh() * N) + 'px'); };
      ScrollTrigger.addEventListener('refreshInit', setExtra); setExtra();
      var base = function () { var o = 0, t = cu; while (t) { o += t.offsetTop; t = t.offsetParent; } return o; };
      var stops = function () { var y0 = window.scrollY, ty = gsap.getProperty(tk, 'y') || 0; return imgs.map(function (im, k) { var r = im.getBoundingClientRect(); return r.top + y0 - ty + r.height / 2 - vh() / 2 + (2 * k + 1) * hh(); }); };
      var hold = function () {
        var y = window.scrollY, s = stops(), off = 0, h = hh();
        s.forEach(function (v, k) { off += Math.min(2 * h, Math.max(0, y - (v - h))); });
        if (s.length && window.matchMedia('(max-width: 767px)').matches) off += Math.max(0, y - (s[s.length - 1] + h));
        gsap.set(tk, { y: off });
      };
      ScrollTrigger.create({ trigger: cu, start: 'top bottom', end: 'bottom top', onUpdate: hold, onRefresh: hold });
      ScrollTrigger.create({ trigger: cu, start: 'top bottom', end: 'bottom top', invalidateOnRefresh: true, snap: { snapTo: function (p, self) {
        var s = stops(), a = self.start, r = self.end - a, y = a + p * r;
        if (y < s[0] - vh() * 0.3 || y > s[N - 1] + vh() * 0.3) return p;
        var best = s[0], d = self.direction;
        if (d > 0) { best = s[N - 1]; for (var a1 = 0; a1 < N; a1++) if (s[a1] > y + 4) { best = s[a1]; break; } }
        else if (d < 0) { best = s[0]; for (var a2 = N - 1; a2 >= 0; a2--) if (s[a2] < y - 4) { best = s[a2]; break; } }
        else s.forEach(function (v) { if (Math.abs(v - y) < Math.abs(best - y)) best = v; });
        return (best - a) / r;
      }, duration: { min: 0.25, max: 0.5 }, delay: 0, ease: 'power2.inOut' } });
    }
    var hd = cu.querySelectorAll('.acf__head > *');
    if (!reduce && hd.length) gsap.fromTo(hd, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power2.out', scrollTrigger: { trigger: cu, start: 'top 55%', toggleActions: 'play none none reverse' } });
    var sk = document.getElementById('acfSkip');
    if (sk) sk.addEventListener('click', function () {
      var r = cu.getBoundingClientRect();
      window.scrollTo({ top: window.scrollY + r.bottom, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  /* Formación · texto escalonado + fotos del collage */
  var co = document.getElementById('colegio');
  if (co && !reduce) {
    var ct = co.querySelectorAll('.aca-colegio__text > *'), cf = co.querySelectorAll('.aca-col__fig');
    gsap.fromTo(ct, { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.12, ease: 'power2.out', scrollTrigger: { trigger: co.querySelector('.aca-colegio'), start: 'top 75%', toggleActions: 'play none none reverse' } });
    cf.forEach(function (f, i) {
      gsap.fromTo(f, { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.9, delay: (i % 2) * 0.12, ease: 'power2.out', scrollTrigger: { trigger: f, start: 'top 88%', toggleActions: 'play none none reverse' } });
      gsap.fromTo(f.firstElementChild, { scale: 1.12 }, { scale: 1, duration: 1.4, ease: 'power2.out', scrollTrigger: { trigger: f, start: 'top 88%', toggleActions: 'play none none reverse' } });
    });
  }

  /* Flecha de scroll · gira al llegar al footer y vuelve arriba */
  var btn = document.getElementById('acsScroll'), footer = document.querySelector('.footer');
  if (btn) {
    if (footer) ScrollTrigger.create({ trigger: footer, start: 'top bottom', end: 'bottom bottom', onToggle: function (s) { btn.classList.toggle('is-top', s.isActive); btn.setAttribute('aria-label', s.isActive ? 'Volver arriba' : 'Bajar'); } });
    btn.addEventListener('click', function () {
      var up = btn.classList.contains('is-top');
      window.scrollTo({ top: up ? 0 : window.scrollY + vh() * 0.9, behavior: reduce ? 'auto' : 'smooth' });
    });
  }

  /* Marquesinas */
  var tweens = [];
  $('.acs-marquee').forEach(function (m) {
    var track = m.querySelector('.acs-marquee__track'), items = $('.acs-marquee__item', track);
    var set = document.createElement('div'); set.className = 'acs-marquee__set';
    items.forEach(function (a) { set.appendChild(a); });
    track.appendChild(set);
    var w = set.offsetWidth || 1, n = Math.max(2, Math.ceil(m.offsetWidth * 2 / w) + 1);
    if (n % 2) n++;
    for (var i = 1; i < n; i++) {
      var c = set.cloneNode(true); c.setAttribute('aria-hidden', 'true');
      $('a', c).forEach(function (a) { a.tabIndex = -1; });
      track.appendChild(c);
    }
    if (reduce) return;
    var dir = +m.dataset.dir, speed = +m.dataset.speed, loop = w * (n / 2);
    var tw = gsap.fromTo(track, { x: dir > 0 ? 0 : -loop }, { x: dir > 0 ? -loop : 0, duration: loop / speed, ease: 'none', repeat: -1 });
    tweens.push(tw);
  });
  if (tweens.length) {
    var settle;
    ScrollTrigger.create({ onUpdate: function (s) {
      var ts = 1 + Math.min(4, Math.abs(s.getVelocity()) / 500);
      tweens.forEach(function (t) { t.timeScale(ts); });
      clearTimeout(settle);
      settle = setTimeout(function () { tweens.forEach(function (t) { gsap.to(t, { timeScale: 1, duration: 0.8 }); }); }, 120);
    } });
  }

  /* Domo */
  var dome = document.querySelector('.acs-close__dome');
  if (dome && !reduce) {
    gsap.fromTo(dome, { '--dome': 40 }, { '--dome': 110, ease: 'none', scrollTrigger: { trigger: '.acs-close', start: 'top bottom', end: 'top 15%', scrub: 0.5 } });
  }

  /* Arquitectura · zoom de apertura, fondo que se tiñe de rojo, parallax del jardín */
  if (!reduce) {
    var cs = getComputedStyle(document.documentElement);
    var open = document.querySelector('.acr-open__img'), matter = document.getElementById('acrMatter'), garden = document.querySelector('.acr-garden__img');
    if (matter) gsap.fromTo(matter, { backgroundColor: cs.getPropertyValue('--atlas-black').trim() }, { backgroundColor: cs.getPropertyValue('--atlas-red').trim(), ease: 'none', scrollTrigger: { trigger: matter, start: 'top 85%', end: 'top 35%', scrub: true } });
    if (garden) gsap.fromTo(garden, { yPercent: -8 }, { yPercent: 8, ease: 'none', scrollTrigger: { trigger: '.acr-garden__media', start: 'top bottom', end: 'bottom top', scrub: true } });
  }

  /* Galería · parallax independiente + collage */
  if (!reduce) {
    var items = $('.aca-gal__pair > .aca-fig, .aca-gal__stack');
    var sp = [-50, 60];
    items.forEach(function (el, i) {
      gsap.fromTo(el, { y: -sp[i % 2] }, { y: sp[i % 2], ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: 0.6 } });
    });
  }

  /* Apertura */
  var intro = document.getElementById('acsFlight');
  if (!intro) return;
  var pics = $('.acs-pic', intro).filter(function (p) { return p.offsetParent !== null; });
  if (reduce) {
    pics.forEach(function (p, i) { gsap.set(p, { y: vh() * (0.06 + (i % 4) * 0.2) }); });
    return;
  }
  var tl = gsap.timeline({ defaults: { ease: 'none' }, scrollTrigger: { trigger: intro, start: 'top top', end: 'bottom bottom', scrub: 0.6, invalidateOnRefresh: true } });
  pics.forEach(function (p, i) {
    var size = p.offsetWidth, from = function () { return vh() * (1.02 + i * 0.26); };
    tl.fromTo(p, { y: from }, { y: function () { return -size - 80; }, duration: 0.84 }, 0);
  });
  tl.to({}, { duration: 0.0 }, 1);

  /* Seguimiento suave del mouse (≤ 20 px) */
  if (window.matchMedia('(hover: hover)').matches) {
    var qx = pics.map(function (p) { return gsap.quickTo(p, 'x', { duration: 0.7, ease: 'power3.out' }); });
    window.addEventListener('mousemove', function (e) {
      var nx = (e.clientX / window.innerWidth - 0.5) * 2;
      qx.forEach(function (q, i) { q(nx * 20 * (0.5 + (i % 3) * 0.25)); });
    }, { passive: true });
  }

  /* Cuna · título por líneas (máscara + yPercent) */
  (function () {
    var t = document.querySelector('[data-lines]'); if (!t) return;
    var txt = t.textContent.trim(), tl, tok = [];
    Array.prototype.forEach.call(t.childNodes, function (n) { var hl = n.nodeType === 1; n.textContent.trim().split(/\s+/).forEach(function (w) { if (w) tok.push({ w: w, hl: hl }); }); });
    var split = function () {
      t.textContent = ''; var ws = tok.map(function (k) { var s = document.createElement('span'); s.style.display = 'inline-block'; s.textContent = k.w; t.appendChild(s); t.appendChild(document.createTextNode(' ')); return s; });
      var rows = [], top = null;
      ws.forEach(function (s, i) { if (top === null || Math.abs(s.offsetTop - top) > 4) { rows.push([]); top = s.offsetTop; } rows[rows.length - 1].push(tok[i].hl ? '<em>' + tok[i].w + '</em>' : tok[i].w); });
      t.innerHTML = rows.map(function (r) { return '<span class="rl-mask"><span class="rl-line">' + r.join(' ') + '</span></span>'; }).join('');
      t.setAttribute('aria-label', txt);
    };
    var build = function () {
      if (tl) { tl.scrollTrigger && tl.scrollTrigger.kill(); tl.kill(); }
      split();
      if (reduce) return;
      var L = t.querySelectorAll('.rl-line');
      gsap.set(L, { yPercent: 110 });
      var play = function (self) { gsap.fromTo(L, { yPercent: 110 }, { yPercent: 0, duration: 0.6, ease: 'expo.out', stagger: { each: 0.04, from: self && self.direction < 0 ? 'end' : 'start' }, overwrite: true }); };
      tl = gsap.timeline({ scrollTrigger: { trigger: t, start: 'top 75%', onEnter: play, onEnterBack: play, onLeaveBack: function () { gsap.set(L, { yPercent: 110, overwrite: true }); } } });
    };
    build();
    var rt; window.addEventListener('resize', function () { clearTimeout(rt); rt = setTimeout(build, 200); });
  })();
})();
