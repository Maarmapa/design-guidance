# Ronda 1 — crítica con modelo externo (Claude Opus vía CLI, claude -p --model opus --allowedTools Read)

Prompt: ver prompt guardado en el resumen de trabajo; archivos leídos: sbs-b-servicios-r1.jpg + mob-b-servicios-r1.jpg (en ~/dg-v2/work, no versionados).

Antes de puntuar, un aviso importante: **el referente no sirve para comparar**. La mitad derecha no muestra Immersive Garden. Es la página de "Domain for sale" de Spaceship: el dominio está en venta o parqueado. Por eso contrasté tu pieza con las cifras que diste (IG con h1 de 72px, 4,5× el cuerpo y 3 grupos de color; Locomotive con 70px) y con las reglas del sistema, no con esa captura. Repite la captura con un referente que cargue de verdad.

También aviso de un límite: la captura móvil es de muy baja resolución. Los tamaños son estimaciones por proporción y no medí nada en píxeles.

## Puntuación

| Eje | Nota | Justificación |
|---|---|---|
| Jerarquía | **6** | El h1 y el "−38 %" mandan bien. Pero "Servicios" y "Proceso" (unos 20px) apenas superan a los títulos de fila (unos 16px), así que el centro de la página queda plano. |
| Tipografía | **6** | El trío está bien elegido y Fraunces se queda en una sola frase. Fallan las etiquetas mono en mayúsculas, a unos 10px con mucho tracking, que no se pueden leer. Las viñetas de servicio, a unos 13px, también se quedan cortas. |
| Espacio y ritmo | **5** | A 1440 el hero ocupa el ~45% izquierdo y deja muerto el cuadrante superior derecho. La foto mide unos 720px de alto y pesa más que el titular. En el caso oscuro queda un hueco entre texto y foto. En móvil, la etiqueta mono choca con el H2 en 3 líneas, en "Servicios" y en "Proceso". |
| Color | **6** | Es sobrio, con unos 4 grupos de color. Pero el cobalto se reparte entre logo, eyebrows, numeración y "tiempo de ciclo", y **no está en los CTA, que son negros**. El acento contradice su rol declarado de "acción". |
| Copy/contenido | **8** | Es el eje más fuerte. Usa datos concretos ("de 26 a 16 h", "412 pedidos"), tiene voz local ("se está atorando", "sin reuniones eternas") y una microcopia útil ("Respuesta en un día hábil"). Ningún "Potencia tu…". |
| Accesibilidad/usabilidad | **4** | El cobalto #2347D9 sobre negro da unos **2,7:1** y suspende AA. Los captions mono grises de unos 10px probablemente bajan de 4,5:1. En móvil, la nav se aprieta: "Acme / Studio" parte en 2 líneas y los links están por debajo de 44px. El foco no se puede verificar en una imagen estática. |

**Se siente de diseñador humano: 6/10.** El sistema tiene criterio: filas con hairlines, un único momento serif y un caso con dato dominante. Pero la ejecución de detalle (escala intermedia, contraste y móvil) todavía deja ver el andamiaje.

## 5 correcciones más rentables

1. **Un token de acento para fondo oscuro.** Usa `--accent-on-dark: #7C9BFF` (unos 7:1 sobre #111) para "tiempo de ciclo" y la numeración del bloque oscuro, con un mínimo de 14px. Deja #2347D9 solo sobre fondo claro, donde da unos 6,4:1.
2. **Dar al acento un solo gesto por bloque.** El CTA primario debe ser cobalto (#2347D9 con texto blanco da unos 7:1). Quita el cobalto del logo y de los eyebrows, que pasan a tinta gris. Así cada bloque tiene un solo elemento cobalto: el CTA o el número, nunca los dos.
3. **Subir un escalón a los H2 de sección.** "Servicios" y "Proceso" a 40px frente a títulos de fila de 20px, una ratio 2:1. Por debajo de 600px, la etiqueta mono va **debajo** del H2 en una sola línea, no al lado.
4. **Un suelo para las etiquetas mono.** Mínimo 12px, tracking de 0.06em como máximo y color de al menos 4,5:1 (por ejemplo, #5E5A53 sobre el crema). Los pies de foto también a 12px.
5. **Recomponer el hero a 1440.** El h1 a 72px sobre cuerpo de 16px (4,5×, el ratio de tu referente; aquí no aplica el tope de 3× porque no es producto denso) y con un ancho de 8 de 12 columnas. Recorta la foto a 3:2 con un máximo de 560px de alto o súbela al lado del texto. En móvil, el logo va en una línea y los links de la nav pasan a un menú con target de 44px.

Hay algo más que revisar en la captura móvil: después del CTA del caso queda una franja negra con el pie "LA LÍNEA DE TIEMPO…" pero **sin foto visible**. Puede ser un lazy-load que no llegó a disparar o un problema de recorte. Compruébalo.

## Qué delata "plantilla de IA"

**La foto del hero**: planos de flujo en papel, taza de café, laptop y lápiz sobre madera clara. Es la imagen genérica de "consultoría" por excelencia y además es la pieza más grande de la página. A eso se suma la cadena de **micro-etiquetas mono en mayúsculas separadas por "·"** en cada bloque ("03 · PRECIOS DESDE, CLP", "4 PASOS · SIN REUNIONES ETERNAS"), con la numeración 01/02/03 en color acento. Es el tic "editorial" típico de las plantillas generadas. Si cambias esa foto por un artefacto real del cliente (un mapa de flujo propio, fotografiado de cerca) y dejas las etiquetas mono en dos sitios como mucho, la pieza sube al menos un punto.
