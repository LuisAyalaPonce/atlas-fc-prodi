# Auditoría de peso · PRODI | Atlas FC (demo)

Copia limpia para git creada desde `Downloads/PRODI _ Atlas FC` (la carpeta original no se modificó).

## Resultado

| | Original | Esta copia |
|---|---|---|
| Peso total | 3.4 GB · 4,049 archivos | ~121 MB · 683 archivos |
| Imágenes | ~2.9 GB (PNG/JPG) | 25 MB (AVIF) |
| Videos | 433 MB | 86 MB |

## Qué se hizo
1. **Fuera de la copia** (siguen en la carpeta original):
   - 6 HTML `*standalone*` (13–21 MB cada uno: llevan todo embebido en base64).
   - Exportaciones duplicadas: `export/`, `export-code/`, `export-noticias/`, `exports/`, `handoff_webflow/` (cada una repetía los mismos assets, ~1.7 GB).
   - `uploads/` (1.2 GB de material crudo); solo se copiaron los 18 archivos que las páginas usan.
   - `screenshots/`, `scraps/`, `checkpoints/`, `atlas-fc-code/`, `atlas-codigo/`, `export-academia-fotos/`.
2. **405 imágenes PNG/JPG → AVIF** (calidad 55, máx. 2560 px por lado, se conserva la transparencia).
3. **747 referencias reescritas** en HTML/CSS/JS de `.png/.jpg` a `.avif`. Se revisaron las 18 páginas principales: ninguna referencia local rota.

## Qué más se puede optimizar (de mayor a menor impacto)
1. **Videos (86 MB, ahora el 70 % del repo).**
   - `assets/hero-desktop.mp4` y `assets/hero-mobile.mp4` son el **mismo archivo** (14 MB cada uno). Usar uno solo o exportar un móvil real a 720p.
   - Recomprimir con ffmpeg: H.264 CRF 28, 1080p desktop / 720p móvil, sin audio (`-an`) y `-movflags +faststart`. Se espera bajar de 14 MB a 3–5 MB por hero.
   - Los 52 `.m4v` del plantel (~0.8 MB c/u) pueden ir a WebM/AV1 o a 480p: unos 0.2–0.3 MB cada uno.
   - `uploads/Video Trend Deportivo V3.mp4` (17 MB): recomprimir o cargarlo desde CDN.
2. **Fuentes (3.9 MB).** Pasar `.otf/.ttf` a **WOFF2** (entre 50 % y 70 % menos) y quedarse solo con los pesos que usa `tokens.css`; hay 7 pesos de Futura y solo se usa 800 como Display.
3. **Imágenes responsivas.** Hoy todas salen a un máximo de 2560 px. Para producción conviene `srcset` con 640/1280/1920 y `loading="lazy"` en lo que está bajo el fold.
4. **Código duplicado.** Hay versiones paralelas (`Academia.html` / `Academia-v1.html`, `academia-seq.js` / `academia-seq2.js`, `academia.css` / `academia2.css`, `Plantel* -export-.html`). Al pulir, borrar las que no se usen.
5. **Imágenes externas.** `Blog.html` y `Articulo Estadio.html` cargan JPEG desde el CDN de Webflow; está bien para el demo.
6. **404 heredado.** `image-slot.js` pide `.image-slots.state.json`, que no existe. No rompe nada, pero ensucia la consola.

## Para el futuro
- Videos que crezcan mucho: usar **Git LFS** o un CDN (GitHub rechaza archivos de más de 100 MB y avisa a partir de 50 MB).
- El `.gitignore` bloquea `*.png/*.jpg` para evitar que vuelvan a subirse originales. Si alguno hace falta, agrégalo con `git add -f`.
