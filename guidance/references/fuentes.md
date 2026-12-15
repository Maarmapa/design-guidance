# Fuentes — popularidad, alternativas OFL a Agrandir y pares por lenguaje (F1B)

Estado: **informe de la Fase 1B (2026-12-15)**. La propuesta de archivos está en `tokens/fonts-propuesta.css` + `tokens/FUENTES-PROPUESTA-v2.1.md` y **no está activa**: espera el GO de Map. Ningún archivo existente de `tokens/*.css`, `tokens/*.md` ni `tokens/tokens.json` se modificó en esta fase.
Fecha de consulta de todo lo web y medido: **2026-12-15**, salvo donde se indica otra fecha de la fuente.

## Cómo se midió (y qué no se puede afirmar)

- **Google Fonts Analytics**: https://fonts.google.com/analytics cargado con Playwright (Chromium local, 1440×900, una carga). La tabla visible trae «Total Font Views» y un ranking por familia con vistas totales y de 7 días. Se parsearon 1.786 filas (script `/tmp/f1b/analytics.mjs`, salida `/tmp/f1b/analytics-rows.json`; ambos en `/tmp`, no commiteados). La propia página muestra el rango «2026 Dec 8 – 2026 Dec 15» para la ventana de 7 días.
- **Lista «Popular» de fonts.google.com**: se cargó `https://fonts.google.com/?sort=Popular`, pero el DOM devolvió el orden por defecto («Trending») y solo 13 enlaces `/specimen/` únicos en la primera carga, así que **no se usa como ranking**: queda como «no verificado como orden Popular». Primeras familias en ese DOM: Roboto, Edu VIC WA NT Hand, Noto Sans Coptic, Open Sans, Google Sans, Inter, Montserrat, Poppins, Lato.
- **npm**: descargas de paquete con `https://api.npmjs.org/downloads/point/last-month/<paquete>` y `point/last-year/<paquete>` para `@fontsource/<id>` y `@fontsource-variable/<id>` (script `/tmp/f1b/npm.py`, salida `/tmp/f1b/npm.json`; no commiteado). Ojo: es descarga de paquete npm, **no** uso en sitios ni usuarias únicas; un paquete puede venir como dependencia de otro. Sirve para comparar adopción en desarrollo web, no como censo.
- **Referentes**: una carga por sitio a 1440×900 con Playwright, solo texto y estilos computados de `h1`/`p`/`body`, sin capturas de terceros (script `/tmp/f1b/refs2.mjs`, salida `/tmp/f1b/referentes.json`; no commiteado).
- **Licencias**: texto `LICENSE` de cada paquete Fontsource en jsDelivr; se marcó OFL solo si el texto contiene «SIL OPEN FONT LICENSE» (37 paquetes verificados en esta pasada, 2026-12-15).
- **Hoja de prueba propia**: HTML local con «Pack ñandú, ¡oferta única! 480 g — 12.345 CLP» en 3 pesos por candidata, mirado por mí antes de elegir. Las dos capturas están en esta carpeta: `hoja-prueba-a.png` (184 KB) y `hoja-prueba-b.png` (128 KB). Ninguna candidata mostró glifos faltantes para ñ, ¡, ¿ ni tildes áéíóú en la hoja; la diferencia fue legibilidad en chico, no cobertura.

### Top 10 de Google Fonts Analytics (vistas totales, consultado 2026-12-15)

| Rank | Familia | Total vistas | Vistas 7 días |
|---:|---|---:|---:|
| 1 | Roboto | 35,287,944,945,032 | 61,690,154,823 |
| 2 | Open Sans | 19,426,025,927,097 | 40,226,707,977 |
| 3 | Google Sans | 11,905,847,569,160 | 29,633,380,680 |
| 4 | Lato | 5,179,185,209,284 | 7,542,294,217 |
| 5 | Noto Sans JP | 5,143,128,047,429 | 7,560,005,409 |
| 6 | Montserrat | 4,589,350,469,769 | 12,025,584,284 |
| 7 | Poppins | 2,669,226,389,570 | 10,646,774,539 |
| 8 | Roboto Condensed | 2,636,551,156,126 | 3,659,180,751 |
| 9 | Oswald | 2,320,810,885,814 | 2,662,445,731 |
| 10 | Inter | 2,034,463,065,494 | 21,216,278,248 |

Fuente: https://fonts.google.com/analytics (consulta 2026-12-15, medición propia). Volumen histórico no es lo mismo que «buena para este sistema»: mira la pregunta §7 de `tokens/00-taste-base.md` («¿esto fue elegido o es por defecto?»).

## Tabla de candidatas

Categoría = lectura de la hoja de prueba y de la ficha pública, no una clasificación oficial única. «npm mes» = el mayor entre paquete estático y variable medidos (`est` = `@fontsource/`, `var` = `@fontsource-variable/`). Analytics = ranking parseado de Google Fonts Analytics (2026-12-15). Geist Sans no aparece con ese nombre exacto en las 1.786 filas parseadas: **no verificado en Google Fonts**; su evidencia acá es Fontsource + vercel.com.

| Familia | Categoría | OFL | npm último mes | Analytics GF | En referentes (h1/body) | Ejes probados | Veredicto |
|---|---|---|---|---|---|---|---|
| Bricolage Grotesque | grotesca expresiva irregular | sí | 5.443.963 (var) | #162 | — | variable wght | ya en v2; voz A, no ancha |
| Archivo | grotesca ancha/neutra | sí | 4.596.383 (var) | #80 | — | wdth 62–125% + wght 100–900 (un archivo) | **shortlist: sustituta ancha de Agrandir (A)** |
| Syne | grotesca extra-ancha expresiva | sí | 631.340 (est) | #415 | — | variable wght 400–800 | **shortlist: póster A, titulares cortos** |
| Unbounded | expandida redondeada futurista | sí | 771.018 (var) | #356 | — | variable wght | descartada: redonda, nicho |
| Space Grotesk | grotesca tech | sí | 5.861.253 (est) | #104 | — | variable wght | descartada: cubierta por Geist/Schibsted |
| Familjen Grotesk | grotesca neutra | sí | 223.494 (var) | #876 | — | variable wght | descartada: redundante |
| Anybody | grotesca expandida póster | sí | 140.221 (var) | #1071 | — | variable wght | descartada: redundante con Archivo |
| Funnel Display | display condensada | sí | 338.015 (est) | #1076 | — | variable wght | descartada como sistema: gesto puntual |
| Funnel Sans | sans texto | sí | 151.660 (est) | #970 | — | variable wght | descartada: redundante, uso bajo |
| Big Shoulders Display | display ultra-condensada | sí | 429.143 (var) | no verificado | — | variable wght | descartada como sistema: gesto puntual |
| Anton | condensada póster, 1 peso | sí | 2.672.657 (est) | #51 | — | estática 400 | descartada como sistema: 1 peso, condensada |
| Bebas Neue | condensada display, 1 peso | sí | 1.949.927 (est) | #58 | — | estática 400 | descartada como sistema: idem Anton |
| Host Grotesk | grotesca neutra ancha | sí | 296.088 (var) | #919 | — | variable wght | descartada: redundante |
| Hanken Grotesk | grotesca humanista de texto | sí | 2.604.643 (var) | #409 | — | variable wght | descartada: redundante |
| DM Sans | geométrica de texto | sí | 4.953.206 (est) | #38 | — | variable wght (archivo existe) | descartada: neutra; plan B de texto si se pide |
| Instrument Sans | neo-grotesca UI | sí | 4.433.016 (var) | #341 | — | variable wght | **plan B de C, no descargada** |
| Onest | neo-grotesca blanda | sí | 1.288.361 (var) | #427 | contralabs: 2ª tras GT Standard en h1 | variable wght | descartada: blanda para UI densa |
| Manrope | geométrica-humanista ancha | sí | 7.230.399 (var) | #56 | — | variable wght | descartada: ancha de marca, no UI densa |
| Geist Sans | grotesca UI | sí | 1.666.765 (est) | no aparece (ver arriba) | **vercel.com: h1 y body** | estáticas 400/500/600 | **shortlist: C** |
| Geist Mono | mono UI | sí | 20.194.541 (var) | no verificado | no medido en h1/body | variable wght | no descargada: ya está IBM Plex Mono |
| Inter Tight | sans compacta | sí | 1.875.267 (var) | #194 | — | variable wght | descartada: apretada en chico |
| Fraunces | serif editorial blanda/wonky | sí | 6.312.162 (var) | #285 | — | variable wght 100–900 | **shortlist: B (y A editorial acotada)** |
| Instrument Serif | serif display alto contraste | sí | 5.801.249 (est) | #267 | — | estática 400 | descartada: frágil en chico, solo display grande |
| Gloock | serif display ultra-contraste | sí | sin descarga medida en la API | no verificado | — | estática 400 | descartada: póster de moda, no sistema |
| IBM Plex Sans | sans texto/UI | sí | 12.525.423 (est) | #52 | — | estática en v2 | ya en v2 |
| IBM Plex Mono | mono etiqueta | sí | 23.595.516 (est) | #135 | — | estática en v2 | ya en v2: etiqueta de los 3 lenguajes |
| Newsreader | serif de lectura/itálica | sí | 3.905.899 (var) | #353 | — | itálica estática en v2 | ya en v2: excepción contada de B |
| Schibsted Grotesk | grotesca de texto | sí | 1.311.426 (var) | #147 | — | estáticas en v2 | ya en v2: texto A/B/C vigente |
| Young Serif | serif display | sí | 515.287 (est) | #886 | — | estática en v2 | ya en v2: display B sobria |
| Inter | sans UI | sí | 35.997.844 (est) | #10 | **linear.app: h1 y body** | variable wght | descartada por §7: es el default medido |
| Montserrat | geométrica display/texto | sí | 7.965.677 (est) | #6 | — | no probado en esta pasada | descartada: default histórico |
| Poppins | geométrica redonda | sí | 9.553.647 (est) | #7 | — | no probado en esta pasada | descartada: idem |
| Work Sans | sans de texto | sí | 1.263.964 (est) | #28 | — | variable wght | descartada: redundante |
| Public Sans | sans de texto | sí | 2.178.430 (var) | #110 | — | variable wght | descartada: redundante |
| Source Sans 3 | sans de texto | sí | 2.879.523 (var) | #97 | — | variable wght | descartada: redundante |
| Outfit | geométrica texto/display | sí | 3.487.425 (est) | #77 | — | variable wght | descartada: redundante |
| Plus Jakarta Sans | geométrica de texto | sí | 5.574.808 (var) | #100 | — | variable wght | descartada: redundante |

Fuentes de la tabla: OFL = `LICENSE` de Fontsource vía jsDelivr (2026-12-15); npm = api.npmjs.org `downloads/point/last-month` (2026-12-15); Analytics = https://fonts.google.com/analytics (2026-12-15); referentes = medición propia (tabla siguiente); ejes = archivos probados en jsDelivr y, para Archivo/Syne/Fraunces, el `index.css`/`wdth.css` de Fontsource.

## Tipografías en los sitios de referencia (medido 2026-12-15, 1440×900)

| Sitio | h1 computado | Otro texto computado |
|---|---|---|
| linear.app | «Inter Variable», SF Pro Display… (590, 44px) | «Inter Variable»… (400, 16px en body) |
| stripe.com | sohne-var (300, 48px) — Söhne, comercial | sohne-var (400, 16px) |
| vercel.com | GeistSans (400, 64px) | GeistSans (400, 16px) |
| arc.net | «Exposure VAR», Georgia, serif (600, 76px) | «ABC Oracle» en el párrafo; body «Marlin» |
| teenage.engineering | sin h1 en la home medida | te-20 (300) — fuente propia |
| apple.com/cl | SF Pro Text (600, 34px) | SF Pro Display (400) según elemento |
| textures.dev | suisse, Inter… (500, 50px) | suisse, Inter… (400, 16px) |
| contralabs.com/frontierdesign | «GT Standard L Light»… Onest (400, 60px) | «GT Standard L»… Onest |

Lectura honesta: los referentes fuertes usan mayoritariamente fuentes comerciales o propias (Söhne, Suisse, GT Standard, SF Pro, Exposure, te-20). De las candidatas OFL de esta ronda, las que aparecen en una pila medida son Geist Sans (vercel.com, primera opción), Inter Variable (linear.app, primera opción; descartada por default, ver abajo) y Onest (contralabs.com/frontierdesign, segunda opción tras GT Standard). El resto no tiene esa evidencia de referente: su caso es popularidad npm/Analytics + hoja de prueba.

## Listados públicos con fecha

- **Web Almanac 2024 — Fonts** (HTTP Archive, publicado el 2024-11-11, https://almanac.httparchive.org/en/2024/fonts): en escritorio, Roboto 15,2 %, Font Awesome 10,4 %, Open Sans 5,6 %, Poppins 4,7 %, Montserrat 3,3 %, Inter 1,0 %. Es uso en la web medida por HTTP Archive, no una lista de descargas.
- **Typewolf** (https://www.typewolf.com/all-fonts, consultado el 2026-12-15): «Top 10 Most Popular Fonts of 2025» = Söhne, Feature, Neue Montreal, Founders Grotesk, Cardinal, Editorial Old, Signifier, Monument Grotesk, GT Super, Suisse Int'l; «Top 10 de 2024» = Lausanne, Reckless, Monument Grotesk, Tiempos Headline, GT America, Neue Montreal, Self Modern, Suisse Int'l, Editorial New, Roboto Mono. Son sitios destacados por Typewolf, casi todos con fuentes comerciales: sirve como mapa de gusto 2024–2025, no como menú descargable.
- **UrbanFonts / Typealoud, «The Most Popular Google Fonts of 2024»** (2025-03-26, https://www.typealoud.com/guides/the-most-popular-google-fonts-of-2024): blog secundario, no es Google. Afirma que Bricolage Grotesque fue la display revelación de 2024 y que Instrument Serif y Fraunces ganaron terreno en serif. Se cita como señal secundaria, consistente con lo medido acá (Bricolage variable 5.443.963/mes e Instrument Serif estático 5.801.249/mes, 2026-12-15).
- **Google Fonts Retrospective / Year in Review 2024–2025**: no se encontró una publicación oficial con ese título en la búsqueda del 2026-12-15. **No verificado**: no se inventa. Lo oficial sí medido acá es Analytics (arriba).
- **Awwwards type trends**: no verificado en esta pasada (sin fuente con fecha descargada); queda fuera a propósito en vez de citarla de memoria.

## Agrandir: por qué no se commitea y qué se le acerca

Ficha pública de Pangram Pangram (https://pangrampangram.com/products/agrandir, consultada el 2026-12-15): familia sans contemporánea de 74 estilos (7 pesos × 5 anchos × itálicas + 4 estilos Text) o una variable de 3 ejes; en Wide, pesos de Thin 150 a Black 900; sets estilísticos Default/Grotesk/Geometric; pensada para titulares grandes, web, logos y pósteres, con spacing muy cerrado. Fonts In Use (https://fontsinuse.com/typefaces/95594/agrandir) confirma la variable con ejes de ancho y peso, 5 anchos y 7 pesos predefinidos.

No se commitea ni se descarga porque, según el briefing de esta fase, su licencia gratuita de Pangram Pangram es **solo para uso personal**, no OFL. Meterla en una repo pública de diseño iría contra esa licencia. Queda como referente visual para proyectos puntuales que la licencien, no como fuente del sistema.

Rasgos a imitar con OFL: (1) eje de ancho real, de condensada a expandida; (2) negros de verdad (800–900) que aguantan titulares cortos en mayúsculas; (3) grotesca con quirk propio, no neutra; (4) spacing cerrado en display.

Según la hoja de prueba (`hoja-prueba-a.png`, mirada antes de elegir):

- **Archivo** es la más cercana en mecanismo: grotesca ancha y negra, limpia, con eje de ancho 62–125 % y peso 100–900 en un solo archivo variable de Fontsource. En la hoja, a 800 se ve ancha y negra sin deformar; a 400 queda neutra para texto. Le falta el quirk de Agrandir: es «la ancha ordenada».
- **Syne** es la más cercana en gesto: extra-ancha, negra (800) y expresiva; en la hoja el titular de prueba se parte en dos líneas antes que las demás. Es póster, no sistema: titulares cortos y con medida.
- **Unbounded** también es ancha y negra, pero redondeada y futurista: acá se lee como otra marca, no como grotesca street.
- **Bricolage Grotesque** (ya en v2) aporta el quirk irregular, pero no es ancha: en ropa sirve de voz secundaria, no reemplaza el negro ancho.

Conclusión A: **Archivo expandida negra como sustituta de sistema + Syne 800 como gesto de póster acotado + Bricolage como voz ya aprobada**. Ninguna OFL calza 1:1 con Agrandir; la combinación cubre ancho, negro y personalidad sin pagar licencia.

## Shortlist final

Base v2 que sigue: Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono, Newsreader, Schibsted Grotesk, Young Serif (6 familias; «las 5» del briefing las cuenta agrupando IBM Plex). Nuevas descargadas en esta fase (latin, jsDelivr de Fontsource; presupuesto total 264.564 bytes ≈ 258 KiB ≤ 1,2 MB):

| Familia nueva | Archivo en tokens/fonts/ | Bytes | SHA-256 (inicio) | Licencia guardada |
|---|---|---:|---|---|
| Archivo | archivo-latin-wdth-normal.woff2 | 90.104 | e3a28eade21a900c | OFL-archivo.txt |
| Syne | syne-latin-wght-normal.woff2 | 34.608 | 68b623f0e45b9050 | OFL-syne.txt |
| Fraunces | fraunces-latin-wght-normal.woff2 | 36.444 | 0c1f61f79bbc1ee1 | OFL-fraunces.txt |
| Geist Sans | geist-sans-latin-400-normal.woff2 | 33.400 | e6ef6abb39c762ed | OFL-geistsans.txt |
| Geist Sans | geist-sans-latin-500-normal.woff2 | 34.716 | 40073e90816315c9 | OFL-geistsans.txt |
| Geist Sans | geist-sans-latin-600-normal.woff2 | 35.292 | 9d99fbd791968493 | OFL-geistsans.txt |

Total: **264.564 bytes**. Cada licencia se guardó desde el `LICENSE` real del paquete Fontsource y se verificó con `head` que no fuera un 404 (primera línea = copyright de la familia).

Por qué estas y no otras, en una línea cada una:

- **Archivo** (Analytics #80, npm variable 4.596.383/mes): única candidata de la hoja con ancho+peso variables en un archivo; es el mecanismo de Agrandir.
- **Syne** (npm estático 631.340/mes, variable 415.174/mes; Analytics #415): gesto póster ancho/negro sin equivalente en v2; se acota a titulares cortos.
- **Fraunces** (npm variable 6.312.162/mes; Analytics #285): serif editorial con carácter que sobrevive a tamaños medianos en la hoja B; cubre el hueco «serif con voz» de B mejor que Young Serif (display sobria) y que Newsreader (itálica).
- **Geist Sans** (npm estático 1.666.765/mes; vercel.com la usa como primera opción en h1 y body): mejor lectura en chico de la hoja B junto a Instrument Sans, y de las pocas candidatas con evidencia en referente real. Entra estática en 3 pesos porque en los paquetes medidos Fontsource no publicó variable de Geist Sans (sí de Geist Mono, no descargada: ya está IBM Plex Mono).

## Pares propuestos por lenguaje

«Escala de pesos» = qué pesos usar, no una escala tipográfica nueva (los tamaños siguen siendo los de cada lenguaje en v2).

### A — editorial / street / ropa / cultura

1. **Top A1 (sistema):** display **Archivo** expandida (`font-stretch` 115–125 %, peso 800–900, titulares cortos, tracking cerrado) + texto **Schibsted Grotesk** 400/500 + etiqueta **IBM Plex Mono** 400/500. Por qué: es el mecanismo ancho+peso de Agrandir con popularidad medida (#80 Analytics, 4,6 M npm variable/mes), sin descargar texto nuevo.
2. **Top A2 (póster):** display **Syne** 800 (solo titulares cortos; en la hoja se parte antes que las demás) + texto **Archivo** 400/600 en ancho normal + etiqueta **IBM Plex Mono**. Por qué: gesto street/futurista para drops y cultura; se acota porque a 400 sigue mandando mucho.
3. **A vigente v2 (respaldo):** **Bricolage Grotesque** 600/800 + Schibsted Grotesk + IBM Plex Mono, como está hoy. Por qué se mantiene: ya aprobada y con quirk editorial; pierde en ancho frente a A1/A2.

### B — consultora / estudio, decks 16:9

1. **Top B1:** display **Fraunces** 500–700 (con la regla v2: una frase serif por pieza, nunca por bloque) + texto **Schibsted Grotesk** 400/500/600 + etiqueta **IBM Plex Mono**. Por qué: en la hoja B, Fraunces es la serif editorial que no se rompe a tamaño mediano; variable con 6,3 M descargas/mes medidas. El layout de deck (margen 96 px, pie anclado) no cambia.
2. **B vigente v2 (respaldo sobrio):** **Young Serif** 400 + **IBM Plex Sans** 400/500 + IBM Plex Mono. Por qué se mantiene: opción sin descarga nueva para clientes conservadores; Fraunces queda para piezas con voz editorial declarada.
3. **B texto largo (si se pide):** **Newsreader** itálica contada (400/500, ya en v2) sobre Schibsted. No sumar una tercera serif: sería default disfrazado de elección (§7).

### C — UI de producto

1. **Top C1:** texto/UI **Geist Sans** 400 (lectura), 500 (énfasis y botones), 600 (títulos de tarjeta/ficha) + etiqueta y dato en **IBM Plex Mono** con `tnum`. Por qué: es la única candidata nueva que es primera opción en un referente medido (vercel.com) y en la hoja B empató en lo alto en texto chico; cubre «sans de producto con evidencia» sin tocar el sistema actual.
2. **C vigente v2 (respaldo sin descarga):** **Schibsted Grotesk** 400–700 + IBM Plex Mono. Por qué se mantiene: ya está en producto y en tokens v2; C1 es mejora propuesta, no obligación.
3. **Plan B documentado, no descargado:** **Instrument Sans** variable (npm variable 4.433.016/mes; Analytics #341). En la hoja B fue la segunda mejor en chico, muy cerca de Geist. Si Map prefiere 1 archivo variable a 3 estáticos, este es el cambio con el mismo rol, pero sin evidencia en referente medido: **no verificado en referentes**.

## Qué se descartó y por qué (resumen)

- **Inter / Roboto / Open Sans / Montserrat / Poppins**: volumen no es argumento acá; Inter es literalmente el default medido en linear.app. Elegirlos sería responder «es por defecto» a la pregunta §7.
- **Unbounded**: ancha y negra, pero redondeada/futurista; cambia la marca en vez de vestirla.
- **Space Grotesk, Familjen, Host, Hanken, Work Sans, Public Sans, Source Sans 3, Outfit, Plus Jakarta Sans, DM Sans**: grotescas correctas y redundantes con Schibsted/Archivo/Geist ya medidas o ya en v2. DM Sans (#38 Analytics) e Instrument Sans quedan como planes B de texto/UI si se piden.
- **Anybody**: expandida de póster real, pero redundante con Archivo y con uso medido bajo (Analytics #1071).
- **Bebas Neue, Anton, Big Shoulders Display, Funnel Display**: condensadas de póster con uso alto en algunos casos (Anton Analytics #51, npm 2.672.657/mes estático), pero son gesto, no sistema de tres voces. Si un drop pide condensada, se descarga en esa pieza, no en la base.
- **Instrument Serif, Gloock**: hermosas en grande, frágiles en chico en la hoja B (hairlines que desaparecen). Uso válido: display puntual grande; no entran a la base.
- **Onest, Manrope**: ambas populares y legibles. Manrope es ancha de marca para UI densa; Onest es más blanda y su mejor evidencia acá es ser segunda opción en contralabs.com/frontierdesign. Geist/Instrument cubren UI mejor en la hoja.
- **Inter Tight**: en la hoja B se aprieta en chico; sirve de título compacto, no de texto de producto.

## Archivos de esta fase y prueba de carga

Nuevos, sin tocar los existentes de v2:

- `tokens/fonts-propuesta.css` — @font-face nuevas + `--fp-a-*`, `--fp-b-*`, `--fp-c-*` (sin `size-adjust`, no calculado).
- `tokens/FUENTES-PROPUESTA-v2.1.md` — nota corta: propuesta para GO, no activa.
- `tokens/fonts/archivo-latin-wdth-normal.woff2`, `syne-latin-wght-normal.woff2`, `fraunces-latin-wght-normal.woff2`, `geist-sans-latin-{400,500,600}-normal.woff2`.
- `tokens/licenses/OFL-archivo.txt`, `OFL-syne.txt`, `OFL-fraunces.txt`, `OFL-geistsans.txt`.
- `guidance/references/fuentes.md` (este informe), `hoja-prueba-a.png`, `hoja-prueba-b.png`.

Prueba de carga (2026-12-15): página HTML en `/tmp` que enlaza `tokens/fonts-propuesta.css` y `tokens/fonts.css`, corrida con Playwright. Las 6 woff2 nuevas respondieron HTTP 200, sin fallas de red. Con `document.fonts.load(...)` previo por familia/peso, `document.fonts.check` dio `true` para Archivo 100/400/900, Syne 400/800, Fraunces 100/900 y Geist Sans 400/500/600. Nota honesta: un primer `check` sin cargar dio `false` en las familias no usadas en el documento todavía; ese es el comportamiento normal de FontFaceSet, no un 404.

Sin GO de Map no se fusiona nada a los CSS de lenguaje. Queda pendiente si Map quiere: (a) activar Geist Sans estática o cambiar a Instrument Sans variable (plan B), (b) sumar los ejes SOFT/WONK/opsz de Fraunces en archivos separados (no descargados en esta fase), (c) calcular `size-adjust` para los fallbacks.

## Dirección lujo austero (Fase 3, 2026-12-15)

Disparador: Map pidió reflejar lo medido en Affinity/Balenciaga (`lujo-austero-affinity-balenciaga.md`): wordmark/titular líder, mayúsculas condensadas o muy bold, blanco/negro casi puros. Se probó en una hoja propia (`hoja-prueba-f3.png`, 148 KB, mirada antes de decidir; archivos de prueba solo en `~/dg-v2/work/fonts-test/`, no versionados):

- **Archivo wdth 62 / wght 900 / tracking −0,02em**: bloque negro sólido, pero la palabra se cierra («CALLENORTE») y los contadores se aprietan. A wdth 72 / wght 800 con tracking positivo chico sí funciona como mayúsculas de sistema.
- **Anton 400**: el más usable como wordmark real en la hoja — condensado, negro por dibujo (no por peso), espacio de palabra conservado. Popularidad medida igual que en F1B (2026-12-15): npm `@fontsource/anton` 2.672.657/mes; Analytics Google Fonts #51 (en la tabla F1B de arriba). En referentes medidos F3: ninguno usa Anton (Affinity usa serif propia; Balenciaga, familias propias BB): su caso es hoja de prueba + popularidad, no evidencia de referente.
- **Big Shoulders Display 900** (npm variable 429.143/mes): rival más negro que Anton, pero contadores más cerrados en la hoja y uso medido mucho menor. **Bebas Neue** (1.949.927/mes): elegante pero liviana de trazo para un wordmark negro. **Oswald 700** (variable 945.625/mes; estático 3.247.423/mes): sólida, más industrial que lujo. **Barlow Condensed 600** (3.728.230/mes): la más blanda/redondeada. **League Gothic**: no se pudo descargar el woff2 latin variable desde Fontsource en esta pasada (respuesta no válida), así que no entra por evidencia incompleta, no por descarte tipográfico.
- **Grotescos de texto probados** (misma hoja, 20 px, con ñ/¡/tildes): Inter Tight, Hanken Grotesk, Instrument Sans y Host Grotesk pasan todos la cobertura; la diferencia fue de densidad, no de glifos. No se suma ninguno: el rol de texto neutro ya lo cubren Schibsted Grotesk (v2) y Geist Sans (propuesta F1B), y sumar un cuarto grotesco sería default disfrazado de elección.

**Familia nueva agregada (solo si la hoja la justificaba: sí, 1):**

| Familia | Archivo | Bytes | Licencia |
|---|---|---:|---|
| Anton | `tokens/fonts/anton-latin-400-normal.woff2` | 18.612 | `tokens/licenses/OFL-anton.txt` (SIL OFL 1.1, texto real de Fontsource, verificado) |

Total F3: 18.612 bytes ≤ 300 KB. Declarada en `tokens/fonts-propuesta.css` como `--fp-a-wordmark` / `--fp-b-wordmark` (Anton primero, Archivo con `font-stretch:72%` y peso 800 como respaldo del mismo gesto). Anton es de un solo peso (400): se acota a wordmark y titulares cortos en mayúsculas; no es familia de texto. Carga verificada con la hoja de prueba (`document.fonts.check` true para Anton en la hoja F3).

**Par recomendado por lenguaje bajo esta dirección:**

- **A (Calle Norte):** wordmark/titular **Anton** en mayúsculas (o Archivo wdth 72 % · wght 800 si el titular lleva minúsculas) + texto **Schibsted Grotesk** + mono IBM Plex para anotaciones sobre foto.
- **B (Acme Studio):** titular-conclusión y dominante en **Archivo wdth 72 % · wght 800** en mayúsculas (Fraunces solo si una frase serif suma, nunca en la misma pantalla que el wordmark condensado) + texto Schibsted.
- **C (Northwind):** esta dirección entra **leve**: base monocroma y micro-acento solo en el foco; texto/UI sigue en **Geist Sans** (propuesta F1B) o Schibsted v2. El producto denso no se disfraza de lujo: manda la tabla.
