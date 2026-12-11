# Visorias · notas de entrega

## Los dos modos
Salen de `visorias-data.js`. La página cuenta las convocatorias con
`estado: "activa"`:

- **Con convocatorias** (lo que se entrega): cards con categoría, edades, sede,
  fecha larga en mono, cupo y botón REGISTRARME. Las de `estado: "proxima"`
  aparecen con chip "Próximamente" y sin botón.
- **Modo vacío**: si ninguna está activa, el módulo se reemplaza por el estado
  vacío con captura de correo ("Avísame") — el vacío convierte en lead en lugar
  de ser un callejón sin salida.

**Para ver el modo vacío**: cambiar `estado: "activa"` a `"cerrada"` en la
convocatoria Sub-14. No hace falta tocar nada más.

Las convocatorias del prototipo son **ejemplo**: la Sub-14 del 12 de septiembre
de 2026 en Academia AGA es mock, no un proceso real publicado.

## El mensaje de gratuidad está en tres lugares
Por decisión de diseño, no solo en el FAQ:
1. Banner rojo full-width justo después del hero (sección 02).
2. Chip "Gratuita" en cada card de convocatoria.
3. Pregunta "¿Tienen costo?" en el FAQ, con redundancia intencional.

Más la card de alerta anti-fraude de la sección 06. Si alguien reordena la
página, el banner **no debe bajar** del segundo lugar.

## Pendientes de Atlas
Todo va marcado en pantalla con etiqueta, nunca inventado:

| Qué | Dónde | Etiqueta |
|---|---|---|
| Mecánica de registro (formulario, plataforma o presencial) | fin de sección 04 | "Mecánica exacta de registro pendiente…" |
| Nombres y fotos de los visores | sección 06 | "Nombres y fotografías… pendientes de Atlas" |
| Edad límite para participar | FAQ | "Pendiente de Atlas" |
| Anticipación mínima de registro | FAQ | "Pendiente de Atlas" |
| Qué pasa si el jugador falta | FAQ | "Pendiente de Atlas" |
| Fecha de la convocatoria Sub-16 | card | "Fecha pendiente de confirmar" |

El botón REGISTRARME y el formulario de denuncia son **mocks**: muestran mensaje
de confirmación y no envían nada.

## SEO · esto importa más de lo normal
`visorias atlas` es una búsqueda con mucho fraude posicionado. La página genera
`schema.org/FAQPage` en JSON-LD a partir del array `faq` — solo con las
preguntas que ya tienen respuesta (las pendientes se excluyen del schema para no
publicar entradas vacías en los rich results de Google). El `h1` es
"Visorias Atlas FC".

Cuando se respondan las tres FAQs operativas, el schema las incluye solo.

## Fase 2 · plataforma
La referencia (visorias.cfcruzazul.com) opera con cuentas de usuario y carga de
documentos. Eso queda para fase 2: registro con cuenta, subida de carta
responsiva e identificación, y estatus del proceso por jugador. La estructura de
datos actual (`convocatorias` con `id`) ya sirve como llave para esa
plataforma.

## Comportamiento
- FAQ y denuncia son accordions; el FAQ permite varios abiertos a la vez.
- Checklist de requisitos con marca de verificación dibujada en CSS.
- Móvil: cards apiladas, stepper en columna con el numeral flotado a la
  izquierda, checklist a una columna, flecha de botones siempre visible.
- `prefers-reduced-motion`: sin fades de entrada.

## Nota de estilo
El brief pedía modo claro editorial. Se entrega en **dark**, consistente con
Fuerzas Básicas y CUJ (mismo caso, misma decisión). Si se quiere volver al modo
claro, la estructura es la misma: bastaría montar las clases `.aca-*` en lugar
de `.vis-*` para superficies y texto.


## Pendiente de validar con Atlas (24 ago 2026 · Santa Anita)
- **Vestimenta:** el documento interno indica uniforme rojinegro/negro; el poster oficial de la convocatoria dice vestimenta blanca. La página usa el poster ("Vestimenta blanca") hasta que el club confirme.
- **Dirección de la sede:** "Francisco I. Madero 675, 45600 Santa Anita, Jal." (poster) difiere de la dirección registrada para Santa Anita en el directorio de academias. Confirmar cuál es la correcta antes de publicar.
