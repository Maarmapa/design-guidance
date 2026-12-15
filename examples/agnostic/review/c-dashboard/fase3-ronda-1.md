# Crítica de c-dashboard frente a Affinity, Linear y Balenciaga

**Veredicto: 3/10. No llega a 7, ni cerca.** Es un dashboard correcto, con buenos datos, pero no tiene lujo austero. Le pusieron estética "cálida, editorial y amable" (crema, terracota, verde), que es lo contrario de lo que pide esta fase. Además, en móvil hay un error que impide leer la lista.

Las capturas son de web (1440 px y 390 px), no de slide ni de post, así que las evalué en ese tamaño. Algunas mediciones son aproximadas: las saqué a ojo sobre la captura porque no pude recortarla para medir.

## Puntajes

| Criterio | Nota | Por qué |
|---|---|---|
| Jerarquía | **4** | La idea de que el "2" de retrasadas sea el protagonista es buena. Pero mide ~120 px, apenas un ~4 % del ancho, y queda suelto entre ~300 px de vacío. Además compite con dos CTA: "+ Nueva orden" en negro y "Asignar conductores" en naranjo. Hay dos gestos, no uno. |
| Tipografía | **4** | Usa una sola grotesca correcta más una mono para la etiqueta de arriba. No hay serif ni cuerpo de marca. El h1 "Despachos de hoy" mide ~28 px, un 2 % del ancho, cuando el referente Affinity usa 148 px (50 %). El wordmark "Northwind" mide ~16 px y en móvil **desaparece** (queda solo el cuadrado negro). La identidad no sale del wordmark. |
| Espacio y ritmo | **3** | El vacío del hero no se lee como espacio negativo, se lee como un layout roto: la etiqueta "RETRASADAS" queda a ~130 px del "2" y el "2" a ~100 px de su explicación. Debajo, la tabla y la barra lateral van comprimidas. Affinity reparte el aire de forma pareja; esto tiene un hoyo arriba y está apretado abajo. |
| Color | **2** | Conté ~6 grupos de color: crema de fondo, blanco hueso en tablas, beige en la píldora del menú, negro, terracota y verde. El objetivo son 2 (negro #000 y blanco #fff), más una sola aparición de lima en el CTA. Aquí el acento es terracota, que no es Boykot ni la referencia. |
| Copy | **6** | Está en español de Chile y trata de tú ("asígnalos"), bien. Pero hay **una contradicción**: el hero dice "18 y 24 min **sobre la ventana**" y la nota al pie dice "Atraso = minutos sobre la hora de salida… **no sobre la ventana**". "Atención" es una etiqueta genérica. Y el pie "Marca ficticia · ejemplo de design-guidance" mete texto de trabajo en la pieza. |
| Accesibilidad | **3** | En móvil, **los textos de cada fila se montan unos sobre otros**: comuna, ventana y conductor caen en el mismo lugar ("Providencia" encima de "08:00–10:00" encima de "Tomás Rojas"), y "kg" se ve como tachado. No se puede leer. El terracota pequeño (~13 px) sobre crema calculo que queda cerca de 4:1, en el límite; no lo medí. A favor: los estados no dependen solo del color (punto lleno vs. círculo vacío), hay atajos de teclado y los chips tienen ~40 px de alto. |
| **¿Se siente de diseñador humano o de marca de lujo?** | **3** | Parece una plantilla SaaS ordenada, no una marca. No hay ninguna decisión que se atreva a algo (como el "Create *freely*" de Affinity). Y tiene muchas cajas. |

La motion (0,15 s ease-out) no se puede evaluar en capturas estáticas, así que no la puntué.

## 5 correcciones medibles

1. **Arreglar la fila móvil y quitar las tarjetas.** Hoy son 14 tarjetas con borde y radio. Pásalas a filas separadas por una línea de 1 px negro al 12 %, con alto mínimo de 72 px:
   - Línea 1: "OC-4821" (17 px, 600) y el estado a la derecha.
   - Línea 2: "Providencia · 08:00–10:00" (15 px).
   - Línea 3: conductor y peso (13 px, 60 % de opacidad).
   - En las cifras, usa `tabular-nums`.
   - Ningún texto debe compartir la misma caja de posición.

2. **Dejar solo blanco y negro, con un único lima.**
   - Fondo #fff, texto #000. Elimina el crema, el blanco hueso, el beige de la píldora del menú (marca la página activa con un subrayado de 2 px), el verde y el terracota.
   - Los estados se distinguen por forma y peso: ● en ruta, ○ por asignar, ▲ retrasado en 600, ✓ entregado en 40 % de opacidad.
   - Lima #d4f000 con texto negro **solo** en "Asignar conductores".
   - "+ Nueva orden" pasa a enlace de texto de 15 px.

3. **Un solo gesto: el "2" en serif.**
   - Serif 700 a ~320 px en desktop (~22 % del ancho) y 160 px en móvil (41 %, la proporción del wordmark Balenciaga).
   - Pégalo a su frase, alineado por la línea base: "retrasadas · 18 y 24 min sobre la salida".
   - Comprime el hero de ~560 px (y≈100 a 660) a ≤420 px y elimina los dos vacíos internos de ~100 a 130 px.
   - "Despachos de hoy" baja de nivel y se une a la etiqueta superior.

4. **Quitar todas las cajas.**
   - Saca el borde que envuelve la tabla, las 3 tarjetas de la barra lateral y el filete terracota de 4 px.
   - "Atención" pasa a ser una franja de una línea sobre la tabla, con el CTA lima.
   - El gráfico "Salidas por hora" va sin marco y a la mitad de alto, ~70 px.
   - "Atajos" sale de la pantalla y se muestra con la tecla "?".
   - La barra lateral queda en 0, así la tabla usa el 100 % de las 12 columnas.
   - Borra el pie "Marca ficticia…".

5. **Header y copy.**
   - Header fijo de 45 px; hoy mide ~63 px.
   - Wordmark visible también en móvil, a ≥120 px de ancho (~31 %).
   - Acorta la etiqueta superior para que no se corte en dos líneas en móvil: "PROVIDENCIA · VIE 18 DIC".
   - Corrige "sobre la ventana" por "sobre la salida" para que calce con la definición del pie.
   - Cambia "Atención" por "Sin conductor".
   - Placeholder del buscador: "Orden o comuna" completo; hoy se corta en "Orden o com".

Con esas 5 correcciones, la pieza podría llegar a 6 o 7. Para pasar de 7 falta una decisión de marca (un serif con carácter o un wordmark protagonista) que hoy no existe.
