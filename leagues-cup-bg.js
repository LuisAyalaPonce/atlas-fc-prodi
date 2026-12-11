/* Leagues Cup · fondo animado (embed del cliente) */
(function () {
  var LOOP = 10, TAU = Math.PI * 2, uid = 0;
  var clamp01 = function (x) { return x < 0 ? 0 : x > 1 ? 1 : x; };
  var seg = function (t, a, b) { return clamp01((t - a) / (b - a)); };
  var lerp = function (a, b, p) { return a + (b - a) * p; };
  var eio = function (x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };

  function waves(o) {
    var n = Math.ceil((o.x1 - o.x0) / o.gap), span = n * o.gap, list = [];
    for (var i = 0; i < n; i++) list.push({ i: i });
    return {
      markup: '<g style="fill:none;stroke:' + o.color + ';stroke-width:' + o.width + ';stroke-linejoin:round;opacity:' + (o.op == null ? 1 : o.op) + '">' + list.map(function () { return '<path/>'; }).join('') + '</g>',
      bind: function (g) { list.forEach(function (p, i) { p.el = g.children[i]; }); },
      render: function (t) {
        var shift = (t / LOOP) * o.k * o.gap, ph = (t / LOOP) * o.m * TAU, step = o.step || 30;
        for (var j = 0; j < list.length; j++) {
          var p = list[j], x = o.x0 + ((((p.i * o.gap + shift) % span) + span) % span), d = '';
          for (var y = o.y0; y <= o.y1; y += step) {
            var dx = (x - 960) / o.rx, dy = (y - 540) / o.ry, env = o.amp + o.bulge * Math.exp(-(dx * dx + dy * dy));
            var s = Math.sin(y * o.freq - ph + x * o.tilt), w = (s < 0 ? -1 : 1) * Math.pow(Math.abs(s), o.sharp || 0.7);
            d += (d ? 'L' : 'M') + (x + env * w).toFixed(1) + ' ' + y;
          }
          p.el.setAttribute('d', d);
        }
      }
    };
  }
  function rings(o) {
    var list = [];
    for (var i = 0; i < o.n; i++) list.push({ i: i });
    return {
      markup: '<g style="fill:none;stroke:' + o.color + ';stroke-width:' + o.width + '">' + list.map(function () { return '<rect/>'; }).join('') + '</g>',
      bind: function (g) { list.forEach(function (p, i) { p.el = g.children[i]; }); },
      render: function (t) {
        list.forEach(function (p) {
          var q = ((t / LOOP) + p.i / o.n) % 1, w = o.w0 + q * o.grow[0], h = o.h0 + q * o.grow[1];
          p.el.setAttribute('x', (960 - w / 2).toFixed(1)); p.el.setAttribute('y', (540 - h / 2).toFixed(1));
          p.el.setAttribute('width', w.toFixed(1)); p.el.setAttribute('height', h.toFixed(1));
          p.el.setAttribute('rx', (Math.min(w, h) * 0.32).toFixed(1));
          p.el.style.opacity = (Math.pow(Math.sin(Math.PI * q), 1.2) * o.op).toFixed(3);
        });
      }
    };
  }
  function star(cx, cy, r) {
    var d = '';
    for (var i = 0; i < 10; i++) {
      var a = -Math.PI / 2 + i * Math.PI / 5, rr = i % 2 ? r * 0.42 : r;
      d += (i ? 'L' : 'M') + (cx + rr * Math.cos(a)).toFixed(1) + ' ' + (cy + rr * Math.sin(a)).toFixed(1);
    }
    return d + 'Z';
  }
  function starsTile(id, h) {
    var c = h / 2;
    return '<pattern id="' + id + '" width="96" height="' + h + '" patternUnits="userSpaceOnUse">' +
      '<path d="' + star(24, c, h * 0.34) + '" style="fill:var(--band)"/>' +
      '<path d="M72 ' + (c - h * 0.3) + ' L' + (72 + h * 0.16) + ' ' + c + ' L72 ' + (c + h * 0.3) + ' L' + (72 - h * 0.16) + ' ' + c + 'Z" style="fill:var(--deep)"/>' +
      '<circle cx="48" cy="' + c + '" r="3" style="fill:var(--deep)"/></pattern>';
  }
  function ticksTile(id, h) {
    return '<pattern id="' + id + '" width="16" height="' + h + '" patternUnits="userSpaceOnUse"><path d="M2 ' + h + ' L10 0 H15 L7 ' + h + 'Z" style="fill:var(--band)"/></pattern>';
  }
  function grecaTile(id) {
    var key = 'M4 40 V4 H40 V32 H14 V14 H30 V22 H22', st = 'fill:none;stroke:var(--band);stroke-width:5;stroke-linecap:square';
    return '<pattern id="' + id + '" width="88" height="44" patternUnits="userSpaceOnUse">' +
      '<path d="' + key + '" style="' + st + '"/><path d="' + key + '" transform="translate(88 44) rotate(180)" style="' + st + '"/>' +
      '<path d="M40 40 L48 4" style="stroke:var(--deep);stroke-width:5"/></pattern>';
  }
  var CUP = 'M820 383 H1100 Q1112 383 1110 395 L1092 463 L1038 517 L960 540 L882 517 L828 463 L810 395 Q808 383 820 383 Z' +
    'M960 540 L1038 563 L1092 617 L1110 685 Q1112 697 1100 697 H820 Q808 697 810 685 L828 617 L882 563 Z';

  function mount(root) {
    var stage = root.querySelector('.lcbg-stage'), id = 'lcbg' + (uid++) + '-';
    var back = waves({ gap: 46, width: 14, color: 'var(--stripe-far)', k: -1, m: 1, amp: 10, bulge: 34, freq: 0.012, tilt: 0.003, rx: 700, ry: 420, x0: -200, x1: 2120, y0: -60, y1: 1140, op: 0.85 });
    var mid = waves({ gap: 78, width: 30, color: 'var(--stripe)', k: 1, m: 1, amp: 16, bulge: 74, freq: 0.009, tilt: 0.004, rx: 520, ry: 360, x0: -240, x1: 2160, y0: -60, y1: 1140, sharp: 0.6 });
    var ringCut = rings({ n: 5, w0: 380, h0: 540, grow: [1500, 700], color: 'var(--ground)', width: 20, op: 0.9 });
    var ringRim = rings({ n: 5, w0: 380, h0: 540, grow: [1500, 700], color: 'var(--rim)', width: 5, op: 0.55 });
    var near = waves({ gap: 520, width: 120, color: 'var(--haze)', k: 1, m: 1, amp: 34, bulge: 46, freq: 0.004, tilt: 0.0012, rx: 900, ry: 600, x0: -600, x1: 2520, y0: -120, y1: 1200, op: 0.28 });

    var cup = '<g class="lcbg-cup"><defs>' +
      '<linearGradient id="' + id + 'sheen" x1="0" y1="0" x2="1" y2="0"><stop offset="0" style="stop-color:var(--accent);stop-opacity:0"/><stop offset=".5" style="stop-color:var(--accent);stop-opacity:.3"/><stop offset="1" style="stop-color:var(--accent);stop-opacity:0"/></linearGradient>' +
      '<clipPath id="' + id + 'clip"><path d="' + CUP + '"/></clipPath></defs>' +
      '<path d="' + CUP + '" style="fill:none;stroke:var(--second);stroke-width:7;stroke-linejoin:round"/>' +
      '<g clip-path="url(#' + id + 'clip)"><rect class="lcbg-glint" x="-90" y="300" width="180" height="480" fill="url(#' + id + 'sheen)"/></g></g>';
    var plate = '<g class="lcbg-plate"><defs><radialGradient id="' + id + 'halo"><stop offset="0" style="stop-color:var(--second);stop-opacity:.14"/><stop offset="1" style="stop-color:var(--second);stop-opacity:0"/></radialGradient></defs>' +
      '<rect x="770" y="270" width="380" height="540" rx="150" style="fill:var(--ground)"/>' +
      '<rect x="794" y="294" width="332" height="492" rx="130" style="fill:none;stroke:var(--rim);stroke-width:7;opacity:.6"/>' +
      '<ellipse class="lcbg-halo" cx="960" cy="540" rx="240" ry="230" fill="url(#' + id + 'halo)"/>' +
      '<ellipse cx="960" cy="704" rx="140" ry="9" style="fill:rgba(0,0,0,.5)"/>' + cup + '</g>';
    var R = function (y, h, fill) { return '<rect x="-40" y="' + y + '" width="2000" height="' + h + '" ' + fill + '/>'; };
    var bands = '<svg class="lcbg-art" viewBox="0 0 1920 1080"><defs>' +
      starsTile(id + 'stars', 60) + ticksTile(id + 'ticks-a', 30) + ticksTile(id + 'ticks-b', 26) + grecaTile(id + 'greca-a') + grecaTile(id + 'greca-b') +
      '<linearGradient id="' + id + 'fade-top" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--ground);stop-opacity:1"/><stop offset="1" style="stop-color:var(--ground);stop-opacity:0"/></linearGradient>' +
      '<linearGradient id="' + id + 'fade-bot" x1="0" y1="1" x2="0" y2="0"><stop offset="0" style="stop-color:var(--ground);stop-opacity:1"/><stop offset="1" style="stop-color:var(--ground);stop-opacity:0"/></linearGradient></defs>' +
      R(150, 90, 'fill="url(#' + id + 'fade-top)"') + R(-20, 172, 'style="fill:var(--ground)"') + R(14, 4, 'style="fill:var(--deep)"') +
      R(28, 60, 'fill="url(#' + id + 'stars)"') + R(98, 4, 'style="fill:var(--deep)"') + R(110, 30, 'fill="url(#' + id + 'ticks-a)"') + R(148, 3, 'style="fill:var(--rim);opacity:.6"') +
      R(840, 90, 'fill="url(#' + id + 'fade-bot)"') + R(928, 172, 'style="fill:var(--ground)"') + R(929, 3, 'style="fill:var(--rim);opacity:.6"') +
      R(940, 26, 'fill="url(#' + id + 'ticks-b)"') + R(974, 4, 'style="fill:var(--deep)"') + R(986, 44, 'fill="url(#' + id + 'greca-a)"') + R(1032, 44, 'fill="url(#' + id + 'greca-b)"') + '</svg>';

    stage.innerHTML = '<div class="lcbg-air"></div><div class="lcbg-hatch"></div>' +
      '<div class="lcbg-far"><svg class="lcbg-art" viewBox="0 0 1920 1080">' + back.markup + '</svg></div>' +
      '<div class="lcbg-mid"><svg class="lcbg-art" viewBox="0 0 1920 1080">' + mid.markup + ringCut.markup + ringRim.markup + plate + '</svg></div>' +
      '<div class="lcbg-light"></div><div>' + bands + '</div>' +
      '<div class="lcbg-near"><svg class="lcbg-art" viewBox="0 0 1920 1080">' + near.markup + '</svg></div>' +
      '<div class="lcbg-dots"></div><div class="lcbg-blot"></div><div class="lcbg-weave"></div><div class="lcbg-grain"></div><div class="lcbg-edge"></div>';

    var q = function (s) { return stage.querySelector(s); };
    var mg = q('.lcbg-mid svg').children;
    back.bind(q('.lcbg-far svg').children[0]); mid.bind(mg[0]); ringCut.bind(mg[1]); ringRim.bind(mg[2]); near.bind(q('.lcbg-near svg').children[0]);
    var pats = [['stars', 96, -2], ['ticks-a', 16, 6], ['ticks-b', 16, -6], ['greca-a', 88, 2], ['greca-b', 88, -2]].map(function (a) {
      return { el: stage.querySelector('#' + id + a[0]), w: a[1], k: a[2] };
    });
    var el = { hatch: q('.lcbg-hatch'), far: q('.lcbg-far'), mid: q('.lcbg-mid'), near: q('.lcbg-near'), light: q('.lcbg-light'), dots: q('.lcbg-dots'),
      blot: q('.lcbg-blot'), grain: q('.lcbg-grain'), plate: q('.lcbg-plate'), cup: q('.lcbg-cup'), glint: q('.lcbg-glint'), halo: q('.lcbg-halo') };
    var GRAIN = ['0px 0px', '113px 71px', '-57px 149px'];

    function render(t) {
      var u = t / LOOP, a = TAU * u;
      el.far.style.transform = 'scale(' + (1.03 + 0.008 * Math.sin(a)).toFixed(4) + ')';
      el.mid.style.transform = 'scale(' + (1.05 + 0.015 * Math.sin(a - 0.6)).toFixed(4) + ')';
      el.near.style.transform = 'scale(' + (1.1 + 0.03 * Math.sin(a - 1.2)).toFixed(4) + ')';
      el.hatch.style.transform = 'translateX(' + (-u * 2 * 56.5685).toFixed(2) + 'px)';
      back.render(t); mid.render(t); ringCut.render(t); ringRim.render(t + LOOP / 10); near.render(t);
      el.plate.style.transformOrigin = '960px 540px';
      el.plate.style.transform = 'scale(' + (1 + 0.015 * Math.sin(a * 2)).toFixed(4) + ')';
      el.cup.setAttribute('transform', 'translate(0 ' + (-6 * Math.sin(a)).toFixed(2) + ')');
      el.glint.setAttribute('transform', 'translate(' + lerp(700, 1500, eio(seg(t, 3, 5.5))).toFixed(1) + ' 0) skewX(-18)');
      el.halo.style.opacity = (0.75 + 0.25 * Math.sin(a * 2 - 0.5)).toFixed(3);
      pats.forEach(function (p) { p.el.setAttribute('patternTransform', 'translate(' + (u * p.k * p.w).toFixed(2) + ' 0)'); });
      el.light.style.transform = 'translate(' + (960 + 560 * Math.sin(a)).toFixed(1) + 'px,' + (500 + 110 * Math.cos(a)).toFixed(1) + 'px)';
      el.dots.style.transform = 'translateX(' + (u * 14).toFixed(2) + 'px)';
      el.blot.style.transform = 'translate(' + (24 * Math.sin(a)).toFixed(1) + 'px,' + (16 * Math.cos(a)).toFixed(1) + 'px)';
      el.grain.style.backgroundPosition = GRAIN[Math.floor(t * 12) % 3];
    }

    // Cover: scale the 1920x1080 stage to fill the container, cropping the overflow.
    function fit() {
      var s = Math.max(root.clientWidth / 1920, root.clientHeight / 1080);
      stage.style.transform = 'scale(' + s + ')';
    }
    fit();
    if (window.ResizeObserver) new ResizeObserver(fit).observe(root); else window.addEventListener('resize', fit);

    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    render(0);
    if (still) return;
    var visible = true, raf = 0;
    function tick(now) { render((now / 1000) % LOOP); raf = visible ? requestAnimationFrame(tick) : 0; }
    if (window.IntersectionObserver) new IntersectionObserver(function (e) {
      visible = e[0].isIntersecting;
      if (visible && !raf) raf = requestAnimationFrame(tick);
    }).observe(root);
    raf = requestAnimationFrame(tick);
  }

  function start() { document.querySelectorAll('.lcbg:not([data-lcbg])').forEach(function (r) { r.setAttribute('data-lcbg', '1'); mount(r); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start); else start();
})();
