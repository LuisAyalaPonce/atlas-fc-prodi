/* Solo para Claude Design. Las imágenes y los videos de las páginas usan rutas
   "../project/…" para que el lienzo los cargue desde su archivo en vez de
   incrustarlos (incrustados, el editor se congela). Aquí la ruta base apunta a
   los archivos del proyecto. Fuera del lienzo no hace nada. */
(function () {
  var done = false, base = null, original = '', propia = '';
  function setBase() {
    if (done) return true;
    var s = document.querySelector('script[src*="/artifact-type/"]');
    if (!s) return false;
    var b = document.querySelector('base');
    var deLaPagina = document.baseURI;
    if (!b) { b = document.createElement('base'); document.head.insertBefore(b, document.head.firstChild); }
    base = b; original = b.getAttribute('href') || ''; propia = s.src.replace(/artifact-type\/.*$/, 'project/');
    b.setAttribute('href', propia);
    /* La página toma su nombre de document.baseURI; sin el suyo, el editor no
       deja editar sus textos. Le seguimos mostrando la dirección original. */
    Object.defineProperty(document, 'baseURI', { configurable: true, get: function () { return deLaPagina; } });
    return (done = true);
  }
  setBase();

  /* El lienzo reconoce los enlaces entre páginas con su propia ruta base:
     se la devolvemos mientras dura el clic. */
  var volver;
  function prestar(e) {
    var t = e.target;
    if (!done || !original || !t || !t.closest || !t.closest('a[href]')) return;
    if (e.type === 'keydown' && e.key !== 'Enter') return;
    clearTimeout(volver);
    base.setAttribute('href', original);
    volver = setTimeout(function () { base.setAttribute('href', propia); }, e.type === 'click' ? 50 : 1500);
  }
  ['pointerdown', 'mousedown', 'keydown', 'click'].forEach(function (n) { window.addEventListener(n, prestar, true); });

  document.addEventListener('dc-page-ready', function () {
    if (!setBase()) return;
    document.querySelectorAll('img[src],video[src],video[poster],source[src]').forEach(function (v) {
      if (v.tagName === 'IMG' && v.complete && v.naturalWidth) return;
      ['src', 'poster'].forEach(function (a) {
        var u = v.getAttribute(a);
        if (u && !/^(data:|blob:|https?:)/.test(u)) v.setAttribute(a, u);
      });
      if (v.load && v.getAttribute('src')) { v.load(); if (v.autoplay) { var p = v.play(); if (p && p.catch) p.catch(function () {}); } }
    });
  }, { once: true });
})();
