/* Atlas FC · Visorias — convocatorias y contenido de la landing.
   ═══════════════════════════════════════════════════════════════
   DOS MODOS derivados de estos datos:
     hay convocatorias con estado "activa" → módulo de cards
     no hay ninguna activa          → estado vacío con captura
   Para ver el modo vacío: poner estado "cerrada" en todas.
   ═══════════════════════════════════════════════════════════════ */
window.VISORIAS = {
  convocatorias: [
    {
      id: "santa-anita-ago-2026",
      estado: "activa",
      gratuita: true,
      fecha: "24 AGOSTO 2026",
      sedeNombre: "Academia Oficial Atlas Santa Anita",
      sedeDireccion: "Francisco I. Madero 675, 45600 Santa Anita, Jal.",
      academiaId: "santa-anita",
      posiciones: "Todas las posiciones",
      categorias: [
        { nacidos: "2012-2013", horario: "14:00-15:45" },
        { nacidos: "2014-2015", horario: "15:45-17:30" },
        { nacidos: "2016-2017", horario: "17:30-19:00" }
      ],
      requisitos: [
        "Responsiva firmada por los papás + identificación oficial",
        "Vestimenta blanca",
        "Zapatos para fútbol",
        "Espinilleras"
      ]
    }
  ],

  /* 04 · Cómo funciona */
  pasos: [
    { n: "01", t: "Prepara tus documentos", c: "Carta responsiva firmada por tu padre, madre o tutor, e identificaci&oacute;n oficial de quien firma." },
    { n: "02", t: "Pres&eacute;ntate", c: "Llega puntual a la sede con tu uniforme completo y los documentos en mano." },
    { n: "03", t: "Evaluaci&oacute;n", c: "Los visores oficiales del club eval&uacute;an t&eacute;cnica, f&iacute;sico, lectura de juego y actitud." }
  ],

  /* 05 · Requisitos — se derivan de requisitos[] de las convocatorias activas */


  /* 07 · FAQ. pendiente: true = pregunta operativa por definir con el club */
  faq: [
    {
      q: "&iquest;Qu&eacute; son las visorias?",
      a: "Son los procesos oficiales de evaluaci&oacute;n del Atlas FC. Los visores del club observan a jugadores j&oacute;venes en una sesi&oacute;n de trabajo para identificar talento que pueda integrarse a las Fuerzas B&aacute;sicas."
    },
    {
      q: "&iquest;Qui&eacute;n puede participar?",
      a: "Cualquier jugador que cumpla con el rango de nacimiento de la categor&iacute;a convocada y se registre dentro de la fecha l&iacute;mite. Los menores de edad requieren carta responsiva firmada por su padre, madre o tutor."
    },
    {
      q: "&iquest;Tienen costo?",
      a: "No. Todas las visorias oficiales del Atlas FC son gratuitas. El club nunca solicita pagos, dep&oacute;sitos ni intermediarios en ninguna etapa del proceso."
    },
    {
      q: "&iquest;Participar garantiza el ingreso?",
      a: "No. Atlas FC se reserva el derecho de admisi&oacute;n y selecci&oacute;n. La visoria es una evaluaci&oacute;n, no una inscripci&oacute;n."
    },
    {
      q: "&iquest;C&oacute;mo me contactan si soy seleccionado?",
      a: "&Uacute;nicamente por canales institucionales del club y por personal autorizado."
    }
  ]
};
