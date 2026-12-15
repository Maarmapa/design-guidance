# Lenguaje B — MAP SpA / Aigentic OS — v2

Estado: **PROPUESTA v2**. La v1 (`in/design-system-v1/map-spa/LENGUAJE.md`) sigue vigente hasta que Map apruebe por pieza en `../CAMBIOS-v1-a-v2.md`. Este documento es el lenguaje completo actualizado.

## Cambios vs v1 (resumen; detalle y evidencia en CAMBIOS-v1-a-v2.md)

- **B1 — Lámina = titular-conclusión + un elemento dominante.** Cada lámina afirma su conclusión en el titular y tiene **un** elemento mucho mayor que lo demás (número, tabla o diagrama). Lo demás acompaña a ≤40 % de la escala del dominante.
- **B2 — Dos versiones del mismo deck, declaradas:** *present* (≥30 px cuerpo, mínimo 24 px, detalle en notas) y *send* (leído solo: cuerpo 24–30 px con mín. 18 px, notas convertidas en texto visible breve). Nunca se achica la letra para que entre más texto: se parte la lámina o se va a notas.
- **B3 — Margen de lámina 96 px (corrige los 64 px de v1)** y grilla vertical de 5 bandas que llena el tercio inferior (titular / dominante / evidencia / cierre / pie anclado). El vacío muerto del specimen v1 queda prohibido por construcción, no por promesa.
- **B4 — Registro de 6–8 pareos tipográficos medidos con espécimen** (fuente, uso, tamaño mínimo, cuándo NO). Lo que no tenga espécimen no entra a un deck.
- **B5 — El gesto de firma (spray) definido con más carácter y contado:** un solo gesto por pieza, de una lista cerrada de formas (punto grande, regla corta, numeral teñido, palabra serif única). En v1 lámina 1 el spray aparecía dos veces (línea serif + punto suelto): en v2 eso es un fallo de checklist, no un detalle.
- **B6 — Cómo se ve una lámina rica sin cards:** grilla con reglas, numerales grandes, diagramas simples (1 eje, 1 comparación), fotografía/figura a sangre cuando exista material real. Ritmo oscuro/claro entre láminas declarado en el índice del deck.
- **B7 — B-web con UN solo gesto scroll-driven declarado** (o ninguno), con degradación `prefers-reduced-motion`; el color se deriva con `color-mix` y se re-mide.
- **B8 — B-editorial con una demo o tabla viva por ensayo** en vez de ilustración decorativa.
- **B9 — Entrega del sistema como página viva con procedencia por regla** (DESIGN.md por lenguaje + esta lista), no como PDF suelto.
- **Sin cambio:** paleta y proporciones, Bricolage/Plex/Newsreader restringida, escala 16:9 cerrada en valores (120/84/56/40/36/30/24 mínimo), pie mono anclado, estado como texto, firma «Mario Maldonado · MAP SpA», separación de marcas (ninguna pieza B lleva lima ni logo Boykot).

## Identidad en pocas líneas

Papel plano, tinta casi negra, una frase grande con quiebre pensado y evidencia en filas. El cobalto actúa (acción, número, foco); el spray firma una vez por pieza. Sin canvas de laboratorio, sin cards de plantilla. *(v1, sin cambio)*

## Paleta (tokens.css)

| Token | Valor | Uso | Proporción aprox. |
|---|---|---|---|
| `--papel` | #F1F2F2 | Fondo estándar | 60 % |
| `--papel-calido` | #F7F6F2 | Solo variante web/portafolio (v2 Papel) | — |
| `--noche` / `--tinta` | #0C0D0F | Texto, bordes, láminas oscuras | 25 % |
| `--acento` | #2347D9 | Acción, números de fila, foco | 7 % |
| `--acento-ink` | #7D9DFF | Cobalto solo sobre `--noche` | <1 % |
| `--spray` | #FF5A1F | **Un** gesto por pieza (punto, palabra serif, regla corta) | 1–2 % |
| `--linea` | #D3D7DC | Hairlines, tablas | 5 % |
| `--ok` | #137A48 | Estado en producción (siempre con texto) | <1 % |

*(tabla v1, sin cambio)*

**v2 — Derivados:** estados hover/fondo de chip = `color-mix(in oklch, var(--acento) 10%, var(--papel))` y equivalentes declarados en `tokens-v2.css`, **re-medidos** antes de llevar texto (regla de base v2). El spray sobre papel da 2,78:1: nunca como texto; solo gesto gráfico grande o sobre noche (6,2:1). El cobalto claro sobre noche (7,5:1) es el único derivado «claro» permitido para texto chico en lámina oscura. — https://www.w3.org/TR/css-color-5/ (verificado)

## Tipografía y pareo

- Display: **Bricolage Grotesque** 800, tracking −0.02 a −0.03 em, lh 0.98. *(v1)*
- Texto: **IBM Plex Sans** 400/500/600. *(v1)*
- Metadatos: **IBM Plex Mono** 400/500, eyebrow tracking 0.14 em. *(v1; en lámina el eyebrow va a ≥24 px — ver B3: el eyebrow de 13–19 px del specimen v1 quedaba bajo el mínimo de Teams y es exactamente lo que v2 corrige contándolo como texto de lámina.)*
- Serif itálica puntual: **Newsreader** itálica, máximo una frase por pieza (en el titular o una cita). Nunca como gancho repetido por sección: ese fue el gesto aigentic rechazado en la ronda v2 del portafolio. *(v1; v2 lo endurece con la pregunta «¿elegido o por defecto?» de la base v2 — https://claudiavaduvescu.com/en/articles/the-next-default)*
- Fuentes: **woff2 locales alojados** en `../fonts/` (borde v1 corregido: en la carpeta de trabajo sí venían bajo `map-spa/fonts/` — Bricolage 400/600/800, Plex Sans 400/500, Plex Mono 400/500, Newsreader itálica 400/500 — y se copian a esta propuesta). `font-display: swap`, subset latino. *(cierre de hueco v1 §1)*

### v2 — Registro de pareos (B4): 8 pareos medidos, con uso y prohibición

| # | Pareo | Uso declarado | Mínimo | Prohibido |
|---|---|---|---|---|
| P1 | Bricolage 800 display + Plex Sans lede | Titular-conclusión de lámina | titular ≥84 px | titular en 2+ colores |
| P2 | Bricolage 800 número + Plex Sans explicación 2 líneas | Bloque de datos / dominante numérico | número ≥120 px en dominante | 4 números con igual peso (sin dominante) |
| P3 | Plex Mono etiqueta + Bricolage título de fila + Plex Sans estado | Tabla de evidencia (procedencia) | cuerpo ≥30 px (present) | estado solo por color |
| P4 | Bricolage 800 + Newsreader itálica (una frase) | Titular con una palabra en serif —**solo si el giro es semántico** (la palabra cambia el sentido) | — | serif en ≥2 bloques; serif como «toque» sin giro |
| P5 | Plex Sans 500 + Plex Mono metadato | Cuerpo de documento / ensayo | 17–18 px (documento) | mono para párrafos |
| P6 | Bricolage 600 titular web + Plex Sans bajada | B-web hero de una frase | titular ≤112 px web | hero oscuro con tarjeta |
| P7 | Plex Mono folio/pie + Bricolage H2 | Pie de lámina y cierres de sección | pie ≥24 px en lámina | pie <24 px en 16:9 |
| P8 | Newsreader itálica cita + Plex Sans contexto | B-editorial: cita inicial | una por ensayo | sustituir la foto/demo por la cita |

Procedencia: criterio propio construido sobre la disciplina v1 (máx. 3 voces) + la evidencia de escala cerrada de Rauno/Linear (https://rauno.me, https://linear.app —verificadas—) + el método «pareo con espécimen» de Typewolf/Fonts In Use como vara de curaduría (https://typewolf.com, https://fontsinuse.com —en el CSV—). Los especímenes medidos viven en `specimen-v2-16x9` (láminas) y en la hoja de sistema.

## Escala tipográfica (16:9, cerrada)

120 display · 84 H1 · 56 H2 · 40 H3 · 36 lede · 30 cuerpo · 24 mínimo absoluto de lámina (etiquetas mono también ≥24 px en present). Nada bajo 24 px en present; en send, mínimo 18 px declarado por lámina (ver B2). *(valores v1 del ajuste Grok Bot, sin cambio; se agrega el mínimo para etiquetas, que v1 dejaba en 22 px y el render medía ~17–19 px)*

## Grilla y espaciado — v2 (B3, B6)

- **Margen de lámina: 96 px** en 1920×1080 (v1 decía 64 px; el ajuste posterior de v1 ya subía a `--deck-margin:96px` en tokens — v2 lo vuelve regla de lenguaje y lo mide en el render). Web 1440: 72 px.
- **Grilla de 5 bandas verticales** (de arriba a abajo): eyebrow+folio → titular-conclusión → **elemento dominante** → fila de evidencia (reglas, estado, fecha) → pie anclado. Las bandas se distribuyen con `space-between`/grilla explícita sobre los 1080 px menos márgenes (96 top + 96 bottom de fondo): **ninguna banda puede quedar vacía** salvo la lámina de título-marco, que se declara como tal en el índice.
- Columnas: 12 columnas de 96 px con gutter 32 px dentro de los márgenes (1920 − 192 = 1728 = 12×112 + 11×32 → columna ≈112 px; se declara la grilla usada en cada espécimen, no se improvisa por lámina).
- Hairlines: 1 px `--linea` para filas; 2 px `--tinta` solo bajo titular de sección o sobre la tabla dominante. Toda regla llega al margen izquierdo y derecho de su banda (96 px) o no existe.
- **Ritmo oscuro/claro:** el índice del deck declara la secuencia (p. ej. portada clara → oscura de contexto → claras de evidencia → cierre oscuro). Una lámina oscura aísla; dos oscuras seguidas se funden en pantalla compartida. — criterio propio (B6).
- **Lámina rica sin cards (B6):** se compone con (a) numerales grandes mono/Bricolage alineados a columna, (b) tablas con hairline y columna de estado, (c) diagramas de 1 eje / 1 comparación (barras con etiqueta directa, nunca leyenda lejana), (d) fotografía o figura **a sangre** cuando exista material real autorizado. Prohibido rellenar con cards iguales; si hay que agrupar, mandan las reglas. — criterio propio + vara Pentagram (sistema tipográfico como estructura, https://www.pentagram.com) y Koto (ritmo editorial, https://koto.com), ambas verificadas en el CSV como referencias de principio, no de look.

## Anatomía de lámina v2 (B1)

1. **Titular-conclusión** (≥84 px, máx. 2 líneas, quiebre manual): afirma, no nombra el tema. Mal: «Metodología». Bien: «El cobalto actúa; el spray firma una vez» — el titular *es* la lámina.
2. **Elemento dominante:** un número (≥200 px), una tabla que ocupa ≥60 % del ancho útil, o un diagrama/foto a sangre. Todo lo demás ≤40 % de su escala.
3. **Lede con tesis:** un tramo en negrita (la tesis), el resto regular. Máx. 2 líneas a 36 px.
4. **Evidencia con estado y fecha** en filas (mono nº + título + qué pasó + estado como texto). Sin dato verificado, la fila no existe: se rotula «ejemplo» en el espécimen.
5. **Pie mono anclado** (≥24 px): firma + folio `NN / TT — EJEMPLO 16:9` cuando aplica.

Dos versiones (B2), producción:
- **Present** (Teams/proyector): escala_cerrada de arriba, mín. 24 px, detalle en notas del orador, prueba doble: se entiende al 50 % (teléfono) y aguanta al 200 % (proyector).
- **Send** (leído solo, ~3 min): cuerpo 24–30 px, mín. 18 px, las notas se vuelven 2–3 líneas visibles bajo el dominante, titular-conclusión se mantiene. Un mismo archivo HTML con clase `.send` que baja la escala un escalón declarado — nunca un archivo separado improvisado.
Procedencia: https://www.manypixels.co/blog/presentations/pitch-deck-design (send 18–24 pt leído solo vs present ≥30 pt, un dominante por lámina — verificado) + https://uprising.agency/blog/pitch-decks/how-to-design-a-startup-pitch-deck y https://www.slideegg.com/blog/presentation-tips/how-to-make-a-pitch-deck-the-complete-2026-guide/ (ambas en el CSV).

## El gesto de firma — spray, definido (B5)

Lista cerrada de formas (elegir **una** por pieza; contarlas; si hay 2, una sobra):
1. **Punto spray** grande (Ø 28–40 px en 1920) junto al folio o como remate del titular — solo cuando hay espacio real en esa esquina, nunca flotando en un tercio vacío.
2. **Regla corta** spray (120×6 px) bajo la palabra-tesis del titular.
3. **Numeral teñido:** el número dominante en spray (solo si es EL dominante y único elemento en spray).
4. **Palabra serif única** en spray (Newsreader itálica, una palabra/frase; cuenta como el gesto y no se suma otro).

Prohibido: spray en titular completo + punto suelto (el fallo del specimen v1 lámina 1), degradés spray, spray como fondo. Sobre papel el spray no lleva texto (2,78:1); sobre noche sí puede llevar número display (6,2:1). — criterio propio, construido sobre la proporción v1 (spray 1–2 %).

## Texturas y movimiento

Ninguna textura de fondo en deck/documento. En web (B-web) se admite solo el gesto de firma declarado; cero gradientes, cero blur. *(v1)*
**v2 (B7):** B-web puede tener **un** gesto scroll-driven único y declarado en su DESIGN.md (p. ej. el titular que se fija y la evidencia que entra por filas), implementado con `animation-timeline` CSS y apagado con `prefers-reduced-motion` (queda el estado final, sin desplazamiento). Si no se puede declarar en una frase, no entra. Procedencia: https://web-platform-dx.github.io/web-features-explorer/features/scroll-driven-animations/ + https://darkroom.engineering (en producción, inspeccionado: `animation-timeline: view()`), ambas verificadas. En deck: solo crossfade 150–250 ms entre láminas (tabla de motion de la base); nada de parallax en pantalla compartida.

## Componentes

- **Hero/lámina de título:** eyebrow mono cobalto, titular 84–120 px en 2 líneas máximo, lede ≤36 px con **un** tramo en negrita (la tesis), dominante anclado entre titular y pie, pie mono con hairline. *(v1, con B1/B3)*
- **Bloque de datos:** número Bricolage grande + explicación en 2 líneas; acento solo en el dominante, no en los cuatro. *(v1, endurecido por B1)*
- **Tabla/lista (índice):** tabla HTML semántica, Nº en mono cobalto, título Bricolage, qué pasó, estado como texto («En producción» / «Documentado»), nunca solo color. *(v1)*
- **Chip/etiqueta:** mono, borde 1.5 px tinta u ok, pill. Solo para estado. *(v1)*
- **CTA:** enlace cobalto subrayado 3 px con offset 6 px, o botón pill tinta único por pantalla. El spray nunca es un botón más compitiendo. *(v1)*
- **Card:** evitar — también en v2, y ahora además medirlo: ninguna lámina puede componerse con ≥3 cajas iguales con sombra. Si hace falta agrupar, hairlines y columnas. *(v1 + criterio medible v2)*

## Do's y don'ts propios

Sí: titular-conclusión · un dominante · evidencia con estado · quiebre manual del titular · pie siempre presente · fondo plano con intención. *(v1 + B1)*
No: fondo blanco perdido con contenido arriba a la izquierda · letra bajo mínimo · serif itálica por bloque · hero oscuro con tarjeta specimen (v1 rechazada) · azul en todo · **v2:** dos gestos spray · lámina sin dominante · tercio inferior vacío no declarado.

## Adaptación por formato

- **16:9 1920×1080:** escala cerrada, margen 96, grilla de 5 bandas, present/send por clase. Ver `specimen-v2-16x9` (4 láminas + hoja de contactos).
- **Web 1440 (B-web):** titular ≤112 px, ancho de texto 680–760 px, una pantalla = una unidad (titular + bajada + franja de casos). Un gesto scroll-driven declarado o ninguno (B7).
- **Móvil 390:** titular con quiebre manual re-hecho (no el de desktop encogido), márgenes 20–24 px, tabla vuelve a filas apiladas, sin overflow.
- **Documento:** misma paleta/tipo, cuerpo 17–18 px, tablas semánticas; la serif itálica solo para la cita destacada. *(v1)*
- **B-editorial (v2 — B8):** `--papel-calido`, cuerpo Plex Sans 18 px lh 1.6, Newsreader solo en cita inicial; **una demo tocable o tabla viva por ensayo** (el argumento se prueba en la misma página: números que se pueden ordenar, una curva con su fuente). Es el patrón de los ensayos interactivos verificados (Josh Comeau, Maxime Heckel — https://www.joshwcomeau.com, https://maximeheckel.com, en el CSV). Sin demo posible, se declara y no se decora.

## Variantes (no lenguajes nuevos)

- **B-web (portafolio maarmapa + Aigentic OS web):** mismos tokens; fondo `--papel-calido`, sin escala 16:9 (titular web 80–112 px), hero de una frase estilo v2-A «Papel». Evidencia: la v1 (hero oscuro + canvas + cards) fue rechazada por Map; v2-A es la recomendación del informe `direcciones-v2.md` y está en `v2-a-papel.jpg`. **Su aprobación final por Map no consta en la evidencia: no la doy por hecha (ver HUECOS-v2).** Aigentic OS web aún arrastra bandas aigentic rechazadas: debe migrar a esta variante. *(v1, sin cambio de fondo; v2 le agrega B7/B9)*
- **B-editorial:** como arriba con B8. *(v1 + v2)*
- **v2 (B9) — Entrega como página viva:** el sistema B se entrega como página sobria (papel cálido, una frase, tokens + especímenes + procedencia por regla enlazada), no como PDF. Es vendible y auditable: cada regla enlaza a su fuente verificada o se marca «criterio propio». — criterio propio sobre el precedente registrado en `bookmarks-analysis.md` §7.3.4 (brand guidelines sin PDF / página viva) y el formato DESIGN.md de StyleMoth (https://stylemoth.com).

## Qué NO es este lenguaje

No es Boykot sin lima: acá no hay logo de tienda, ni Courier de archivo comercial, ni precios, ni «— Boykot Crew». El spray no es el lima: el spray firma una vez; el lima vende una vez. Ver `SEPARACION-MARCAS.md` de v1 (vigente). *(v1, sin cambio)*
