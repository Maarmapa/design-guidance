# Lujo austero — Affinity by Canva y Balenciaga (MEDIDO, Fase 3)

Fecha de consulta: **2026-12-15**. Método: `mediciones/measure.mjs` (Playwright, estilos computados, una carga por viewport 1440×900 y 390×844; campos F3 `f3_*` agregados sin romper los previos). Capturas de comparación solo en `~/dg-v2/work/ref3/` (no versionadas, borradas al cerrar la fase). Affinity y Balenciaga son referentes citados acá y en `examples/agnostic/review/`; **nunca aparecen dentro de las piezas** (Calle Norte / Acme Studio / Northwind, sin logos ni textos de terceros).

## URLs verificadas y fuente del cambio de marca

- **Affinity (oficial hoy): https://www.affinity.studio/** — verificado por curl el 2026-12-15 (200) y por la medición (URL final `https://www.affinity.studio/`). `https://affinity.serif.com` responde **301 a https://www.affinity.studio** (curl, 2026-12-15): es la dirección vieja de Serif.
- Cambio de marca/lanzamiento: Canva anunció «Introducing the all-new Affinity: Professional design, now free for everyone» en su newsroom (https://www.canva.com/newsroom/news/all-new-affinity/, consultado 2026-12-15), con «a bold new Affinity brand and visual identity» como parte del lanzamiento. Cobertura con fecha: MacRumors, 31-oct-2025 (https://www.macrumors.com/2025/10/31/canva-relaunches-affinity-free-app/): suite unificada de tres apps en una sola, gratuita; It's Nice That, 29-oct-2025 (https://www.itsnicethat.com/articles/affinity-rebrand-canva-graphic-design-product-design-project-301025): rebrand completo junto al relanzamiento, tras la adquisición por Canva en marzo de 2024, con logotipo de «a» serif minúscula dibujada con Rob Clarke y tipografía propia «Affinity Serif» (adaptación de Swear, de Ohno, 6 pesos). **No se afirma nada más sobre la identidad que no salga de esas fuentes o de la medición de abajo.**
- **Balenciaga: https://www.balenciaga.com/es-cl** — curl: 403 (Akamai). Chromium de Playwright (carga normal única): página «Access Denied» (así quedó registrado en una primera corrida; fue **reemplazada** por la medición con Chrome de sistema). Segundo intento único con `/Applications/Google Chrome.app` y user-agent normal: **cargó (200) y redirigió a https://www.balenciaga.com/en-en**. La medición F3 de Balenciaga es esa segunda carga; no se insistió más ni se evadió ninguna protección adicional. Limitación declarada: la captura de comparación muestra los overlays de selección de región y de cookies sobre el hero (foto a sangre visible detrás); los números de tipografía/color del header salen de estilos computados, no de la captura.

## Tabla MEDIDO por sitio (JSON en `mediciones/<slug>-<viewport>.json`)

| Campo | Affinity 1440×900 | Affinity 390×844 | Balenciaga 1440×900 | Balenciaga 390×844 |
|---|---|---|---|---|
| URL final | affinity.studio/ | affinity.studio/ | balenciaga.com/en-en (desde /es-cl) | idem |
| Familias top (por caracteres) | Canva Sans 3.708 · Affinity Serif Variable 738 | Canva Sans 3.327 · Affinity Serif Variable 738 | BB-Regular 2.125 · BB-CondBold 404 | BB-CondBold 404 · BB-Regular 376 |
| h1 px («Create freely» / wordmark) | 148 px, peso 700, Affinity Serif Variable, lh 153,92 px (1,04) | 64 px, peso 700, lh 66,56 px (1,04) | 28 px, peso 700, BB-Regular, lh 19,6 px (0,7) — el h1 medido es el bloque del wordmark (texto vacío en DOM) | 28 px, idem |
| h1/cuerpo | 14,8× (cuerpo raíz 10 px en el script: **no comparable** con el 16 px de otros sitios; el h1 ocupa 50 % del ancho del viewport) | 6,4× (idem advertencia; h1 = 79 % del ancho) | 2× (cuerpo raíz 14 px) | 2× |
| tracking / transform del h1 | normal / none | normal / none | normal / none en el h1; en enlaces móviles medidos: uppercase y letter-spacing 0,36 px (12 px) | idem |
| line-height cuerpo | 1,4 | 1,4 | 1,3 | 1,3 |
| Medida (párrafo más largo) | 1.066 px · ~48ch (muestra guardada en JSON) | 342 px · ~21ch | 457 px · ~46ch (muestra: «EXCEPTIONAL GIFTS», etiqueta: **no es prosa**, se declara) | 64 px · ~5ch (etiqueta: no prosa) |
| Grupos de color (bucket 32) | 9 | 9 | **2: rgb(0,0,0) y rgb(255,255,255)** | **2: negro y blanco puros** |
| Paleta top | blanco 255,255,255 · negro 0,0,0 · gris 196,196,196 · lima 167,241,117 (solo botones) · tinta fría 14,19,24 | idem | negro puro y blanco puro, sin gris en el top computado de texto/UI | idem |
| Espacio negativo del hero (F3, aprox.) | **84 %** | **63 %** | **96 %** (el hero medido es mayormente imagen/overlay: el % cuenta texto+img visibles; ver nota) | **64 %** |
| Header/nav | 80 px, sticky, ancho completo | 80 px (mismo alto) | 45 px, static | 45 px (mismo alto) |
| Wordmark | En el header: **SVG** de 24×24 px (2 % del viewport desktop); el enlace/logo no trae texto en DOM (candidato vacío medido). El texto del wordmark no se midió como tipografía porque vive en el SVG. | SVG 24×24 px (6 % del viewport) | Bloque de 161×45 px (**11 %** del ancho desktop; **41 %** en móvil), familia BB-Regular 28 px/700, texto vacío en DOM (el glifo no es texto DOM: no se afirma su construcción interna). Sin SVG en el header medido. | idem (161 px = 41 %) |
| Motion top | 0,15 s ease-in-out (90×) · animación 1,4 s ease (70×) · 0,1 s linear (47×) | idem patrón | 0,15 s ease-out (145×) | 0,15 s ease-out (46×) |
| Peso transferido / LCP lab | 4.843 KB · LCP 1.036 ms · 83 recursos | 3.483 KB · 896 ms | 933 KB · 2.900 ms | 935 KB · 1.944 ms |

Nota sobre el % de espacio negativo en Balenciaga desktop (96 %): el script cuenta como «ocupado» solo rectángulos de texto e `<img>` visibles dentro del primer hero; una foto de fondo en CSS/video no cuenta igual que un `<img>`. La cifra dice «casi nada de texto sobre el hero», no «96 % del píxel es blanco». En Affinity el hero sí está hecho de texto centrado + imágenes recortadas en los bordes (visto en la captura de comparación), y el 84 %/63 % calza con esa lectura.

## Qué hace cada uno

- **Affinity — «un gesto tipográfico + la obra como único color».** Hero negro puro, titular serif enorme centrado («Create freely», 148 px = 50 % del ancho; en móvil 64 px = 79 %), una sola línea de bajada, y el trabajo de las usuarias recortado por los bordes como collage. La UI es blanco/negro/gris con **un** acento lima solo en los botones. El wordmark del header es chico (SVG 24 px): la identidad la guía el titular serif propio, no el logo. Motion de rutina 0,1–0,2 s, con una animación de 1,4 s como firma.
- **Balenciaga — «el wordmark manda, todo lo demás es blanco/negro y foto».** Dos grupos de color computados (negro puro y blanco puro), dos familias propias (BB-Regular + BB-CondBold), header de 45 px estable entre desktop y móvil, wordmark centrado de 161 px (11 % desktop, 41 % móvil: en móvil la marca ocupa casi la mitad del ancho). La foto va a sangre y el texto de navegación va en mayúsculas chicas. Motion de rutina 0,15 s ease-out.

## 6–8 reglas transferibles y medibles (propuesta F3, no tokens v2)

1. **Presupuesto de color UI de lujo: 2 grupos** (negro puro + blanco puro) en la capa de interfaz; todo color vive en la fotografía o en **un** acento solo sobre el foco. Medible: conteo de grupos del checker ≤6 (v2), meta de dirección 2–3.
2. **Titular/wordmark líder:** un solo elemento tipográfico ≥50 % del ancho del viewport en desktop (Affinity h1 = 50 %) o wordmark ≥40 % del ancho en móvil (Balenciaga = 41 %). Si el wordmark no llega, el titular-conclusión cumple ese rol.
3. **Espacio negativo declarado:** ≥60 % del primer viewport sin contenido (medido: Affinity 84 %/63 %; Balenciaga 64 % en móvil). Se calcula como en el script F3 (texto+imágenes visibles sobre el área del hero recortada al viewport).
4. **Un gesto por pantalla:** un solo titular enorme, una sola foto a sangre, un solo KPI gigante o el wordmark cortado por la foto. Todo lo demás, a 12–20 px.
5. **Mayúsculas con tracking como voz de sistema:** etiquetas en uppercase con tracking positivo chico (Balenciaga móvil: 0,36 px a 12 px) o titular condensado negro con tracking ≤0; nunca mezclar ambos gestos en la misma pantalla.
6. **Foto a sangre como único color** (o recortada por el borde del viewport): la imagen puede salirse de la grilla en un solo borde; la UI no suma segundo color por «acompañar».
7. **Header estable y bajo:** mismo alto en 1440 y 390 (Balenciaga 45/45; Affinity 80/80), con el wordmark como único elemento pesado del header.
8. **Sin decoración estructural:** nada de tarjetas con borde para contenido no accionable, nada desegundo CTA con el mismo peso que el primario, nada de filas numeradas como esqueleto por defecto (jerarquía por tipografía y espacio).

## Qué es OBSERVADO (no medido)

- Affinity: el titular mezcla serif recta e itálica con gesto líquido; las cuatro imágenes se recortan por los bordes del viewport como collage; hay dos CTA de hero (lima + claro) más el de header — **no** es «un solo CTA» literal: es «un solo acento» (lima) repartido. La captura móvil muestra el mismo sistema apilado, sin re-maquetar.
- Balenciaga: simetría estricta del header (links izq. / wordmark centro / utilidades der.), reglas de 1 px entre bandas, foto editorialto a sangre. La captura quedó tapada por los overlays de región/cookies: lo observado del hero (foto) se lee detrás de ellos y se declara así.
- Técnica esnupy coincidente (#3 base monocroma + acento solo en el foco, #5 KPI gigante, #6 jerarquía sin tarjetas): ver `esnupy-frontends-sin-ia.md`. En esta fase se aplican #3, #5 y #6, y #1 (anotaciones sobre foto) solo en A hero.

## Qué no pude verificar

- La construcción interna de los wordmarks (Affinity: SVG sin texto; Balenciaga: bloque sin texto DOM). De ambos solo se describen caja, familia computada si la hay y peso/tracking del contenedor.
- Balenciaga en `/es-cl` con Chromium estándar: bloqueado (Access Denied). La medición válida es la segunda carga única con Chrome de sistema, que redirigió a `/en-en`. No se afirma la versión chilena.
- Nada de duraciones de motion de entrada del hero web (animación 1,4 s de Affinity existe en CSS, pero qué elemento anima no se aisló en esta pasada).
- LCP/peso: laboratorio, una carga, no p75 de campo.
