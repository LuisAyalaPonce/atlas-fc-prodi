# Atlas FC · Directorio de Academias

Exportado de `Basicas.html` (sección mapa con panel flotante) · fuentes: `academias-data.js` y `basicas.js`.

> **Dataset semilla.** Las 26 sedes cargadas son plazas de ejemplo (`seed: true`) para probar mapa, filtros y geolocalización. El directorio real (88 sedes) debe sustituir el array `sedes` completo respetando las mismas llaves. Las coordenadas son a nivel ciudad, no la dirección exacta de cada sede.

## 1. Cifras oficiales (bento)

| Cifra | Etiqueta | Descripción |
|---|---|---|
| 88 | Academias | Escuelas oficiales que entrenan con el plan de trabajo del club y son la primera puerta hacia Fuerzas Básicas. |
| 4 | Países | — |
| 25+ | Estados | Sedes repartidas por la Rep&uacute;blica para que el camino rojinegro empiece cerca de casa. |
| 1 | Metodología | Un mismo modelo de juego y formación, de la academia infantil al Primer Equipo. |

Conteos internacionales mostrados en "También en" (independientes del dataset):

| País | Academias |
|---|---|
| Estados Unidos | 4 |
| Canadá | 1 |
| Colombia | 1 |

Contacto de franquicias: **pendiente de validación** (los correos del dataset original no se publican hasta confirmarse).

## 2. Academias (26 sedes semilla)

### México · 20

| # | Nombre | Ciudad | Estado / Provincia | Lat | Lng | Notas |
|---|---|---|---|---|---|---|
| 1 | Academia Atlas Guadalajara | Guadalajara | Jalisco | 20.6767 | -103.3475 | — |
| 2 | Academia Atlas Zapopan | Zapopan | Jalisco | 20.7214 | -103.3918 | — |
| 3 | Academia Atlas Tlaquepaque | Tlaquepaque | Jalisco | 20.6409 | -103.2938 | — |
| 4 | Academia Atlas Tonalá | Tonalá | Jalisco | 20.6239 | -103.2338 | alerta: enlace de Facebook erróneo en el dataset original |
| 5 | Academia Atlas Puerto Vallarta | Puerto Vallarta | Jalisco | 20.6534 | -105.2253 | — |
| 6 | Academia Atlas Ciudad de México | Ciudad de México | Ciudad de México | 19.4326 | -99.1332 | — |
| 7 | Academia Atlas Monterrey | Monterrey | Nuevo León | 25.6866 | -100.3161 | — |
| 8 | Academia Atlas Puebla | Puebla | Puebla | 19.0414 | -98.2063 | — |
| 9 | Academia Atlas Querétaro | Querétaro | Querétaro | 20.5888 | -100.3899 | — |
| 10 | Academia Atlas León | León | Guanajuato | 21.1219 | -101.6833 | — |
| 11 | Academia Atlas Aguascalientes | Aguascalientes | Aguascalientes | 21.8853 | -102.2916 | — |
| 12 | Academia Atlas Morelia | Morelia | Michoacán | 19.7008 | -101.1844 | — |
| 13 | Academia Atlas Culiacán | Culiacán | Sinaloa | 24.8091 | -107.394 | — |
| 14 | Academia Atlas Hermosillo | Hermosillo | Sonora | 29.0729 | -110.9559 | — |
| 15 | Academia Atlas Tijuana | Tijuana | Baja California | 32.5149 | -117.0382 | — |
| 16 | Academia Atlas Mérida | Mérida | Yucatán | 20.9674 | -89.5926 | — |
| 17 | Academia Atlas Veracruz | Veracruz | Veracruz | 19.1738 | -96.1342 | — |
| 18 | Academia Atlas Chihuahua | Chihuahua | Chihuahua | 28.6353 | -106.0889 | — |
| 19 | Academia Atlas Toluca | Toluca | Estado de México | 19.2826 | -99.6557 | — |
| 20 | Academia Atlas Tuxtla Gutiérrez | Tuxtla Gutiérrez | Chiapas | 16.7531 | -93.1156 | — |

### Estados Unidos · 4

| # | Nombre | Ciudad | Estado / Provincia | Lat | Lng | Notas |
|---|---|---|---|---|---|---|
| 21 | Academia Atlas Los Ángeles | Los Ángeles | California | 34.0522 | -118.2437 | — |
| 22 | Academia Atlas Chicago | Chicago | Illinois | 41.8781 | -87.6298 | — |
| 23 | Academia Atlas Houston | Houston | Texas | 29.7604 | -95.3698 | — |
| 24 | Academia Atlas Phoenix | Phoenix | Arizona | 33.4484 | -112.074 | — |

### Canadá · 1

| # | Nombre | Ciudad | Estado / Provincia | Lat | Lng | Notas |
|---|---|---|---|---|---|---|
| 25 | Academia Atlas Toronto | Toronto | Ontario | 43.6532 | -79.3832 | — |

### Colombia · 1

| # | Nombre | Ciudad | Estado / Provincia | Lat | Lng | Notas |
|---|---|---|---|---|---|---|
| 26 | Academia Atlas Bogotá | Bogotá | Cundinamarca | 4.711 | -74.0721 | — |

Campos disponibles por sede (hoy vacíos en la semilla; si están vacíos se ocultan en la tarjeta): `address`, `contact`, `phones[]`, `emails[]`, `social { fb, ig, x }`, `flags[]` (un flag `alerta: …` oculta ese dato en la UI).

## 3. Pines del mapa

- Proyección: `d3.geoMercator` ajustada a México (`fitExtent`), geometría `world-atlas@2.0.2/countries-110m.json` (TopoJSON).
- Lienzo: `viewBox 1600×900`, margen interno 24px, desplazamiento izquierdo del 34% del ancho (`data-padl="0.34"`) para dejar libre el panel flotante.
- Países resaltados (`bas-map__land--focus`): México, Estados Unidos, Canadá, Colombia.
- Un pin por ciudad (agrupado por `ciudad|estado`). Radio = `4 + min(4, nº de academias en la ciudad)` → 5 a 8 px. Opacidad de relleno 0.85, clase `.bas-dot`.
- Hover: tooltip "Ciudad · N academia(s)".
- Click: limpia país, fija estado y ciudad del pin y vuelve a filtrar la lista.
- Pines fuera del resultado filtrado reciben `.is-off` (atenuados).
- Paneo por país (`data-pan="1"`): al elegir Estados Unidos, Canadá o Colombia en "También en", el mapa se desplaza al centroide de las sedes de ese país manteniendo el zoom; al deseleccionar vuelve a la posición inicial.

## 4. Configuración del filtro

**Buscador**
- Campo de texto, placeholder "Ej. Zapopan", label accesible "Busca por nombre, ciudad o estado".
- Coincidencia parcial, sin distinguir mayúsculas, sobre `nombre + ciudad + estado + país`. Filtra en cada tecla.
- Botón para limpiar; `Esc` también limpia.

**Selects en cascada (País → Estado → Ciudad)**
- Opción vacía: "Países", "Estados", "Ciudades" (en la versión de tabla: "Todos los países", "Todos los estados", "Todas las ciudades").
- Opciones generadas del dataset, únicas y ordenadas alfabéticamente.
- Al cambiar país se recalculan los estados; al cambiar estado, las ciudades. Si la selección previa ya no existe en el nuevo conjunto, se reinicia.
- Cambiar país manualmente deselecciona la tarjeta de "También en" y regresa el paneo.

Valores actuales:
- Países: Canadá, Colombia, Estados Unidos, México
- Estados: Aguascalientes, Arizona, Baja California, California, Chiapas, Chihuahua, Ciudad de México, Cundinamarca, Estado de México, Guanajuato, Illinois, Jalisco, Michoacán, Nuevo León, Ontario, Puebla, Querétaro, Sinaloa, Sonora, Texas, Veracruz, Yucatán
- Ciudades: Aguascalientes, Bogotá, Chicago, Chihuahua, Ciudad de México, Culiacán, Guadalajara, Hermosillo, Houston, León, Los Ángeles, Monterrey, Morelia, Mérida, Phoenix, Puebla, Puerto Vallarta, Querétaro, Tijuana, Tlaquepaque, Toluca, Tonalá, Toronto, Tuxtla Gutiérrez, Veracruz, Zapopan

**Cerca de mí**
- Toggle (`aria-pressed`). Pulsado de nuevo, quita el orden por cercanía.
- Flujo: aviso propio ("Encuentra la academia más cercana · Usamos tu ubicación solo para ordenar las academias por distancia. No la guardamos ni la compartimos.") → prompt del navegador → lista ordenada por distancia (haversine, km) con etiqueta "A ~N km de ti".
- Si el permiso ya está concedido, ubica directo; si está bloqueado, muestra aviso "La ubicación está bloqueada" con instrucciones.
- Requisitos en producción: HTTPS; si va en iframe (p. ej. embed de Webflow) necesita `allow="geolocation"` y el servidor no debe enviar `Permissions-Policy: geolocation=()`.
- `getCurrentPosition`: `enableHighAccuracy: false`, `timeout: 10000`, `maximumAge: 300000`. Errores: tiempo agotado / no disponible → mensaje para usar los filtros.
- Solo en la vista previa embebida simula Guadalajara (20.6767, -103.3475).

**Resultados**
- Contador: "N academia(s) [en {ciudad|estado|país}] [· más cercanas primero]", anunciado por `aria-live` con 450 ms de retraso.
- Chips de filtros activos removibles (País, Estado, Ciudad, Búsqueda, Cerca de mí) y botón para limpiar todo.
- Tarjeta: nombre, "Ciudad · Estado · País", link "Cómo llegar" a Google Maps (`/maps/search/?api=1&query=` con dirección si existe, si no nombre + ciudad + estado + país), redes si existen.
- Sin resultados: "Aún no llegamos a tu zona. Pregunta por abrir una franquicia del Atlas donde vives." + link "Abrir una academia" (#franquicias).
- Móvil: la lista se oculta y se abre a pantalla completa con "Ver lista completa" (modal con X, `Esc` y trampa de foco).
