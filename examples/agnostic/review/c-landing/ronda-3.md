# Ronda 3 — crítica con modelo externo (Claude Opus vía CLI) — última ronda

Prompt: misma estructura + resumen de cambios tras r2. Archivos: sbs-c-landing-r3.jpg + mob-c-landing-r3.jpg (~/dg-v2/work, no versionados). Tras esta ronda no se itera más: lo débil restante queda declarado en REVIEW.md.

# Ronda 3: "Se siente de diseñador humano: 6/10"

Antes de las notas, dos límites. La captura de móvil me llegó muy chica y la columna izquierda del desktop está a ~0,4×. Por eso no puedo medir el contraste de los textos grises, el foco ni el motion, y no los puntúo como verificados. Lo que sigue es lo que se ve.

## Notas por eje

| Eje | Nota | Justificación |
|---|---|---|
| Jerarquía | **6** | El h1 manda bien, pero la tabla del producto se ve como un widget de ~340px y no como la imagen principal. En Linear el producto es la pieza central; acá queda al mismo nivel que la bajada. |
| Tipografía | **6** | Geist + Plex Mono funcionan, y el quiebre manual del h1 quedó bien. El problema es que casi todo está en 400/500: "Plan del día", "Aviso de atraso" y los nombres de plan no se distinguen del cuerpo. |
| Espacio y ritmo | **5** | Entre secciones el ritmo es parejo (~100–110px), pero hay dos fallas visibles. La nota de fuente de los stats quedó en una columna de ~5ch, una palabra por línea, y eso abre una franja muerta de ~150px. Además, los precios no están alineados (detalle en la corrección 2). |
| Color | **7** | Bien contenido: la arcilla aparece solo en los 3 CTA, Retrasado es el único pill relleno y el papel cálido es coherente. No subo la nota porque no puedo verificar el contraste AA de los textos grises. |
| Copy | **7** | Concreto y local ("lo ves antes de que el cliente llame", "turno de picking termina a las 14:00", pesos con IVA). Lo bajan tres cosas: "Precios simples" y "sin letra chica" son frases hechas, y "el 90 % del uso real" no declara fuente, cuando los stats sí la declaran. |
| Accesibilidad/usabilidad | **5** | La tabla en móvil con 3 columnas quedó bien. Pero "−21 min" se parte en dos líneas a 390px, los links "Preguntas" y "Entrar" del header móvil no parecen llegar a 44px de alto, y el foco no se puede verificar. |

## Las 5 correcciones más rentables

1. **Arreglar la nota de fuente de los stats (bug, no gusto).** Que ocupe las 12 columnas (`grid-column: 1 / -1`) con `max-width: 60ch`, en una sola línea de 13–14px gris, 16px bajo los números. Eso elimina la franja muerta: el bloque de stats debería quedar en 48px arriba y abajo. En móvil, `white-space: nowrap` en los valores y espacio duro (U+00A0) entre número y unidad ("−21 min").
2. **Alinear los precios con subgrid.** Usar `grid-template-rows: subgrid` (o un `min-height` común) para la fila del subtítulo de las 3 tarjetas. Así la línea "Lo eligen bodegas de 5 a 15" ya no empuja el precio de Equipo. Meta: 0px de diferencia en la línea base de precios, listas y CTA. Hoy el desfase es de ~12px en la captura, ~30px reales.
3. **Darle peso al producto.** Lo más simple dentro de la grilla 5/7 es subir las filas a 40–44px, mostrar 7–8 órdenes y una fila seleccionada, para que la tabla mida ≥1,2× el alto de la columna de texto. Mi recomendación es más fuerte: copiar la estructura del referente, con el h1 arriba y la tabla a 12 columnas debajo, ocupando ≥60% del primer pantallazo.
4. **Contraste de peso, no de tamaño.** Títulos de función y nombres de plan a 600 (y 18px los de función). Cuerpo de las descripciones en 400 y valores de stats en 600. Con solo 2 pesos visibles hoy, todo se lee como un borrador bien diagramado.
5. **Móvil: hit areas y CTA.** Links del header a ≥44×44px con padding. CTA del hero al 100% de ancho, 48px de alto y 12px entre botones. Revisar la alternativa para los stats si a 390px no caben 3 columnas sin cortar: una lista con el valor a la izquierda y el caption a la derecha.

Fuera del top 5: ponerle fuente al "90 % del uso real" o sacarlo, y cambiar "Precios simples, en pesos" por algo propio, como "Se paga por bodega, no por usuario".

## Qué delata "plantilla de IA"

**El esqueleto, no los detalles.** La secuencia es la landing SaaS de manual, en el orden de manual: hero + 3 stats grandes + 3 funciones numeradas + 3 planes con el del medio destacado + FAQ de 3 preguntas + banda de cierre. Todo viene de a 3, y ninguna sección rompe el patrón ni hace algo que solo Northwind haría.

La señal más clara es la nota de fuente aplastada en una columna de 5ch: un humano la habría visto en la primera revisión. Y el copy dice "datos reales" (90 %, piloto con 3 bodegas) y a la vez "datos de ejemplo". Esa mezcla se lee como generada y no como decidida.

## Choques con las reglas v2

Ningún cambio de la ronda 3 contradice una regla dura. Pero la nota de fuente a ~5ch se sale de la medida de prosa (55–68ch), y "−21 min" partido en móvil va contra la regla de números tabulares legibles.
