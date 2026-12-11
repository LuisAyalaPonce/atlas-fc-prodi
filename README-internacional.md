# Internacional · notas de entrega

## Los dos modos
La página se deriva enteramente de `internacional-data.js`. El interruptor es
una sola línea:

```js
window.INTERNACIONAL = { modo: "campana", ... }   // hero de la gira
window.INTERNACIONAL = { modo: "archivo", ... }   // hero histórico
```

- **MODO CAMPAÑA** (`"campana"`): si existe algún partido con
  `estado: "proximo"`, el hero muestra la card de countdown con rival, sede y
  **doble hora** (local de la sede + Centro de México), más el botón BOLETOS si
  ese partido trae `links.boletos`.
- **MODO ARCHIVO** (`"archivo"`): el hero muestra el último resultado jugado y
  el chip resumen de la gira (`campana.resumen`).

**El prototipo se entrega en modo campaña**, pero como los tres partidos de
2026 ya están `jugado` (la gira concluyó el 11 de agosto), el hero cae en el
estado "último resultado + Gira 2026 · 1G 2P" — que es el comportamiento
correcto para hoy. Para ver la variante countdown: cambiar cualquier partido a
`estado: "proximo"` con una fecha futura.

## Datos
Los 10 partidos reales están cargados: Leagues Cup 2026 (Columbus, Charlotte,
Cincinnati con los goles de Monzón 79' y Serrato 85'), Leagues Cup 2023 (NYCFC,
Toronto, New England con la eliminación en penales en 16avos) y 2022
(Real Salt Lake, Campeones Cup, Supercopa en Carson, amistoso en Austin).

Los penales se guardan en `pens` y se muestran como `(8) 2-2 (7)` en el
archivo y como línea `8-7 pen` en las cards de la gira.

## Mapa
Geometría real (Natural Earth vía `world-atlas@2.0.2`) con `d3.geoMercator`.
El encuadre **se calcula de las coordenadas de las sedes** (un `MultiPoint` con
las 9 ciudades), no de los polígonos de país: así los pines llenan el lienzo y
el marco se reajusta solo cuando se agrega una sede nueva. El margen lo da el
inset del `fitExtent`. Los países se dibujan completos como gris de contexto.

Nota: el encuadre debe salir de un `MultiPoint`, no de un `Polygon` armado a
mano — d3-geo lee un anillo construido así como el complemento esférico de la
caja y termina encuadrando el planeta entero. Nada dibujado a mano,
sin Google Maps ni Mapbox.

Nota para quien lo migre: **no usar `geoAlbersUsa`** aquí. Es una proyección
compuesta definida solo para territorio estadounidense y deforma la geometría
de Canadá y México (Toronto además queda fuera de su dominio).
El pin de la ciudad de la gira actual pulsa; hover abre la mini-card con los
partidos jugados ahí y sus marcadores.

Las 9 ciudades se plotean, Toronto incluida (sobre Ontario). En la lista lateral
aparece marcada "· CA" para distinguir que no es territorio estadounidense.
Si en el futuro se agregan sedes fuera de Norteamérica, el encuadre se amplía
automáticamente (sale de las coordenadas del dataset).

## Cómo mapear a CMS de Webflow
1. Collection **"Partidos internacionales"**, un campo por llave del objeto:
   `date` (date), `estado` (option), `comp` (option), `home-name`,
   `home-short`, `home-goals` (number), los tres equivalentes de `away`,
   `atlas` (option home/away), `venue`, `city`, `region`, `country`,
   `lat` / `lng` (number), `scorers` (plain text separado por ` · `),
   `pens-home` / `pens-away`, `note`, y tres link fields para crónica,
   galería y boletos.
2. Collection **"Historias de gira"** para la sección 06: `title`, `copy`,
   `href`, imagen.
3. El hero, la gira, el mapa y el archivo se alimentan del mismo array — en
   Webflow se exporta la colección a JSON en un Embed, o se publica una
   Collection List oculta con `data-` attributes que el script lea del DOM.
4. Los dos `<script>` pinneados de d3 y topojson-client más
   `internacional.js` van en un solo Embed.

## Comportamiento
- Doble zona horaria siempre en partidos próximos, etiquetada y en mono tabular.
- Archivo filtrable por competencia, orden cronológico descendente.
- `¿Qué es la Leagues Cup?` es colapsable (cerrado por default).
- Cada partido es un `<article>` con schema.org `SportsEvent`.
- Móvil: hero compacto, cards apiladas, mapa 4:3 y lista de ciudades
  colapsable; los botones llevan la flecha visible (no hay hover).
- `prefers-reduced-motion`: sin countdown animado ni pulso del pin.

## Pendientes
- Fotografía: hero (`intl-hero`) y las 3 historias (`intl-cesar`,
  `intl-donovan`, `intl-special`) son placeholders.
- Los links de crónica y galería apuntan a `Articulo.html` / `Blog.html`
  genéricos; falta el slug real de cada post.
- Logo de la Leagues Cup pendiente de entrega.
- `CUJ` (sub-opción hermana del mega-menú) todavía apunta a `#`.
