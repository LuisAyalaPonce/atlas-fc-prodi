# Palmarés · notas de entrega

## Material
Cada trofeo monta dos placeholders con id estable:
- `pal-obj-<id>` — el trofeo protagonista (**PNG recortado, sin fondo**).
- `pal-mini-<id>` — la silueta del grid de la vitrina (mismo PNG; el CSS
  la apaga con `filter: brightness(.34)` y la enciende al hover).
Las 3 Ligas añaden `pal-bg-<id>` (foto de estadio, se desenfoca por CSS).
El CdC 2021-22 usa `pal-trio-1/2/3` para la composición de los 3 trofeos.

En el prototipo son renders/placeholder. Al llegar la fotografía oficial se
sustituye el `<image-slot>` por `<img>` sin tocar el layout.

### Slot preparado para 3D
`.pal-trophy__obj` es un contenedor de tamaño fijo (`min(68vh,700px)`) con
`place-items:center`; sus hijos heredan `max-height/max-width:100%`. Meter ahí
un `<model-viewer>` o un canvas three.js no requiere cambios de CSS.

## Datos
`palmares-data.js` es la única fuente. Los registros con `pending: true`
muestran en pantalla "Fecha y marcador por confirmar con el club": **son los
9 títulos cuyos datos exactos (fecha, rival, marcador) faltan por validar** —
solo 1951, Apertura 2021 y Clausura 2022 traen dato verificado. El desglose
de temporadas de Copa México y Campeón de Campeones también debe confirmarse.

El capítulo bonus (`sable`, `optional: true`) se remueve borrando su objeto
del array; nada más depende de él.

## Comportamiento
- Una pantalla por trofeo: `100dvh` + `scroll-snap` (heredado de historia.css).
- Rail izquierdo con dot rojo con anillo para las Ligas MX.
- Chips de filtro atenúan grid y rail; no reordenan.
- Contadores: count-up 0→n al entrar a la vitrina, easing cúbico 1.2s.
- Deep links `#1951`, `#2021`, `#cdc-2022`. Teclado ↑/↓, Esc → vitrina.
- Sin gate de audio (experiencia silenciosa).
- `prefers-reduced-motion` apaga destellos, flash y entrada del trofeo.

## Pendientes
- Enlace real de Valores (hoy `#`).
- Anclas `Historia.html#1946` / `#1962` existen; el resto apunta a `#1951`/`#2021`.
