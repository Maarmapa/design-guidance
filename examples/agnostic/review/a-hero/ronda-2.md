# Ronda 2 — crítica con modelo externo (Claude Opus vía CLI)

Prompt: idéntica estructura a ronda 1 + resumen de cambios aplicados tras r1. Archivos: sbs-a-hero-r2.jpg + mob-a-hero-r2.jpg (~/dg-v2/work, no versionados).

# Crítica de "Bordes 02", ronda 2 (Calle Norte, lenguaje A)

**Aclaración:** el referente sí cargó a medias: se ven el wordmark, el botón STORE en lima y las formas WebGL, pero no se ve un h1 legible. Por eso lo comparo con las medidas que me diste (h1 de 38px, 2,71× el cuerpo). Medí tu pieza a ojo sobre la captura, escalando el panel izquierdo (~683px en la imagen ≈ 1440 CSS, factor ~2,1). Lo que diga en px es una estimación y no viene del CSS.

## Notas por eje

| Eje | Nota | Justificación |
|---|---|---|
| Jerarquía | **6** | El hero se ordena bien con el h1 en 72px. Pero el dato que más vende, "Quedan 47 de 300", es el texto más chico de la fila de producto, y esa fila no tiene botón de compra. El orden visual está al revés de la decisión que tiene que tomar el cliente. |
| Tipografía | **7** | Archivo expandida en 900 tiene carácter y la mezcla con Schibsted y Plex Mono está bien pensada. Hay dos fallas: el precio en mono tabular se lee "$29. 990" (el punto ocupa un ancho completo) y las etiquetas mono de ~11px con mucho tracking parecen ruido. |
| Espacio y ritmo | **5** | La zona del hero y la fila de producto está bien. El problema es el bloque de la tela: la foto de 5 columnas con LA COSTURA anclado abajo deja un vacío oscuro de ~7 columnas × ~1000px CSS. El `align-self:end` hizo más grande el hueco, no lo arregló. |
| Color | **8** | Son 4 grupos, la lima aparece una sola vez y la bici lima de la foto la repite sin gastar otro acento. Esto se siente decidido por una persona. Le resto porque la foto de tela es negro sobre noche y no separa nada. |
| Copy / contenido | **7** | "Bordes pesados, sin logo", "Cuando se acaba, no vuelve esta tela" y "la tanda 01… se torcía al segundo lavado" suenan a persona real. Pero "Cierre de tanda: **dom** 21 dic" está mal: revisé el calendario y el 21-dic-2026 cae **lunes**. Además el precio aparece dos veces ($29.990 en el CTA y en la fila de producto) sin que la segunda sume nada. |
| Accesibilidad / usabilidad | **5** | Los chips de 48px con radio nativo están bien. El problema es el flujo: eliges talla en la fila de producto y no hay botón para comprar ahí. El único CTA está ~300px más arriba y se lanza antes de elegir talla. Tampoco puedo verificar el contraste AA de las etiquetas mono gris sobre noche a ~11px: mídelo, porque a ojo está al límite. |

**Se siente de diseñador humano: 6,5/10.** Mejoró respecto de r1 (escala del h1, asimetría, paleta). Ahora lo que le falta es composición y flujo, no los tokens.

## Choques con las reglas v2 (para que lo decidas tú)

- **h1 72px sobre cuerpo 16–20px da entre 3,6× y 4,5×.** Si la página cuenta como "producto denso", rompe la regla de ≤3×. Si cuenta como landing editorial, queda en el rango de Locomotive (4,67×) y es defendible. La regla no deja claro cuál aplica, así que decláralo explícitamente.
- **¿El 34px de las cifras está en la escala cerrada?** No puedo verificarlo desde la imagen. Si la escala es 32/40/48/56, entonces 34 es un token suelto.

## Las 5 correcciones más rentables

1. **Agrega un segundo CTA en la fila de producto.** En la columna 4, arriba del stock, pon un botón "Agregar talla M — $29.990" de 48px de alto que tome la talla elegida. La regla de "lima una vez" se cumple igual: deja ese botón en blanco/noche (borde de 2px blanco) o pasa el lima del hero a este botón y deja el del hero como outline. La idea es que cada gesto de acento quede en su bloque.
2. **Sube el stock a la jerarquía que le corresponde.** "Quedan 47 de 300" a 20px/600, con una barra de 2px que llene el 15,7% (47/300), y el cierre en mono 13px. Corrige el día: "lun 21 dic", o mejor cámbialo a "cierra en 6 días" calculado.
3. **Mata el vacío del bloque de la tela.** Opción A: la foto pasa a 7 columnas y el texto a 5, centrado verticalmente (`align-self:center`), y la altura de la foto baja a una proporción 4:5. Opción B: pon una cita grande de la costura (Archivo 40px, ≤20ch) arriba a la derecha y el texto abajo. La meta es que el área vacía contigua no supere ~25% del bloque.
4. **Precio sin mono.** Usa Schibsted con `font-variant-numeric: tabular-nums` a 32px, para tener cifras tabulares sin que el punto quede separado como en "29. 990". Quita el precio del texto del CTA del hero ("Comprar la tanda") o quítalo de la fila; deja uno solo.
5. **Etiquetas mono: mínimo 12px, tracking 0,08em (no ~0,2em) y contraste ≥4,5:1** con el mute sobre noche, medido. Deja como máximo 3 etiquetas mono por pantalla. Hoy hay unas 7 (eyebrow, meta, caption, 001/POLERA, TALLA, QUÉ CAMBIA, LA COSTURA).

## Qué delata "plantilla de IA"

Lo que más la delata es **la pila del hero**: eyebrow mono con viñeta ("• DROP 02 · ROPA PESADA DE CALLE"), h1, bajada con una frase en negrita, CTA, y una línea mono de specs con separadores "·". Es exactamente el esqueleto que genera cualquier modelo. Le sigue **el trío de cifras con filete arriba (320g / 100% / 2cm)**: la asimetría 5/4/3 lo disimula, pero sigue siendo "tres stats en fila".

Para romperlo, elimina el eyebrow (el h1 ya dice qué es) y convierte la línea de specs en algo que solo existe en esta marca: un sello de la etiqueta interior fotografiado, o el número de pieza "047/300" impreso como en la ropa.

En mobile hay dos cosas más:
- La foto de la tela ocupa ~1,3 pantallas de textura oscura. Bájala a una proporción 1:1.
- El nav queda reducido a solo "Stock". Si es intencional, dale un estado que diga "47".
