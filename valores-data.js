/* Atlas FC · Valores — 4 valores oficiales.
   Fuente única de la pantalla.
   num   · numeral (mono, rojo)
   tag   · palabra clave del valor (tag rojo)
   img   · foto (AVIF comprimido, assets/valores/) · pos = object-position
   word  · palabra del valor; <em> pinta la parte en rojo al expandir
   plain · palabra sin marcado (colapsado y aria)
   copy  · copy oficial, máx ~50 palabras
   draft · true = texto pendiente de validación con el club
*/
window.VALORES = [
  {
    id: "trabajo-en-equipo", img: "assets/valores/valores-trabajo-en-equipo-2.avif", pos: "50% 50%", num: "01", tag: "En conjunto",
    word: "Trabajo en <em>equipo</em>", plain: "Trabajo en equipo",
    copy: "Esforzarse en conjunto para lograr una meta. Exige objetivos claros, complementar enseñanzas, estilos y experiencias para maximizar el resultado, y respetar y escuchar cada opinión."
  },
  {
    id: "honestidad", img: "assets/valores/valores-lealtad.avif", pos: "55% 45%", num: "02", tag: "Integridad",
    word: "<em>Honestidad</em>", plain: "Honestidad",
    copy: "Ser honesto es ser íntegro: congruencia entre lo que uno siente, piensa, dice y hace. La honestidad construye la confianza y el respeto indispensables para trabajar en equipo."
  },
  {
    id: "lealtad", img: "assets/valores/valores-lealtad-2.avif", pos: "55% 50%", num: "03", tag: "Identidad",
    word: "<em>Lealtad</em>", plain: "Lealtad",
    copy: "Fidelidad, identidad y gratitud en nuestro día a día: a nuestros valores, a nuestra institución, a nuestro equipo y a uno mismo."
  },
  {
    id: "compromiso", img: "assets/valores/valores-compromiso.avif", pos: "50% 55%", num: "04", tag: "Entrega",
    word: "<em>Compromiso</em>", plain: "Compromiso", draft: true,
    copy: "Hacer nuestra la meta del club: entregar el máximo en cada tarea, sostener la palabra dada y responder por el escudo dentro y fuera de la cancha."
  }
];
