# Academia AGA · notas de entrega

## Video del hero
El hero usa un **embed de YouTube placeholder** (mute + loop + sin controles),
sobredimensionado por CSS para hacer cover sin barras negras.

Para pasarlo al video propio self-hosted, sustituir el `<iframe>` dentro de
`.aca-hero__media` por:

```html
<video autoplay muted loop playsinline poster="assets/aca-hero-poster.jpg">
  <source src="assets/academia-aga.mp4" type="video/mp4">
</video>
```

El CSS ya trae la regla `.aca-hero__media video { object-fit: cover }` — no hay
que tocar nada más. El ID del video placeholder está en el `src` del iframe.

## Fotografía
Cada figura monta un placeholder con id estable y su proporción fijada por
`aspect-ratio` (no recorta al arrastrar la foto):

| id | proporción | uso |
|---|---|---|
| `aca-pano` | 21:9 | panorámica de canchas, full-bleed |
| `aca-casaclub` | 4:3 | Casa Club, columna ancha |
| `aca-cancha01` | 3:4 | cancha 01, columna angosta desfasada |
| `aca-ciencias` | 3:4 | ciencias del deporte / gimnasio |
| `aca-fachada` | 21:9 | fachada al atardecer, full-bleed |
| `aca-colegio` | 4:3 | aulas del programa educativo |

Fotografía **natural**, sin duotono: luz de día, arquitectura, canchas. Los
captions se editan en `academia-data.js` (campo `caption`) y salen como
`<figcaption>` en mono, estilo archivo fotográfico.

## Sección Formación
Se quitó el nombre del colegio. El H2 es "Programa educativo" (`academia-data.js`, `colegio.nombre`) y no lleva etiqueta de validación.

## Modo claro
Esta página es, junto al menú, la **única excepción clara** del sitio: fondo
blanco y Gris AKD (`--atlas-gray-akd`) en bloques alternos, texto negro, rojo
solo en eyebrows, numerales de sección y micro-acentos (≤5% del layout).
Títulos contenidos (máx 48px) — nada de display gigante.

## Comportamiento
- Scroll normal (sin snap). Fades sutiles al entrar vía IntersectionObserver
  (`.aca-in` → `.is-in`).
- Specs: count-up sobrio de 1.1s al entrar la franja.
- Diagrama de convergencia: SVG generado en JS, trazado animado con
  `stroke-dashoffset`. Los 4 nodos se editan en `academia-data.js`.
- `prefers-reduced-motion`: sin count-up, sin trazado, sin fades.
- SEO: `h1` "Academia AGA", un `h2` por sección, captions como `figcaption`.

## Pendientes
- `Basicas.html` (página hermana "Fuerzas básicas y directorio") aún no existe;
  los enlaces del cierre y del mega-menú ya apuntan ahí.
- El nav global del sitio todavía no está integrado en esta página.
