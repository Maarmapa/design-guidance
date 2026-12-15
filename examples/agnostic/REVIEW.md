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
