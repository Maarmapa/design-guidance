# Lenguaje C — Herramientas de producto (Job Fit / Licitación Fit) — v2

Estado: **PROPUESTA v2**. La v1 (`in/design-system-v1/producto/LENGUAJE.md`) sigue vigente hasta que Map apruebe por pieza en `../CAMBIOS-v1-a-v2.md`. Este documento es el lenguaje completo: la novedad central de v2 es que **sube al lenguaje las reglas que hoy viven dispersas en las críticas de Job Fit** (`in/jobfit-audit.md`, `in/jobfit-ember-critique.md`), para que no se pierdan entre documentos.

UI de trabajo: alguien viene a medir un calce y a decidir rápido. Densa en la herramienta, quieta en la puerta. Referencia: rediseño Baku (`in/refs/jobfit-baku-redesign.md` según v1; capturas citadas en v1).

## Cambios vs v1 (resumen; detalle y evidencia en CAMBIOS-v1-a-v2.md)

- **C1 — Fila de ~72 px sin tarjeta como unidad del Explorer** (divisoria 1 px, cargo primero, empresa como metadato). Muere la card bordeada como unidad por defecto de la lista.
- **C2 — Dos vistas, una URL:** lista editorial 72 px y **tabla densa 48–56 px** como vista alternativa persistida (`vista=lista|tabla`); teclado (flechas, Enter expande, ⌘+Enter abre).
- **C3 — URL como estado** (`?q=&categoria=&modalidad=&fuente=&moneda=&base=&sueldo=&veredicto=&orden=&vista=&sel=`): compartir, recargar y volver atrás funcionan. Filtros como **texto** (chip con etiqueta y conteo), nunca solo color.
- **C4 — Sueldo/monto como dato junto al título**, con moneda y base (`$1.800.000–2.200.000 CLP/mes · bruto · Empleos Públicos` / `US$4.000–6.000/mes · base desconocida · Ashby`); CLP y US$ jamás se promedian en la misma fila ni en el mismo benchmark. Benchmarks solo dentro de (moneda, base, categoría, seniority) con `n`, mediana y p25–p75; con n<3 se suprime la mediana.
- **C5 — Una acción primaria visible por fila** («Ver aviso ↗» en tinta sólida, siempre visible); el detalle expandido no repite la salida con otro verbo. Pill de audit solo con borde hairline; si no hay audit, no se dibuja y la fila no se corre.
- **C6 — Estados completos como componentes nombrados:** vacío con siguiente acción («Limpiar filtros» + faceta que más recupera), carga con skeleton de alto = fila, error con **causa y reintento** (por fila cuando aplica, no solo banner global), «sin dato» con fecha («Sin sueldo publicado · consultado 14-dic»), score **siempre con explicación** (fortalezas/brechas; el número solo no decide).
- **C7 — Numerales tabulares** en score, sueldo y conteos (`.tnum` de la base v2); incertidumbre visible junto al score (`~` + «incierto» en texto cuando aplica).
- **C8 — Ficha de la textura settle** (nombre, paso 7 px, línea 1 px a 45°, opacidad 3,5 %, amplitud máx. al cursor 6 px, **pausa obligatoria** con control visible, degradación móvil/reduced-motion: quieta, sin WebGL). Solo en puerta/header; nunca bajo la fila densa.
- **C9 — View transition lista→ficha** (200–250 ms, `ease-in-out`) con fallback instantáneo; microinteracciones bajo la tabla de motion de la base (<300 ms; hover solo desktop 120–180 ms; chevron 150 ms).
- **C10 — Catálogo de estados de agente** (cuando la UI muestra trabajo de un agente: pensando/streaming, auditando, sin audit, error de audit con reintento) — cada estado con texto («Audit · Ember 1.1»), nunca solo spinner ni color.
- **Sin cambio:** papel/arcilla/marino y sus roles, Young Serif solo en puerta + Schibsted en herramienta, puerta quieta con una acción, «Pausar fondo», score con explicación (ahora C6 lo vuelve contrato), un lenguaje para Job Fit y Licitación Fit (si Licitación diverge, variante de tabla documentada, no lenguaje nuevo).

## Identidad en pocas líneas

Papel cálido con textura settle que reacciona al cursor y se pausa; centro quieto con una frase serif y una sola acción; debajo, **filas** planas y legibles con score, plazo y monto. El color vive en el campo, no en los botones. *(v1, con «fichas»→«filas» por C1)*

## Paleta (tokens.css)

| Token | Valor | Uso |
|---|---|---|
| `--papel` | #F3EDE6 | Fondo cálido |
| `--papel-claro` | #FBF8F3 | Header, superficies de trabajo |
| `--papel-hondo` | #E9DDD2 | Tracks, fondos hundidos |
| `--tinta` | #1C1714 | Texto principal |
| `--mute` | #6B5E52 | Secundario (5,4:1) |
| `--acento` | #B4552D | Arcilla: acción, score, subrayado de CTA. Como texto solo display/negrita (4,22:1 sobre papel); botón con blanco da 4,9:1 |
| `--marino` | #1E2B4D | Campo difuso y dato secundario; nunca acción principal |
| `--oro` | #C9A227 | Hilo decorativo mínimo del campo Baku |

*(tabla v1, sin cambio)*

**v2 — Derivados (C, con re-medición):**
- Hover de fila: `color-mix(in oklch, var(--tinta) 5%, var(--papel-claro))` — fondo, sin texto propio; el texto sigue en tinta/mute-2 medidos.
- Fondo activo `sel=`: tinta al 6 % sobre papel-claro, declarada en tokens-v2.
- Chip de sueldo: fondo `--papel-hondo`, texto `--tinta-2` en mono tabular ≥12 px (contraste medido en el espécimen; el tag nunca va en arcilla como texto chico: 4,22:1 no alcanza para 12 px).
- Arcilla oscurecida para texto chico cuando sea imprescindible: `color-mix(in oklch, var(--acento) 72%, var(--tinta))` ≈ #864226 (sobre papel ≈6,4:1 en mezcla srgb equivalente; **re-medir en oklch antes de producción** — regla de base v2). Por defecto: texto chico en tinta.
- Foco: arcilla 2 px + offset 2 px (4,9:1 como botón; sobre papel-claro se declara en tokens-v2 `--foco` y se mide ≥3:1 contra el fondo adyacente).

Procedencia: https://www.w3.org/TR/css-color-5/ + https://vercel.com/geist (escalas con rol fondo/hover/activo; dibujar cada borde una vez), verificadas.

## Tipografía y pareo

- Display: **Young Serif** para la frase de puerta («Mide cuánto calzas con el cargo.») y el nombre del producto. Fallback Georgia. *(v1)*
- Herramienta: **Schibsted Grotesk** (UI y cuerpo 16 px, lh 1.5). *(v1)*
- Metadatos: mono del sistema (`ui-monospace`), scores y estados — **v2:** siempre con `tnum` en cifras (C7). *(v1 + v2)*
- Fuentes: **woff2 locales alojados** en `../fonts/` (Young Serif 400; Schibsted Grotesk 400/500/600/700, bajadas de Fontsource el 2026-12-14 para esta propuesta; licencia OFL de ambas familias). Cierra el hueco v1 §7. *(v2)*
- **v2 — Escala cerrada de herramienta:** 11/12/14/16/19/28/44/72 px (micro → display de puerta). Ningún tamaño intermedio sin excepción escrita en el DESIGN.md del producto. El cargo manda: 15–16 px/600 una línea; empresa/modalidad/lugar en segunda línea ≥12,5 px en `--tinta-2` (nunca en el gris más débil). *(recoge Ember §2.2–2.3: jerarquía invertida y sueldo enterrado eran los fallos nº 2 y 3.)*

## Escala, grilla y espaciado — v2

Puerta: columna centrada ≤760 px, titular 72–84 px en 3 líneas con quiebre manual. *(v1)*
Herramienta: ancho máx. 1180 px. *(v1)*
**v2:** la unidad es la **fila-lista de 72 px** (alto fijo medido; al expandir, alto medido y skeleton de igual alto: cero layout shift) y la **tabla densa de 48–56 px** como vista alternativa (C2). Riel izquierdo de categorías con conteo vivo (18 categorías; en móvil, chips scrolleables); muere el `<select>` único de categoría. `vista=` y densidad persisten en la URL (C3). Radio 14 px se conserva **solo** en cards de detalle/resumen (único lenguaje con radio suave; el tacto es papel, no terminal) — la fila-lista no lleva radio ni borde completo, solo divisoria inferior de 1 px. *(v1 corregido por la crítica Ember §2.5: «todo es tarjeta con borde» = dashboard genérico.)*

## Anatomía de la fila (v2 — C1, C4, C5, C7; fuente: `in/jobfit-ember-critique.md` §3)

- **Izquierda — qué es:** columna de score 64 px: número tabular 20 px y debajo el veredicto **en texto** con su color de rol (GO / GO con ajustes / NO-GO, nunca solo color). Con incertidumbre: `~` junto al score y «incierto» en texto. A su derecha: **cargo primero** (15–16 px/600, una línea); segunda línea: empresa · modalidad · lugar · frescura.
- **Centro — sueldo/monto:** tag mono tabular sobre `--papel-hondo`: monto con **moneda + base + fuente** junto al título, a igual altura visual que el cargo (no enterrado en gris débil). Sin dato: texto plano «Sin sueldo publicado · {fecha}» (sin pill, sin inventar).
- **Derecha — acciones con peso decreciente:** **una** acción primaria en tinta sólida («Ver aviso ↗», alto ≥28 px en desktop denso y ≥44 px en móvil como meta táctil) siempre visible; pill «Audit · {modelo}» solo con borde hairline a su izquierda (si no hay audit, no se dibuja); chevron de 14 px que rota en 150 ms (120–180 ms según tabla de base). El detalle expandido muestra brecha, probabilidades, fuente/base/benchmark del mismo grupo y —si aplica— pagador/plazo; **no** repite la salida con otro verbo («Postular →» muere: doble salida era el fallo nº 1 de la crítica).
- **Móvil 390:** tres líneas reordenadas (cargo+score; empresa·modalidad; tag de sueldo a la izquierda y «Ver aviso ↗» a la derecha ≥44 px de alto táctil). Nada crítico se oculta: se reordena. Audit se acorta a «Audit · {modelo}» bajo el sueldo.

## URL como estado y navegación (v2 — C2/C3)

- Parámetros canónicos: `?q=&categoria=&modalidad=&fuente=&moneda=&base=&sueldo=&veredicto=&orden=&vista=&sel=` (de la crítica Ember §4). Recargar, compartir y atrás/adelante reproducen la vista exacta.
- Un solo control de modalidad (puntuar y explorar son lo mismo); «Puntuar selección visible (N)» se deriva de los filtros, sin segundo panel. El alcance filtra siempre sobre el mismo conjunto (`jobsInScope`): el conteo visible y el total tienen que cuadrar en pantalla.
- Facetas con conteo vivo; faceta en cero se muestra deshabilitada **con explicación** («Sin avisos en esta combinación — Limpiar…»), no desaparece.
- Teclado: ↑/↓ entre filas, Enter expande, ⌘+Enter abre el aviso; foco atrapado en drawer/detalle (se conserva lo bueno: focus trap ya existente según la crítica). Foco visible siempre, targets ≥24 px (regla de base v2).

## Texturas y movimiento — ficha settle (v2 — C8/C9)

- Textura **settle**: rayado fino diagonal — **paso 7 px, línea 1 px a 45°, tinta al 3,5 % sobre papel** (tokens v1: `repeating-linear-gradient(45deg, rgba(28,23,20,.035) 0 1px, transparent 1px 7px)`; la ficha lo nombra y lo cierra). Reacciona al cursor con **amplitud máxima 6 px** de desplazamiento del campo (el puntero mueve el fondo, nunca el texto; interpolado, sin perseguir al mouse píxel a píxel). **Pausa obligatoria** con control visible («Pausar fondo»); pausada = campo quieto.
- Solo en puerta y header. Nunca bajo la fila densa ni bajo texto de lectura del Explorer (la trama de fondo en la herramienta baja la densidad de lectura y pelea con las hairlines).
- Campos difusos arcilla/marino desenfocados rodeando el centro de la puerta, sin tocar la legibilidad del titular. *(v1)*
- `prefers-reduced-motion`: fondo quieto, sin WebGL. En móvil la textura queda estática por diseño. *(v1)*
- **v2:** microinteracciones con la tabla de la base (<300 ms): hover solo desktop (120–180 ms, fondo paper→papel cálido), chevron 150 ms, barras de probabilidad que crecen al expandir (180–250 ms), `active:` apenas perceptible en la acción primaria. **Muere el timing global sobre `*`** sin propiedad ni duración (fallo nº 10 de la crítica). View transition lista→ficha 200–250 ms con fallback instantáneo (C9).
- La familia settle como catálogo nombrable viene de https://textures.dev (verificado: 49+ texturas con nombre, amplitud y pausa). No se copian píxeles: se implementa en CSS como en v1.

## Componentes

- **Hero de puerta:** marca (dos círculos), titular serif, bajada de 2–3 líneas, **un** CTA-enlace subrayado en arcilla, microcopy de confianza («Sin cuenta. Tu CV se lee en memoria y no se guarda.»). *(v1, sin cambio)*
- **Fila-lista (v2, reemplaza a la card como unidad):** ver Anatomía de la fila. Sin tarjeta, sin sombra, una divisoria por fila.
- **Tabla densa (v2):** columnas Cargo · Empresa/organismo · Score · Veredicto · Monto (moneda+base) · Fuente · Fecha; filas 48–56 px, hairlines, estado en texto. Misma URL, `vista=tabla`.
- **Card/ficha de detalle (v1, restringida):** fondo blanco plano, borde `--linea`, score serif grande arriba a la derecha, organización en mono, título, meta con plazo y monto separados por hairline, barra de calce, botón alineado al pie. Nada de sombras duras de offset. Se usa en el **detalle** (ficha abierta / resumen de match), no como unidad de la lista. Score siempre acompañado de explicación (fortalezas/brechas) — **v2 lo vuelve contrato (C6): ningún score se muestra sin su porqué visible o a un toque**.
- **Chip/filtro:** pill con borde tinta; activo = relleno tinta **+ texto del filtro y su conteo** (nunca solo color). *(v1 + C3)*
- **Estados (v2 — C6, componentes nombrados):**
  - *Vacío:* mensaje + «Limpiar filtros» + la faceta que más resultados recupera. Nunca «sin resultados» a secas.
  - *Carga:* skeleton con el alto exacto de la fila (72 px / tabla 52 px): cero salto.
  - *Error:* causa en lenguaje humano + reintento; por fila cuando el fallo es por fila (p. ej. audit caído en un aviso), banner solo si es global.
  - *Sin dato:* «Sin sueldo publicado · consultado {fecha}» / «Sin audit todavía» — con fecha, sin pill inventado.
  - *Score:* número + veredicto en texto + explicación (fortalezas/brechas) siempre alcanzable sin abrir nada crítico.
- **Bloque de datos / tabla:** cabecera mono, filas con hairline, estado siempre como texto («Para revisar», «Con brecha», «Descartada»). *(v1)*
- **Botón/CTA:** arcilla con blanco es la acción primaria única en la puerta; en la fila, la acción única es tinta sólida «Ver aviso ↗» (C5). Marino solo para acción secundaria de lectura, nunca compite. *(v1 + precisión v2 por la doble salida)*
- **Estados de agente (v2 — C10):** catálogo mínimo cuando la UI muestra trabajo de un modelo: *pensando* (texto «Auditando…» + progreso con % tabular, nunca solo spinner), *audit listo* (pill hairline «Audit · {modelo}»), *sin audit* (ausencia declarada, sin pill), *error de audit* (causa + reintento por fila). Cada estado con su texto y su fecha de corrida cuando exista. — criterio propio desde la crítica (pill de audit existente) + recomendación de registrar estados de agente en `bookmarks-analysis.md` §6.2.5.

## Do's y don'ts propios

Sí: una acción por pantalla en la puerta · textura pausable y solo arriba · herramienta plana y densa en filas · score con explicación · sueldo con moneda y base junto al cargo · URL que reproduce la vista. *(v1 + v2)*
No: dial oscuro ni sombra dura sobre el papel · magenta/cian de Baku copiados como marca (se tomó el tacto, no la paleta) · gradiente hero genérico · bloquear la puerta con formularios antes de la frase · **v2:** card bordeada como unidad de lista · doble salida con dos verbos · benchmark mezclando monedas · score sin porqué · timing global sobre `*` · trama bajo la fila.

## Benchmarks de sueldos/montos (v2 — C4, regla de datos)

Estadísticas solo dentro de (moneda, base, categoría/track, seniority), cada una con `n`, mediana y p25–p75; la otra moneda va como referencia secundaria con fecha del FX, jamás promediada. Con n<3 se suprime la mediana. La fuente (BNE / Empleos Públicos / ATS u organismo en Licitación Fit) es visible en la fila: señal de confianza, no filtro escondido. — Recoge `in/jobfit-ember-critique.md` §2.9 y §4; vara de densidad con cifra-manda: https://www.levels.fyi (verificado en el CSV).

## Adaptación por formato

- **Web 1440:** puerta centrada + Explorer en filas de 72 px (o tabla densa por `vista=`), riel de categorías con conteo. Ver `specimen-v2` (puerta + Explorer + estados rotulados «ejemplo»).
- **Móvil 390:** puerta igual (centro quieto), filas reordenadas en 3 líneas (nada crítico oculto), filtros en chips scrolleables / hoja inferior con targets ≥44 px en la acción primaria; la textura queda quieta.
- **Consola/Mapa de calce:** mismos tokens; densidad mayor, serif solo en titulares de sección, nunca en datos. *(v1)*

## Nota de evidencia

Job Fit y Licitación Fit comparten este lenguaje tal cual: misma puerta, misma textura, misma serif. Si Licitación diverge en el futuro (datos públicos más densos), se documenta como variante de tabla, no como lenguaje. *(v1, sin cambio)*

**v2 — DESIGN.md de producto:** cada producto publica su DESIGN.md (lista cerrada + checklist de la base v2) y lo pasa como contexto fijo a quien construya pantallas; es la aplicación directa de https://stylemoth.com y de la guía de Geist (Table, Empty State, Command Menu como primitivas públicas — https://vercel.com/geist), ambas verificadas. Sin DESIGN.md vigente, no hay pantalla nueva en C.
