/* Atlas FC · Internacional — Leagues Cup y giras.
   ═══════════════════════════════════════════════════════════════
   La página tiene DOS MODOS derivados de estos datos:
     "campana" · hay torneo activo o próximo → hero de la gira
     "archivo" · resto del año → hero histórico
   Se controla con window.INTERNACIONAL.modo. Ver README.
   ═══════════════════════════════════════════════════════════════
   Cada partido:
   date     · ISO local del kickoff (para countdown y orden)
   estado   · "jugado" | "proximo"
   comp     · "leagues" | "campeones" | "supercopa" | "amistoso"
   home/away· { name, short, goals } — goals null si no se ha jugado
   atlas    · "home" | "away"
   venue/city/region/country · sede
   lat/lng  · coordenada de ciudad para el mapa
   scorers  · goleadores del Atlas
   pens     · marcador de penales cuando aplica
   note     · línea de contexto
   links    · { cronica, galeria, boletos }
*/
window.INTERNACIONAL = {
  modo: "campana",
  campana: { nombre: "Leagues Cup 2026", resumen: "1G 2P" },
  /* Leagues Cup 2026 validada contra el CSV oficial (atlas-leagues-cup-2026.csv).
     La fuente no trae hora de kickoff ni goleadores: se omiten.
     Los partidos de Leagues Cup 2023 se retiraron por no estar verificados. */

  partidos: [
    /* ── Leagues Cup 2026 · Phase One ───────────────────────────── */
    {
      id: "2026-columbus", date: "2026-08-04T12:00:00", estado: "jugado", comp: "leagues",
      home: { name: "Columbus Crew", short: "Columbus", goals: 3 },
      away: { name: "Atlas FC", short: "Atlas", goals: 1 },
      atlas: "away",
      venue: "ScottsMiracle-Gro Field", city: "Columbus", region: "Ohio", country: "Estados Unidos",
      lat: 39.9612, lng: -82.9988,
      note: "Phase One · Jornada 1",
      links: { oficial: "https://www.leaguescup.com/competitions/leagues-cup/2026/matches/clbvsats-08-04-2026/" }
    },
    {
      id: "2026-charlotte", date: "2026-08-07T12:00:00", estado: "jugado", comp: "leagues",
      home: { name: "Charlotte FC", short: "Charlotte", goals: 2 },
      away: { name: "Atlas FC", short: "Atlas", goals: 0 },
      atlas: "away",
      venue: "Bank of America Stadium", city: "Charlotte", region: "Carolina del Norte", country: "Estados Unidos",
      lat: 35.2271, lng: -80.8431,
      note: "Phase One · Jornada 2",
      links: { oficial: "https://www.leaguescup.com/competitions/leagues-cup/2026/matches/cltvsats-08-07-2026/" }
    },
    {
      id: "2026-cincinnati", date: "2026-08-11T12:00:00", estado: "jugado", comp: "leagues",
      home: { name: "FC Cincinnati", short: "Cincinnati", goals: 1 },
      away: { name: "Atlas FC", short: "Atlas", goals: 2 },
      atlas: "away",
      venue: "TQL Stadium", city: "Cincinnati", region: "Ohio", country: "Estados Unidos",
      lat: 39.1031, lng: -84.512,
      note: "Phase One · Jornada 3",
      links: { oficial: "https://www.leaguescup.com/competitions/leagues-cup/2026/matches/cinvsats-08-11-2026/" }
    },

    /* ── 2022 ─────────────────────────────────────────────────── */
    {
      id: "2022-rsl", date: "2022-09-22T19:00:00", estado: "jugado", comp: "amistoso",
      home: { name: "Real Salt Lake", short: "Real Salt Lake", goals: 1 },
      away: { name: "Atlas FC", short: "Atlas", goals: 2 },
      atlas: "away",
      venue: "Salt Lake City", city: "Salt Lake City", region: "Utah", country: "Estados Unidos",
      lat: 40.7608, lng: -111.891
    },
    {
      id: "2022-campeones", date: "2022-09-14T19:00:00", estado: "jugado", comp: "campeones",
      home: { name: "New York City FC", short: "NYCFC", goals: 2 },
      away: { name: "Atlas FC", short: "Atlas", goals: 0 },
      atlas: "away",
      venue: "Nueva York", city: "Nueva York", region: "Nueva York", country: "Estados Unidos",
      lat: 40.7128, lng: -74.006,
      note: "Campeones Cup."
    },
    {
      id: "2022-supercopa", date: "2022-06-26T19:00:00", estado: "jugado", comp: "supercopa",
      home: { name: "Cruz Azul", short: "Cruz Azul", goals: 2 },
      away: { name: "Atlas FC", short: "Atlas", goals: 2 },
      atlas: "away", pens: { home: 4, away: 3 },
      venue: "Dignity Health Sports Park", city: "Carson", region: "California", country: "Estados Unidos",
      lat: 33.8314, lng: -118.282,
      note: "Supercopa Liga MX."
    },
    {
      id: "2022-austin", date: "2022-07-13T19:00:00", estado: "jugado", comp: "amistoso",
      home: { name: "Austin FC", short: "Austin", goals: 1 },
      away: { name: "Atlas FC", short: "Atlas", goals: 1 },
      atlas: "away",
      venue: "Austin", city: "Austin", region: "Texas", country: "Estados Unidos",
      lat: 30.2672, lng: -97.7431,
      note: "Amistoso."
    }
  ],

  competencias: [
    { id: "all",       label: "Todos" },
    { id: "leagues",   label: "Leagues Cup" },
    { id: "campeones", label: "Campeones Cup" },
    { id: "supercopa", label: "Supercopa" },
    { id: "amistoso",  label: "Amistosos" }
  ],

  /* 06 · Más que partidos — material de la gira 2023 */
  historias: [
    {
      id: "cesar", title: "C&eacute;sar, Guest of Honor en Nueva York",
      copy: "Un aficionado rojinegro radicado en Nueva York fue invitado por el club a vivir el partido desde dentro: vestidor, banca y saludo con el plantel antes del silbatazo inicial.",
      href: "Articulo.html"
    },
    {
      id: "donovan", title: "Donovan Carrillo y el hielo de Toronto",
      copy: "El patinador jalisciense acompa&ntilde;&oacute; a la delegaci&oacute;n en Canad&aacute; y cambi&oacute; la pista por el c&eacute;sped para conocer al equipo de su ciudad en pleno torneo internacional.",
      href: "Articulo.html"
    },
    {
      id: "special", title: "Special Olympics Toronto",
      copy: "Antes del partido, el plantel convivi&oacute; y entren&oacute; con atletas de Special Olympics Toronto. Una tarde que qued&oacute; fuera de la estad&iacute;stica y dentro de la memoria de la gira.",
      href: "Articulo.html"
    }
  ]
};
