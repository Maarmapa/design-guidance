# Productos vara — lo medido en Linear, Stripe, Vercel, Arc, Teenage Engineering y Apple

Medido el 2026-12-15 con `mediciones/measure.mjs` (Playwright, estilos computados
sobre DOM visible, una carga por viewport, sin capturas). Cada número viene de
su JSON; el patrón propuesto es una regla copiable, no el estilo visual literal.
Desktop = 1440×900; entre paréntesis, el valor a 390×844 cuando difiere.

## Linear — https://linear.app

| Medida | Desktop | Móvil |
|---|---|---|
| h1 | 44px (24px) | relación h1/cuerpo 2,75× (1,5×) |
| Familias top | Inter Variable; Berkeley Mono para datos | igual |
| Escala: mediana entre pasos | 1,2 (1,083) | — |
| Line-height cuerpo / h1 | 1,6 / 1,0 | 1,6 / 1,33 |
| Medida de lectura | ~57ch a 736px (prosa real) | ~57ch a 490px |
| Grid principal | 6 columnas a ~1420px | track a 972px (layout de showcase) |
| Espaciado frecuente | 6, 30, 4, 12px (3 de top-12 múltiplos de 8) | 8, 4, 30, 12px |
| Colores agrupados | 9 (6) | top: #F7F8F8, gris #8A8F98, casi-negro |
| Motion CSS top | 0,1s ease; 0,15s cubic-bezier(0.25,0.46,0.45,0.94) | 0,1s ease |
| Nav | 72px (64px) | radios 0 / pill / 4px |
| Peso / LCP aprox | ~643 KB transferidos, LCP 2456ms | ~328 KB, 1848ms |

Fuente: `mediciones/linear-app-1440x900.json`, `mediciones/linear-app-390x844.json`.

Patrones copiables:
1. **Dos voces y listo:** sans de producto + mono solo para datos/etiquetas
   (Inter Variable + Berkeley Mono). Regla: máximo 2 familias en producto C.
2. **Hover/presión ≤150ms con easing con nombre**, no `ease` genérico repetido:
   la segunda transition medida ya declara su curva.
3. **Medida de prosa ~55–60ch aunque el contenedor sea 1424px:** el ancho de
   página no es el ancho de lectura.

## Stripe — https://stripe.com

| Medida | Desktop | Móvil |
|---|---|---|
| h1 | 48px (34px) | relación 3× (2,13×) |
| Familias top | sohne-var; SourceCodePro | igual |
| Escala: mediana entre pasos | 1,091 (1,1) | escala muy fina, muchos pasos chicos |
| Line-height cuerpo / h1 | 1,4 / 1,15 | 1,35 / 1,03 |
| Medida de lectura | nota legal 75ch a 920px (`max-width:920px`); cuerpo visible 26ch a 390px | — |
| Grid principal | 12 columnas a 1266px | 3 columnas a 438px |
| Espaciado frecuente | 8, 24, 4, 16px (base 4/8 clara en el top) | igual |
| Colores agrupados | **28 (20)** — outlier: incluye gradientes y texto sobre foto | top: grises azulados #64748D/#061931 |
| Motion CSS top | 0,3s cubic-bezier(0.25,1,0.5,1); 0,8s en pieza grande | 0,3s; 0,15s linear |
| Nav | 76px (66px) | radios 0 / 4 / 6px |
| Peso / LCP aprox | ~1654 KB, LCP 1040ms | ~1588 KB, 1448ms |

Fuente: `mediciones/stripe-1440x900.json`, `mediciones/stripe-390x844.json`.

Patrones copiables:
1. **Grilla de 12 declarada** sobre un contenedor menor que el viewport
   (1266px): el sistema manda sobre el ancho de pantalla.
2. **Espaciado en base 4/8 verificable en el top frecuente**, aunque la escala
   tipográfica tenga pasos finos (mediana 1,09): fina en tipo, gruesa en espacio.
3. **Color contado, no contado a ojo:** Stripe agrupa 28 colores con tolerancia
   por sus gradientes — la lección inversa es declarar el presupuesto de color
   (máx. N grupos) y medirlo, no asumirlo.

## Vercel — https://vercel.com

| Medida | Desktop | Móvil |
|---|---|---|
| h1 | 64px (48px) | relación 4× (3×) |
| Familias top | GeistSans; Geist Mono | igual |
| Escala: mediana entre pasos | 1,143 (1,2) | — |
| Line-height cuerpo / h1 | 1,429 / 1,0 | 1,429 / 1,167 |
| Medida (párrafo más largo) | 24ch a 288px, `max-width:288px` — es **copy corto de tarjeta**, no prosa | 14ch a 170px |
| Grid principal | 12 columnas a 1392px | 12 tracks declarados a 342px |
| Espaciado frecuente | 2, 6, 12, 4px (ritmo fino 2/4/6/12) | igual |
| Colores agrupados | 6 (6) | top: #EBEBEB, #171717, #4D4D4D — escala de grises cerrada |
| Motion CSS top | 0,1s y 0,15s `cubic-bezier(0.4,0,0.2,1)` | igual |
| Nav | 64px (64px) | radios 0 / pill / 20px |
| Peso / LCP aprox | ~2096 KB, LCP 568ms | ~2080 KB, 524ms |

Fuente: `mediciones/vercel-1440x900.json`, `mediciones/vercel-390x844.json`.

Patrones copiables:
1. **Paleta de grises cerrada (6 grupos) con un solo acento fuera del texto
   medido:** copiar el presupuesto, no los grises.
2. **Una curva para todo lo rutinario** (`cubic-bezier(0.4,0,0.2,1)` en 100–150ms):
   un easing de sistema, repetible y chequeable.
3. **Nav de 64px idéntico en desktop y móvil:** la barra no cambia de alto al
   encogerse; cambia el contenido.

## Arc — https://arc.net (hoy redirige el foco a Dia, según su propio texto medido)

| Medida | Desktop | Móvil |
|---|---|---|
| h1 | 76px (52px) | relación 4,75× (3,25×) |
| Familias top | ABC Oracle; -apple-system | igual |
| Escala: mediana entre pasos | 1,1 (1,071) | — |
| Line-height cuerpo / h1 | 1,41 / 1,14 | 1,41 / 1,01 |
| Medida de lectura | ~42ch a 590px (prosa real) | ~23ch a 342px |
| Grid principal | 2 columnas a 1440px | sin grid >200px detectado |
| Espaciado frecuente | 4, 24, 5, 9px | 4, 24, 5, 7px |
| Colores agrupados | 9 (9) | top: rgba(0,0,0,.85), gris #7F7F7F, blanco |
| Motion CSS top | 0,2s ease (rutina) y 0,7s ease (pieza) | igual |
| Nav | «header» capturado de 198px (255px): incluye bloque superior, **no usar como alto de barra** | radios 0 / 5 / pill |
| Peso / LCP aprox | ~1709 KB, LCP 372ms | ~1709 KB, 432ms |

Fuente: `mediciones/arc-1440x900.json`, `mediciones/arc-390x844.json`.

Patrones copiables:
1. **Un gesto largo por página, el resto ≤200ms:** 0,7s aparece como excepción
   de pieza; la rutina vive en 0,2s. Regla: 1 excepción declarada por pantalla.
2. **h1 grande con medida angosta (76px / ~42ch):** el titular manda sin
   ensanchar la lectura.
3. **Radio pill solo como gesto repetido** (999px en botones/chips), el resto
   recto o casi recto (0–5px): el redondeo es excepción contada.

## Teenage Engineering — https://teenage.engineering

| Medida | Desktop | Móvil |
|---|---|---|
| h1 | **sin elemento h1 detectado** en el DOM visible | igual |
| Familias top | te-20 (una sola) | una sola |
| Escala: mediana entre pasos | 1,356 (1,236) | — |
| Line-height cuerpo | 1,154 | 1,154 |
| «Párrafo más largo» | 14ch a 226px — es el pie de página (©), **no prosa**: sin medida de lectura exigible en home de catálogo | 10ch |
| Grid principal | 4 columnas a 1437px | 2 columnas a 389px |
| Espaciado | top frecuente vacío (pocos elementos con texto: 29) | 8 / 21px aprox. |
| Colores agrupados | 3 (5) | top: #D7D8DB, #272727, #F1F2F2 |
| Motion CSS top | 0,2s ease-in | 0,15s ease |
| Nav | sin header/nav detectado como bloque (29 elementos de texto en toda la home) | — |
| Peso / LCP aprox | ~1292 KB, LCP 340ms | ~547 KB, 220ms |

Fuente: `mediciones/teenage-engineering-1440x900.json`,
`mediciones/teenage-engineering-390x844.json`.

Patrones copiables:
1. **Una familia, pocos grises, casi sin cajas:** la jerarquía la hace el
   producto y el espacio, no el contenedor. Regla C: la fila manda, la card sobra.
2. **Página liviana por omisión:** 22–29 elementos de texto y LCP medido de
   220–340ms; el «diseño» es sustracción. Presupuesto: contar elementos de texto
   visibles en home como chequeo.
3. **Sin h1 semántico visible = deuda:** copiar la economía visual, no la falta
   de jerarquía accesible (un h1 real por página, aunque sea visualmente chico).

## Apple — https://www.apple.com/cl/ y https://www.apple.com/cl/iphone/

| Medida | Home CL (desktop) | iPhone CL (desktop) | Móvil (home / iPhone) |
|---|---|---|---|
| h1 | 34px | 80px | 34px / 48px |
| relación h1/cuerpo | 2× | 4,71× | 2× / 2,82× |
| Familias top | SF Pro Text; SF Pro Display | igual | igual |
| Escala: mediana | 1,333 | 1,429 | 1,214 / 1,357 |
| Line-height cuerpo / h1 | 1,333 / 1,471 | 1,471 / 1,05 | 1,333 / 1,429 |
| Medida | 95ch a 980px es la **dirección legal en el pie**, no lectura principal | ~20ch a 292px (copy corto de producto) | 35ch / 20ch |
| Grid | 2 columnas a 1440px | track de 7 columnas a 2724px (carrusel) | 2 / 7 |
| Colores agrupados | 6 (6) | 8 (8) | top: negro, #F5F5F7, #1D1D1F |
| Motion CSS top | 0,32s cubic-bezier(0.4,0,0.6,1); 0,4s ease | 0,1s linear; 0,3s cubic-bezier(0,0,0.5,1) | 0,3–0,4s |
| Nav | 44px (48px) | 44px (48px) | radios 0 / pill |
| Peso / LCP aprox | ~2469 KB, 1080ms | ~1714 KB, 868ms | 1557 / 1545 KB |

Fuente: `mediciones/apple-cl-1440x900.json`, `mediciones/apple-cl-390x844.json`,
`mediciones/apple-cl-iphone-1440x900.json`, `mediciones/apple-cl-iphone-390x844.json`.

Patrones copiables:
1. **Nav bajito y estable (44–48px en ambos viewports):** la barra global no
   compite con el titular; en C, techo de nav declarado igual en 1440 y 390.
2. **Dos familias de la misma casa por rol** (Text para cuerpo, Display para
   titular): mismo gesto que Geist/SF — una voz, dos cortes por tamaño.
3. **Copy de producto corto y medida corta conviven con h1 grande (80px/20ch):**
   en lenguaje B/C de marketing, la lámina/sección puede ir a h1 ≥4× cuerpo con
   bajada de ~20–45ch, sin tocar la medida de lectura larga.

## Ganadores medidos (contexto, no vara de producto)

De `mediciones/RESUMEN.md` (2026-12-15): Locomotive h1 70px, 2 grupos de color,
motion 0,9s de firma y grid de 12; Immersive Garden h1 72px, 3 colores, 1 familia;
Lusion h1 36px con solo 2 colores y grid de 12; Lando Norris h1 38px y motion de
0,75s con curva propia. Igloo Inc, Noomo y Bruno Simon midieron 0 elementos de
texto DOM (canvas/WebGL o preloader) con transferencias de ~15.039 KB, sin dato
y ~7.042 KB respectivamente: el contraste útil para el sistema es de **presupuesto**
(qué techo de KB/LCP paga un gesto canvas), no de tipografía.
