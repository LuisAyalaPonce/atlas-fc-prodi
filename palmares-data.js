/* Atlas FC · Palmarés — 12 títulos oficiales + pieza única.
   Fuente única de la experiencia. Cada objeto es una pantalla.

   id       · ancla del deep link (/Palmares.html#1951)
   comp     · "liga" | "copa" | "cdc" | "pieza"
   compLabel· chip de competencia
   season   · temporada
   date     · fecha del partido decisivo
   venue    · sede
   score    · marcador
   context  · descripción breve
   variant  · "cumbre" (las 3 Ligas: fondo de estadio + entrada celebratoria)
   bg       · foto de fondo 1920×1080 (ya viene con degradado negro a la izquierda)
   bgSoft   · foto reutilizada de la misma época: blur, viñeta y tono rojo leve
   verify   · dato a validar con el club (fuentes públicas no coinciden o no dan día exacto)

   Fuente de verdad: uploads/Atlas-palmares-para-diseno.xlsx (dic 2026).
   Corrección: los 5 Campeón de Campeones son 1946, 1950, 1951, 1962 y 2022.
*/
window.PALMARES = [
  {
    id: "1946", bg: "uploads/atlas-palmares-copa-memoria-futbolera.avif", thumb: "assets/palmares-thumbs/copa-memoria.avif", bgPos: "center 0%", comp: "copa", compLabel: "Copa México", season: "1945-46",
    date: "14 · Julio · 1946", venue: "Parque Asturias", score: "Atlas 5-4 Atlante · t.e.",
    context: "Primer título del profesionalismo rojinegro y primera Copa para un club de Guadalajara. Norberto Pairoux firmó un triplete; Antonio Flores y Rodrigo Solano remontaron en el tiempo extra."
  },
  {
    id: "cdc-1946", bg: "uploads/atlas-campeon-de-campeones-1946-fullscreen-v2.avif", thumb: "assets/palmares-thumbs/cdc-1946.avif", comp: "cdc", compLabel: "Campeón de Campeones", season: "1946",
    date: "21 · Julio · 1946", venue: "Parque Asturias", score: "Atlas 3-2 Veracruz",
    context: "Siete días después de la Copa llegó el doblete. Veracruz iba ganando 2-0, y Pairoux de penal, Antonio Flores y Luis Carniglia le dieron la vuelta al marcador."
  },
  {
    id: "1950", bg: "uploads/el-informador-atlas-campeon-copa-mexico-hero-1950.avif", thumb: "assets/palmares-thumbs/informador-1950.avif", comp: "copa", compLabel: "Copa México", season: "1949-50",
    date: "6 · Agosto · 1950", venue: "Ciudad de los Deportes", score: "Atlas 3-1 Veracruz",
    context: "La segunda Copa rojinegra, otra vez contra Veracruz. Con ella empezó la etapa más ganadora del club."
  },
  {
    id: "cdc-1950", bg: "uploads/atlas-plantel-historico-hero.avif", thumb: "assets/palmares-thumbs/plantel-historico.avif", comp: "cdc", compLabel: "Campeón de Campeones", season: "1950",
    date: "13 · Agosto · 1950", venue: "Ciudad de los Deportes", score: "Atlas 3-1 Veracruz · t.e.",
    context: "Veracruz quería la revancha y otra vez perdió. Juan José Novo y dos goles de Edwin Cubero en tiempo extra le dieron a Atlas su segundo Campeón de Campeones."
  },
  {
    id: "1951", bg: "uploads/atlas-palmares-bg-1920x1080/atlas-palmares-05_liga-1950-51.avif", thumb: "assets/palmares-thumbs/liga-1950-51.avif", comp: "liga", compLabel: "Liga MX", season: "1950-51", variant: "cumbre",
    date: "22 · Abril · 1951", venue: "Parque Oblatos", score: "Atlas 1-0 Guadalajara",
    context: "El primer título de liga de un equipo de Guadalajara fue del Atlas. Edwin Cubero lo ganó con un penal en el Clásico Tapatío, con Eduardo \"Ché\" Valdatti en el banquillo."
  },
  {
    id: "cdc-1951", bg: "uploads/atlas-campeon-1950-51-hero-e2d51e4c.avif", thumb: "assets/palmares-thumbs/campeon-1950-51.avif", comp: "cdc", compLabel: "Campeón de Campeones", season: "1951",
    date: "3 · Junio · 1951", venue: "Ciudad de los Deportes", score: "Atlas 1-0 Atlante",
    context: "Con la liga ya ganada, Edmundo Manzotti metió el único gol contra Atlante. Así cerró Atlas la mejor temporada de su historia."
  },
  {
    id: "1962", bg: "uploads/atlas-palmares-bg-1920x1080/atlas-palmares-01_copa-1945-46.avif", thumb: "assets/palmares-thumbs/copa-1945-46.avif", bgSoft: true, comp: "copa", compLabel: "Copa México", season: "1961-62",
    date: "1 · Mayo · 1962", venue: "Ciudad Universitaria (Estadio Olímpico Universitario)", score: "Atlas 1-0 Tampico · desempate",
    context: "La final quedó 3-3 y se volvió a jugar dos días después. Pablo Flores metió el único gol del desempate y la Copa regresó a Guadalajara."
  },
  {
    id: "cdc-1962", bg: "uploads/atlas-palmares-bg-1920x1080/atlas-palmares-01_copa-1945-46.avif", thumb: "assets/palmares-thumbs/copa-1945-46.avif", bgSoft: true, comp: "cdc", compLabel: "Campeón de Campeones", season: "1962",
    date: "6 · Mayo · 1962", venue: "Ciudad Universitaria (Estadio Olímpico Universitario)", score: "Atlas 2-0 Guadalajara",
    context: "Atlas le ganó el trofeo a su rival de la ciudad, el Guadalajara de la época del Campeonísimo. Los goles fueron de Newton Gonçalves y Alfredo Torres."
  },
  {
    id: "1968", bg: "uploads/atlas-palmares-bg-1920x1080/atlas-palmares-05_liga-1950-51.avif", thumb: "assets/palmares-thumbs/liga-1950-51.avif", bgSoft: true, comp: "copa", compLabel: "Copa México", season: "1967-68",
    date: "18 · Mayo · 1968", venue: "Estadio Azteca", score: "Atlas 2-1 Veracruz",
    context: "Ubiracy adelantó a Veracruz y Atlas remontó en cinco minutos con goles de José Rodríguez y José Delgado. Después de este título pasaron 53 años sin otro."
  },
  {
    id: "2021", bg: "uploads/atlas-palmares-bg-1920x1080/atlas-palmares-10_apertura-2021.avif", thumb: "assets/palmares-thumbs/apertura-2021.avif", comp: "liga", compLabel: "Liga MX", season: "Apertura 2021", variant: "cumbre",
    date: "12 · Diciembre · 2021", venue: "Estadio Jalisco", score: "Atlas 3-3 León (global) · 4-3 pen.",
    context: "Setenta años después. Camilo Vargas atajó dos penales y Julio Furch metió el último para acabar con la sequía frente a un Jalisco lleno."
  },
  {
    id: "2022", bg: "uploads/atlas-palmares-bg-1920x1080/atlas-palmares-11_clausura-2022.avif", thumb: "assets/palmares-thumbs/clausura-2022.avif", comp: "liga", compLabel: "Liga MX", season: "Clausura 2022", variant: "cumbre",
    date: "29 · Mayo · 2022", venue: "Estadio Hidalgo", score: "Atlas 3-2 Pachuca (global)",
    context: "El bicampeonato. El 2-0 de la ida alcanzó en el Hidalgo, y con el penal de Julio Furch Atlas se convirtió en el tercer bicampeón de los torneos cortos."
  },
  {
    id: "cdc-2022", bg: "uploads/atlas-palmares-bg-1920x1080/atlas-palmares-12_cdc-2021-22.avif", thumb: "assets/palmares-thumbs/cdc-2021-22.avif", comp: "cdc", compLabel: "Campeón de Campeones", season: "2021-22",
    date: "Por bicampeonato · Sin partido", venue: null, score: "Apertura 2021 + Clausura 2022",
    context: "Como ganó los dos torneos del año, el trofeo se le entregó sin jugar la final. Fue el quinto de su historia."
  },
  {
    id: "sable", bg: "uploads/atlas-palmares-bg-1920x1080/atlas-palmares-05_liga-1950-51.avif", thumb: "assets/palmares-thumbs/liga-1950-51.avif", bgSoft: true, comp: "pieza", compLabel: "Pieza única", season: "1950",
    kind: "bonus", optional: true,
    date: null, venue: null, score: "Atlas 3-2 River Plate",
    context: "Réplica del sable de San Martín entregada por Juan Domingo Perón tras vencer a River."
  }
];
