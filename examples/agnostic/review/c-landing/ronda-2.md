# Ronda 2 — crítica con modelo externo (Claude Opus vía CLI)

Prompt: idéntica estructura a ronda 1 + resumen de cambios aplicados tras r1. Archivos: sbs-c-landing-r2.jpg + mob-c-landing-r2.jpg (~/dg-v2/work, no versionados).

Ojo con una limitación antes de empezar: la captura móvil viene muy reducida y no pude recortarla para hacer zoom (el comando quedó esperando aprobación). Por eso lo que digo del móvil es en trazo grueso. Tampoco puedo verificar tokens exactos, contraste ni tiempos de motion desde un JPG. Lo que digo sale de lo que se ve, no de medir el CSS.

## Notas por eje

| Eje | Nota | Justificación |
|---|---|---|
| Jerarquía | **6** | El h1 y la tabla mandan bien, pero los stats se leen como letra chica. Además, los h2 ("Lo que Northwind hace todos los días") casi no se separan de los títulos de función, y bajo la tabla queda un hueco que deja la columna izquierda cargada. |
| Tipografía | **7** | Las dos familias tienen buena disciplina y el mono está bien usado en los datos. Pero el h1 corta en "de bodega **en** /", que deja una preposición colgando, y las listas de precios y la FAQ se ven bajo 14px. |
| Espacio y ritmo | **6** | El intervalo entre secciones es parejo y el divisor está bien puesto. El hero sale desbalanceado: la tabla termina más o menos 110px (en la captura) antes que la columna izquierda. El cierre queda como franja delgada, sin aire propio. |
| Color | **8** | Es lo mejor de la pieza: la arcilla aparece solo en los CTA y Retrasado va en negro, no en el acento. Lo que resta: en precios, el fondo teñido de Equipo más el CTA relleno son dos gestos de acento en un mismo bloque, y eso choca con la regla v2. |
| Copy/contenido | **7** | Hay detalle real y humano ("picking termina a las 14:00 y hay una salida a las 13:30", "120 pedidos de ejemplo", fuente de los stats). Le resta "Northwind **ordena órdenes**" (cacofonía en la primera frase) y el eyebrow genérico. |
| Accesibilidad/usabilidad | **6** | En móvil 390, la tabla parece cortarse por la derecha: asoma un pill negro en el borde, así que ocultar el conductor no bastó. Los chips mono en la prosa se parten entre líneas ("OC-4819 · / Maipú…"). Los grises de captions sobre papel cálido parecen al límite de AA, pero no lo pude medir. |

**Se siente de diseñador humano: 6,5/10.** Es claramente mejor que una plantilla: el producto hecho en HTML, la lista editorial 01–03 en vez de tarjetas con ícono y el copy con datos concretos suman mucho. Lo que lo frena son tres patrones de kit SaaS que siguen intactos en el hero y en precios.

## 5 correcciones más rentables

1. **Arreglar la tabla en 390.** Medida de éxito: `scrollWidth === clientWidth` en el contenedor. Deja 3 columnas (orden · ventana · estado) y mueve la comuna a una segunda línea mute de 13px dentro de la celda de orden. Si no, usa scroll horizontal con máscara de fade de 24px y la primera columna sticky. Hoy parece haber contenido pasado del ancho útil de 350px (390 − 2×20).
2. **Rebalancear el hero.** Usa `text-wrap: balance` en el h1 y apunta a 2 líneas de máximo 22ch ("Planifica el día de bodega / en una sola vista"). Saca los stats de la columna 5 y ponlos en una fila de 12 columnas bajo el hero, alineada al borde inferior de la tabla. Meta: diferencia de altura entre columnas ≤ 24px.
3. **Stats como evidencia o fuera.** Las cifras a 32px (2× el cuerpo), `tabular-nums`, peso 500, y las captions a 14px con `max-width: 18ch`. Si no merecen ese tamaño, quítalos: tres métricas tímidas valen menos que ninguna.
4. **Precios con un solo gesto de acento.** Quita el fondo teñido de Equipo y deja solo el CTA relleno, más una línea de texto ("Lo eligen bodegas de 5 a 15 personas"). Las filas de features a 14px con altura de línea de 40px. Las dos columnas laterales quedan con el mismo peso visual.
5. **Escala de h2 y chips.** El h2 de desktop a 32px (ratio 2:1 contra el título de función de 16/600) y 24px en móvil, como ya lo tienes. Los chips mono en la prosa llevan `white-space: nowrap` y se acortan a un solo token (`Retrasado 18 min`). De paso, reescribe la bajada del hero sin "ordena órdenes", por ejemplo: "Northwind arma las rutas del día por ventana horaria y conductor…".

## Lo que delata "plantilla de IA"

El paquete del hero: el eyebrow en mono mayúscula con puntos medios (**"DESPACHOS · TURNOS · BODEGA"**), que son tres sustantivos sin información, más la **tira de tres métricas** (−21 min / 94 % / 3 min) a tamaño de nota al pie. Es la fórmula de landing SaaS generada. En segundo lugar está el **plan del medio resaltado con fondo teñido**.

Sobre las reglas v2: ningún cambio de la ronda 2 choca con una regla dura que yo pueda ver. Las medidas (42ch y 60ch) y el h1 de 48px a 3× están dentro de los límites. El único roce es el doble acento en precios (punto 4).
