# Valores · notas de entrega

## Copy pendiente
**04 COMPROMISO está en borrador.** El documento fuente del club duplica el
copy de Honestidad, así que el texto actual es una redacción provisional:

> "Hacer nuestra la meta del club: entregar el máximo en cada tarea, sostener
> la palabra dada y responder por el escudo dentro y fuera de la cancha."

El panel lo marca en pantalla con la etiqueta "Borrador · copy pendiente".
Al llegar el texto oficial: reemplazar `copy` en `valores-data.js` y borrar
`draft: true` — la etiqueta desaparece sola.

Los otros tres copys (01, 02, 03) son los oficiales, verbatim.

## Fotos
Cada panel monta un placeholder `val-<id>`:
`val-trabajo-en-equipo`, `val-honestidad`, `val-lealtad`, `val-compromiso`.
Sugerencia de material: equipo/festejo, vestidor, afición en tribuna, cantera.

**Duotono rojinegro por CSS**, no en el archivo: `grayscale(1) contrast(1.12)`
más una capa `background: var(--atlas-red)` en `mix-blend-mode: color`. Esto
unifica fotos de cualquier origen — no hay que retocar nada antes de subirlas.
El brillo cambia por estado: 35% colapsado, 48% hover, 82% expandido.

## Comportamiento
- Siempre exactamente una abierta; la primera por default.
- Desktop: hover expande, click fija (al salir del grupo vuelve a la fijada).
- Teclado: Tab entre paneles, flechas para moverse, focus ring rojo,
  `aria-expanded` por panel.
- Los 4 textos completos viven siempre en el DOM (SEO), cada uno en su `h2`.
- Móvil: acordeón vertical, fila colapsada 72px, abierta 46vh, chevron que gira.
- `prefers-reduced-motion`: expansión instantánea, sin zoom de foto.

## Nav global
Esta página **no** oculta el nav (a diferencia de Historia y Palmarés). Hoy
lleva su propio header compacto; cuando se integre el nav real del sitio, el
padding superior de `.val-head` ya reserva el espacio.
