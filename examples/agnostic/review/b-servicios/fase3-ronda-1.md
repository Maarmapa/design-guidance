# Crítica de b-servicios: lujo austero

Las capturas son de página web (1440×3817 en escritorio y 390×5039 en móvil), no de slide ni de post, así que la evalué como web. La captura de Balenciaga está tapada por el modal de ubicación y el banner de cookies. Por eso las medidas de Balenciaga (header de 45px, wordmark al 41%) las tomé de tu brief y no pude verificarlas en la imagen. Mis medidas de b-servicios son estimaciones sobre las capturas reducidas, con unos ±5px de margen.

## Puntajes

| Eje | Nota | Por qué |
|---|---|---|
| Jerarquía | **5** | Hay dos gestos display seguidos: el wordmark "ACME STUDIO" (≈470px, 33% del ancho) y justo debajo "ORDENAMOS EL TRABAJO…" en la misma grotesca condensada en mayúsculas, a ≈65px. Compiten. En el caso pasa lo mismo: el h2 de ≈36px y el "-38 %" de ≈150px se pelean. |
| Tipografía | **5** | Conviven tres familias: condensada heavy, sans neo-grotesca y mono espaciada. Además hay un cuarto registro, la condensada en gris para la cifra. "SERVICIOS" y "PROCESO" en condensada de 36px suman ruido. En móvil, el h2 del hero tiene un interlineado de ≈0,85 y las líneas casi se tocan. |
| Espacio y ritmo | **6** | Es lo mejor de la pieza: el hero tiene la mitad derecha vacía y la tabla de servicios va sin tarjetas, solo con filetes. Pero el CTA azul flota solo a la derecha (x≈1167), sin relación con el párrafo. El ritmo vertical es parejo: todas las secciones se separan por ≈120–160px y ninguna respira distinto. |
| Color | **4** | Se sale del brief. El acento es **azul**, no lima, y aparece dos veces. Hay un tercer CTA en negro. La cifra está en gris carbón, no en negro. No existe ningún campo negro: el blanco y negro "rotundo" de los referentes acá es blanco con gris. Las fotos sí cumplen como único color. |
| Copy | **6,5** | "Ordenamos el trabajo antes de automatizarlo" es buena idea, usa tú ("Cuéntanos") y los datos son concretos (412 pedidos, 26→16 h). En contra: "Sin reuniones eternas" es cliché, y el footer filtra meta-texto: "Marca ficticia · ejemplo de design-guidance". |
| Accesibilidad | **6** | El blanco sobre azul se ve con contraste suficiente. En cambio, los captions mono en mayúsculas quedan a ≈11px en escritorio, y "Precios desde…" y los precios también a ≈11px en gris claro. Estimo que están bajo 4,5:1 o al límite. No lo medí con herramienta. |

**Nota global "se siente de diseñador humano / de marca de lujo": 4,5/10.** No llega a 7. Se lee como un template editorial competente de consultora, no como lujo austero. Le falta tener un solo gesto, le sobra azul y le falta negro.

## 5 correcciones medibles

1. **Un solo display en el hero.** El wordmark queda como único gesto: súbelo de ≈470px a **720px (50% de 1440)** en escritorio y mantén ≈210px (53%) en móvil. Saca "ORDENAMOS EL TRABAJO…" de la condensada en mayúsculas y pásalo a la sans en caja baja, **40px/500 en escritorio y 26px en móvil, interlineado 1,1**.
2. **Color según el brief.** Cambia el azul por **lima `#d4f000` con texto `#101820`**, y solo en el CTA principal. "Quiero un caso así" pasa a link de texto subrayado, sin botón. La cifra "-38 %" va en **negro `#000`**, no en gris. Haz una sección completa en negro, el cierre "Cuéntanos qué se está atorando", con fondo `#000` y texto `#fff`. Ese es el golpe B/N que tiene Affinity.
3. **Quita una capa tipográfica.** "SERVICIOS" y "PROCESO" pasan de condensada de 36px a **etiqueta mono de 12px**, igual que "CASO · DISTRIBUIDORA…". En el caso, el h2 "De nueve pasos a tres" baja de ≈36px a **24px** para que la cifra sea el único gesto de esa pantalla. Quedan dos familias, sans y mono, más el wordmark.
4. **Header y CTA.** El header baja de ≈60px a **45px** y se elimina "SANTIAGO · CL", que no aporta. El CTA del hero se mueve bajo el párrafo, **alineado a la izquierda a 32px**, en vez de flotar en x≈1167. Total: **dos CTAs en la página** (hero y cierre), no tres.
5. **Microtipografía y limpieza.** Los captions, precios y notas suben de ≈11px a **13px como mínimo**, con gris **`#595959` o más oscuro** (≥4,5:1 sobre blanco). El interlineado del h2 móvil va de 0,85 a **1,0**. Borra "Marca ficticia · ejemplo de design-guidance" del footer. Varía el ritmo: **240px** antes del bloque negro de cierre y **96px** entre servicios y caso, para que no todo pese lo mismo.

Con las correcciones 1 y 2 sola debería subir a 6,5–7. Para pasar de ahí necesita que la foto del hero sea más precisa y menos "stock de escritorio con café", y eso ya no es un ajuste en px.
