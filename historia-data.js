/* Atlas FC · Historia — datos de los 14 capítulos.
   Editar aquí: cada objeto es una pantalla completa.
   id      · ancla del deep link (/Historia.html#1951)
   year    · texto del año o rango (mono tabular)
   era     · título; envolver la palabra clave en <em> para pintarla de rojo
   copy    · máximo 45 palabras (texto en pantalla)
   full    · relato completo (vive en el DOM, se muestra en "Conocer más")
   star    · capítulo clave (estrella roja + dot con ★ en el rail)
   media   · "video" | "photo"
   grade   · tratamiento del material: sepia | bw | grain | vintage | none
*/
window.HISTORIA = [
  {
    id: "portada", kind: "cover", year: "1916 — 2026", era: "110 años de <em>furia</em>",
    copy: "Más de un siglo de pasión rojinegra.",
    media: "photo", grade: "none", star: false, src: "assets/cta-aldo-rocha-rojo.avif", pos: "center 40%",
    full: "Un recorrido por los 110 años del Atlas: de la fundación inglesa en Guadalajara al bicampeonato y la nueva era del club."
  },
  {
    id: "1916", year: "1916", era: "El sostén del <em>mundo</em>", star: true,
    media: "photo", grade: "sepia", src: "assets/historia/hist-1916.avif", pos: "center 20%",
    copy: "Jóvenes tapatíos educados en Inglaterra fundan un club con la disciplina europea y el corazón de Guadalajara. Juan José “Lico” Cortina lo bautiza: “Nuestro entusiasmo era tal que ya nos creíamos el sostén del mundo.”",
    full: "<p>Jóvenes tapatíos educados en Inglaterra fundan un club con la disciplina europea y el corazón de Guadalajara.</p><p>Juan José “Lico” Cortina lo bautiza: “Nuestro entusiasmo era tal que ya nos creíamos el sostén del mundo.”</p>"
  },
  {
    id: "1917", year: "1917", era: "Nace el <em>clásico</em>", star: false,
    media: "photo", grade: "sepia", src: "assets/historia/hist-1917.avif", pos: "center 40%",
    copy: "El clásico tapatío más antiguo del país arranca con un marcador irrepetible: Atlas 18, Guadalajara 0.",
    full: "<p>El clásico tapatío más antiguo del país arranca con un marcador irrepetible: Atlas 18, Guadalajara 0.</p>"
  },
  {
    id: "1918", year: "1918-1943", era: "El <em>paradero</em>", star: false,
    media: "photo", grade: "bw", src: "assets/historia/hist-1918.avif", pos: "center 30%",
    copy: "Seis décadas de hogar, los primeros títulos amateur y el salto al profesionalismo en 1943.",
    full: "<p>Seis décadas de hogar, los primeros títulos amateur y el salto al profesionalismo en 1943.</p>"
  },
  {
    id: "1946", year: "1946-1950", era: "<span class=\"hist-nowrap\">Primeras copas y un</span><br> <em>sable argentino</em>", star: false,
    media: "photo", grade: "bw", src: "assets/historia/hist-1946.avif", pos: "center 30%",
    copy: "Copa México del 46, y una victoria 3-2 sobre River Plate tan contundente que Perón regaló a los Zorros una réplica del sable de San Martín.",
    full: "<p>Copa México del 46, y una victoria 3-2 sobre River Plate tan contundente que Perón regaló a los Zorros una réplica del sable de San Martín.</p>"
  },
  {
    id: "1951", year: "1951", era: "La tarde de <em>gloria</em>", star: true,
    media: "photo", grade: "grain", src: "assets/historia/hist-1951.avif", pos: "center 30%",
    copy: "22 de abril de 1951. Penal de Edwin Cubero ante Chivas y Atlas se convierte en el primer campeón de Liga jalisciense.",
    full: "<p>22 de abril de 1951. Penal de Edwin Cubero ante Chivas y Atlas se convierte en el primer campeón de Liga jalisciense.</p>"
  },
  {
    id: "1958", year: "1958", era: "<span class=\"hist-nowrap\">La primera <em>academia</em></span><br> de México", star: false,
    media: "photo", grade: "bw", src: "assets/historia/hist-1958.avif", pos: "center 30%",
    copy: "Antes que nadie, Atlas funda la primera escuela organizada de fútbol del país. Nace “La Academia”.",
    full: "<p>Antes que nadie, Atlas funda la primera escuela organizada de fútbol del país. Nace “La Academia”.</p>"
  },
  {
    id: "1960", year: "1960", era: "El <em>monumental</em>", star: true,
    media: "photo", grade: "bw", src: "assets/historia/hist-1960.avif", pos: "center 30%",
    copy: "Se inaugura el Estadio Jalisco; los Rojinegros juegan el primer partido de su historia ante San Lorenzo.",
    full: "<p>Se inaugura el Estadio Jalisco; los Rojinegros juegan el primer partido de su historia ante San Lorenzo.</p>"
  },
  {
    id: "1962", year: "1962-1979", era: "Zorros y <em>niños catedráticos</em>", star: false,
    media: "photo", grade: "vintage", src: "assets/historia/hist-1962.avif", pos: "center 30%",
    copy: "Dos Copas más, el fútbol técnico que bautiza a los “Zorros” y la era vistosa de “Los amigos del balón”.",
    full: "<p>Dos Copas más, el fútbol técnico que bautiza a los “Zorros” y la era vistosa de “Los amigos del balón”.</p>"
  },
  {
    id: "1985", year: "1985-1999", era: "La mejor <em>cantera</em> de México", star: false,
    media: "photo", grade: "none", src: "assets/historia/hist-1985.avif", pos: "center 35%",
    copy: "Nace el CECAF, llega Marcelo Bielsa a las básicas y la generación del 99 (Márquez, Osorno, Pardo) roza el título en una final infartante.",
    full: "<p>Nace el CECAF, llega Marcelo Bielsa a las básicas y la generación del 99 (Márquez, Osorno, Pardo) roza el título en una final infartante.</p>"
  },
  {
    id: "2000", year: "2000-2015", era: "La aventura <em>sudamericana</em>", star: false,
    media: "photo", grade: "none", src: "assets/historia/hist-2000.avif", pos: "center 30%",
    copy: "Tres Copas Libertadores plantando cara a River, Boca y Colo-Colo. Debuta un canterano llamado Andrés Guardado.",
    full: "<p>Tres Copas Libertadores plantando cara a River, Boca y Colo-Colo. Debuta un canterano llamado Andrés Guardado.</p>"
  },
  {
    id: "2021", year: "2021-2022", era: "La era <em>dorada</em>", star: true,
    media: "photo", grade: "none", src: "assets/historia/hist-2021.avif", pos: "center 30%",
    copy: "70 años después, Aldo Rocha levanta el título en el Jalisco. 169 días más tarde, el bicampeonato. Las vitrinas pasan de 9 a 12 títulos.",
    full: "<p>70 años después, Aldo Rocha levanta el título en el Jalisco. 169 días más tarde, el bicampeonato.</p><p>Las vitrinas rojinegras pasan de 9 a 12 títulos. La hazaña es del club y de su gente: los jugadores, la afición y la ciudad.</p>"
  },
  {
    id: "2026", year: "2026", era: "Una <em>nueva era</em>", star: true,
    media: "photo", grade: "none", src: "assets/historia/hist-2026.avif", pos: "center 50%",
    copy: "Grupo PRODI toma el timón del club para escribir el siguiente capítulo rojinegro.",
    full: "<p>Grupo PRODI toma el timón del club para escribir el siguiente capítulo rojinegro.</p>"
  },
  {
    id: "cierre", kind: "outro", year: "110", era: "La historia <em>continúa</em>", star: false,
    media: "photo", grade: "none", src: "assets/historia/hist-cierre.avif", pos: "center 30%",
    copy: "110 años y vamos por más.",
    full: "",
    ctas: [
      { label: "Palmarés", href: "Palmares.html", meta: "Los 12 títulos, uno por uno" },
      { label: "Valores", href: "Valores.html", meta: "Lo que sostiene al Rojinegro" },
      { label: "Jersey 110 aniversario", href: "Home.html#tienda", meta: "Tienda oficial" }
    ]
  }
];
