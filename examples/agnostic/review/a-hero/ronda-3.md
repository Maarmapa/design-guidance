# Ronda 3 — crítica con modelo externo (Claude Opus vía CLI) — última ronda

Prompt: misma estructura + resumen de cambios tras r2. Archivos: sbs-a-hero-r3.jpg + mob-a-hero-r3.jpg (~/dg-v2/work, no versionados). Tras esta ronda no se itera más: lo débil restante queda declarado en REVIEW.md.

# Crítica r3: Calle Norte, «Bordes 02»

**Antes de las notas:** el referente no cargó (WebGL), así que lo comparo contra tus medidas declaradas. Los px que doy salen de la captura reescalada. Tu pieza ocupa unos 731 px de los 2744 de la imagen; si el viewport era de 1440, la escala es ≈0,5. Son estimaciones, no medidas del DOM.

## Notas por eje

| Eje | Nota | Justificación |
|---|---|---|
| Jerarquía | **6,5** | El hero se lee claro: h1 → bajada → CTA. Pero la imagen más grande de la página es la textura de LA COSTURA, no la prenda. Esa foto mide ≈950 px de alto real contra ≈600 px de la foto del hero. Además, el botón que de verdad compra ("Agregar") es outline y pesa menos que el que solo baja por la página. |
| Tipografía | **7** | La Archivo expandida a 72 px tiene carácter y la mono a 12 px está bien. El precio se ve **"$29 . 990"**, con aire alrededor del punto, tanto en desktop como en móvil. Dentro del botón sale "$29.990". Es un bug de tabulares: el punto toma ancho de cifra. |
| Espacio y ritmo | **6** | Entre la columna de texto del hero y la foto queda un hueco de ≈300 px reales que no aporta nada. En la fila de compra los 4 bloques arrancan a alturas distintas (nombre, precio, "TALLA", botón): hay ≈20 px de diferencia. En móvil hay un **vacío de unos 1000 px** entre "2 cm" y LA COSTURA (ver punto 2). |
| Color | **8** | Disciplinado: 4 grupos y la lima una sola vez. El contraste lima/noche en el CTA es correcto. Es lo más "de diseñador" de la pieza. |
| Copy/contenido | **7,5** | Concreto y local: Barrio Franklin, "240 g y se torcía al segundo lavado", "no vuelve esta tela". Pero tiene una incoherencia técnica: el hero dice "Polera **de 320 gramos**", y la ficha dice "320 GSM" y "gramaje por metro cuadrado". Gramos por prenda y g/m² no son lo mismo, y un comprador de ropa pesada lo nota. El precio además sale dos veces en la misma fila. |
| Accesibilidad/usabilidad | **6** | Las tallas de 48 px y el radio nativo están bien. No puedo verificar el foco ni el contraste del mute de 12 px desde un JPG. El hueco de móvil, si es real, rompe la lectura. Los links del nav en desktop se ven chicos (≈12 px de texto) y no sé su área clickeable. |

**Se siente de diseñador humano: 7/10.** Mejoró respecto de r2 en escala, color y fecha (lun 21 dic 2026 es correcto). Lo que la frena son errores de oficio que un diseñador senior no deja pasar, más un tic estructural.

## Las 5 correcciones más rentables

1. **Arreglar el precio.** Pon `font-variant-numeric: proportional-nums` en el precio suelto y deja los tabulares solo para cifras que se alinean en columna (stock, trío). Si quieres tabular igual, envuelve el separador en `<span style="letter-spacing:-0.25em">` o algo equivalente. El objetivo: "$29.990" idéntico en el bloque y en el botón.
2. **Revisar el hueco de móvil.** Lo más probable es una foto lazy que no se disparó en la captura, o una oculta que dejó su alto. Ponle `aspect-ratio` y `width`/`height` a la imagen, más un `background` de placeholder del mismo noche +4 % de luz. Vuelve a capturar con `loading="eager"` para confirmar. Si en móvil no va la foto, quita también su alto.
3. **Aplicar el 7:4 que declaraste.** En la captura, la foto de detalle está a **≈3:4 vertical** (≈366×486 px), no 7:4. A 7 columnas y 7:4 baja de ≈950 a ≈400 px de alto real. Así devuelves la jerarquía a la prenda y el texto de LA COSTURA deja de flotar en un bloque vacío.
4. **Que la acción real sea la fuerte.** Hoy la lima está en "Comprar la tanda", que solo hace scroll, mientras "Agregar — talla M" va en outline. Tienes dos caminos:
   - El CTA del hero agrega directo la talla M.
   - La lima pasa a "Agregar" (48 px, relleno) y el hero queda con un link de texto "Ver tallas ↓".

   En ambos casos sigue habiendo un solo acento, pero puesto en la conversión.
5. **Alinear la fila de compra a una sola línea superior.** Los 4 bloques deben arrancar en el mismo `top`, con la etiqueta mono de 12 px como primera línea en cada columna (agrega "PRECIO"). Quita el precio del botón ("Agregar — talla M"). Y unifica el dato a "tela de 320 g/m²" en el hero y la ficha.

## Lo que delata "plantilla de IA"

**Cada bloque arranca con el mismo patrón: etiqueta mono en mayúsculas → título → párrafo gris chico.** Conté unas 7 etiquetas y captions mono: "• DROP 02 · …", "001 / POLERA", "TALLA", "QUÉ CAMBIA EN ESTA TANDA", "LA COSTURA", más dos captions. El falso número de catálogo "001 /" es el tic más típico. Un diseñador usa la mono como herramienta (talla, stock, caption de foto) y no como un eyebrow obligatorio. Déjala en máximo 3 lugares y el resto se va a leer como decisión, no como plantilla.

El "$29 . 990" es el segundo delator: es justo el tipo de detalle que una persona ve al primer vistazo y un generador no.

Ninguno de estos cambios choca con las reglas duras v2. El punto 4 respeta "un acento por pieza", solo cambia dónde va.
