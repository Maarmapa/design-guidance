# Base de taste v2 — compartida por A Boykot, B MAP SpA y C Producto

Estado: **PROPUESTA v2**. La v1 (`in/design-system-v1/00-taste-base.md`) sigue vigente hasta que Map apruebe cada cambio en `../CAMBIOS-v1-a-v2.md`. Este documento es la base completa actualizada, no solo el diff: lo que no cambió se mantiene textual en espíritu y se marca «sin cambio vs v1».

Fuentes de los cambios: URLs verificadas el 2026-12-14 en `../out/referencias.csv` (97 filas) y en los dos estudios (`research-report.md`, `bookmarks-analysis.md`), o «criterio propio» explícito. Nada de cifras inventadas.

---

## Principios de oficio

1. **Una idea por pantalla/lámina.** Si hay dos acciones compitiendo, sobra una. *(sin cambio vs v1)*
2. **El vacío es diseño o es error: decide cuál.** Aire arriba del titular, marcos con regla y pie anclado = intención. Contenido apretado arriba a la izquierda con 40 % de lienzo huérfano = error (así se veía el deck de Anida). *(sin cambio vs v1)*
3. **Tokens antes que pantallas.** Nada de tamaños ni colores arbitrarios fuera de la escala cerrada de cada lenguaje. *(sin cambio vs v1)*
4. **Contenido realista, siempre.** Sin lorem, sin stats inventados, sin rankings sin evidencia. Si el dato no está verificado, la pieza no sale. Contenido de ejemplo siempre rotulado «ejemplo». *(precisión v2)*
5. **Si todo es acento, nada es acento.** Un color de acción por bloque; un gesto de firma por pieza. *(sin cambio vs v1)*
6. **Juzgar contra referencias fuertes, no contra otras piezas de IA.** Referencias vivas: textures.dev (textura que reacciona sin gritar), Frontier Design / Contra Labs (precisión de benchmark: briefs reales, juicio de diseñadores), Baku (campo a sangre, centro quieto, una acción), newsletter Boykot v6 (estándar aprobado), portafolio v2 dirección A «Papel. Una frase» (la v1 plana fue rechazada por Map). *(sin cambio vs v1)*

### v2 — Pregunta de control (nueva)

7. **¿Esto fue elegido o es por defecto?** En cada decisión de tipografía, color, motion y textura. Es la tesis de Vaduvescu («The Next Default», verificado por fetch el 2026-12-14): las recetas anti-slop de los vendors —serif itálica de acento, grano, grotesca expresiva— se volvieron el **segundo default** en menos de un año; hasta la guía de Anthropic ya nombraba «una palabra en itálica» entre los tells más comunes hacia septiembre de 2026. Convertir el «look anti-IA» en receta es exactamente el error a evitar. Si una regla v2 no puede responder por qué esta y no otra, se borra. — https://claudiavaduvescu.com/en/articles/the-next-default
   - Procedencia: evidencia verificada (ver arriba). Riesgo: aplicar la pregunta como ritual vacío. Mitigación: la respuesta se escribe en el espécimen o en el DESIGN.md del lenguaje (ver § Contrato v2), no solo se piensa.

### v2 — La lista cerrada es un contrato verificable, no una guía

8. **Contrato de «lista cerrada verificable».** Cada lenguaje publica su lista corta de valores permitidos (colores, tamaños, espaciados, radios, duraciones, easings) en formato tipo DESIGN.md + tokens, y cada pieza se chequea contra esa lista antes de mostrarse. StrictThemes lo formula sin romanticismo: 9 de 10 tells de AI slop se miden contra una lista cerrada; el tell nº 6 («un gris nuevo por elemento») y el nº 9 («espaciado fuera de escala») son el mismo fallo —una página sin sistema— visto en color, tipo y espacio. — https://strictthemes.com/guides/ai-slop-ui-tells/ · https://stylemoth.com (660+ sistemas entregados como CSS/tokens JSON/DESIGN.md con roles y «cuándo usar cada tamaño», verificado por fetch)
   - **Procedencia por regla (nuevo, obligatorio en v2):** cada regla nueva en un LENGUAJE-v2.md lleva su puntero a la fuente verificada (URL + fecha) o la marca «criterio propio». Lo no verificado se declara hueco, nunca se cita de memoria. Método inspirado en designsystems.surf (registrado en `bookmarks-analysis.md` §4.1.9): enlazar cada regla extraída a su origen para que Map confirme. — criterio propio sobre evidencia de estudio.
   - **Checklist medible por lenguaje** (minimum, declarada en cada LENGUAJE-v2.md):
     - [ ] 0 colores fuera de token (incluidos derivados `color-mix` sin declarar); 0 tamaños fuera de escala sin excepción escrita.
     - [ ] 0 espaciados fuera de la escala de 8 px del lenguaje.
     - [ ] Contraste medido par por par (≥4,5:1 texto normal, ≥3:1 texto grande) —incluidos los derivados— y anotado en la pieza o su DESIGN.md.
     - [ ] Targets interactivos ≥24×24 px (WCAG 2.2 §2.5.8); acción primaria móvil ≥44 px.
     - [ ] Foco visible ≥2 px con contraste ≥3:1 contra fondo adyacente; nunca color como único canal de estado.
     - [ ] Motion: toda duración rutinaria ≤300 ms dentro de la tabla § Motion; `prefers-reduced-motion` probado.
     - [ ] Trama: toda textura con ficha completa (§ Texturas) y control de pausa donde reacciona.
     - [ ] Sin desborde horizontal a 1440/390 (medido programáticamente: `scrollWidth ≤ innerWidth`).
     - [ ] Revisión visual a 100 % y a 200 % recortando regiones sobre el PNG real (no solo el HTML).
     - [ ] Pregunta §7 respondida por escrito para tipografía, color, motion y textura.
   - Procedencia: StrictThemes + StyleMoth (verificadas) + WCAG 2.2 (https://www.w3.org/TR/WCAG22/, https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) + criterio propio para el formato.

## Disciplina tipográfica

- Escala cerrada por lenguaje. Interlineado display 0.95–1.02; cuerpo 1.45–1.55. *(sin cambio vs v1)*
- `text-wrap: balance` en titulares; `text-wrap: pretty` en prosa larga donde el motor lo soporte; quiebres manuales en puntos con sentido (concepto completo por línea, nunca «stack / completo» partido). El balance ayuda, no reemplaza el quiebre pensado. *(precisión v2; evidencia: Linear sirve `balance`/`pretty` en el CSS inspeccionado — https://linear.app — y Rauno Freiberg cierra su escala en 10–48 px, https://rauno.me)*
- Cero huérfanas: la última línea no puede ser una palabra sola ni partir una unidad («120 / px»). Ancho de columna se ajusta antes que forzar la frase. *(sin cambio vs v1)*
- Jerarquía por tamaño + peso + tracking, no por cajas. Máximo 3 voces tipográficas por pieza (display / texto / monoetiqueta; la serif es excepción puntual declarada en MAP SpA). *(sin cambio vs v1)*
- Eyebrow mono en mayúsculas con tracking 0.12–0.16 em: firma de archivo, no decoración repetida por sección. *(sin cambio vs v1)*
- **v2 — Numerales tabulares por defecto** en scores, montos, conteos y folios (clase `.tnum`, `font-variant-numeric: tabular-nums`). Los números que se comparan en columna no pueden bailar entre filas. — criterio propio (recoge la crítica Ember a Job Fit, §5.1 de `in/jobfit-ember-critique.md`); reforzado por Geist, que publica mono con `tnum` — https://vercel.com/geist
- **v2 — Nada de «serif itálica por bloque» como receta anti-IA.** La serif itálica vale solo como excepción declarada y contada (en B: máximo una frase por pieza, como ya manda v1). Si aparece en dos bloques seguidos, es default, no elección (§7). *(endurecimiento v2 de la regla v1; evidencia: Vaduvescu, ver §7.)*

## Ritmo y espacio sin vacío muerto

- Márgenes iguales izquierda/derecha, declarados por formato (72 px web MAP, 64 px lámina 16:9 en v1 —**v2 corrige la lámina a 96 px**, ver Lenguaje B—, 24–28 px mail Boykot). *(precisión v2 en B)*
- Escala de espaciado cerrada (8 / 16 / 24 / 32 / 48 / 64 / 72 …). Nada de `margin-top: 37px` suelto. *(sin cambio vs v1)*
- Reglas (hairlines) eligen dos bordes y se respetan: si una regla llega al margen derecho, todas llegan. Pie de lámina anclado al borde inferior. En láminas: distribuir filas entre titular y pie (space-evenly o grilla), nunca dejar el tercio inferior vacío salvo slide de título-marco explícito. *(sin cambio vs v1)*
- **v2 — Un borde por estructura.** Nadie dibuja dos veces el mismo límite (borde + sombra, card dentro de card). Si la estructura se siente sin verse (hairline única por fila), mejor. — criterio propio desde la crítica Ember §5.2 y la norma Geist de dibujar cada borde una vez — https://vercel.com/geist

## Que no se vea «AI template» (anti-slop)

Prohibido, textual de Map y verificado en las piezas rechazadas *(sin cambio vs v1)*:

- Hero con gradiente genérico, glassmorphism, sombras suaves de plantilla.
- Tarjetas idénticas repetidas como relleno; íconos de librería sin criterio; stock genérico; emojis como adorno.
- Palabras serif itálicas como gancho repetido por bloque (fue el gesto «aigentic» rechazado en portafolio v2).
- Stats repetidos en tres lugares; segundo CTA compitiendo con el primero.
- Canvas/grilla/toolbar decorativa en la puerta de un sitio personal (v1).

Lo que sí delata mano humana: quiebre de titular pensado, un solo gesto de firma (punto spray, trazo lima, textura settle), datos con estado y fecha, números mono en color de acción solo donde hay acción. *(sin cambio vs v1)*

**v2 — Lista medible de tells (no solo adjetivos).** A la lista negra de arriba se agrega el chequeo contra la lista cerrada (§8): color fuera de token, gris nuevo por elemento, tamaño casi igual sin escala, espaciado fuera de escala, todo-redondo (pill en todo), cards dentro de cards, glow bajo el botón principal, texto gris de bajo contraste «elegante». Nueve de diez se miden; el décimo (gradiente índigo→violeta→rosa) se ve. — https://strictthemes.com/guides/ai-slop-ui-tells/

## Movimiento y texturas

### Motion — tabla v2 (nueva en la base)

Toda microinteracción rutinaria vive **bajo 300 ms**. Fuera de esa tabla, razón escrita o no entra. *(nuevo v2)*

| Elemento | Duración | Easing | Fuente |
|---|---|---|---|
| Presión de botón / toque | 100–160 ms | `ease-out` | Emil Kowalski |
| Tooltip / popover chico | 125–200 ms | `ease-out` | Emil Kowalski |
| Hover de color/fondo | 120–180 ms | `ease` (hover) | Ember Job Fit §5.3/5.4 + Emil |
| Dropdown / select | 150–250 ms | `ease-out` | Emil Kowalski |
| Expand de fila / acordeón | 180–250 ms | `ease-in-out` | criterio propio acotado por Emil |
| Modal / drawer | 200–300 ms (rutina) | `ease-out` | Emil (200–500 ms); v2 cierra la rutina en 300 |
| View transition lista→ficha | 200–250 ms | `ease-in-out` | criterio propio; API en plataforma (ver abajo) |
| Crossfade entre láminas | 150–250 ms | `ease` | criterio propio (B; nunca parallax en deck) |

- Easings de cabecera: entrada/salida `cubic-bezier(0.22,1,0.36,1)`; moverse en pantalla `cubic-bezier(0.65,0,0.35,1)`; hover `cubic-bezier(0.4,0,0.2,1)`; el overshoot `cubic-bezier(0.34,1.36,0.64,1)` se gasta **una vez**, en el gesto de firma de la pieza. Valores publicados en transitions.dev/easings.net (registrados en `bookmarks-analysis.md` §4.2.18–19) y en la tabla de Emil verificada en CSV.
- Springs solo cuando el gesto se puede interrumpir (drag con momentum, cursor interpolado con `useSpring`); un keyframe reinicia desde cero al interrumpir. Spring de referencia estilo Apple `{duration: 0.5, bounce: 0.2}` — en ese caso la duración del spring se declara como excepción, no como rutina.
- Fuentes: https://github.com/emilkowalski/skills/blob/main/skills/emil-design-eng/SKILL.md · https://emilkowal.ski · https://animations.dev (todas verificadas en `referencias.csv`). Los valores 100–260 ms y los easings concretos también constan en transitions.dev según el estudio de bookmarks; transitions.dev **no** está en `referencias.csv`, así que se cita como «registrado en bookmarks-analysis» y no como URL verificada del CSV de 97. Declarado así a propósito.
- **`prefers-reduced-motion` (regla dura v2):** apaga loops, scroll-driven y parallax; deja el estado final visible o un crossfade instantáneo según la tabla. En C la textura queda quieta y sin WebGL, «Pausar fondo» sigue existiendo. Nunca movimiento sin esta degradación probada. Token en `tokens-base-v2.css`.
- **Scroll-driven animations** son plataforma desde el 2026-10-27 («Newly Available», Safari 26 desde el 15-sep-2025) y Darkroom las usa en producción con `animation-timeline: view()`. En v2 se admiten con **un solo gesto declarado por pieza** en B-web/C (nunca en deck ni en mail), desactivado con reduced-motion. — https://web-platform-dx.github.io/web-features-explorer/features/scroll-driven-animations/ · https://darkroom.engineering · https://www.w3.org/TR/scroll-animations-1/
- **View transitions** lista→ficha en C (con fallback instantáneo donde no haya soporte): continuidad visual en vez de loader inventado. — criterio propio; la API está en el mismo paquete de plataforma citado por el estudio (Chrome I/O 2026 / WWDC25, https://developer.chrome.com/blog/new-in-web-ui-io26, https://developer.apple.com/videos/play/wwdc2025/233 —ambas en el CSV—).

No *(sin cambio vs v1)*: animación que distraiga del dato; gradiente arcoíris de fondo; textura que baje el contraste del texto. El puntero mueve el fondo, nunca el texto (lección Baku).

### Texturas — ficha de trama v2 (nueva)

Toda trama que entre a un lenguaje se publica con ficha completa. Sin ficha, no entra. *(nuevo v2, desde §6.2.2 de bookmarks-analysis)*

| Campo | Settle (C) | Cruces «+» (A) | Semitono (A) |
|---|---|---|---|
| Paso | 7 px | 32 px (grilla) | 9 px |
| Trazo / diámetro | línea 1 px, 45° | brazo 1 px, +90° | punto Ø ≈3,2 px |
| Opacidad | tinta al 3,5 % | blanco al 4,5 % | tinta sobre papel / blanco tenue sobre noche según pieza |
| Amplitud al cursor | máx. 6 px de desplazamiento del campo | sin reacción en mail; estática en post | sin reacción (still) |
| Pausa | obligatoria, control visible | n/a (estática) | n/a (still exportable) |
| Degradación | móvil: quieta · reduced-motion: quieta sin WebGL | mail: CSS sin imágenes o still PNG | mail: still PNG; nunca WebGL/MP4 |
| Lima/spray en la trama | no | no | no (el acento vive fuera de la trama) |

La familia settle es **catálogo nombrable**, no fondo único: textures.dev vende 49+ texturas con nombre (Pinch, Twist, Watch, Settle, Magnet, Swell, Lift, Beam, Cells, Warp, Blinds, Pillars) con amplitud y pausa, verificado por fetch. — https://textures.dev. Tratar cada trama como token con nombre es lo que permite pedir «settle, amplitud baja, pausable» y obtener siempre lo mismo en Job Fit y Licitación Fit.

**Material por capas (precisión v2):** cualquier «glass» va solo en la capa funcional (controles flotantes), nunca bajo texto de lectura. Es la regla del HIG de Apple para Liquid Glass y la misma idea que «el puntero nunca mueve el texto». — https://developer.apple.com/design/human-interface-guidelines/materials

## Color — derivar y re-medir (nuevo v2)

- Se derivan tintes y estados desde 2–3 bases por lenguaje con `color-mix(in oklch, …)` / sintaxis relativa `oklch(from …)`, en vez de inventar un gris o un acento por elemento. Es práctica en producción hoy (Vercel Geist `color-mix(in oklch, var(--ds-blue-200)…)`, Figma, Darkroom) y está formalizada en CSS Color 5. — https://www.w3.org/TR/css-color-5/ · https://vercel.com/geist · https://darkroom.engineering (las tres en el CSV, verificado el 2026-12-14)
- **Regla dura v2: todo derivado que lleve texto se re-mide.** El porcentaje de mezcla no garantiza el ratio. Cada derivado publicado lleva su contraste calculado sobre el fondo donde se usa (ver los pares medidos en cada LENGUAJE-v2.md y la hoja `base-v2/specimen-sistema`). Si no pasa 4,5:1 (o 3:1 en texto grande), el derivado es fondo/decoración, nunca texto.
- **Umbrales WCAG 2.2:** contraste normal 4,5:1, texto grande 3:1, componentes esenciales 3:1; foco visible siempre; estado nunca solo por color. Norma vigente (Recomendación W3C 12-dic-2024). — https://www.w3.org/TR/WCAG22/ · https://webaim.org/standards/wcag/wcag22
- **Targets:** mínimo 24×24 CSS px (AA, §2.5.8); meta de foco 2 px de perímetro con 3:1 (§2.4.13, AAA) y piso AA de foco visible (§2.4.7) + no oscurecido (§2.4.11). En móvil, acción primaria ≥44 px como meta propia. — https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum · https://www.w3.org/TR/WCAG22/

### Contraste medido (tokens v1, recalculado en esta pasada; idéntico a v1)

Ratios calculados sobre los tokens entregados (método: luminancia relativa WCAG):

- MAP: `--tinta`/`--papel` 17,3:1 · `--acento` 6,3 · `--mute` 5,7 · `--mute-2` 8,4 · spray sobre noche 6,2 · cobalto claro sobre noche 7,5.
- Boykot: blanco/`--noche` 17,9 · `--mute-sobre-noche` 11,3 · lima/negro 13,9.
- Producto: `--tinta`/`--papel` 15,3 · `--mute` 5,4 · blanco/`--acento` 4,9 · blanco/`--marino` 13,9. Ojo: `--acento` (#B4552D) sobre papel da 4,22:1, así que como texto va solo en tamaños display/negrita; texto chico siempre en `--tinta` o `--mute-2`.

*(sin cambio vs v1; los derivados v2 se miden aparte en cada lenguaje)*

## Rendimiento como oficio (nuevo v2, una línea)

LCP ≤2,5 s, INP ≤200 ms, CLS ≤0,1 al p75. Traducción a diseño: la fuente display que entra tarde y cambia el quiebre del titular es un CLS; la textura WebGL que bloquea el hilo es un INP; el hero con video pesado es un LCP. Una trama CSS estática cuesta ~0; un shader a sangre completa debe pagar su gesto. — https://web.dev/articles/vitals

## Checklist de revisión (antes de mostrar una pieza)

1. Abrir el PNG real, no juzgar solo el HTML.
2. Zoom 200 %: recortes limpios, sin halos ni fringe, logo con margen de seguridad, descendentes sin tocar la línea siguiente, sin notas internas filtradas en la pieza (las notas de specimen van fuera de la pieza).
3. Sin desborde horizontal a 1440 / 390 px —**medido programáticamente** (`scrollWidth`), no solo a ojo—; sin huérfanas; quiebres con sentido.
4. Una acción por bloque; acento usado una sola vez donde corresponde.
5. Contraste AA en cada par texto/fondo usado, **incluidos derivados `color-mix`**.
6. Contenido verificado (claims, precios, estados) y marcado «ejemplo» cuando no es dato verificado.
7. Tokens: ninguna variable huérfana en el specimen; fuentes declaradas cargan (locales cuando existan).
8. **v2:** chequeo contra la lista cerrada del lenguaje (§8) con conteo de excepciones; pregunta «¿elegido o por defecto?» respondida para tipo, color, motion y trama; targets ≥24 px y foco visible probados con teclado en piezas interactivas.

*(1–7 sin cambio vs v1; 8 es la adición v2)*

## Referencias

- `in/newsletter-v6/` — estándar Boykot aprobado (en v1 citado como `in/newsletter/`; en esta carpeta de trabajo vive bajo `in/newsletter-v6/`).
- `in/design-system-v1/` — v1 completa, vigente hasta aprobación de v2 por pieza.
- `in/jobfit-audit.md`, `in/jobfit-ember-critique.md` — base de las reglas de C que v2 sube al lenguaje.
- Web (verificadas 2026-12-14, ver `out/referencias.csv`): https://textures.dev · https://contralabs.com/frontierdesign · https://stylemoth.com · https://strictthemes.com/guides/ai-slop-ui-tells/ · https://claudiavaduvescu.com/en/articles/the-next-default · https://github.com/emilkowalski/skills/blob/main/skills/emil-design-eng/SKILL.md · https://www.w3.org/TR/css-color-5/ · https://www.w3.org/TR/WCAG22/
