# Crítica a-post (1080×1350), ronda 2

**Sobre las medidas:** no se aprobó el script para medir píxeles, así que las cifras salen de leer las capturas a ojo (±10 px). Además, la captura de Balenciaga está tapada por los modales de ubicación y cookies. De ella solo sirve el header (~44 px) y el wordmark, no el hero.

## Qué se cumplió de la ronda 2
- La foto ocupa el 50 %: corta en y≈675. ✔
- No hay sello sobre la foto. ✔
- Hay un solo tick lima (~56×6 px). ✔
- La fecha está en sans. ✔
- Márgenes laterales de 72 px. ✔ (abajo quedan ~80 px)

## Notas

| Criterio | Nota | Por qué |
|---|---|---|
| Jerarquía | **6** | "CALLE NORTE" manda sin discusión: altura de mayúscula ~150 px, 75 % del ancho. Debajo hay 4 niveles más (bajada, specs, fecha, lugar), y la fecha en bold con tracking le compite a la bajada. **No aparece el wordmark BOYKOT por ningún lado**, y eso choca de frente con "identidad guiada por el wordmark". |
| Tipografía | **5** | La palo seco ultracondensada pesada se lee como afiche urbano genérico, no como lujo austero. No parece Agrandir. Hay errores de oficio visibles: "12 **:** 00" con espacios y "Franklin **,** Santiago" con espacio antes de la coma. Son 4 tamaños, 2 pesos y versalitas con tracking, demasiadas voces para tan poco texto. |
| Espacio y ritmo | **5,5** | Los saltos son irregulares: título→bajada ~75 px, bajada→tick ~45, tick→specs ~35, specs→fecha ~130, fecha→lugar ~30. El aire está repartido en huecos en vez de juntarse en un solo vacío intencional. Además, el borde inferior del paño negro casi toca el corte de la foto (tangencia en y≈675). |
| Color | **7** | Es lo mejor de la pieza: la foto es el único color y está bien elegida (crudo, beige, negro y hormigón). El fondo es blanco, el texto #101820 y hay un solo lima. Pero el tick no marca ninguna acción, así que es decoración. En Affinity el lima vive solo en el CTA. |
| Copy | **6** | "una sola tanda, sin logo." es bueno: seco y chileno. Pero **no le habla a nadie en tú** y no tiene llamado. "CALLE NORTE" sin contexto no dice si es un drop, un evento o una colección. |
| Accesibilidad | **4** | Escalado a 390 px de ancho (×0,36), la bajada de ~28 px queda en ~10 px y las specs y el lugar, de ~22 px, en **~8 px**: ilegibles en un teléfono. En la captura móvil, además, el post termina en y≈487 y siguen 357 px de blanco sin borde, así que no se ve dónde termina la pieza. |
| **Global: diseñador humano / marca de lujo** | **5,5** | **No llega a 7.** Hay disciplina (foto 50/50, sin tarjetas, poco adorno), pero se lee como plantilla de streetwear ordenada y no como una marca con autoridad. Falta el wordmark, la tipografía es genérica, los espaciados son irregulares y hay errores de puntuación. |

## 5 correcciones medibles

1. **Poner el wordmark BOYKOT como firma.** Que vaya en #101820, de ~200 px de ancho (≈18 % del lienzo), con la línea base alineada al margen inferior de 72 px (y=1278) y pegado al margen izquierdo o derecho de 72 px. Nunca sobre la foto. Es la única "marca" de la pieza, así que el tick no puede pesar más que él.

2. **Bajar de 5 a 3 niveles y subir el mínimo a 36 px.** Que queden el título (~150 px de altura de mayúscula), una línea de cuerpo a 36 px (que en móvil queda en ~13 px) y la fecha con el lugar a 36/30 px en peso regular o medium, sin bold con tracking. **Eliminar la línea "320 g/m² · 100 % algodón"** o meterla en la bajada. Nada bajo 30 px en el lienzo de 1080.

3. **Un solo vacío en vez de cinco huecos.** Título a 72 px bajo la foto (y≈747), bajada a +48 px del título, y el bloque fecha/lugar + wordmark anclado abajo a y=1278. Todo el blanco sobrante se junta en un solo vacío entre la bajada y la fecha (~200 px). Los gaps internos deben salir de una grilla de 8 px (48 / 24 / 16), no de valores sueltos de 30 a 130.

4. **Darle función al lima o quitarlo.** Mover el tick para que subraye la fecha y la hora, que son la "acción": 6 px de alto, el ancho exacto del texto "SÁB 19 DIC · 12:00", a 12 px bajo la línea base. Así hace el papel del CTA, como en Affinity. Si no se va a usar así, mejor eliminarlo.

5. **Corregir el oficio tipográfico y meter el tú.** Escribir "12:00" y "Barrio Franklin, Santiago" sin los espacios intrusos (revisar si vienen de `font-feature-settings` o de espacios en el HTML). Cambiar el titular a Agrandir, o justificar la condensada contra la marca. Agregar una línea en tú, por ejemplo "Ven el sábado: no hay segunda tanda." Para la foto: subir el recorte ~40 px para que el paño negro no toque el corte, o dejar que se corte claramente.

Si se aplican las correcciones 1, 2 y 5, la pieza debería quedar en torno a 7. Sin el wordmark y con texto de 8 px en móvil no pasa de 5,5.
