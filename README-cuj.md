# CUJ · notas de entrega

## Datos pendientes de validación
Dos cosas van marcadas en pantalla con etiqueta gris, no ocultas:

1. **Párrafo introductorio (sección 02)** — redacción borrador a partir del
   material disponible. Etiqueta: "Texto pendiente de validación".
   Al confirmarse, editar el `<p class="cuj-intro__copy">` en `CUJ.html` y
   borrar el `<span class="aca-flag">`.
2. **Horario de día de partido (sección 03)** — la fuente estaba incompleta.
   Se publica 9:00–14:00 con la etiqueta "Horario de día de partido por
   confirmar" y la nota con dot rojo. Al confirmarse, borrar el
   `<span class="cuj-flag">`.

Los tres teléfonos, el correo y la dirección **sí** vienen del material del
club y se publican sin marca.

## Datos verificados que se muestran
- Dirección: Siete Colinas 1772, Col. Independencia, Guadalajara, Jal.
- Teléfonos: (33) 3637 0563 · (33) 2786 5572 · (33) 3247 3871
- Correo: contacto@estadiojalisco.mx
- Horarios de oficina: Lun–Vie 9:00–18:00 · Sáb 9:00–14:00

`cuj-data.js` guarda los mismos valores en estructura editable para cuando se
migre a CMS; el HTML los tiene inline para que el schema.org quede en el markup
servido (importante para SEO local).

## Mapa
Sin SDK: el botón "Cómo llegar" abre
`google.com/maps/search/?api=1&query=…` con la dirección codificada. Gratis y
sin dependencias.

## SEO
La página raíz declara `schema.org/Organization` con `PostalAddress`
(`streetAddress`, `addressLocality`, `addressCountry`), `telephone` por cada
número y `email`. El `h1` es "Clubes Unidos de Jalisco".

## Móvil
Los teléfonos crecen a 54px de alto y 17px de tipo: click-to-call es el caso de
uso número uno en esta página. Cards apiladas y "Cómo llegar" a ancho completo.

## Ubicación en el menú
Hoy vive como sub-opción de INTERNACIONAL, según la arquitectura definida.
Moverla a otra entrada del mega-menú es cambiar una línea en el panel
correspondiente de `Home.html`; la página no depende de esa posición.

## Pendiente
- Fotografía del hero (`cuj-hero`) es placeholder: se necesita exterior del
  Estadio Jalisco.
