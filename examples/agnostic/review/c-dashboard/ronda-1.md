# Ronda 1 — crítica con modelo externo (Claude Opus vía CLI, claude -p --model opus --allowedTools Read)

Prompt: ver prompt guardado en el resumen de trabajo; archivos leídos: sbs-c-dashboard-r1.jpg + mob-c-dashboard-r1.jpg (en ~/dg-v2/work, no versionados).

Antes de partir, tres advertencias:
- **El móvil lo vi en baja resolución.** Intenté recortar la imagen para hacer zoom, pero el permiso fue denegado. Lo que digo del móvil se basa en la estructura que se alcanza a ver, no en medidas en px.
- **El referente no corresponde.** El side-by-side muestra el home de marketing de Stripe, no un dashboard, y Linear no aparece. Tu pieza la juzgo contra las reglas v2 y contra la densidad de producto tipo Linear/Stripe Dashboard, no contra ese hero.
- **No puedo verificar aria-pressed, aria-sort, el foco 2px ni los tiempos de motion.** Una imagen estática no los muestra, así que no suman puntos.

## Notas por eje

| Eje | Nota | Justificación |
|---|---|---|
| Jerarquía | **6** | La tabla manda, bien, pero los 4 KPI pesan lo mismo. El número de "Retrasadas 2" tiene el mismo peso que "14". El número mide ~20px contra una etiqueta de ~11px dentro de una tarjeta de ~125px de alto. La alerta queda a la derecha, compitiendo, en vez de encabezar. |
| Tipografía | **6** | Geist está bien usada en el h1 (~20px, ≤3× el cuerpo, cumple). Pero hay mono uppercase espaciada en 4 lugares (eyebrow, "ATENCIÓN", hint de la tabla, headers de columna) a ~9–10px, que se lee como textura y no como texto. |
| Espacio y ritmo | **7** | Las filas de 48px son parejas y el grid de 12 col es coherente. Las tarjetas KPI están infladas, con aire vacío. El rail derecho termina ~50px antes que la tabla, sin alinearse a nada. |
| Color | **6** | La paleta cálida (crema, tinta y óxido) tiene carácter y no es plantilla. Pero el óxido aparece en ~8 lugares: subtextos de los 4 KPI, Retrasado, atraso, la tarjeta de alerta y su CTA, y la barra de las 13. Eso rompe "un solo gesto de acento". Además están el verde y el navy: quedas al borde de los 6 grupos. |
| Copy/contenido | **6** | El contenido es muy concreto y del dominio (OC-48xx, comunas reales, ventana de Ñuñoa), que es lo mejor de la pieza. Lo hunden tres cosas: "Sin conexión interrumpida" (ambiguo, suena a traducción), el atajo "↑ ↓ … (Tab)" que se contradice, y el subtítulo del gráfico, que no calza con las barras. |
| Accesibilidad/usabilidad | **6** | Bien: estados con texto y forma (punto lleno o círculo vacío), kbd `/` en el buscador y "—" en vez de celdas vacías. Mal: Peso y Atraso alineados a la izquierda (los números tabulares se alinean a la derecha). El texto de ~10px en gris o óxido sobre crema es un riesgo de AA. En móvil, los chips se ven de ~30px (<44). |

**Se siente de diseñador humano: 6/10.** Las decisiones de contenido son humanas. El esqueleto es de plantilla.

## Las 5 correcciones más rentables

1. **Presupuesto de acento = 1.** El óxido queda solo para el estado Retrasado, la columna Atraso y el CTA de la alerta. Los subtextos de los KPI pasan a gris neutro con contraste ≥4.5:1. La barra de las 13 vuelve a navy, o se rotula para qué se destaca: hoy 08 y 10 también valen 3 y no se entiende por qué solo esa va en óxido. Así bajas de ~8 apariciones a 3.
2. **Que el "14" aparezca una sola vez.** Hoy sale 4 veces: subtítulo, KPI, chip "Todas · 14" y el hint "14 FILAS". Saca el hint completo; la flecha en "Ventana ↑" más aria-sort ya lo dicen. Los KPI quedan con la etiqueta arriba (12px/500), el número debajo en 28–32px/600 tabular y alto de ~88px (hoy ~125). "Retrasadas" y "Por asignar" son los únicos con señal de estado.
3. **Mono uppercase solo en 1 lugar.** Déjala en el eyebrow de fecha o en los IDs de orden, no en ambos. Los headers de columna pasan a Geist 12px/500 en sentence case con contraste ≥4.5:1. El "ATENCIÓN · 3 POR ASIGNAR" pasa a Geist 13px semibold. Tamaño mínimo de texto en toda la UI: 12px (hoy hay ~9–10px).
4. **Una tabla con disciplina numérica.** Peso y Atraso alineados a la derecha con `tabular-nums`, y la Ventana con ancho fijo. Las etiquetas de estado a 12px mínimo. El gráfico necesita un eje continuo de 08 a 17 (10 barras de una hora): hoy salta 08, 10, 11, 13, 15, 17 con separaciones distintas, y eso es un error de dataviz, no de estilo. Corrige "Tab" a "↑ ↓".
5. **El móvil necesita filas, no fichas.** Hoy cada orden es una ficha con 5 pares clave-valor etiquetados (~170px × 14 ≈ 2.400px de scroll). Pásalo a filas de 2 líneas de ~72px. Primera línea: `OC-4821 · Providencia` más el estado a la derecha. Segunda línea: `08–10 · Tomás Rojas · 142 kg`. Eso deja ~1.000px. Los filtros van en una sola fila con scroll horizontal y chips de 44px de alto. Además, en el header solo se ve "Despachos": Turnos, Bodegas y Reportes no aparecen y no veo menú. Si de verdad no hay ruta hacia ellos, es un bug de navegación.

## Lo que delata "plantilla de IA"

Es la receta completa del dashboard generado:
- eyebrow mono, uppercase y espaciado sobre el h1;
- 4 tarjetas KPI idénticas, cada una con su sublínea de color;
- chips "Etiqueta · conteo";
- una fila de instrucciones dentro de la tabla ("ORDENA CON EL BOTÓN…");
- una tarjeta de "Atajos" como relleno del rail.

El detalle que más la delata es la mono uppercase repetida en 4 roles distintos. Una diseñadora la usaría para una sola cosa, por ejemplo los IDs de orden, y con eso le daría significado. Repartida por todas partes es decoración.

Lo que sí se siente humano y conviene proteger: los datos verosímiles, la alerta con nombres de órdenes y una hora de corte concreta, y la paleta cálida que no es el gris SaaS de siempre.
