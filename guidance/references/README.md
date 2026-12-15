# Referencias medibles — corpus F1A (guidance/references/)

Corpus de referentes **medido** para mejorar la galería agnóstica con evidencia,
no con gustos. Fecha de consulta de todo: **2026-12-15**.

> Advertencia: los sitios cambian sin aviso. Cada JSON guarda URL final y fecha;
> si un número de acá deja de calzar con el sitio vivo, manda el sitio vivo y
> este corpus queda como foto fechada (2026-12-15), no como verdad permanente.

## Índice

| Archivo | Qué contiene | Tipo |
|---|---|---|
| `mediciones/measure.mjs` | Script de medición (Playwright, estilos computados) | herramienta |
| `mediciones/RESUMEN.md` | Tabla comparativa sitio × viewport desde los JSON | MEDIDO |
| `mediciones/<slug>-<viewport>.json` | 34 mediciones: 17 sitios × 1440×900 y 390×844 | MEDIDO |
| `productos-vara.md` | Linear, Stripe, Vercel, Arc, Teenage Engineering y Apple: tabla medida + 3 patrones copiables por producto | MEDIDO |
| `sitios-del-ano.md` | Awwwards / FWA / CSSDA Site of the Year 2015–2025 con «no verificado» explícito + «qué cambió en 10 años» | CITADO + MEDIDO |
| `mobile.md` | Patrones móviles desde Apple HIG, Material 3, WCAG, NN/g y Baymard | CITADO |
| `guias-oficiales.md` | Tabla regla → valor → fuente (web.dev, WCAG 2.2, HIG, M3) | CITADO |
| `guardadas-por-map.md` | textures.dev y Frontier Design medidos + 30 bookmarks de X de Map filtrados por diseño | MEDIDO + CITADO |
| `lujo-austero-affinity-balenciaga.md` | Affinity by Canva (affinity.studio) y Balenciaga medidos F3: 2 grupos B/N, wordmark/titular líder, ≥60 % de espacio negativo, reglas transferibles | MEDIDO (F3) |
| `esnupy-frontends-sin-ia.md` | Reel guardado por Map «Frontends que no parecen hechos con IA» (@esnupy333): 8 técnicas transferibles → reglas propuestas v2.1 | OBSERVADO (no medido) |
| `impeccable.md` | F4: Impeccable (pbakaus, Apache-2.0) evaluado contra v2 — método de crítica A/B, especificidad, F1…Pn, carga cognitiva, personas y 63 tells del detector; qué se adopta/rechaza | EVALUADO (F4) |
| `ui-skills.md` | F4: UI Skills evaluado — la org `github.com/ui-skills` está vacía (0 repos, verificado 2026-12-15); el recurso real es ibelick/ui-skills + ibelick/skills (MIT, registro de 887) y sus skills baseline/motion/accessibility/improve-ui | EVALUADO (F4) |
| `emil-kowalski.md` | F4: Emil Kowalski (MIT) evaluado — review-animations/STANDARDS, tabla por frecuencia, easing/origen/interrumpibilidad; cursos animations.dev y AI for UI de pago, no accesibles gratis | EVALUADO (F4) |
| `HALLAZGOS.md` | Los 10 hallazgos con evidencia, regla propuesta (A/B/C) y pieza de galería; cierre con candidatas a v2.1 para GO de Map | síntesis |

## Método (cómo se midió)

Script: `mediciones/measure.mjs` (corre con el Playwright ya instalado en este
repo; sin descargas nuevas). Por URL y viewport (1440×900 y 390×844): una sola
carga, espera `networkidle` + 1,5s, clic solo si aparece un botón trivial de
aceptar cookies. Extracción con `page.evaluate` sobre el DOM visible (elementos
con rect >0 y sin `display:none`/`visibility:hidden`/`opacity:0`):

- familias tipográficas top 5 por cantidad de texto; set de `font-size`; h1 en px
  y relación h1/cuerpo; mediana de relaciones entre pasos consecutivos de la escala;
- `line-height` del párrafo más largo (ratio) y del h1;
- medida: ancho del párrafo más largo en px y ch apróx. (ancho ÷ ancho medio de
  glifo `m` medido inyectando un span) + muestra de texto para auditar si es prosa;
- ancho de `main` y columnas de los grid principales (>200px);
- espaciado: padding/margin/gap más frecuentes (top 12) y cuántos son múltiplos de 4/8;
- colores: texto+fondo+borde agrupados con tolerancia (bucket de 32 en RGB),
  top 6 por área aprox.;
- motion CSS: duraciones+easings de transition/animation computados y su frecuencia;
- alto del primer `header/nav`, radios más usados;
- peso: suma de `transferSize` de recursos + LCP aproximado con PerformanceObserver.

Sitios medidos (home pública): affinity.studio y balenciaga.com (F3, 2026-12-15; Balenciaga solo cargó con Chrome de sistema y redirigió a /en-en), linear.app, stripe.com, vercel.com, arc.net,
teenage.engineering, apple.com/cl, apple.com/cl/iphone, textures.dev,
contralabs.com/frontierdesign, y ganadores/estudios: lusion.co, igloo.inc,
landonorris.com, locomotive.ca/en, noomo.agency, active-theory.com,
immersive.garden, bruno-simon.com.

Reproducir: `node guidance/references/mediciones/measure.mjs` (todas) o
`node guidance/references/mediciones/measure.mjs slug=https://…` (una). Con
`SKIP_EXISTING=1` regenera `RESUMEN.md` sin recargar.

## Limitaciones (declaradas, no escondidas)

- **Canvas/WebGL no se mide como estilo:** Igloo Inc, Noomo y Bruno Simon (y
  Active Theory a 1440) entregaron 0 elementos de texto DOM al medir — el
  contenido vive en canvas/preloader. Esos JSON sirven para peso/LCP, no para
  tipografía. No se reintentó en bucle.
- **La «medida» puede ser una etiqueta:** si el párrafo más largo del DOM es un
  botón o un pie legal, el JSON guarda `muestra` para detectarlo; en
  `productos-vara.md` esos casos se descartan como medida de lectura.
- **LCP y peso son de laboratorio, una carga:** no son el p75 de campo que pide
  web.dev. Sirven para comparar entre sitios en igualdad de condiciones.
- **`main` suele medir el viewport completo:** la medida útil es el ancho del
  párrafo/grid, no el contenedor.
- **Colores por área aprox.:** es un ranking de uso, no un inventario de tokens;
  fotos y gradientes inflan el conteo (caso Stripe, 28 grupos).
- Sin capturas ni assets de terceros en esta carpeta: solo JSON de mediciones.
  Ningún archivo de `tokens/` fue modificado en esta fase.
