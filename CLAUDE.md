# PRODI | Atlas FC — baseline de diseño

**Varonil (Home.html + home.css) es el punto de partida.** Toda sección nueva parte de ahí; no se inventan estilos paralelos.

## Reglas fijas
- Todo valor (tamaño, tracking, radio, borde, color, interlineado) vive en `tokens.css`. Nada hardcodeado.
- Radio de card: `--r-lg`. Trazo de card: `1px solid var(--atlas-border)` (22%).
- Títulos de sección: `--fs-*` con `--trf-*` y `--lhf-*` de su estilo. Eyebrow en gris (`--atlas-fg-2`), nunca rojo.
- Botones con fondo: texto centrado, flecha pegada a la derecha. En desktop la flecha entra al hover; en móvil siempre visible. El botón nunca cambia de tamaño.
- Botones circulares de carril: mismo diámetro, trazo `--atlas-border`, y cuando están apagados conservan relleno glass con blur (no desaparecen).
- Fondos oscuros en todas las secciones salvo el menú. Máximo 1-2 fondos por página.
- Móvil: carruseles horizontales full-bleed con scroll-snap; sin animaciones escalonadas de entrada en cards de carrusel (esconden las que quedan fuera de pantalla). En elementos que se ven completos (logos, textos) sí se permiten.
- Se respeta `prefers-reduced-motion`.

## Tipografía cerrada (v4) · Futura PT + Owners Text
- Fuente única de verdad: `Design System - Tipografia y Color.html` y `tokens.css`. Todas las páginas usan estos tokens.
- Display = Futura PT Extra Bold (800 real, `fonts/FuturaCyrillic-ExtraBold.ttf`); h3 usa `--fw-display-h3` (800). Body = Owners Text (`fonts/OwnersText-*.otf`): lead-lg, read y body-lg en 500; lead, body y body-sm en 400; sin letter-spacing. Sub = Poppins. Mono = JetBrains Mono NoDot (`fonts/JetBrainsMonoNoDot-*.otf`: 400, 500, 700, 800).
- Display usa tokens `--trf-*` (tracking), `--lhf-*` (interlineado) y `--wsf` (word-spacing), con valores móviles en `@media (max-width: 767px)`. Nunca tracking negativo bajo 24px. `--tr-title*` y `--tr-card-title` los usa Sub.
- Cada componente Display asigna `--trf-*`/`--lhf-*` de su estilo en la hoja donde vive (al final de `home.css`, `menu2.css`, `calendario.css`, `blog.css`, `avisos.css`).
- La escala de `tokens.css` es definitiva: 32 estilos (Display, Sub, Body, Mono). No se crean tamaños, pesos, trackings ni interlineados nuevos.
- Cualquier cambio de texto se resuelve eligiendo un estilo existente del listado (ver "Design System - Tipografia y Color.html").
- Solo se agrega una variante nueva si el usuario lo pide explícitamente; en ese caso se crea como token en `tokens.css` y se documenta.
- Familias por rol: títulos → Display/Sub, cuerpos → Body, botones/tags/datos → Mono. Sin pesos simulados.

## Color cerrado (v4)
- La paleta de `tokens.css` es definitiva: 33 tokens. Base del manual: Rojo Furia #E90E12, Negro Aguante #000, Gris AKD #F2F2F2, Blanco Bicampeón #FFF.
- Ningún componente escribe hex ni rgba sueltos. Solo gradientes y sombras usan alfa de negro, blanco o rojo de marca. Sin tintes ajenos.
- Texto sobre negro: escala --atlas-fg-*. Sobre claro: Negro Aguante e --atlas-ink-*.
- Solo se agrega un color nuevo si el usuario lo pide explícitamente.

## Orden de hojas de estilo
`tokens.css` → `home.css` (baseline global) → CSS de la página. La página nunca redefine tokens; solo compone.

## Ajustes móviles
Van dentro de `@media (max-width: 767px)`. Nunca se toca desktop al resolver un ajuste móvil.
