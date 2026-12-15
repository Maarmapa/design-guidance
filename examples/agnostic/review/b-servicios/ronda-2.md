# Ronda 2 — crítica con modelo externo (Claude Opus vía CLI)

Prompt: idéntica estructura a ronda 1 + resumen de cambios aplicados tras r1. Archivos: sbs-b-servicios-r2.jpg + mob-b-servicios-r2.jpg (~/dg-v2/work, no versionados).

# Ronda 2 de Acme Studio (servicios): crítica de director de arte

## Antes de puntuar: el referente no sirve

La captura de la derecha **no es Immersive Garden**. Es una página de Spaceship que dice "Domain for sale – Immersive.Garden", o sea, el dominio está a la venta. Esa página es justo lo que el sistema prohíbe: degradado morado, tarjeta con íconos y botón "Next".

Por eso no comparé nada contra la derecha. Las cifras del referente que me pasaste (h1 de 72px, 4,5×, 3 grupos de color) no salen de esta captura. Pueden ser de una versión archivada, pero no las pude comprobar. Hay que volver a capturar el sitio real, o usar Locomotive, antes de decir que "calzamos con el referente".

Otra limitación: `mob-b-servicios-r2.jpg` mide unos 130px de ancho. Ahí se ve la estructura (orden, bloques, la etiqueta bajo el H2), pero no alcanzo a medir tamaños de letra, tracking ni targets en móvil. Lo que digo de móvil es de estructura, no de detalle.

## Notas

| Eje | Nota | Justificación |
|---|---|---|
| Jerarquía | **6** | El H1 y el −38 % mandan bien, pero en las filas de servicio el precio y la duración son el texto más chico de la fila, y es lo que más decide la compra. |
| Tipografía | **6** | El sistema de tres familias es coherente y Fraunces aparece una sola vez. El problema es que el cuerpo de las filas y de Proceso queda en unos 12–13px y el mono sale por todas partes (eyebrow, pies de foto, metadatos, encabezados de columna). |
| Espacio y ritmo | **5** | En el hero, el texto ocupa la mitad izquierda y la derecha queda vacía. En el bloque oscuro, la foto vertical deja unos 300px muertos bajo el CTA. El CTA final queda chico y sin aire. |
| Color | **6** | Bien contenido: crema, tinta, cobalto y el bloque oscuro. Pero el cobalto de "tiempo de ciclo" sobre negro **no cumple AA** (ver más abajo). |
| Copy y contenido | **7** | Es lo más humano de la pieza: "De nueve pasos a tres", "de 26 a 16 horas", "412 pedidos", precios reales. Le resta la cita entre comillas angulares sin autor. |
| Accesibilidad y usabilidad | **5** | Falla el contraste del cobalto sobre oscuro. Las píldoras de CTA en desktop miden unos 32px (pasa el mínimo de 24, pero se ven tímidas). Las filas de precio no muestran números tabulares a la vista, y en móvil no lo puedo verificar. |

**Se siente de diseñador humano: 6/10.** El contenido y la disciplina de color son de persona. La plantilla se nota en la estructura y en el mono.

## Las 5 correcciones más rentables

1. **Arreglar el cobalto sobre el bloque oscuro.** #2347D9 sobre casi negro da, calculado aparte, alrededor de 2,6:1, así que falla AA para texto chico. Agrega un token `--accent-on-dark` (por ejemplo #7D9BFF, que debiera pasar ≥7:1, pero hay que medirlo) solo para ese bloque, o deja la etiqueta en blanco al 72 %. En el mismo paso queda resuelta la regla de "un solo acento por bloque".
2. **Subir el precio y la duración en las filas de servicio.** Pásalos de mono de unos 11px a Schibsted de 15px con `font-variant-numeric: tabular-nums`, alineados a la derecha sobre la baseline del título. El cuerpo de las filas y de Proceso debiera quedar en 15–16px (hoy está en unos 12–13).
3. **Cerrar el hueco del caso oscuro.** Recorta la foto vertical a 4:5 con un máximo de unos 520px de alto, o alinea abajo el texto con el −38 % al pie. La meta es que ninguna columna deje más de 96px muertos en ese bloque.
4. **Bajar el mono a 3 usos por pantalla como máximo.** Déjalo en el eyebrow del hero, en los pies de foto y en los números de la tabla. Saca el metadato mono a la derecha de los títulos de sección ("03 · PRECIOS DESDE, CLP", "4 PASOS · SIN REUNIONES ETERNAS") o conviértelo en bajada Schibsted de 14px.
5. **Hacer que el hero y el cierre se sientan compuestos.**
   - **Hero:** lleva el bloque de texto a unas 7 columnas de 12 y pon el pie del CTA a la altura de la foto, o deja la cita de Fraunces a la derecha a 28px como contrapeso.
   - **CTA final:** "Cuéntanos qué se está atorando" a unos 40px, con 128px de padding vertical y el botón a 44px de alto también en desktop.

## Lo que delata "plantilla de IA"

- **El kit "estudio editorial" completo y en orden:** eyebrow mono en mayúsculas espaciadas sobre cada sección, numeración 01/02/03 en el color de acento, un "Proceso" de 4 columnas con verbos de una palabra (Ver / Recortar / Probar / Medir) y la cifra gigante con etiqueta debajo. Cada pieza por separado está bien, pero las cuatro juntas son la firma.
- **La cita entre comillas angulares sin firma.** Una persona la atribuiría ("— Jefa de bodega, cliente 2025") o la escribiría como afirmación propia. Una frase entre comillas que nadie dijo es relleno con pinta de testimonio.

Lo que salva la pieza son los números concretos del caso. Esos hay que mantenerlos tal cual.
