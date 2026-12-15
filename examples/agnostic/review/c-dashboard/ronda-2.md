# Ronda 2 — crítica con modelo externo (Claude Opus vía CLI)

Prompt: idéntica estructura a ronda 1 + resumen de cambios aplicados tras r1. Archivos: sbs-c-dashboard-r2.jpg + mob-c-dashboard-r2.jpg (~/dg-v2/work, no versionados).

# Crítica, ronda 2: panel de despachos (lenguaje C)

**Antes de empezar:** el referente es la home de Stripe, que es una landing de marketing con un titular de 56px y un gradiente. No sirve para medir un panel denso. Linear (la vista de issues) habría sido mejor comparación. Sí la usé para medir el oficio: control del tamaño de letra y del color contado.

Los px que doy salen de la captura reescalada, así que son aproximados. Si algo choca con tu CSS, manda el CSS.

## Notas por eje

| Eje | Nota | Justificación |
|---|---|---|
| Jerarquía | **6/10** | La tabla manda y eso está bien. Pero los números KPI (~20px) miden lo mismo que el h1 "Despachos de hoy", así que no hay escalón entre título y dato. Además el 3 aparece tres veces (KPI, chip y alerta) y el 14 también (KPI, chip "Todas · 14" y "Total: 14 rutas" en el gráfico). |
| Tipografía | **6/10** | Geist bien puesta y los números tabulares alinean. Pero todavía queda mono fuera de la regla: el label "BUSCAR", el eje 08–14 del gráfico y las teclas de Atajos. Los labels y subtextos KPI y el footer se ven de ~10–11px, bajo un piso sano de 12px. |
| Espacio y ritmo | **5/10** | Las tarjetas KPI siguen midiendo ~145px de alto para una línea de dato, con aire vacío entre label, número y subtexto. Al lado, la tabla está a ~42–48px por fila. Hay dos densidades que no conversan. En móvil, el bloque KPI 2×2 se come casi una pantalla completa. |
| Color | **7/10** | El óxido quedó bien contado: Retrasado, Atraso y el CTA. Pero el azul marino de las barras, de "En ruta" y del avatar es un grupo aparte del negro tinta del botón, y eso suma un grupo que no hace falta. La alerta tiene fondo teñido **y** botón óxido, o sea dos gestos de acento en un mismo bloque. |
| Copy/contenido | **5/10** | Los datos no cuadran, y un despachador real lo nota en 10 segundos (detalle abajo). |
| Accesibilidad/usabilidad | **6/10** | En desktop está sólido: estados con texto, aria-sort, foco y atajos. Lo que baja la nota: texto chico en gris sobre crema (hay que verificar AA en los subtextos), chips móviles que hay que confirmar que lleguen a 44px de alto, búsqueda truncada en móvil ("Orden, com") y en el nav móvil solo veo "Turnos", no "Despachos". |

**Se siente de diseñador humano: 6/10.** Subió respecto de la r1: el óxido está disciplinado y la tabla alinea bien. Pero la estructura sigue siendo la plantilla de dashboard (4 KPIs idénticos más una columna lateral de tarjetas apiladas) y el móvil delata que nadie lo diseñó fila por fila.

## Los datos que no cuadran (esto pesa más que lo visual)

- **Atrasos imposibles:** son las 09:41. OC-4819 tiene ventana hasta las 11:00 y OC-4822 tiene ventana hasta las 12:30. Ninguna puede ir "18 min" o "24 min sobre la ventana". Si el atraso se mide contra la salida programada, el subtexto tiene que decir eso.
- **El gráfico no sale de la tabla:** OC-4816, 4812 y 4814 tienen ventana desde las 07:00, pero el gráfico parte en 08. Además muestra 3 salidas a las 13:00 en "turno de mañana", cuando solo OC-4831 abre ventana después de las 11:00.
- **Dos plazos distintos:** el KPI dice "requieren conductor antes de las 12:00" y la alerta dice "asigna antes de las 11:30". Encima OC-4830 abre ventana a las 11:00, así que asignarla a las 11:30 ya es tarde.
- **El título de la alerta nombra solo Ñuñoa** y después lista tres comunas.

## 5 correcciones más rentables

1. **Filas móviles como grilla real, no un texto que se envuelve.** Hoy el estado va antes del número de orden, la comuna se sube a la línea 1 y los separadores quedan colgando al final ("Providencia·", "Maipú· 08:00–11:00·").
   - Estructura: `grid-template-columns: 1fr auto`.
   - Línea 1: `OC-4821` (14/20, 600) alineado a la izquierda y el estado alineado a la derecha.
   - Línea 2: comuna · ventana · conductor · peso, con `white-space: nowrap` y el conductor con `text-overflow: ellipsis`.
   - Separador como `::before` desde el segundo ítem, para que nunca quede al final de una línea.
   - Alto de fila entre 64 y 72px, `padding-inline` 16px, todo alineado a la izquierda.

2. **Bajar los KPIs a ~88px de alto en desktop.**
   - Padding 16px.
   - Label 12/16, gap 4px, número 28/32 tabular de peso 500, gap 4px, subtexto 12/16.
   - Así el número queda en 28px contra un h1 de 24px y aparece el escalón que falta.
   - En móvil: una franja de 4 KPIs con scroll horizontal, o un 2×2 de ≤72px por celda.
   - Sacar "Total: 14 rutas" del gráfico y fusionar el KPI "Por asignar" con la alerta, para que el 3 aparezca una vez y no tres.

3. **Que los datos salgan de una sola fuente.**
   - Derivar las barras del gráfico de la tabla (agregar la barra de las 07).
   - Definir "Atraso" contra la salida programada y decirlo en el subtexto.
   - Un solo plazo de asignación en KPI y alerta (11:30 o 12:00, no los dos).
   - Esto vale más que cualquier ajuste de px.

4. **Colapsar el color a ≤6 grupos y un solo acento por bloque.**
   - Barras, punto "En ruta" y avatar pasan al token tinta (el mismo del botón "+ Nueva orden") o a un gris 700; se elimina el azul marino como grupo aparte.
   - Fondo de la alerta a una superficie neutra (surface-2) y que solo el botón sea óxido.
   - Contar después: fondo, tinta, gris, óxido, verde de Entregado y borde. Son 6.

5. **Limpiar la tipografía que se escapó de la regla.**
   - Eliminar el label "BUSCAR": el placeholder ya lo dice.
   - Eje del gráfico en Geist 12px tabular.
   - El mono queda solo en el eyebrow de fecha, los IDs y las teclas de Atajos (que es un uso legítimo).
   - Piso de 12px en todo el texto, footer incluido.
   - Gris de subtexto con contraste ≥4.5:1 sobre el crema, medido y no a ojo.
   - En móvil, los chips en una sola fila con scroll horizontal y 44px de alto, no en tres filas.

## Qué delata "plantilla de IA"

- **El esqueleto:** 4 tarjetas KPI idénticas (label, número, subtexto, mismo alto, mismo grid de 4 columnas) más una columna derecha de tarjetas apiladas (Alerta, Gráfico, Atajos). Es el layout por defecto de cualquier kit de dashboard. Un diseñador habría metido los KPIs en una franja compacta sobre la tabla, o habría hecho que los filtros fueran los KPIs: "Retrasadas · 2" ya es un KPI, y hoy está dos veces.
- **El detalle que más delata:** las filas móviles que se rompen solas, con separadores colgando, y números que no resisten una lectura operativa. Se ve que se armó y se verificó en el render, pero nadie revisó la lógica ni las filas una por una.

**Pendiente de verificar:** dijiste que en móvil se muestran Despachos y Turnos, pero en la captura solo veo "Turnos" entre el cuadrado del logo y el avatar. Revísalo; puede que "Despachos" esté sin contraste o fuera del viewport.
