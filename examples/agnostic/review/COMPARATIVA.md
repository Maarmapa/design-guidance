# COMPARATIVA — pieza vs. referente, con valores medidos

Fecha: 2026-12-15. Valores de referentes: `guidance/references/mediciones/<slug>-1440x900.json` (campo citado). Valores de mis piezas: especificación CSS declarada en cada pieza (tamaños de token usados), no medición automática de render — donde difiere, se anota.

| Pieza | h1/cuerpo (mío) | h1/cuerpo (referente) | Medida (mía) | Medida (referente) | Grupos de color UI (mío) | Referente | Motion (mío) | Referente |
|---|---|---|---|---|---|---|---|---|
| a-hero | 104 px / 16 px = 6,5× (bajada 20 px) | Lando Norris 38 px / 2,71× | Bajada 38ch | 6ch (etiqueta, no prosa) | 5 (noche, blanco, hueso, mute-sobre-noche, lima) | 7 | 120–180 ms ease-out/hover | 0,75 s firma |
| a-hero vs Locomotive | idem | 70 px / 4,67× | 38ch | 31ch / 670 px | 5 | 2 | 120–180 ms | 0,9 s |
| a-post | Syne 116 px (póster, sin cuerpo comparable; datos mono 22 px) | Teenage Engineering: sin h1 detectado en DOM | Datos en 1 línea; bloque legible al 100 % | 14ch (pie de página, no prosa) | 3 en UI (noche, blanco, lima) + foto | 3 | Sin motion (still exportable) | 0,2 s ease-in |
| b-servicios | 80 px / 17 px = 4,7× | Immersive Garden 72 px / 4,5× | Prosa 58ch; bajada hero 36ch (Fraunces) | 52ch / ~590 px (Arc, patrón citado) | 6 (papel cálido, tinta, tinta-2, mute-2, línea, cobalto) + bloque oscuro de caso | 3 | 120–180 ms | (ver JSON immersive-garden) |
| b-slide | Deck h1 84 px / cuerpo deck 30 px = 2,8× (escala present 1920) | Apple iPhone 80 px / 4,71× (web, no lámina) | Lede deck a 36 px en columna de 520 px (~28ch) | 20ch / 292 px | 6 (papel, tinta, mute-2, línea, cobalto, spray) | 8 (iPhone) / 6 (Apple CL) | Crossfade declarado 150–250 ms (sin animación en el still) | 0,32–0,4 s |
| c-landing | 48 px / 16 px = 3× (techo producto denso, HALLAZGOS 1) | Linear 44 px / 2,75× | Bajada 44ch; prosa de funciones ≤58ch | 57ch / 736 px | 6 (papel-claro, tinta, tinta-2, mute, línea, arcilla) | 9 | 120–180 ms | 0,1–0,15 s |
| c-landing vs Vercel | 3× | 64 px / 4× | 44ch | 24ch (copy corto de tarjeta) | 6 | 6 | 120–180 ms | 0,1–0,15 s, una curva |
| a-hero F3 | Wordmark mayor que el titular (ver ficha): meta wordmark ≥40 % ancho móvil | Affinity h1 148 px = 50 % ancho · Balenciaga wordmark 161 px = 11 % desktop / 41 % móvil | Una sola línea de datos + anotaciones sobre foto | Affinity ~48ch · Balenciaga etiqueta 46ch (no prosa) | 2–3 UI (negro, blanco, foto como color) | 9 (Affinity, con lima en CTA) · **2 (Balenciaga)** | 120–180 ms | 0,15 s ease-out/in-out |
| b-slide F3 | UN dominante (2,1×) ≥8× cuerpo | Affinity h1/cuerpo no comparable (raíz 10 px) | Titular-conclusión corto | — | 2 (papel, tinta) + 1 acento solo en foco | 2 (Balenciaga) | 150–250 ms | 0,15 s |
| c-landing F3 | h1 3× (producto, no póster) | Linear 44 px / 2,75× | Bajada ≤45ch | 57ch | ≤3 UI + micro-acento solo en Retrasado | 9 (Linear) · 9 (Affinity) | 120–180 ms | 0,1–0,15 s |
| c-dashboard | Título de pantalla 28 px / 15 px = 1,9× (correcto para herramienta densa) | Stripe home 48 px / 3× (es marketing, no panel) | Tabla: sin medida de prosa; celdas en una línea | 75ch legal / 26ch móvil | 7 contando semánticos de estado (papel, papel-claro, tinta, mute, línea, marino, arcilla/ok) — **sobre el presupuesto de 6, declarado** | 28 (outlier) | Hover de fila 180 ms | 0,3 s |

## Dónde se queda corta (honesto)

- **a-hero:** mi h1/cuerpo (6,5×) supera al referente; la jerarquía la hace el tamaño, no el orden (crítica r1). El motion de rutina cumple la tabla v2 pero no firma: el referente usa 0,75–0,9 s como gesto único, que v2 solo admite como excepción escrita (candidato: declarar 1 gesto de 600 ms en A; no aplicado sin GO).
- **a-post:** sin referente web directo; el vacío inferior del bloque de datos y el contraste del rótulo sobre foto son los puntos débiles medidos a ojo en el PNG.
- **b-servicios:** 6 grupos UI contra 2–3 del referente (Locomotive/Immersive): la paleta B con cobalto + bloque oscuro suma grupos. La medida de prosa (58ch) sí calza con el rango.
- **b-slide:** la escala deck (2,8×) es menor que la de una home de producto (4,71×) por diseño de lámina present; el dominante es el gráfico, no el titular. El hueco vertical entre titular y gráfico es el punto débil.
- **c-landing:** calza en escala (3× vs 2,75× de Linear) y color (6 vs 9); queda corta en que el mockup de producto es una tabla estática de 4 filas, no la vista completa.
- **c-dashboard:** 7 grupos contando estados semánticos, sobre el presupuesto de 6 (HALLAZGOS 5). La densidad de fila (48 px) está en el rango v2 48–56, pero el referente de densidad real sería una tabla de producto, no la home de Stripe: limitación declarada.


## Fase 3 — columnas Affinity y Balenciaga (valores medidos, 2026-12-15)

| Referente F3 | h1 o wordmark | Grupos UI | Espacio negativo hero (aprox. F3) | Header | Motion rutina |
|---|---|---|---|---|---|
| Affinity (affinity.studio) | h1 serif 148 px/700 (50 % ancho; 64 px/79 % en móvil) | 9 (blanco, negro, gris 196, lima solo CTA, tinta fría) | 84 % desktop · 63 % móvil | 80 px sticky, estable | 0,15 s ease-in-out (+ anim. 1,4 s firma) |
| Balenciaga (balenciaga.com/en-en vía /es-cl, Chrome de sistema) | wordmark 161 px (11 % desktop · 41 % móvil), BB-CondBold como segunda familia | **2 (negro puro, blanco puro)** | 96 % desktop* · 64 % móvil | 45 px, estable | 0,15 s ease-out |

*Balenciaga desktop: el % F3 cuenta texto+`<img>` visibles; una foto de fondo no cuenta como «ocupada». Léase como «casi nada de texto sobre el hero». Detalle y límites en `guidance/references/lujo-austero-affinity-balenciaga.md`.
