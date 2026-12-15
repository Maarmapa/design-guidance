# Ronda 1 — crítica con modelo externo (Claude Opus vía CLI, claude -p --model opus --allowedTools Read)

Prompt: ver prompt guardado en el resumen de trabajo; archivos leídos: sbs-b-slide-r1.jpg + mob-b-slide-r1.jpg (en ~/dg-v2/work, no versionados).

# Crítica: lámina B, slide r1

Medí sobre el screenshot. La lámina se ve a 0,70× en el lado a lado, así que los px que doy son estimados con ±5 px de error. Los colores los saco del ojo, no de los tokens; no vi el CSS.

## Notas por eje

| Eje | Nota | Justificación |
|---|---|---|
| Jerarquía | **7** | Se lee titular, después gráfico, después lede. El h1 de 84 px es 2,8× el cuerpo y cumple la regla de ≤3×. Pero el gráfico pesa casi lo mismo que la columna del lede, así que no termina de ser el único elemento dominante. |
| Tipografía | **6** | La grotesca está bien en el h1. Pero hay mono en mayúsculas con mucho tracking en cuatro sitios: eyebrow, folio, etiquetas y footer. Los valores dentro de las barras también van en mono espaciada ("26  h") y quedan con huecos. La nota cierra con una viuda, "de ejemplo.". |
| Espacio y ritmo | **6** | El margen superior y el izquierdo están en ~96 px. El inferior queda en ~67 px, bajo el token. El gráfico termina ~60 px antes del margen derecho y no se alinea con las reglas horizontales. |
| Color | **6** | Hay pocos grupos de color, pero el azul cumple dos funciones: dato ("después") y decoración (eyebrow). Eso diluye el acento. Además, naranja y azul saturados juntos es la combinación de plantilla por defecto. |
| Copy / contenido | **5** | El titular dice que se **duplicaron las altas**, pero el gráfico muestra **horas de ciclo** (26 → 16 h). El dato que prueba el titular, 190 → 380, está escondido en el footer. "Datos de ejemplo" aparece dos veces. |
| Accesibilidad / usabilidad | **3** | En móvil la lámina se achica entera en vez de reacomodarse. El cuerpo queda en ~6–7 px CSS y el footer en ~5 px, y ~75 % de la pantalla queda vacía. En desktop el contraste parece AA, pero no lo medí. |

**Se siente de diseñador humano: 6/10.** La intención editorial es buena: hay un titular-conclusión, las etiquetas van directo en las barras y no hay leyenda. Lo que la baja son errores que un director de arte no deja pasar: el gráfico no prueba el titular, el eje está mal y el móvil no funciona.

Un error de datos que encontré midiendo: la proporción entre las barras está bien (16/26 = 0,615; medí 386/629 px = 0,614). El problema es el eje. Su línea termina ~67 px (en pantalla) más allá del final de la barra de 26 h y lleva la etiqueta "26 h por pedido". Con esa escala, el extremo del eje vale ~28,8 h. Quien lo mire va a leer que la barra de antes no llega a 26.

## Las 5 correcciones más rentables

1. **Que el gráfico pruebe el titular.** Opción A: graficar las altas por mes, 190 contra 380. La relación 1:2 exacta se ve sola y no necesita explicación. Opción B: cambiar el titular a "Pasar de 9 a 3 pasos bajó el ciclo de 26 a 16 horas". En los dos casos, sacar 190 → 380 del footer.
2. **Arreglar el eje y la retícula.** El tick y la etiqueta del máximo tienen que caer justo donde termina la barra de 26 h, a 0 px de diferencia. La unidad va en las etiquetas ("ANTES · 9 PASOS · h por pedido"), no al final del eje. El borde derecho del gráfico va a x = 1824 (1920 − 96). Subir el margen inferior de ~67 a 96 px.
3. **Usar menos mono y dejar el azul solo para datos.** El eyebrow y las etiquetas pasan a sans de 24 px, peso 500–600, con tracking de 0 a +0,02em, en ink-2 y no en azul. El azul queda solo para la barra y la etiqueta de "después". Los valores de las barras pasan a sans de 36 px, peso 600, con `font-variant-numeric: tabular-nums` y espacio fino (U+2009) entre el número y la "h". La mono, si se queda, va solo en el folio "03 / 12".
4. **Hacer el móvil de verdad (≤600 px).** Apilar el titular, después el gráfico a ancho completo (358 px) y después el lede. Tokens móviles: h1 de 36–40 px, cuerpo de 17–18 px (≤3×) y mínimo de 14 px para meta y etiquetas. Barras de ≥32 px de alto. Si la lámina tiene que mantener 16:9 sí o sí, mostrarla con franjas arriba y abajo y ofrecer un "ver en horizontal". Lo que no puede pasar es dejar texto de 5 px.
5. **Dejar un solo cierre y una regla con identidad.** Borrar el "Datos de ejemplo" repetido de la nota y dejarlo solo en el footer. Darle a la nota `max-width: 34ch` y `text-wrap: pretty` para matar la viuda. A la regla naranja de 120×6 darle textura real de spray (`feTurbulence` + `feDisplacementMap`, o un borde escaneado). Si no, es un rectángulo plano, nada más.

## Qué delata la plantilla de IA

El kit "editorial técnico" completo:
- eyebrow en mono mayúscula con tracking y separador "·", en azul;
- folio "03 / 12" en mono arriba a la derecha;
- footer en mono con "·" en ambos extremos;
- **la barrita de color corta y lisa bajo el h1**.

Cada pieza sola pasa, pero las cuatro juntas son la firma de un generador. A eso se suma el eje que no calza con los datos: un humano que armó el gráfico a mano lo habría notado.

Sobre el referente: la página de iPhone de Apple no es una lámina, así que solo sirve como guía de jerarquía. Esa página usa una sola familia tipográfica, nada de mono, y marca la jerarquía solo con tamaño (h1 de 80 px, ~4,7×). Lo útil que se puede copiar de ahí es la contención: un solo registro tipográfico y nada decorativo que no cargue información.
