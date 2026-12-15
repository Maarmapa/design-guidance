Estoy terminando la crítica. No pude medir los colores píxel a píxel porque el muestreo pedía un permiso que no se aprobó, así que los valores de abajo son estimaciones a ojo sobre las capturas (desktop de 1440 de ancho, móvil de 390).

**Advertencia sobre los referentes:** la captura de Balenciaga está tapada por el modal de ubicación y el banner de cookies. Solo se ve el header (unos 44px, coincide). Para lo demás (el wordmark de 161px, el motion de 0,15s) estoy usando tus números, no la captura. La de Affinity sí se ve limpia.

---

## Puntajes

| Eje | Nota | Por qué |
|---|---|---|
| **Jerarquía** | **6** | El wordmark gigante funciona como gesto principal. Pero hay un segundo gesto display ("POLERA BORDES, NEGRA" en la misma condensada pesada) y el botón "Agregar" queda en una tercera columna, a unos 800px de los selectores de talla. El ojo tiene que cruzar la pantalla para comprar. |
| **Tipografía** | **5** | Hay cuatro voces: condensada display, grotesca de texto, mayúsculas espaciadas ("LA COSTURA", "COMPRAR LA TANDA") y **mono, que sigue ahí** en la anotación "320 G/M²", en "STGO · CL", en "TALLA" y en la "M" seleccionada. La ronda 2 pedía el detalle sin mono y eso no se cumplió del todo. Balenciaga usa una sola familia; Affinity usa dos. |
| **Espacio y ritmo** | **5** | En desktop, la foto ocupa el 44% del ancho y todo el alto del hero. El espacio negativo real anda cerca del 40%, muy lejos del 84% de Affinity. Al lado de la foto de la costura quedan unos 770px vacíos: no es espacio negativo con intención, es un hueco sin ancla. En móvil, el título de producto queda pegado al párrafo (unos 12px) mientras otros bloques tienen más de 80px. El ritmo no tiene escala. |
| **Color** | **6** | El fondo noche #101820 es el token aprobado y está bien aplicado. El problema es que la polera negra sobre un fondo casi negro desaparece. El único color de la foto es la **bicicleta lima del fondo**, que se lleva la atención que le corresponde al producto. Además, la foto de la costura es un rectángulo casi negro de unos 650×1025px. |
| **Copy** | **6** | Es buen español de Chile con tú ("Acá la miras de cerca", "Cuando se acaba, no vuelve esta tela"). Pero se repite: "320 g" aparece 3 veces (bajada, anotación y footer) y "Tallas S a XL" otras 3. El producto se llama "Polera Bordes 02" en un lado y "Polera Bordes, Negra" en otro. El footer "ejemplo de design-guidance" es metatexto que no debería quedar. |
| **Accesibilidad** | **6** | El texto gris sobre noche se ve con buen contraste. Pero la anotación mono de unos 11px espaciada sobre el concreto cuesta leerla. El borde de las tallas no seleccionadas se ve por debajo de 3:1 (WCAG 1.4.11, a ojo, sin medir). El CTA subrayado probablemente tiene menos de 44px de alto como zona táctil. |
| **Global: ¿diseñador humano / marca de lujo?** | **5,5** | **No llega a 7.** Se ve como una buena plantilla de streetwear premium, no como lujo austero. El wordmark tiene seguridad, pero alrededor hay demasiadas decisiones a medias: tres columnas sin una grilla común, cuatro voces tipográficas, una anotación con borde decorativo y una foto que compite con el hero en vez de ser "el único color". |

---

## 5 correcciones medibles

1. **Achicar la foto del hero y abrir el vacío.** En desktop, la foto pasa del 44% al 30–33% del ancho (unos 460px) y deja de ocupar todo el alto: que llegue al 75% como máximo, con 96px de aire arriba y abajo. La meta es al menos un 65% de espacio negativo en el hero. Hay que reencuadrar para sacar la bicicleta lima, o desaturarla, de modo que el producto sea el único foco. Busca otra toma con más separación de luz entre la polera y el fondo.

2. **Matar el mono por completo.** Saca "STGO · CL", pasa "TALLA" y la "M" seleccionada a la grotesca y elimina la anotación "320 G/M²" con su caja y su línea. Si hace falta una sola anotación, que sea texto suelto de 13px en la grotesca, sin caja. Con eso quedan dos voces: display solo para el wordmark y grotesca para todo lo demás.

3. **Un solo gesto display por pantalla.** "POLERA BORDES, NEGRA" baja de la condensada de unos 48px a la grotesca de 28–32px en peso 500. "LA COSTURA" y "COMPRAR LA TANDA" pierden el tracking ancho y quedan en caja normal, de 15–16px y peso 500. Así la condensada solo existe en el wordmark, igual que el logotipo de Balenciaga.

4. **Ordenar la compra en una sola columna con una grilla de 12.** En desktop, el título, la descripción, las tallas, "Agregar — talla M" y el contador van juntos en las columnas 7 a 11, con un espaciado fijo de 24px entre bloques. El botón se pone justo debajo de las tallas. Eso elimina los unos 800px de recorrido y el desalineo vertical de unos 30px entre las tallas y el botón. En móvil: el botón a ancho completo (351px) con 52px de alto, y 24px entre el título y el párrafo (hoy son unos 12px).

5. **Quitar repeticiones y el hueco de la costura.** Saca "Tallas S a XL" junto al CTA del hero (en móvil queda huérfano 50px más abajo). Deja "320 g" una sola vez, en la bajada. Unifica el nombre del producto. Borra el metatexto del footer. Recorta la foto de la costura a 4:5 (en desktop unos 648×810px y en móvil unos 350×440px en vez de unos 1010px, que es un pantallazo y medio de negro) y alinea el texto al centro vertical de la foto o a su base, para que no quede ese vacío de unos 770px sin ancla.

**Nota sobre el lima:** Affinity pone el acento solo en el CTA. Aquí no hay lima en la interfaz, y lo único lima es la bicicleta. Si el lima está entre los tokens v2 del lenguaje A, iría solo en "Agregar". Si no está, mantén el botón blanco y saca la bicicleta: no se puede dejar que la foto aporte un acento que la interfaz no tiene. No inventé un color fuera de la lista.
