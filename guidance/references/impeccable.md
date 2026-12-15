# Impeccable — nota de evaluación (Fase 4)

Fecha de consulta: **2026-12-15**. Fuentes: https://impeccable.style y https://github.com/pbakaus/impeccable
(clon superficial leído en `/tmp/dg-f4/impeccable`, commit `41a6f566f600a2519f80bb26ae4c17b4ce04693e`, 2026-12-14).

## Qué es

Un sistema para que un agente de código diseñe, critique y pula interfaces con un estándar de
craft explícito: una skill principal (`skill/SKILL.src.md`), playbooks por comando en
`skill/reference/*.md` (critique, audit, typeset, layout, animate, polish, bolder, quieter,
distill, harden, onboard, clarify, adapt, optimize, delight, overdrive, colorize, shape, live,
generate…), un detector determinístico de anti-patrones (CLI + browser, `crates/detect/`) y
modos de superficie: **Persuade / Operate / Read / Experience**.

Autor verificado: Paul Bakaus (cuenta `pbakaus` en GitHub desde 2008; repo creado el 2025-11-16).
El sitio lo presenta como «the bar for what you ship with AI agents» y declara **63 checks** del
detector. Repo: https://github.com/pbakaus/impeccable (estrellas/peso no se citan como argumento).

## Licencia (verificada)

**Apache-2.0**, leída en el archivo `LICENSE` del clon:
https://github.com/pbakaus/impeccable/blob/main/LICENSE — cabecera «Apache License, Version 2.0,
January 2004». La skill misma declara `license: Apache 2.0` en su frontmatter.
Contenido legal de reutilizar con atribución y aviso de cambios.

## Cómo funciona / qué contiene (leído, no resumido de oídas)

### El critic loop (`skill/reference/critique.md` + `critique-rubric.md`)

- **Dos evaluaciones independientes (A/B) que no se ven entre sí hasta sintetizar**: A = revisión
  de diseño «sin ancla» (lee la superficie antes de ver el detector); B = evidencia del detector
  + navegador. Si corren en un solo contexto, el reporte debe abrir con
  `⚠️ DEGRADED: single-context (<razón>)`. Nunca una crítica «degradada» en silencio.
- **A** evalúa: especificidad de diseño (¿se siente hecho para este producto o intercambiable?),
  jerarquía/arquitectura, carga cognitiva (checklist de 8 ítems; regla de memoria de trabajo
  **≤4 ítems por decisión**), recorrido emocional (peak-end), las **10 heurísticas de Nielsen
  0–4** (con `n/a` permitido y renormalización), y **5 personas** (Alex power user, Jordan
  primerizo, Sam dependiente de accesibilidad, Riley stress tester, Casey móvil distraído;
  se eligen 2–3 según la superficie).
- Cada defecto es un hallazgo propio `F1, F2…` con severidad **P0–P3**, heurística, ubicación,
  qué está mal y el arreglo; sin tope ni agrupar, para poder verificarlo en la ronda siguiente.
  Por cada heurística <4 se nombran los hallazgos cuyo arreglo gana el punto siguiente.
- **B** corre el detector (`impeccable detect --json`) y/o inyección en navegador; debe reportar
  qué escaneó (archivos/URLs/viewports) — un escaneo vacío no se declara «limpio», porque el
  detector no juzga layout.
- El reporte sintetiza (no concatena): método declarado en la primera línea, veredicto de
  especificidad primero, tabla de salud, 2–3 fortalezas, 3–5 issues prioritarios P0–P3,
  red flags por persona, observaciones menores, preguntas provocadoras, tabla completa de
  hallazgos y notas de corrida (qué se omitió/falló y con qué fallback).
- Persiste snapshots por target con tendencia entre corridas (`.impeccable/critique/`).

### El detector: 63 reglas (lista leída en `tests/oracle/golden/detect-list-rules.json`)

`side-tab`, `border-accent-on-rounded`, `overused-font`, `flat-type-hierarchy`, `gradient-text`,
`ai-color-palette`, `cream-palette`, `nested-cards`, `monotonous-spacing`, `bounce-easing`
(advisory), `pulsing-dot`, `blinking-cursor` (advisory), `shape-assembled-illustration`
(advisory), `dark-glow`, `radial-halo`, `radial-spotlight-glow`, `marquee`, `icon-tile-stack`,
`italic-serif-display`, `hero-eyebrow-chip`, `kicker-above-heading`, `numbered-section-labels`
(advisory), `em-dash-overuse` (advisory), `marketing-buzzword`, `aphoristic-cadence`,
`oversized-h1`, `extreme-negative-tracking`, `gpt-thin-border-wide-shadow` (advisory),
`repeating-stripes-gradient` (advisory), `codex-grid-background` (advisory),
`theater-slop-phrase` (advisory), `organic-clip-path`, `buried-raster`, `hard-offset-shadow`
(advisory), `broken-image`, `script-error`, `content-hidden-at-rest`, `edge-flush-cards`,
`text-occlusion`, `first-viewport-column-overflow`, `hover-layout-shift`, `gray-on-color`,
`low-contrast`, `line-length`, `cramped-padding`, `body-text-viewport-edge`, `tight-leading`,
`skipped-heading`, `heading-rhythm`, `justified-text`, `straggler` (advisory),
`unbalanced-heading` (advisory), `tiny-text`, `undersized-ui-text`, `all-caps-body`,
`wide-tracking`, `text-overflow`, `repeated-container-text`, `clipped-overflow-container`
(advisory), `design-system-font`, `design-system-color` (advisory), `design-system-radius`
(advisory), `design-system-font-size` (advisory).

### Craft floor (`skill/reference/craft-floor.md`, clave para nosotros)

Piso mecánico, no dirección: contraste ≥4.5/≥3 (en superficies de color, teñir el texto
secundario desde ese tono, **nunca gris** → `gray-on-color`), sombras con offset+blur (cero
halos de color a offset 0), ritmo de espaciado (más aire sobre un título que bajo él),
medida de cuerpo 65–75ch, tracking piso −0.04em, motion con **un solo momento autoral** (no
fades idénticos por sección; ease-out exponencial desde un estado visible), estados completos,
superficies de navegador tematizadas (selección, caret, foco, numerales tabulares) y copy del
propio producto. Vetos de categoría: cards anidadas (siempre mal), grillas ícono+título+texto
como estructura, plantilla hero-metric, **eyebrow/kicker sobre todo título (ban)**, números de
sección salvo que la secuencia importe, texto con gradiente, glass como decoración, **barra
lateral de un solo lado en caja redondeada**, sombras offset duras fuera de un mundo
neobrutalista genuino, mono como disfraz «técnico», glifos Unicode/emoji como íconos, radios
12–16px en cards (pills solo en controles chicos).

## QUÉ ADOPTAR

| # | Regla adoptada | Por qué sirve para v2 | Dónde encaja |
|---|---|---|---|
| I1 | **Independencia A/B + declaración de método**: la crítica de diseño se hace sin ver el resultado del checker; si es de un solo contexto, se declara `DEGRADED` con razón en la primera línea | Nuestro loop F2/F3 ya separaba «crítico externo / checker / puntaje propio», pero sin declararlo sistemáticamente; esto evita que el número del checker ancle el juicio | Prompt de crítica v2 (`examples/agnostic/REVIEW.md`) y `skills/ui-review/checks-extra.md` §C |
| I2 | **Veredicto de especificidad primero**: «¿hecho para este producto o intercambiable con otro?» antes de cualquier puntaje | Es exactamente el diagnóstico que el crítico repitió en F2/F3 («esqueleto de plantilla») sin tener nombre ni lugar fijo en el reporte | Prompt de crítica v2; rúbrica ítem 1 y 11 (sin cambiar escala) |
| I3 | **Hallazgos atómicos F1…Fn con severidad P0–P3**, ubicación, heurística, arreglo; en la ronda siguiente cada uno se marca fixed/partly/still open | Nuestras rondas resumían por pieza; sin IDs no se puede verificar avance ni tendencia | Prompt de crítica v2; `checks-extra.md` §C |
| I4 | **Carga cognitiva**: checklist de 8 (foco único, chunking ≤4, agrupar, jerarquía, una cosa a la vez, ≤4 opciones visibles, sin memoria entre pantallas, disclosure progresivo) y regla ≤4 ítems por decisión | Complementa el ítem 1 sin tocar la rúbrica; detecta el «muro de opciones» y el «puente de memoria» que el checker no ve | `checks-extra.md` §C (capa suplementaria sobre la rúbrica 0–3 × 11) |
| I5 | **Personas** (Alex/Jordan/Sam/Riley/Casey, elegir 2–3): el stress tester Riley y Casey móvil distraído no existían en nuestro loop; Sam refuerza accesibilidad con preguntas de teclado/lector/200% | Cada persona nombra elementos concretos que fallan, no preocupaciones genéricas | Prompt de crítica v2 |
| I6 | **Tells detectables del detector** que v2 no nombraba y son mecánicos: `side-tab` (barra de un solo lado en caja redondeada), `gradient-text`, `nested-cards`, `icon-tile-stack`, `kicker-above-heading`, `pulsing-dot` decorativo, `marquee`, `dark-glow`/`radial-halo`, `gray-on-color`, `flat-type-hierarchy` (<1,25× entre pasos), `line-length` (>~75ch), `tight-leading`, `wide-tracking` en cuerpo, `all-caps-body`, `straggler` (huérfana), `unbalanced-heading`, hero-metric como estructura | El ítem 11 de la rúbrica («anti-patrones IA») era genérico; estos tells dan evidencia observable por captura/DOM | `checks-extra.md` §A (tipografía) y §B (anti-IA); checker aditivo `slopAdvisory`/`typeAdvisory` |
| I7 | **Craft floor mecánico**: texto secundario teñido del tono en superficies de color (nunca gris plano), sombras con offset+blur sin halo de color, más espacio sobre un título que bajo él, superficies de navegador tematizadas | Reglas chicas, verificables, que hoy no están en `guidance/` | `checks-extra.md` §A/§B |
| I8 | **Reportar qué se escaneó**: un checker sin evidencia declara alcance y fallbacks, nunca «limpio» por vacío | Ya es regla de la casa («si no puedes verificarlo, dilo»); queda formalizada para el loop | Prompt de crítica v2 |

## QUÉ RECHAZAR (y por qué)

- **Los modos Persuade/Operate/Read/Experience y los comandos generate/shape/live/overdrive/bolder
  como sistema**: redundantes con nuestros lenguajes A/B/C, que ya clasifican por superficie.
  Solo referencia conceptual; no se importan.
- **`kicker-above-eyebrow` como ban absoluto y `italic-serif-display` como tell**: chocan con la
  práctica v2 ya aprobada en piezas editoriales (monoetiquetas con tracking 0,12–0,16em en
  `guidance/02-tipografia.md`; serif itálica existe en los tokens de B, aunque v2 ya limita su
  uso repetido). Se adoptan como **señal a justificar** («¿elegido o por defecto?»), no como veto.
  → conflicto con v2 marcado; queda como candidato v2.1 si Map quiere endurecerlo.
- **`oversized-h1`, `extreme-negative-tracking`, medida 65–75ch y display ≤6rem como topes
  duros**: v2 ya tiene su escala cerrada y su medida por lenguaje (y el giro F3 medido usa
  titulares enormes a propósito). Aplicarlos pisaría decisiones aprobadas. Se adopta solo
  `line-length` como advisory de lectura (>~85ch en cuerpo corrido).
- **`cream-palette` / `ai-color-palette` como reglas de paleta**: v2 tiene ≤6 grupos de color
  cerrados por lenguaje; importar una prohibición de paleta desde fuera es genérico y puede
  chocar con un fondo aprobado. Solo referencia.
- **El binario del detector, el live-mode con inyección en el navegador del proyecto y los
  snapshots `.impeccable/`**: no se copian ni se dependen de ellos (peso, superficie de
  ejecución sobre proyectos ajenos, duplican nuestro checker). Se adaptan las *reglas*, no la
  herramienta. El detector sí se cita como referencia externa (link arriba).

## VEREDICTO

**Adoptar parcialmente** — el método de crítica (A/B declarado, especificidad primero, F1…Pn,
carga cognitiva, personas) y los tells mecánicos entran a `checks-extra.md`, al checker aditivo
y al prompt v2; el resto (modos, comandos, detector binario, vetos que pisan v2) queda como
referencia o candidato v2.1.

Comparación con lo nuestro: cubierto ya — contraste AA, foco, targets, overflow, estados,
reduced-motion como regla dura, numerales tabulares, «¿elegido o por defecto?». Faltaba —
independencia/declaración del método de crítica, IDs de hallazgo verificables entre rondas,
carga cognitiva y personas, y tells anti-IA *detectables* (side-tab, gradient-text, nested
cards, icon-tile, pulsing dot, marquee, gray-on-color, hierarchía plana, huérfanas).
