# Historia · notas de entrega

## Dónde va el material del club
Cada capítulo monta un **placeholder de imagen** con id `hist-<id>` (ej. `hist-1951`).
Se arrastra la foto o el poster encima en el preview y queda guardado.

- Capítulos con `media: "video"` en `historia-data.js` (portada, 1960, 2021-2022, 2026):
  sustituir el placeholder por `<video muted loop playsinline poster="…">` dentro de
  `.hist-ch__media`. El CSS ya lo cubre (`object-fit: cover`).
- Tratamiento de archivo: se controla con `grade` en los datos
  (`sepia`, `bw`, `grain`, `vintage`, `none`) — filtros CSS, no material retocado.
- Sonido ambiental: poner el archivo en `assets/` y apuntarlo en el `src` de
  `#histAudio` en `Historia.html`. Volumen 25%, se activa solo tras el gate.

## Copy
`historia-data.js` es la única fuente: `copy` (máx. 45 palabras, en pantalla) y
`full` (relato completo del popup, presente en el DOM para SEO).
El capítulo 2026 está marcado `draft: true` — pendiente del comunicado oficial.

## Cómo se porta a Webflow
- Una pantalla por capítulo: `100dvh` + `scroll-snap-type: y mandatory` en el
  contenedor y `scroll-snap-align: start` en cada sección. Nativo en Webflow.
- Entrada del texto: clase `.is-active` que añade un IntersectionObserver
  (custom code) y transiciones CSS con delays. Sin librerías.
- Ken Burns: `@keyframes hist-kenburns` sobre la capa de media.
- Rail, índice, lectura y compartir: overlays con clase `.is-open`.
- `prefers-reduced-motion` desactiva Ken Burns y entradas.

## Pendientes
- Enlaces reales de Palmarés y Valores (hoy `#` en el cierre y en el menú).
- Deep links: la página ya lee `#1951` y salta al capítulo.
