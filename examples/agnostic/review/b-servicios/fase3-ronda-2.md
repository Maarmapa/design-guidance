# Crítica: b-servicios, ronda 2 (lujo austero, lenguaje B)

Nota global: **5,5/10. No llega a 7.** La pieza es ordenada y correcta, pero se lee como una buena plantilla de consultora, no como una marca de lujo. Los cambios de la ronda 2 están casi todos aplicados. Lo que la frena son demasiados estilos de texto, un ritmo vertical desparejo y un cierre que todavía es una tarjeta.

**Antes de la nota, tres límites de esta revisión:**
- **Formato:** las capturas no son slide ni post. Son páginas web de 1440×3833 (desktop) y 390×4759 (móvil), así que las evalué como página.
- **Medidas:** las saqué de los píxeles de la captura, escalando la imagen. No inspeccioné el código, así que tienen un margen de ±5 %.
- **Referente Balenciaga:** la captura `balenciaga-1440.png` está tapada por el modal de ubicación y el banner de cookies. Solo se pueden comparar el header y el wordmark. El hero no se puede medir con esa imagen.

## Ronda 2: qué se cumplió

| Pedido | Estado |
|---|---|
| h1 en sans caja baja | ⚠️ Es sans, pero está en mayúscula inicial ("Ordenamos…"). Si "caja baja" era literal, no se cumple. |
| Wordmark más grande | ✅ Desktop: ~654 px, 45 % del ancho. Móvil: ~207 px, 53 %, más que el 41 % de Balenciaga. |
| Títulos de sección en mono 13 px | ✅ SERVICIOS, CASO y PROCESO. Pero los pies de foto usan el mismo estilo y les quitan protagonismo. |
| CTA del caso como enlace | ✅ "Quiero un caso así" |
| Cierre negro | ⚠️ Es una caja negra con márgenes, no un cierre a sangre. Además el negro no es puro y después viene un pie blanco. |
| Cobalto sin cruzarse con lima | ✅ Solo aparece en los dos botones. |
| Pie con marca ficticia | ✅ Está. |

## Puntajes

| Criterio | Nota | Por qué |
|---|---|---|
| Jerarquía | **6** | El wordmark manda bien. Pero el "-38 %" usa la misma display condensada que el wordmark y le compite como un segundo gesto gigante. En la página hay 3 gestos grandes: wordmark, -38 % y caja negra. |
| Tipografía | **5,5** | Conté **7 estilos**: display condensada, sans titular, sans cuerpo, sans negrita grande (Proceso), mono para etiquetas, mono para precios y sans en mayúsculas espaciada ("TIEMPO DE CICLO POR PEDIDO"). En los precios, la mono separa los puntos ("$2 . 400 . 000") y se lee mal. El cierre tiene un interlineado de ~1,5 en texto display, que queda flojo. |
| Espacio y ritmo | **6** | Hay buen aire a la derecha del hero (~50 % vacío). Pero los espacios entre secciones son arbitrarios: ~130 px (foto→Servicios), ~230 px (Precios→Caso), ~205 px (Caso→Proceso) y ~120 px (Proceso→cierre). El lujo se nota en la constancia, y aquí no la hay. |
| Color | **6,5** | La foto como único color y el cobalto solo en el CTA están bien. Pero el "-38 %" es gris carbón (~#2a2d35, no negro) y la caja del cierre es casi negro (~#0e0f12), no rgb(0,0,0). Hay tres negros distintos, y "blanco y negro rotundo" significa dos. |
| Copy | **7** | Es lo mejor de la pieza: español de Chile con tú y concreto ("Cuéntanos qué se está atorando", "Sin reuniones eternas", 412 pedidos, de 26 a 16 h). Le restan el párrafo del hero de 4 líneas, demasiado largo para algo austero, y el pie con "ejemplo de design-guidance", en inglés y con jerga interna. |
| Accesibilidad | **6** | El cobalto con texto blanco probablemente pasa AA. Los pies de foto en mono gris de ~12 px y el texto "Precios desde, en CLP. IVA incluido" quedan en el límite de contraste. En móvil, "PEDIDO" queda huérfano en su propia línea y "design-guidance" se corta con guion. Los estados de foco no se pueden ver en una captura. |
| **¿Se siente de diseñador humano o de marca de lujo?** | **5,5** | Se siente humano y prolijo, no de lujo. Las fotos de escritorio con café y laptop, y la de manos apuntando a un muro, son un cliché de stock (y el diagrama del papel parece generado). Affinity se apoya en un solo gesto tipográfico sobre negro. Aquí hay tres gestos que se reparten la atención. |

## 5 correcciones medibles

1. **Cierre a sangre y en negro puro.** Quita la caja con márgenes. Haz el bloque al 100 % del ancho en `rgb(0,0,0)` y mete el pie adentro, con texto blanco al 60 % de opacidad, para que la página termine en negro. El h2 debería ir a 64 px en desktop y 40 px en móvil, con interlineado de 1,05, en 2 líneas como máximo ("Cuéntanos qué / se está atorando").

2. **Un solo gesto gigante por pantalla.** Baja el "-38 %" a ~120 px de alto en desktop (hoy mide ~130 px de alto de letra) y pásalo a la sans del h1, en `#000`. Así el wordmark queda como la única condensada de la página. Cambia "TIEMPO DE CICLO POR PEDIDO" a mono 13 px como el resto de las etiquetas. Eso elimina un estilo y el huérfano en móvil.

3. **Pasar de 7 estilos de texto a 4:** wordmark condensado, sans titular (h1 a 56 px desktop / 36 px móvil, en caja baja real si ese era el pedido), sans de cuerpo de 17 px y mono de 13 px solo para etiquetas. Los precios van en sans con `font-variant-numeric: tabular-nums`, no en mono. En Proceso, quita la mezcla de negrita y regular en el mismo párrafo: un solo peso de 28 px.

4. **Una sola medida de ritmo vertical.** Deja 192 px entre secciones en desktop y 120 px en móvil, sin excepciones, en vez de los cuatro valores actuales entre 120 y 230 px. Sube el espacio entre el wordmark y el h1 de ~50 px a 96 px para que el wordmark respire solo.

5. **Quitar más.** Recorta el párrafo del hero a 1 frase de máximo ~110 caracteres y deja la línea en ~480 px de ancho. Saca la primera foto (el escritorio de stock) o cámbiala por una documental real a sangre (1440 px, sin márgenes laterales). Quita el pie de foto "respuesta en un día hábil", que va con el CTA y no con la foto. Cambia "ejemplo de design-guidance" por algo como "Acme Studio — marca ficticia".

## Lo que funciona y hay que conservar
- El wordmark como ancla de la identidad.
- La lista de servicios con separadores y sin tarjetas.
- El cobalto solo en el CTA.
- El copy con números concretos.

Si se aplican las correcciones 1 a 4, la pieza debería quedar en torno a 7–7,5.
