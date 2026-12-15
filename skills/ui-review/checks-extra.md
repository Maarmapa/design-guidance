# checks-extra — capa suplementaria de ui-review (Fase 4)

**No reemplaza nada**: la rúbrica sigue siendo 0–3 × 11 ítems (33 pts, mezcla 70/30) y el
checker sigue midiendo lo mismo. Esto agrega (A) checks de tipografía, (B) anti-patrones de IA
detectables, (C) método de crítica, (D) motion/interacción y (E) accesibilidad/formularios
concretos, como evidencia para puntuar los ítems existentes — nunca como ítems nuevos.

Adoptado el 2026-12-15 desde tres fuentes públicas (detalle y rechazos en
`guidance/references/impeccable.md`, `ui-skills.md` y `emil-kowalski.md`):

- Impeccable (Paul Bakaus) — Apache-2.0: https://github.com/pbakaus/impeccable/blob/main/LICENSE
- UI Skills de ibelick (Julien Thibeaut) — MIT: https://github.com/ibelick/skills/blob/main/LICENSE
  y https://github.com/ibelick/ui-skills/blob/main/LICENSE
- Emil Kowalski — MIT: https://github.com/emilkowalski/skills/blob/main/LICENSE
  (copia local en `licenses/EMIL-MIT.txt`)

Reglas adaptadas a nuestro formato y a los tokens v2; ningún valor de esas fuentes reemplaza
un token v2 aprobado. Donde hubo conflicto con v2, se marcó RECHAZADO y rige v2.

## A. Tipografía (alimenta el ítem 2)

- **Jerarquía plana** («flat hierarchy»): si el h1 y el cuerpo difieren en <1,25× en todos los
  pasos, la escala no manda. Evidencia: tamaños computados h1/cuerpo. (Impeccable, detector)
- **Medida de lectura**: cuerpo corrido >~85ch se marca advisory (v2 manda por lenguaje;
  65–75ch es la referencia externa, no un tope v2). (Impeccable, `line-length`)
- **Interlineado apretado**: cuerpo con `line-height` <1,35 = advisory; v2 exige 1,45–1,55.
  (Impeccable, `tight-leading`)
- **Tracking ancho en cuerpo**: `letter-spacing` >0,08em en texto corrido = advisory.
  Las etiquetas mono aprobadas (0,12–0,16em en mayúsculas) no cuentan. (Impeccable, `wide-tracking`)
- **Mayúsculas de cuerpo**: párrafo completo en mayúsculas = advisory. (Impeccable, `all-caps-body`)
- **Huérfana** («straggler»): última línea de un titular/párrafo con una sola palabra.
  El checker no la prueba en general; se marca mirando la captura. v2 ya la prohíbe.
- **Titular desbalanceado**: titular de 2+ líneas sin `text-wrap: balance` ni quiebre manual
  con sentido = advisory. (Impeccable, `unbalanced-heading`; ibelick `baseline-ui` coincide)
- Ya cubierto por v2 (no duplicar como hallazgo nuevo): cuerpo ≥16/18px, nada <12px salvo
  etiquetas, `.tnum` por defecto, ≤3 voces por pieza.

## B. Anti-patrones de IA detectables (alimenta el ítem 11)

Cada tell se marca con evidencia (DOM/captura); uno solo no baja el ítem 11 a 0 si hay gesto
declarado que lo justifique («¿elegido o por defecto?»).

- **Side-tab**: barra de acento de un solo lado (borde izquierdo/derecho ≥3px) en una caja
  redondeada. Arreglo: borde completo, tinte de fondo o ícono/etiqueta al frente. (Impeccable)
- **Texto con gradiente**: fondo degradado recortado por el texto. Arreglo: color plano, peso o tamaño. (Impeccable)
- **Cards anidadas**: tarjeta dentro de tarjeta. Arreglo: aplanar con espacio, filetes o tipografía. (Impeccable)
- **Icon-tile**: cuadradito redondeado con ícono sobre un título (plantilla de feature-card).
  Arreglo: ícono al lado, o sin contenedor. (Impeccable)
- **Punto pulsante decorativo**: simula «en vivo» sin dato vivo detrás. Reservar el pulso a
  indicadores de dato realmente cambiante, etiquetados. (Impeccable)
- **Marquee** de desplazamiento automático continuo en contenido de lectura. (Impeccable)
- **Glow/halo**: sombra de color a offset 0, halo radial decorativo o spotlight difuso detrás
  del copy. Arreglo: sombra neutra con offset+blur, o superficie plana. (Impeccable)
- **Gris sobre color** («gray-on-color»): texto secundario gris plano sobre una superficie de
  color. Arreglo: teñir el secundario desde el tono de la superficie. (Impeccable, craft floor)
- **Hero-metric como estructura** (número gigante + etiqueta + stats de apoyo + acento) cuando
  no es el dato mismo: señalar, no vetar — en B/C puede ser el gesto declarado. (Impeccable)
- **Mono como disfraz técnico**: mono fuera de código/datos/medición. (Impeccable)
- **Bordes finos + sombra ancha** simultáneas (doble elevación): declarar borde o sombra, no ambos. (Impeccable, advisory)
- Ya cubierto por v2: gradiente morado+glass genérico, bento para todo, stats repetidos,
  serif itálica como receta automática, emojis como ornamento. El eyebrow/kicker y la
  serif itálica display se marcan como **señal a justificar**, no veto (ver nota Impeccable).

## C. Método de crítica (alimenta todo el reporte; no puntúa)

Adaptado de Impeccable (crítica A/B) e ibelick `improve-ui` (puerta de evidencia):

1. **Separar juicio y evidencia**: primero la lectura de diseño mirando capturas, sin ver el
   JSON del checker; después el checker. Si ambas corren en un solo contexto, la primera línea
   del reporte lo declara: `Método: single-context (<razón>)`. Nunca degradado en silencio.
2. **Veredicto de especificidad primero**: «¿hecho para este producto o intercambiable con
   otro, sin cambiar el nombre?» — en una línea, antes de puntajes.
3. **Carga cognitiva** (checklist rápida): foco único ✓ · grupos ≤4 ítems ✓ · relacionados
   agrupados ✓ · jerarquía inmediata ✓ · una decisión a la vez ✓ · ≤4 opciones visibles por
   decisión ✓ · sin memorizar entre pantallas ✓ · complejidad solo cuando se necesita ✓.
   0–1 fallas = baja; 2–3 = atender; 4+ = crítica.
4. **Personas**: elegir 2–3 de {power user impaciente, primerizo confundido, dependiente de
   accesibilidad (teclado/lector/zoom 200%), stress tester (datos extremos, atrás/refrescar),
   móvil distraído (una mano, interrumpido, red lenta)} y recorrer la acción primaria con
   cada una, nombrando elementos concretos que fallan.
5. **Hallazgos atómicos** `F1, F2…` con severidad P0–P3, ítem de rúbrica, ubicación, qué falla
   y el arreglo. Sin agrupar. En la ronda siguiente, cada F se marca fixed / partly / still open.
6. **Puerta de evidencia** (antes de declarar un hallazgo): (1) contrato — regla v2 o
   contradicción visible citable; (2) runtime — la evidencia llega de verdad a esa pantalla
   (captura, DOM o checker); (3) corrección — un solo arreglo determinado. Sin las tres, no es
   hallazgo: es candidato descartado, y se anota. «Sin hallazgos sustentados» es una salida válida.
7. **Tope de prioridades**: máximo 3 fixes por ronda (los demás quedan como menores listados).
8. **Declarar alcance del checker**: qué rutas/viewports se escanearon y qué falló/faltó.
   Un escaneo vacío nunca se reporta como «limpio».

## D. Motion e interacción (alimenta los ítems 5 y 10)

Adaptado de Emil Kowalski (`review-animations`/`STANDARDS.md`, MIT) e ibelick
(`fixing-motion-performance`, MIT), filtrado por la tabla v2:

- **Por frecuencia primero**: acción de teclado o 100+/día → sin animación; decenas/día →
  reducir drástico; ocasional → estándar v2; rara/primera vez → puede llevar el gesto de firma.
- **Easing por situación**: entrar/salir → `--ease-out` v2; moverse en pantalla → `--ease-inout`;
  hover/color → `--ease-hover`; constante → `linear`. **`ease-in` en UI = hallazgo** (checker).
  Curvas custom de v2 ya son fuertes: no se importan las de la fuente.
- **Duraciones: manda la tabla v2** (botón 100–160ms … modal/drawer 200–300ms, techo rutina
  <300ms). RECHAZADO importar rangos de 400–500ms para modal/toast de las fuentes.
- **Origen físico**: popover/dropdown/tooltip escalan desde el disparador
  (`transform-origin` en el trigger, nunca centro; modal exento). **Nunca `scale(0)`**:
  partir de `scale(0.9–0.97)` + opacity (checker detecta `scale(0)`).
  Botón presionado: `scale(0.97)` en `:active`. (check de código/captura; el origen no es detectable sin JS de interacción)
- **Interrumpibilidad (procedimiento)**: disparar dos veces rápido; si reinicia desde cero,
  salta o ignora el clic → hallazgo. Transiciones reorientan; keyframes no. Springs solo en
  gestos interrumpibles (ya v2).
- **`transition: all` = hallazgo** (checker). Solo `transform`/`opacity` (+ excepciones v2:
  `clip-path`, altura medida en acordeón). Animar `width/height/margin/padding/top/left`
  se marca advisory (checker).
- **Hover gateado**: todo motion de `:hover` dentro de `@media (hover:hover) and (pointer:fine)`.
  (check de código; no automatizable desde la página servida)
- **Asimetría**: fase deliberada (press/hold/destructivo) lenta, respuesta del sistema rápida.
- **Stagger**: entradas grupales con 30–80ms entre ítems, una entrada por contenedor, nunca
  bloqueando la interacción.
- **Performance de mecanismo** (ibelick): medir una vez y animar con transform (FLIP); batch
  reads antes que writes; nunca conducir animación desde eventos de scroll (usar scroll/view
  timelines o IntersectionObserver); pausar loops fuera de pantalla; no animar variables CSS
  en un padre para mover hijos (recalc en cascada); `will-change` solo temporal; blur animado
  solo chico (≤8px) y breve, nunca continuo ni en superficies grandes.
- **`prefers-reduced-motion`: manda v2** (regla dura: estado final o crossfade instantáneo).
  RECHAZADO importar el criterio «suave, mantener fades» de la fuente. El checker reporta si
  el CSS servido menciona la media query (informativo, no prueba de cumplimiento).
- **Remedios en orden**: borrar → reducir → easing → origen → interrumpible → GPU → asimetría → pulido.

## E. Accesibilidad y formularios concretos (alimenta ítems 6, 7 y 9)

Adaptado de ibelick `fixing-accessibility` (MIT); complementa `guidance/06`, `07` y `09`:

- Error ligado al campo: `aria-describedby` + `aria-invalid="true"`; requerido anunciado;
  ayuda asociada por `id`; errores críticos anunciados (`aria-live`); carga con `aria-busy`
  o texto de estado; toasts nunca único canal de info crítica.
- Submit deshabilitado explicando por qué (texto junto a la acción, no solo gris).
- Diálogos: trampa de foco mientras está abierto, foco inicial adentro, restaurar foco al
  disparador al cerrar, Escape cierra. Abrir no debe scrollear la página de sorpresa.
- Botón solo-ícono siempre con nombre accesible (`aria-label`); ícono decorativo `aria-hidden`.
- Nada de `tabindex > 0`; interactivo real = elemento nativo (`button`/`a`/`input`) antes que
  rol inventado; si hay rol, sus ARIA obligatorios completos.
- Expandibles con `aria-expanded`/`aria-controls`; listas `ul/ol>li`; `th` en tablas;
  no saltar niveles de título.
- Ya cubierto por v2/WCAG (checker + rúbrica): contraste AA, foco visible ≥2px, targets,
  estado nunca solo por color, alt correcto, reduced-motion, sin autoplay con sonido.

## Uso con el checker

`scripts/check.mjs` suma, **sin cambiar puntajes ni score.mjs**, tres grupos advisory por ruta
(solo se reportan, no restan): `motionAdvisory` (transition:all, ease-in, >300ms, props de
layout animadas, loops infinitos, scale(0)), `typeAdvisory` (jerarquía plana, medida larga,
interlineado apretado, tracking ancho, mayúsculas de cuerpo) y `slopAdvisory` (gradient-text,
side-tab, cards anidadas) + `reducedMotionCssFound` (informativo). Todo sin red: sale del DOM
y los estilos computados de la página ya servida.
