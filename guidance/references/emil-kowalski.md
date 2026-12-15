# Emil Kowalski — nota de evaluación (Fase 4)

Fecha de consulta: **2026-12-15**. Fuentes: https://emilkowal.ski,
https://github.com/emilkowalski/skills (clon superficial, commit
`8660acef2380863cd8a6f40febd208e4f396d0d2`, 2026-12-13) y las APIs públicas de GitHub.

## Qué es

Emil Kowalski, design engineer (trabajó en Linear y Vercel según su sitio público,
https://emilkowal.ski). Recursos públicos y gratuitos evaluados:

- **`emilkowalski/skills`** — 21 skills de diseño/ingeniería/motion en `skills/*/SKILL.md`
  (leídas en el clon: `emil-design-eng` 678 líneas, `review-animations` + su `STANDARDS.md`
  188 líneas, `animate`, `animate-expo`, `animation-performance`, `animation-vocabulary`,
  `apple-design`, `ask-emil`, `ask-sonner`, `break-ui`, `choreograph`,
  `find-animation-opportunities`, `fix-layout-shift`, `gestures`, `improve-animations`,
  `interrupt-ui`, `learn-taste`, `mobile-native`, `pick-ui-library`, `prototype`,
  `remove-animations`, `write-swift`).
- **`emilkowalski/sonner`** (toasts React) y **`emilkowalski/vaul`** (drawer React): no son
  skills; se revisaron solo como referencia de motion (ver rechazos).
- Artículos públicos en https://emilkowal.ski/ui/… («7 Practical Animation Tips»,
  «You Don’t Need Animations», «Developing Taste», «The Magic of Clip Path», etc.):
  accesibles sin registro (HTTP 200 verificado el 2026-12-15).
- **De pago / no accesible gratis**: el curso **animations.dev** y **AI for UI**
  (https://aiforui.dev, banner de inscripción en su sitio) figuran como productos con
  enrollment/compra. No se intentó acceder a contenido pago; se anota como
  «no accesible gratis» y no se copió nada de ahí.

## Licencias (verificadas leyendo el archivo LICENSE)

- `emilkowalski/skills`: **MIT**, Copyright © 2026 Emil Kowalski —
  https://github.com/emilkowalski/skills/blob/main/LICENSE (leído en el clon).
- `emilkowalski/sonner`: **MIT** según metadato SPDX de la API de GitHub el 2026-12-15
  (el `LICENSE` crudo por esa ruta devolvió 404 en la rama consultada: **no verificado en el
  archivo**; no se copió código de sonner).
- `emilkowalski/vaul`: **MIT** con la misma salvedad (metadato API; archivo no verificado;
  no se copió código de vaul).
- Artículos de emilkowal.ski: sin licencia explícita hallada → **todos los derechos
  reservados**: solo se describe y enlaza; no se copió texto.

## Cómo funciona / qué contiene (leído)

### `review-animations` + `STANDARDS.md` (el núcleo)

Diez estándares no negociables y su tabla de valores:

1. **Motion justificado**: toda animación responde «¿por qué se anima?» (consistencia espacial,
   estado, feedback, explicación, evitar un corte brusco). «Se ve cool» en algo frecuente = bloque.
2. **Según frecuencia**: 100+/día (atajos de teclado, command palette) → **sin animación nunca**;
   decenas/día → reducir drástico; ocasional → estándar; raro/primera vez → delight permitido.
3. **Easing responsivo**: entrar/salir con `ease-out` fuerte; moverse en pantalla `ease-in-out`;
   hover/color `ease`; constante `linear`. **`ease-in` en UI es bloqueo** (retrasa el momento
   que se está mirando). Curvas fuertes de ejemplo: `--ease-out: cubic-bezier(0.23,1,0.32,1)`,
   `--ease-in-out: cubic-bezier(0.77,0,0.175,1)`, `--ease-drawer: cubic-bezier(0.32,0.72,0,1)`.
4. **UI <300ms**, con excepciones documentadas (modal/drawer/sheet/toast hasta 400–500ms).
5. **Origen físico**: popovers/dropdowns/tooltips escalan desde el disparador
   (`transform-origin`), nunca desde el centro (modales exentos); **nunca `scale(0)`** —
   partir de `scale(0.9–0.97)` + opacity. Botón presionado: `scale(0.97)` en `:active`, 160ms.
6. **Interrumpible**: transiciones/springs que se reorientan desde el estado actual; keyframes
   reinician desde cero (mal para toasts/toggles/gestos). `@starting-style` para entradas.
7. **Solo GPU**: `transform`/`opacity` (excepciones: `clip-path`, altura medida en acordeones).
   Animar `width/height/margin/padding/top/left` = hallazgo de performance.
8. **Accesible**: honrar `prefers-reduced-motion` (menos movimiento, no cero) y gatear hover con
   `@media (hover:hover) and (pointer:fine)`.
9. **Asimetría entrar/salir**: lo deliberado (presionar, sostener, confirmar destructivo) va
   lento; la respuesta del sistema, rápida. Simetría en press-and-release = hallazgo.
10. **Cohesión**: el motion calza con la personalidad del componente/producto.

Triggers de escalamiento: `transition: all`, `scale(0)`, `ease-in` en UI, animar acciones de
teclado/100+ al día, >300ms sin razón, `transform-origin:center` en popover anclado, keyframes
en cosas disparadas rápido, animar layout props, variable CSS en el padre para mover hijos,
falta de reduced-motion, hover sin gate, stagger ausente en entradas grupales (30–80ms entre
ítems). Jerarquía de remedios: borrar → reducir → corregir easing → corregir origen →
hacer interrumpible → GPU → asimetría → pulido (blur de crossfade <20px, stagger, springs) →
accesibilidad/cohesión. Salida en dos partes (tabla Before/After/Why + veredicto por tiers,
cierra con Block/Approve).

Extras de `STANDARDS.md`: springs con bounce sutil 0.1–0.3 solo en gestos/delight; gestos con
momentum dismissal por velocidad (>~0.11), damping en bordes, pointer capture, protección
multi-touch; `clip-path: inset()` para reveals y hold-to-delete; stagger 30–80ms sin bloquear
la interacción; depurar con slow-motion 2–5× y panel de animaciones de DevTools.

### Otras skills relevantes (resumen de lo leído)

- `animate`: decidir en orden — ¿debe animar?, propósito, herramienta, propiedades, curva y
  duración, interrupción, salida.
- `remove-animations`: sacar motion de acciones de teclado, superficies de alta frecuencia,
  datos funcionales y decoración sin propósito; solo resta.
- `interrupt-ui`: interrumpir cada animación a la mitad y corregir las que saltan/reinician.
- `animation-performance`: presupuesto de frame, propiedades de compositor, `will-change`.
- `gestures`: drag/swipe 1:1 con el dedo, velocidad de suelta, atrapable a mitad de camino.
- `mobile-native`: hover pegajoso en táctil, tap highlight, bug 100vh, inputs que hacen zoom,
  safe areas — «probar en hardware real».
- `break-ui`: romper la UI con datos de peor caso (nombres largos, emails imposibles, cero
  ítems, conteos enormes, no-latino) detrás de un toggle «Demo data / Worst case».
- `fix-layout-shift` / `improve-animations`: auditorías hermanas de CLS y de motion completo.
- `emil-design-eng` (678 líneas): filosofía general de polish — estados de presión/hover,
  origen de popover, timing de tooltips, transiciones vs keyframes, clip-path, drag.
  **No se leyó completa línea a línea** en esta fase; se leyó su descripción y alcance.
  Declarado: no verificado en detalle.

## QUÉ ADOPTAR

| # | Regla adoptada | Por qué sirve para v2 | Dónde encaja |
|---|---|---|---|
| E1 | **Tabla por frecuencia**: acción de teclado o 100+/día → sin animación; decenas/día → reducir; ocasional → estándar; rara → puede tener gesto. Nunca animar atajos de teclado | v2 tenía duraciones por elemento pero no por frecuencia de uso; esto decide *si* se anima antes que *cuánto* | `checks-extra.md` §D; rúbrica ítem 5 (descriptor ya pulido en v2, esto lo operativiza); prompt v2 |
| E2 | **Easing por situación** (entrar/salir ease-out fuerte; moverse ease-in-out; hover ease; constante linear) y **`ease-in` en UI = hallazgo** | v2 ya fija `--ease-out` propio (0.22,1,0.36,1 ≈ su 0.23,1,0.32,1): compatible. El check mecánico `ease-in` no existía en el checker | `checks-extra.md` §D; checker aditivo `motionAdvisory` |
| E3 | **Origen físico**: popover/dropdown/tooltip escalan desde el disparador, nunca `scale(0)` (partir de 0.9–0.97 + opacity); modales exentos; feedback de presión `scale(0.97)` | Detalle medible en código que la rúbrica no nombraba; el `scale(0)` sí es detectable | `checks-extra.md` §D; checker aditivo (scale(0)) |
| E4 | **Interrumpibilidad** como check: disparar la misma animación dos veces rápido; transiciones/springs sí, keyframes reiniciando no (en toasts/toggles/gestos) | Ya estaba en el descriptor 3 del ítem 5, pero sin procedimiento de prueba | `checks-extra.md` §D (procedimiento manual; no automatizable sin interacción) |
| E5 | **`transition: all` prohibido; solo propiedades de compositor** (transform/opacity; excepciones clip-path y altura medida) | Detectable en CSS computado; performance directa | `checks-extra.md` §D; checker aditivo `motionAdvisory` |
| E6 | **Hover gateado**: motion de hover solo bajo `@media (hover:hover) and (pointer:fine)` | En móvil el hover se dispara con el tap y miente; v2 no lo decía | `checks-extra.md` §D (check de código; el checker de página no lo puede probar sin CSS fuente) |
| E7 | **Asimetría deliberado/sistema** (press/hold lento, respuesta rápida) y **stagger 30–80ms** sin bloquear interacción | Cierra dos huecos del ítem 5 (timing simétrico y entradas grupales) | `checks-extra.md` §D |
| E8 | **`break-ui`: probar con datos de peor caso** (nombre/email largo, cero ítems, conteos enormes) como paso del loop | Barato y caza overflows que el dato feliz esconde; complementa el checker de overflow | Prompt v2 (paso previo a puntuar) |
| E9 | **Jerarquía de remedios al corregir motion: borrar → reducir → easing → origen → interrumpible → GPU → asimetría → pulido** | Orden de corrección por impacto/esfuerzo, alineado con §5 de la skill ui-review | `checks-extra.md` §D; SKILL.md §5 (referencia, sin reescribirla) |

## QUÉ RECHAZAR (y por qué)

- **Duraciones >300ms para modales/drawers/toasts (200–500ms, toast Sonner 400ms `ease`)** →
  **conflicto con v2**: la tabla aprobada pone techo de rutina <300ms (modal/drawer 200–300ms).
  Se rechaza importar el rango 400–500ms; si una pieza lo necesita, es excepción escrita o
  candidato v2.1, no regla adoptada.
- **`prefers-reduced-motion` «suave, no cero» (mantener fades)** → **conflicto con v2**:
  v2 lo define como regla dura (estado final o crossfade instantáneo). Rige v2; la versión
  Emil queda anotada como diferencia consciente, no adoptada.
- **Springs con bounce 0.1–0.3 como recurso general** → tensión con v2 («overshoot = firma,
  una vez por pieza»). Se adopta «springs solo en gestos interrumpibles» (ya estaba), no el
  bounce como default.
- **`pick-ui-library` / `ask-sonner` / adoptar sonner o vaul**: decisiones de librería React
  concretas; este repo es agnóstico de stack y el critic loop no instala dependencias.
  Solo referencia (y su licencia de archivo quedó no verificada, ver arriba).
- **`write-swift`, `animate-expo`, `mobile-native` completos, `apple-design`, `choreograph`,
  `gestures` en detalle**: fuera del alcance web del checker; se adoptan solo los principios
  transferibles ya listados (E6, y de `mobile-native`: probar en hardware real, safe areas —
  ya cubiertos en espíritu por `guidance/08-mobile-first.md`). El resto: solo referencia.
- **animations.dev y AI for UI (cursos)**: de pago/inscripción → «no accesible gratis», no se
  evadió ni se copió. Los artículos públicos sí se leyeron como contexto, sin reproducir texto
  (sin licencia explícita).

## VEREDICTO

**Adoptar parcialmente** — la tabla por frecuencia, easing por situación sin `ease-in`, origen
físico sin `scale(0)`, interrumpibilidad probada, veto a `transition: all` y a layout props,
hover gateado, asimetría/stagger y `break-ui` entran a `checks-extra.md` y al checker aditivo;
las duraciones largas y el reduced-motion «suave» se rechazan por conflicto directo con v2.

Comparación con lo nuestro: cubierto ya y compatible — techo <300ms (más estricto que Emil),
tabla por elemento, `--ease-out` fuerte propio, reduced-motion duro, springs solo en gestos,
ítem 5 con descriptor 3 exigente. Faltaba — criterio por *frecuencia* de uso, procedure de
interrupción, gate de hover, origen/transform-origin, veto mecánico a `transition: all`/
`scale(0)`/`ease-in`, y prueba de peor caso.
