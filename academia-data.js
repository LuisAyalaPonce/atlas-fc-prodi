/* Atlas FC · Academia AGA — datos de la página.
   Fuente única: specs, ficha técnica, captions y copys.
   Editar aquí; la página se arma sola. */
window.ACADEMIA = {
  /* 03 · Specs strip. n = valor numérico para el count-up (null = sin animación) */
  /* PLACEHOLDER · cifras por validar con el club */
  specs: [
    { n: 12, suffix: "",  label: "Jugadores en el extranjero", note: "Formados en la Academia" },
    { n: 28, suffix: "",  label: "Jugadores en Primera Divisi&oacute;n" },
    { n: 35, suffix: "+", label: "Debutantes con el primer equipo" },
    { n: 6,  suffix: "",  label: "Convocados a selecciones nacionales", note: "Categor&iacute;as menores y mayor" }
  ],


  /* 04 · Diagrama de convergencia */
  nodos: ["Primer equipo", "Femenil", "Fuerzas b&aacute;sicas", "Administraci&oacute;n"],

  /* 05 · Galería editorial. ratio = proporción del slot */
  galeria: [
    { id: "pano",     bloque: "a", ratio: "21 / 9",  caption: "Academia AGA · Vista panor&aacute;mica de canchas" , src: "assets/aca-pano.avif" },
    { id: "casaclub", bloque: "b", ratio: "4 / 3",   caption: "Academia AGA · Casa Club &middot; &aacute;rea de residentes", src: "assets/aca-casaclub.avif" },
    { id: "cancha01", bloque: "b", ratio: "4 / 3",   caption: "Academia AGA · Cancha 01 &middot; pasto natural", src: "assets/aca-cancha01.avif" },
    { id: "cancha02", bloque: "b", ratio: "4 / 3",   caption: "Academia AGA · Patio central", src: "assets/aca-ciencias-3.avif" },
    { id: "ciencias", bloque: "c", ratio: "3 / 4",   caption: "Academia AGA · Ciencias aplicadas al deporte" },
    { id: "fachada",  bloque: "d", ratio: "21 / 9",  caption: "Academia AGA · Fachada principal al atardecer", src: "assets/aca-fachada.avif" }
  ],

  /* 06 · Ficha técnica */
  ficha: [
    { k: "Proyecto arquitect&oacute;nico", v: "Sordo Madaleno Arquitectos" },
    { k: "Ubicaci&oacute;n",               v: "Zapopan, Jalisco" },
    { k: "Superficie",                     v: "7 hect&aacute;reas" },
    { k: "Programa",                       v: "Canchas, ciencias aplicadas al deporte, oficinas deportivas y administrativas, Casa Club" }
  ],
  fichaNota: "El despacho detr&aacute;s de obras emblem&aacute;ticas de la arquitectura mexicana contempor&aacute;nea.",

  /* 07 · Formación */
  colegio: { nombre: "Programa educativo", pendiente: false }
};
