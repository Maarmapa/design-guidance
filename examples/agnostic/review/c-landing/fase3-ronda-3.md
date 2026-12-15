# Crítica c-landing, ronda 3: Northwind vs. Affinity, Linear y el objetivo de lujo austero

Todas las medidas son a ojo sobre las capturas reescaladas (desktop ×1,37, móvil ×1,95). No pude sacar los colores exactos por píxel porque el comando de medición quedó bloqueado. El motion no se puede evaluar desde una imagen fija, así que no lo puntúo.

## Ronda 3: qué se cumplió

| Pedido | Estado |
|---|---|
| Precios sin caja ni bordes, solo Equipo con botón negro | ✅ |
| Retrasado como texto con punto | ✅, pero **"Por asignar" sigue en una caja monoespaciada con borde**. Es la misma pastilla que se quitó, con otro nombre. |
| Móvil oculta Ventana | ✅ Quedan Orden/Comuna apiladas, Conductor y Estado. Buena solución. |
| Header 56px sin cuadrado | ✅ (~55px) |

## Diagnóstico de fondo

Las correcciones de la ronda se ejecutaron bien, pero **la pieza no está en la fase pedida**. Es una landing SaaS cálida, ordenada y correcta, en la línea de Linear en modo claro. Pero no hay **blanco y negro rotundo**: el fondo es crema, el texto negro tiene un tono café y el CTA es terracota. Tampoco hay **identidad guiada por el wordmark**: "Northwind" mide unos 100px, que es el 7% del ancho en desktop y el 26% en móvil, contra el 41% de Balenciaga.

Además hay **dos gestos peleando**. El "94 %" (unos 130px de cuerpo) es más grande que el h1 (unos 66px). Por tamaño, el número es el protagonista y el titular queda de segundo.

## Puntajes

| Eje | Nota | Por qué |
|---|---|---|
| Jerarquía | **6** | El "94 %" le gana al h1. En Precios, el texto extra de Equipo ("Lo eligen bodegas…") baja su lista unos 30px y las tres columnas quedan desalineadas. |
| Tipografía | **6,5** | La grotesca es correcta y está bien espaciada, pero el h1 (unos 66px, 36% del ancho) está lejos de la escala Affinity (148px, 50%). En móvil el h1 mide unos 40px contra 64px. Hay cuatro voces: sans, mono en versalitas, mono en la tabla y versalitas espaciadas en "ENTREGAS EN VENTANA". Sobra una. |
| Espacio y ritmo | **6,5** | El hero respira (unos 60–65% de espacio negativo), pero es espacio que sobra a la derecha, no espacio compuesto. En Precios hay un vacío muerto de unos 100px entre el precio y la lista en Partida y Red. El móvil tiene unos 1.450px de precios apilados. |
| Color | **4** | Hay tres colores de UI: terracota en el CTA del hero, terracota en el punto de Retrasado y negro en los otros CTA. El brief pide negro y blanco más **un solo** acento lima, y solo en el CTA. Además el acento se usa dos veces con dos significados distintos (acción y alerta). |
| Copy | **7,5** | Buen español de Chile con tú: "lo ves antes de que el cliente llame", "sin letra chica", "Datos de ejemplo" es honesto. Pero "Tres estados en una vista" (pie de la tabla) y "ejemplo de design-guidance" (footer) son notas del proceso de diseño que se colaron en la página. |
| Accesibilidad | **6** | Las listas de precios, "En ruta", los encabezados mono de la tabla y el footer están en gris de unos 12–14px. Probablemente quedan al límite o bajo 4,5:1 sobre crema; no lo pude medir. Las áreas de toque en móvil se ven bien. |
| **Global: ¿diseñador humano o marca de lujo?** | **5,5** | Se ve como hecha por un diseñador competente, pero **no como marca de lujo**. No llega a 7. El problema no es la ejecución, es el registro: falta el gesto único y falta rotundidad. |

## 5 correcciones medibles

1. **Pasar a blanco y negro puro.** Fondo `#FFFFFF` (o `#000` en el hero, como Affinity), texto `#000000` y reglas al 12% de negro. Quitar el terracota de todas partes. El único acento es lima `#d4f000`, **solo** en "Probar 14 días gratis" del hero. El botón de Equipo y el CTA final quedan negros sólidos. Retrasado pasa a punto **negro** en peso 600, porque la alerta se lee por el peso, no por el color.

2. **Un solo gesto: el h1.** Subir el h1 a unos 128–148px en desktop (alrededor del 50% del ancho, interlineado 0,95) y a unos 60–64px en móvil (alrededor del 80%). Bajar el "94 %" a unos 72px para que quede por debajo del h1, y quitarle las versalitas espaciadas a "Entregas en ventana" (en caja normal, 16px).

3. **Sacar la tabla de la tarjeta.** Eliminar el borde exterior y el pie "Tres estados en una vista / Actualizado hace 4 min" (el "Actualizado" se puede mover a la fila del título, a la derecha). Dejar solo reglas horizontales de 1px. "Por asignar" pasa a texto plano en itálica o peso 500, **sin caja**, igual de sobrio que Retrasado. Es un producto denso, así que la tabla se queda, pero sin contenedor.

4. **Wordmark con peso de marca.** Que "Northwind" mida al menos 160px de ancho en móvil (unos 40%) y entre 200 y 240px en desktop, en el header de 56px, o bien que se repita como cierre en el footer a sangre completa (alrededor del 90% del ancho). Hoy la identidad la cargan el color y la tabla, no la marca.

5. **Precios compactos y alineados.**
   - Quitar "Lo eligen bodegas de 5 a 15 personas", o ponerlo en las tres columnas para que las listas partan a la misma altura.
   - Reducir a unos 32px el espacio entre el precio y la lista.
   - Subir el texto de las listas a 15–16px en negro al 70% como mínimo.
   - En móvil, mostrar solo precio, una línea y el CTA por plan, con "Ver qué incluye" plegable. Eso deja la sección en unos 800px en vez de unos 1.450.

Extra (no son correcciones, pero conviene hacerlas): borrar "ejemplo de design-guidance" del footer, y en "Ver cómo funciona" del móvil ponerlo en la misma línea que el CTA principal o eliminarlo, para que sea una sola acción por pantalla.
