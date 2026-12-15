# Crítica de c-landing (Northwind) frente a Affinity y Linear

**Nota global: 5,5/10. No llega a 7.** Es una landing de SaaS limpia y bien armada. Pero hoy parece una plantilla bien ejecutada, no algo de diseñador humano ni de marca de lujo. Todavía no tiene el gesto seguro que tienen Affinity y Linear.

Las medidas son estimadas desde las capturas (desktop 1440×3206, móvil 390×5041) y llevan margen de error. El motion no lo pude evaluar porque son imágenes estáticas.

## Puntajes

| Eje | Nota | Por qué |
|---|---|---|
| Jerarquía | 6 | El h1 del hero mide unos 48px y ocupa cerca del 28% del ancho (Affinity: 50%). La tabla de la derecha pesa casi lo mismo que el titular, así que el ojo no sabe dónde partir. Más abajo, el "94 %" compite como segundo protagonista. |
| Tipografía | 6 | La grotesca está bien elegida y las etiquetas en mono funcionan para un producto denso. Pero la escala es tímida: h1 de ~48px, h2 de ~36px y cuerpo de 16px, una relación de apenas 3:1. No hay ningún momento tipográfico rotundo. |
| Espacio y ritmo | 6,5 | Hay buen aire entre secciones (~110–140px). El problema son unas 15 líneas horizontales que cortan el ritmo en hero, stat, funciones, precios y FAQ. En los precios, el plan Equipo baja ~28px respecto de los otros dos por la línea "Lo eligen bodegas…" y las cifras quedan desalineadas. |
| Color | 4,5 | Está lejos del objetivo. El fondo es crema (no blanco puro) y el acento terracota aparece en 3 CTA por página (hero, plan Equipo y cierre), además de los chips beige del texto. Eso suma 4 grupos de color contra los 2 de Balenciaga, y el acento no está "solo en el CTA". |
| Copy | 7 | Lo mejor de la pieza. Usa tú de forma natural ("lo ves antes de que el cliente llame", "Sin módulos que nadie abre") y es concreto (14:00 / 13:30, precios en CLP). Fallan "Hablar de Red", que suena raro; "Ver cómo funciona", que es genérico; y el pie "ejemplo de design-guidance", que filtra la tramoya y está en inglés. |
| Accesibilidad | 5 | **Hay un bug en móvil:** el chip "Retrasado 18 min" queda cortado en el borde derecho de la tabla (no cumple reflow, WCAG 1.4.10), y el pie de la tabla se aprieta en una sola línea. Los encabezados mono de ~10px, el gris claro de "En ruta" y las notas de 12px en gris sobre crema probablemente quedan al límite del contraste 4,5:1 (no lo medí con herramienta). |
| **Diseñador humano / lujo** | **5,5** | Es ordenada, honesta y legible, pero no tiene ninguna decisión arriesgada. Linear hace lo mismo (titular + producto) con más convicción: fondo negro total, un solo CTA claro y el producto como único "color". |

## 5 correcciones medibles

1. **Hacer del h1 el gesto de la pantalla.** En desktop, subirlo de ~48px a 80px (peso 600, interletra −2%), en 2 líneas de ~45–50% del ancho: "Planifica el día de bodega / en una sola vista". En móvil, de ~35px a 44px (~85% del ancho). La bajada debe ocupar como máximo 2 líneas (≤ 60 caracteres por línea). Bajar la tabla para que quede debajo del titular, a ancho completo y con 96px de aire, como Linear, en vez de competir al lado.

2. **Pasar a blanco y negro rotundo, con un solo acento por pantalla.** Fondo `#FFFFFF`, texto `#000000`. El terracota queda solo en el CTA principal del hero. El botón de Equipo y el CTA final pasan a negro sólido con texto blanco. "Ver cómo funciona" deja de ser botón con borde y pasa a ser link subrayado. Los chips beige del texto (`Por asignar`) quedan solo en mono, sin fondo.

3. **Sacar las tarjetas de precios.** Quitar el borde exterior y el relleno blanco, y separar las 3 columnas con un hairline vertical de 1px o con 64px de separación. Subir el precio de 40px a 56px para que sea el que manda. Llevar "Lo eligen bodegas de 5 a 15 personas" debajo del precio, o poner una línea equivalente en los 3 planes, para que las cifras compartan línea base (hoy hay un desfase de ~28px).

4. **Quitar decoración y separadores.** Pasar de unas 15 líneas horizontales a 4, solo entre secciones. Eliminar las del bloque "94 %" y las de cada fila de funciones, y reemplazarlas por 48px de aire. Dejar la nota del 94 % en 1 línea ("Piloto con 3 bodegas, oct–nov 2026. Datos de ejemplo.") y subir el padding vertical de las secciones de ~120px a 160px en desktop. Así queda **un** protagonista por pantalla: el h1 primero y el 94 % después.

5. **Arreglar el móvil.** Rediseñar la tabla en 2 columnas a 390px: orden + comuna a la izquierda, estado a la derecha y la ventana horaria debajo de la orden. Así ningún chip se corta. Partir el pie de la tabla en 2 líneas. Header estable de 48px (hoy son ~62px). Los dos botones del hero, a ancho completo e iguales (hoy miden ~205 y ~192px). Las filas del FAQ, con un área táctil de al menos 44px. Borrar "ejemplo de design-guidance" del pie.

Como el brief pide para un producto denso, ninguna de estas correcciones lo disfraza de editorial: no propongo serif de 148px ni fondo negro completo. Lo que hacen es quitar ruido y darle un gesto claro. Con las correcciones 1, 2 y 5 aplicadas, estimo que la pieza sube a ~7.
