# Fuerzas Básicas y Academias · notas de entrega

## ⚠ El dataset real todavía no está en el proyecto
El brief menciona un **directorio-academias.json con 88 sedes** que no llegó
adjunto. `academias-data.js` trae un **dataset semilla de 26 plazas** con la
nomenclatura del club, solo para poder probar mapa, cascada de filtros,
búsqueda libre y geolocalización. Cada registro semilla lleva `seed: true` y
se marca en la UI con la etiqueta "Semilla".

**No se inventaron teléfonos, correos, direcciones ni responsables**: esos
campos van vacíos y la tarjeta los oculta (nunca muestra campos en blanco).

Para cargar el directorio real, sustituir el array `sedes` respetando estas
llaves:

```js
{ name, city, state, country, lat, lng, address, contact,
  phones: [], emails: [], social: { fb, ig, x }, flags: [] }
```

Los contadores del strip (88 · 4 · 25+ · 1) y las tarjetas internacionales
(EUA 4 · Canadá 1 · Colombia 1) salen del campo `stats` / `intl` y son
independientes del dataset: ya muestran las cifras oficiales del brief.

## Geocodificación · pendiente de validación
Las `lat/lng` son **a nivel ciudad**, suficientes para ordenar por cercanía
(el brief lo acepta explícitamente). Al llegar el JSON real hay que agregar la
coordenada de ciudad de cada sede; si alguna queda sin coordenada, no aparece
en el mapa pero sí en la lista.

## Flags de datos a corregir antes de migrar
- **Tonalá · Facebook erróneo**: el registro lleva
  `flags: ["alerta: enlace de Facebook erróneo…"]` y el renderer **omite ese
  link**. Mismo mecanismo para cualquier otro dato marcado.
- **Correos @orlegi.mx**: quedan sujetos al cambio de propietario. El bloque de
  franquicias no publica correo; muestra "pendiente de validación" y manda al
  formulario de contacto. Al confirmarse, editar `franquicias` en el data file.
- **Mención al operador anterior en la metodología**: neutralizada a tono factual
  ("relanzado en 2019 con una estructura nueva"), sin nombre de operador.

## Mapa
Geometría **real**, no dibujada: Natural Earth vía `world-atlas@2.0.2`
renderizado con d3-geo (`geoMercator` encuadrado a México; EUA, Canadá y
Colombia quedan en gris de contexto). Las sedes se plotean por lat/lng y se
agrupan por ciudad — el radio del punto crece con el número de academias.
Hover = tooltip "ciudad · n academias", click = filtra la lista.
Si el CDN no responde, el mapa se degrada a un mensaje y los filtros siguen
funcionando.

## Geolocalización
`navigator.geolocation` + haversine contra las coordenadas del dataset. Con
permiso: reordena por distancia y muestra el chip "A ~12 km de ti". Sin
permiso: mensaje suave y, **solo en el prototipo**, simula Guadalajara para que
se pueda ver el ordenamiento. En producción, borrar esa simulación del
callback de error de `basicas.js`.

## Cómo portar el finder a Webflow
1. Las 88 sedes van a una **CMS Collection** ("Academias") con un campo por
   llave del objeto, incluidos `lat` y `lng` como number fields.
2. La lista se publica como Collection List oculta con `data-` attributes por
   card; el embed JS lee el DOM y construye el índice — o bien se exporta la
   colección a un JSON y se mantiene `academias-data.js` tal cual.
3. El mapa y el finder van en un solo **Embed** con los dos `<script>` pinneados
   de d3 y topojson-client más `basicas.js`. No requiere Google Maps SDK ni
   Mapbox: "Cómo llegar" es un link `google.com/maps/search/?api=1&query=…`.
4. Los filtros son `<select>` nativos: funcionan sin cambios dentro de Webflow.

## Comportamiento
- Cascada país → estado → ciudad; la búsqueda libre cruza nombre, ciudad,
  estado y país.
- Contador de resultados y estado vacío con CTA a franquicias.
- Cada academia es un `<article>` con schema.org `SportsActivityLocation`.
- Móvil: buscador primero y "usar mi ubicación" como botón primario (es EL caso
  de uso), mapa debajo, lista sin scroll propio.
- `prefers-reduced-motion`: sin count-ups ni trazado del pipeline.
