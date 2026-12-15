# REVIEW — Galería agnóstica fase 2 (6 piezas)

Bucle de crítica con Claude Opus vía CLI (`claude -p --model opus --allowedTools Read`), 3 rondas por pieza, con comparación lado a lado contra el referente (capturas en `~/dg-v2/work/`, no versionadas). Salida literal del crítico en `review/<pieza>/ronda-<N>.md`. Ninguna pieza llegó a ≥8 en los seis ejes, así que se corrieron las 3 rondas. Tras la ronda 3 no se itera más: lo débil restante está declarado abajo, sin maquillaje.

## Puntajes del crítico por eje (0–10) y global «se siente de diseñador humano»

| Pieza | Ronda | Jerarquía | Tipografía | Espacio | Color | Copy | Accesibilidad | Global |
|---|---|---|---|---|---|---|---|---|
| a-hero | 1 | 6 | 7 | 6 | 8 | 8 | 5 | 6,5 |
| a-hero | 2 | 6 | 7 | 5 | 8 | 7 | 5 | 6,5 |
| a-hero | 3 | 6,5 | 7 | 6 | 8 | 7,5 | 6 | **7** |
| a-post | 1 | 7 | 7 | 6 | 8 | 8 | 6 | 7 |
| a-post | 2 | 5 | 6 | 5 | 8 | 5 | 4 | 6 |
| a-post | 3 | 5 | 6 | 6 | 8 | 5 | 4 | **6** |
| b-servicios | 1 | 6 | 6 | 5 | 6 | 8 | 4 | 6 |
| b-servicios | 2 | 6 | 6 | 5 | 6 | 7 | 5 | 6 |
| b-servicios | 3 | 7 | 7 | 6 | 8 | 8 | 6 | **6** |
| b-slide | 1 | 7 | 6 | 6 | 6 | 5 | 3 | 6 |
| b-slide | 2 | 6 | 6 | 5 | 7 | 5 | 3 | 5 |
| b-slide | 3 | 6 | 6 | 6 | 7 | 5 | 4 | **6** |
| c-landing | 1 | 6 | 6 | 5 | 7 | 8 | 5 | 6 |
| c-landing | 2 | 6 | 7 | 6 | 8 | 7 | 6 | 6,5 |
| c-landing | 3 | 6 | 6 | 5 | 7 | 7 | 5 | **6** |
| c-dashboard | 1 | 6 | 6 | 7 | 6 | 6 | 6 | 6 |
| c-dashboard | 2 | 6 | 6 | 5 | 7 | 5 | 6 | 6 |
| c-dashboard | 3 | 6 | 7 | 6 | 7 | 5 | 5 | **6** |

Lectura honesta: el crítico sube ejes puntuales (color, copy) pero el global se estanca en 6–7. Su diagnóstico repetido en las 6 piezas: el contenido y el color se sienten humanos; el esqueleto (hero + filas numeradas + stats + CTA) sigue siendo el de una plantilla bien ejecutada. Romper ese esqueleto exigiría otra dirección de arte, no más rondas de ajuste.

## ui-review (skills/ui-review)

- **Checker propio** (`examples/agnostic/check.mjs`, mismo criterio que la skill: overflow, consola/404, axe WCAG 2.2 AA, targets <24px, foco visible): **0 hallazgos en 14/14 combinaciones** (6 piezas + índice, desktop 1440 y móvil 390). Detalle en `check-results.json`.
- **Scripts de la skill** (`skills/ui-review/scripts/check.mjs`): se intentó contra las 6 piezas vía servidor local; falló por entorno — el Chromium de Playwright (~/.cache/ms-playwright) había desaparecido del disco (otro proceso lo purgó durante la sesión) y el Chrome de sistema enlazado como sustituto dejó la promesa sin resolver (`Detected unsettled top-level await`). Error registrado tal cual; la parte objetiva quedó cubierta por el checker propio. No se instalaron navegadores (disco crítico al inicio: ~450–600 MB libres).
- **Rúbrica /33** (puntaje manual mío desde las capturas finales, 11 ítems 0–3; sin la mezcla 70/30 porque el checker de la skill no corrió): a-hero 22/33 · a-post 19/33 (formato sin controles: formularios/estados no aplican y restan) · b-servicios 23/33 · b-slide 20/33 · c-landing 22/33 · c-dashboard 24/33. Son puntajes propios, no del crítico externo.

## Lo corregido por ronda (resumen; detalle en cada ronda-N.md)

- **R1 (auto-revisión visual + auditoría previa al crítico):** a-hero titular unificado en Archivo expandida (salió la línea condensada mezclada), caption fuera de la regla, sin texto vertical apretado, imagen de detalle 4:3; a-post texto cortado a la derecha (Syne 148→116 px, grilla explícita 748/602 px); b-servicios grilla de filas apretada y métrica −38 % sin jam; b-slide pie cortado (titular a 2 líneas, `overflow:hidden`, barras grises «antes»); c-landing mockup alineado arriba y stats en 3 columnas; c-dashboard datos inconsistentes (conductor fantasma en OC-4825, gráfico que sumaba 13, caption contradictorio), input de búsqueda a ≥40 px, radios de talla cubriendo su label (48 px), favicon `data:,`.
- **Tras crítica r1:** a-hero h1 104→72 px, cifras asimétricas 5/4/3, hueso eliminado de la paleta (4 grupos), detalle anclado; a-post bajada a la derecha del 02, tick lima estructural (fuera el punto-puntuación), scrim superior; b-servicios CTA a cobalto, cobalto fuera de logo/eyebrows, h1 72 px, foto del caso `eager`; b-slide gráfico rehecho para probar el titular (altas 190→380), eje con tick exacto, menos mono, móvil reacomodado; c-landing arcilla solo en CTA, estados con jerarquía (solo Retrasado relleno), medidas 42/60ch, FAQ con indicador; c-dashboard óxido contado (solo Retrasado/Atraso/CTA alerta), sin «14» repetido, headers en Geist sentence case, números a la derecha, gráfico continuo, móvil con alerta antes de la tabla.
- **Tras crítica r2:** a-hero fecha corregida (21-dic-2026 es lunes, verificado), precio en Schibsted tabular, segundo CTA outline junto al stock con barra 47/300, foto de detalle 7 columnas; a-post fecha en Syne 44 px (estaba invertido el escalonado), bajada en caja normal sin repetir datos, folio reescrito («Tanda única · 300 un.»), hairline con contraste; b-servicios precio/plazo en Schibsted 17 px tabular, mono reducido a 3 usos, foto del caso 4:5, cita sin comillas sin autor; b-slide una sola historia numérica (se define «alta», mismo período seis semanas/marzo 2026), cada número una vez, barras 96 px, un solo acento (spray; barras en tinta/gris); c-landing tabla móvil a 3 columnas sin corte, stats a fila completa con fuente, quiebre manual del h1, plan Equipo sin fondo teñido; c-dashboard coherencia de datos de una sola fuente (atraso = sobre salida programada, declarado; gráfico = aperturas de ventana desde la tabla 07:3/08:4/09:3/10:2/11:1/12:1; plazos unificados; marino eliminado), móvil como grilla de 2 líneas, KPIs como franja scrolleable.

## Lo que sigue débil (declarado, no resuelto en 3 rondas)

- **Global 6–7 en las seis:** el esqueleto sigue reconociéndose como plantilla SaaS/editorial bien hecha (filas 01/02/03, stats, proceso en 4 verbos). El crítico lo dice en casi todas: para subir de 7 hay que romper el esqueleto, no ajustar tokens.
- **a-post:** el bloque inferior sigue «de kit» según el crítico (fórmula de esquinas, datos chicos para formato feed). La foto sí se lee como decisión.
- **b-slide:** desktop ~7 según el crítico; lo bajan el copy (tres historias numéricas conviviendo) y el móvil real de la lámina (la captura del repo escala el formato fijo a 390 px por diseño del script; el CSS sí se reacomoda, verificado con captura sin escalar en el work dir).
- **c-dashboard:** copy 5/5/5 en las tres rondas: aunque los datos cuadran internamente desde r3, al crítico le siguen sonando inventados; la densidad móvil (14 filas) y el rail de tarjetas siguen siendo «kit de dashboard».
- **c-landing:** el mockup HTML es una tabla de 4 filas; Funciones sigue en filas 01/02/03 (el crítico sugiere mostrar tres estados reales de la misma tabla: candidato a una eventual ronda 4, fuera de este encargo).
- **Referente lando-norris.com:** la captura lado a lado salió con el hero WebGL vacío; la crítica se hizo contra las medidas JSON, no contra la imagen. Declarado en ronda-1.md de a-hero.
- **Candidates v2.1 anotados** (no inventados en tokens): gesto de motion único de ~600 ms en A (el referente usa 0,75–0,9 s; v2 lo admite solo como excepción escrita), hairline de póster con contraste ≥3:1 sobre noche en A (hoy se usó `--linea` existente), y token de acento sobre oscuro ya existe en B (`--acento-ink`), no hizo falta crearlo.

---

## Fase 3: giro lujo austero (Affinity + Balenciaga medidos)

Dirección nueva de Map (2026-12-15), no otra ronda de tokens: blanco y negro rotundo, wordmark líder, enorme espacio negativo, un gesto por pantalla, foto/objeto como único color. Medición y límites en `guidance/references/lujo-austero-affinity-balenciaga.md` (Affinity: h1 serif 148 px = 50 % del ancho, 9 grupos UI con lima solo en CTA, hero negro con ~84 % de espacio negativo aprox.; Balenciaga: 2 grupos puros negro/blanco, header 45 px estable, wordmark 161 px = 41 % en móvil; cargó solo con Chrome de sistema vía /en-en, captura tapada por overlays de región/cookies). Tokens v2 no se tocaron: donde el crítico pidió negro/blanco puros o lima fuera de su lenguaje, quedó como candidato v2.1 anotado, no como color inventado en la pieza.

### Puntajes del crítico por ronda (global «se siente de diseñador humano / de marca de lujo», 0–10)

| Pieza | Fase 2 (ronda 3) | F3 ronda 1 | F3 ronda 2 | F3 ronda 3 |
|---|---:|---:|---:|---:|
| a-hero | 7 | 5 | 5,5 | 5,5 |
| a-post | 6 | 5 | 5,5 | 5 |
| b-servicios | 6 | 4,5 | 5,5 | 5 |
| b-slide | 6 | 4,5 | 5,5 | 5,5 |
| c-landing | 6 | 5,5 | 5 | 5,5 |
| c-dashboard | 6 | 3 | 5 | 4,5 |

Lectura honesta, sin inflar: **ninguna pieza subió de 7 en la Fase 3 y los globales quedaron incluso por debajo de la Fase 2.** El crítico cambió la vara al medir contra Affinity/Balenciaga: el esqueleto de plantilla (hero partido, filas, tarjetas de precios, cajas del dashboard) se reemplazó por wordmark/dominante, pero el registro «producto/SaaS/consultora bien hecho» sigue pesando más en C y en B-servicios que el gesto de lujo. Salida literal en `review/<pieza>/fase3-ronda-<N>.md`.

### Qué cambió por la nueva dirección

- **a-hero / a-post (rediseño completo):** fondo noche puro del lenguaje A, wordmark CALLE NORTE en Anton enorme (desktop ~41 % del ancho en 2 líneas; móvil ~82–90 % a ancho completo; post a ~75 % del lienzo 1080), foto a sangre como único color, una sola anotación fina con datos sobre la foto (técnica esnupy 1), compra en una columna (tallas + Agregar adyacentes), sección de «datos» eliminada y detalle de costura 4:5. En móvil el orden es wordmark → línea + CTA subrayado → foto (CTA antes del pliegue). Lima solo como foco/tick.
- **b-slide:** un solo dominante, el «2×» en Anton (~560 px, la × al 32 % pegada), sin barras ni segunda historia numérica (el 190 → 380 va una sola vez en la conclusión), titular-conclusión en sans caja baja debajo, wordmark arriba. Fraunces no entró: competía con el gesto.
- **b-servicios:** pasada de austeridad — wordmark líder (45 % desktop / 53 % móvil aprox. según crítico), h1 en sans caja baja, base papel-blanco monocroma, cobalto solo en CTA/foco, caso con −38 % en sans negra como segundo gesto contenido, proceso en un solo párrafo (se fue la grilla de 4 verbos) y cierre negro a sangre con el pie dentro del bloque.
- **c-landing / c-dashboard (pasada ligera, producto denso no es lujo):** base monocroma con micro-acento solo en el foco (arcilla en CTA de hero y en «Asignar conductores»/punto de retraso), KPI único gigante (94 % en landing; «2 retrasadas» a 140 px en dashboard, el resto en una línea), jerarquía por tipografía y filetes, precios sin caja (solo Equipo con botón), mockup de landing con tres estados reales (En ruta / Retrasado / Por asignar). En dashboard se corrigieron errores de copy reales detectados en la crítica (primera sin conductor, hora de datos 08:12 coherente con el plazo 08:30, «la mitad abre antes de las 09:00»).

### Checkers (Fase 3)

- **Checker propio** (`examples/agnostic/check.mjs`): **0 hallazgos en 14/14 combinaciones** (overflow, consola/404, axe WCAG 2.2 AA, targets <24 px, foco visible). Detalle en `check-results.json`.
- **Scripts de la skill** (`skills/ui-review/scripts/check.mjs`): **corrieron** esta vez contra hero/slide/dashboard vía servidor local (Chromium de Playwright reinstalado, ~300 MB, disco quedó en ~8,9 GB libres): axe=0, contraste=0, targets=0 en las 3 piezas × 2 vistas. Único aviso: overflow en b-slide desktop, esperado porque la lámina es fija 1920×1080 y el viewport de chequeo es 1440.

### Lo que sigue débil (declarado)

- **Los globales no pasaron 5,5.** El crítico repite: wordmark y dominante funcionan, pero alrededor quedan voces tipográficas de más (mono de etiquetas, versalitas), filetes y el registro SaaS/consultora de fondo. Para subir de ahí hace falta otra decisión de identidad (tipografía propia por pieza o foto editorial nueva), no más ajustes de px: las fotos actuales (bicicleta lima en A, escritorio de stock en B) compiten con el producto según el crítico.
- **a-hero:** el espacio negativo desktop sigue lejos del 84 % medido en Affinity (la foto ocupa el 44 % del ancho y todo el alto); el nombre del producto aparece como «Bordes 02» y «Bordes, negra».
- **a-post:** en feed la bajada escala a ~11 px (inevitable en un fijo 1080); el corte foto/texto 50/50 se lee «de plantilla» para el crítico.
- **b-servicios:** el cierre a sangre deja márgenes laterales en desktop (el wrap centrado) y el −38 % se lee liviano aunque va en sans negra.
- **c-dashboard:** las filas móviles siguen altas (~175 px c/u según el crítico: 14 órdenes ≈ 2.450 px de scroll) y hay dos CTA visibles (Nueva orden contorneado + Asignar conductores con acento). El wordmark no guía la identidad en C (correcto para un producto denso, pero limita el «lujo»).
- **Candidatas v2.1 anotadas (no inventadas en tokens):** negro/blanco puros rgb(0,0,0)/#fff como base de lujo (hoy: noche #101820 en A, papel del lenguaje en B/C), y un solo gris de apoyo ≥4,5:1 en vez de la escala de grises por lenguaje.

---

## Fase 4: Prompt de crítica (v2)

Texto exacto reutilizable para el bucle de crítica (actualizado el 2026-12-15 con lo adoptado
desde Impeccable — método A/B, especificidad, hallazgos F1…Pn, carga cognitiva y personas —,
UI Skills de ibelick — puerta de evidencia triple con falsación — y Emil Kowalski — tabla por
frecuencia, easing/origen/interrumpibilidad, prueba de peor caso). Detalle y rechazos en
`guidance/references/impeccable.md`, `ui-skills.md` y `emil-kowalski.md`; checks operativos en
`skills/ui-review/checks-extra.md`. La rúbrica 0–3 × 11 y la mezcla 70/30 no cambian.

```text
Critica la pieza [ruta/archivo] del lenguaje [A/B/C] contra los tokens v2 de este repo.
Trabaja en dos pasadas separadas y decláralo en la primera línea del reporte:
  1) Pasada A (juicio, sin ver el checker): mira solo la captura 1440x900 y 390x844.
  2) Pasada B (evidencia): recién después mira el JSON de scripts/check.mjs
     (incluye los grupos advisory motionAdvisory/typeAdvisory/slopAdvisory, que no puntúan).
Si ambas pasadas corren en un mismo contexto, abre con: Método: single-context (<razón>).
Nunca omitas el método.

Orden del reporte (sin saltarte pasos):
1. Veredicto de especificidad (1 línea): ¿se siente hecha para este producto o sería
   intercambiable con otro sin cambiar el nombre? Esto va antes que cualquier puntaje.
2. Puntajes por eje 0–10 y global «se siente de diseñador humano / de marca», con la vara
   declarada (Fase 2: plantilla bien ejecutada = 6; Fase 3: lujo austero medido).
3. Carga cognitiva: marca falla/no falla en — foco único; grupos de ≤4 ítems; relacionados
   agrupados; jerarquía inmediata; una decisión a la vez; ≤4 opciones visibles por decisión;
   sin memorizar entre pantallas; complejidad solo cuando se necesita.
   0–1 fallas = baja · 2–3 = atender · 4+ = crítica.
4. Hallazgos atómicos F1, F2, … (uno por defecto, sin agrupar), cada uno con:
   severidad P0–P3, ítem de rúbrica (1–11), ubicación, qué falla, evidencia y arreglo concreto.
   Aplica la puerta de evidencia antes de declarar cada hallazgo: (a) contrato v2 citado o
   contradicción visible, (b) evidencia que llega a esta pantalla, (c) un solo arreglo
   determinado. Si falta alguna, anótalo como candidato descartado, no como hallazgo.
   Cierra con máximo 3 fixes prioritarios ordenados por impacto/esfuerzo.
5. Personas: elige 2–3 de {power user impaciente, primerizo confundido, dependiente de
   accesibilidad (teclado/lector/zoom 200%), stress tester (datos extremos, ir atrás,
   refrescar a mitad), móvil distraído (una mano, interrumpido, red lenta)} y recorre la
   acción primaria con cada una, nombrando los elementos concretos que fallan.
6. Motion (ítem 5): por frecuencia — teclado/100+ al día sin animación, decenas/día reducir,
   ocasional estándar v2, raro puede llevar el gesto. Marca ease-in en UI, transition:all,
   props de layout animadas, duración >300ms fuera de la tabla v2, scale(0), loop infinito
   sin pausa, hover sin gate (hover:hover + pointer:fine) y reduced-motion ausente
   (v2: regla dura — estado final o crossfade instantáneo).
7. Anti-IA (ítem 11): marca tells con evidencia — side-tab, gradient-text, cards anidadas,
   icon-tile sobre título, punto pulsante decorativo, marquee, glow/halo radial, gris sobre
   color, hero-metric como estructura sin justificar, mono como disfraz técnico.
   Eyebrow y serif itálica display son señal a justificar («¿elegido o por defecto?»), no veto.
8. Prueba de peor caso antes de puntuar: nombre/email muy largos, cero ítems, conteo enorme,
   texto sin espacios. Si algo se corta o se pisa, es hallazgo con su F.
9. Cierre honesto: qué sigue débil y por qué (sin maquillar), qué escaneó el checker
   (rutas/viewports) y qué falló o no se pudo verificar, con la razón.
   Un escaneo vacío nunca se reporta como «limpio». Si no hay hallazgos sustentados,
   escribe «Sin hallazgos sustentados» y di por qué.

No inventes valores fuera de los tokens v2 ni datos de producto. Si un arreglo requiere un
valor nuevo, déjalo como candidato v2.1 anotado, sin aplicarlo a la pieza.
```

Aplicación en fases anteriores: en F2/F3 la pasada A era el crítico
externo y la B el checker propio; el prompt v2 solo formaliza ese orden, agrega método
declarado, especificidad primero, carga cognitiva, personas, puerta de evidencia y peor caso.
