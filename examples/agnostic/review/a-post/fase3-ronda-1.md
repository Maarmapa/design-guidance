Revisé las cuatro capturas lado a lado. No me dejaron correr `sips` para medir en píxeles, así que las medidas que doy salen de leer la imagen y tienen un margen de ±10 px. La desktop la tomo como el lienzo de 1080×1350.

**Veredicto: 5/10. No llega a 7.** La foto es buena y el titular tiene fuerza. Pero el post se lee como una plantilla de lanzamiento bien armada, no como una marca de lujo. Y la versión mobile está rota.

## Lo que veo

- **Desktop:** la foto ocupa de 0 a ~760 px, el 56% de la altura. Abajo hay una banda blanca con el titular "CALLE NORTE" en sans condensada negra: ~170 px de alto de mayúscula y ~885 px de ancho, el 82% del lienzo. Debajo van una bajada en sans de ~28 px, un bloque en monoespaciada (fecha ~30 px y lugar ~20 px en gris) y un sello en mono, "320 G/M² · SIN LOGO", sobre una caja oscura translúcida arriba a la derecha.
- **Mobile:** no es la pieza reencuadrada, es un reflow. Corta la fecha en dos líneas ("SÁB 19 DIC ·" / "12:00") y la línea "Barrio Franklin, Santiago" queda guillotinada en el borde. En un formato fijo esto es un error de producción, no de gusto.

## Comparación con los referentes

| | Balenciaga / Affinity | a-post |
|---|---|---|
| Wordmark | Guía la identidad: 41% del ancho mobile en Balenciaga | No hay marca. "CALLE NORTE" no deja claro si es la marca, el drop o una dirección |
| Gesto por pantalla | Uno | Tres que compiten: foto a sangre, titular gigante y sello encima de la foto |
| Espacio negativo | ~63–84% del hero | ~22% útil. El blanco que queda es residual (el hueco de ~130 px entre bajada y fecha), no está pensado |
| Familias tipográficas | 1–2 | 3: condensada, grotesca y mono (la mono dos veces) |
| Acento | Uno solo, en el CTA (lima) | No hay CTA ni acento. El lima de Boykot no aparece |
| Color | Foto/objeto como único color | ✔ Se cumple. El titular en `#101820` y no en negro puro está bien y es de la marca |

## Puntajes

| Criterio | Nota | Por qué |
|---|---|---|
| Jerarquía | 6 | El titular manda, pero el sello compite con él y la fecha (la info accionable) queda al fondo como pie de página |
| Tipografía | 5 | Tres familias son demasiadas para lo austero. La condensada es más streetwear genérico que lujo y además no es Agrandir |
| Espacio y ritmo | 5 | Margen lateral de ~56 px (5%), apretado para lujo. Los saltos verticales son irregulares (~40, ~130 y ~20 px) |
| Color | 7 | Lo más logrado: la foto es la única fuente de color. Le falta el único acento |
| Copy | 4,5 | Hay tres contradicciones (detalle abajo) |
| Accesibilidad | 4 | El texto se corta en mobile. El gris de ~20 px es débil. El sello va sobre una textura de concreto |
| **Global: diseñador humano / lujo** | **5** | Correcto y limpio, pero se ve armado por sistema. Le falta una decisión valiente |

Las tres contradicciones del copy:
- La foto muestra telas dobladas con flecos (parecen mantas o pañuelos) y el texto dice "polera".
- No hay ningún verbo en tú ni se dice qué pasa el sábado a las 12:00: ¿lanzamiento, venta, retiro?
- "SIN LOGO" en un post que tampoco tiene logo deja la pieza anónima.

## 5 correcciones medibles

1. **Quitar el sello "320 G/M² · SIN LOGO" con su caja.** Si el gramaje importa, va como línea de texto en el bloque inferior, nunca sobre la foto. Así queda un solo gesto: foto más titular.
2. **Bajar el titular del 82% al 55–60% del ancho (~600–650 px) y llevarlo a 2 familias.** Titular en Agrandir (o en la condensada si es de identidad, pero entonces la bajada pasa a sans) y eliminar la mono. Fecha y lugar en la misma sans de la bajada, en mayúsculas con tracking de +8%.
3. **Cambiar las proporciones de 56/44 a 50/50 y abrir márgenes.** Foto de 0 a 675 px. Márgenes laterales de 56 a 96 px (~9%) e inferior a ≥96 px. Espaciado vertical en una escala fija (24 / 48 / 96) en vez de los saltos actuales de ~40, ~130 y ~20 px. El objetivo es que el blanco ocupe ≥55% de la mitad inferior.
4. **Poner el wordmark de Boykot a ~140 px de ancho (13%) arriba a la izquierda sobre la foto, o al pie, y un único acento lima `#d4f000`.** Por ejemplo, una barra de 4 px bajo la fecha o el fondo de un CTA pequeño. Nada más en color.
5. **Reescribir el copy en tú, con acción, y arreglar el mobile.** Por ejemplo: titular "BORDES 02"; bajada "300 poleras. Una sola tanda. No se repite."; línea de acción "Pasa el sáb 19 dic, 12:00 · Barrio Franklin". Si la foto no muestra una polera, cámbiala por una donde se vea la prenda. En mobile, exporta el 1080×1350 escalado (390 px de ancho → ~488 px de alto) en vez de hacer reflow. Así no se corta nada ni se parte la fecha.

Si haces el 1, el 3 y el 5, la pieza debería subir a ~7. El 8 depende de que el wordmark y el lima aparezcan, para que tenga identidad Boykot y no sea un drop anónimo.
