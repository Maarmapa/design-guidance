# Referente guardado por Map: «Frontends que no parecen hechos con IA» (@esnupy333)

- **Fuente:** https://x.com/esnupy333/status/2132627174934880567 (post de @esnupy333, publicado 2026-12-15 00:01 UTC-3 según la API de X; video de 35 s, 1920x1080; texto del post: «Frontends que no parecen hechos con IA. 2 lugares para finales de diciembre.»). Fecha de consulta: 2026-12-15.
- **Qué es:** un reel de portafolio de un diseñador de frontends. Es un referente cualitativo de gusto, no una medición.
- **Limitación honesta:** las 8 técnicas de abajo salen de mirar el video completo (una observación hecha el 2026-12-15 por el asistente de Map). **No se midió fotograma a fotograma** (no hay tamaños, ratios ni duraciones verificadas, a diferencia de `mediciones/`); donde la regla pide un número, es una propuesta de este repo, no un dato del video. El video no se guarda ni se redistribuye aquí.

## Las 8 técnicas transferibles

| # | Técnica observada | Regla propuesta (v2.1, pendiente de GO de Map) | Dónde se prueba en la galería |
|---|---|---|---|
| 1 | **Romper la grilla** con recortes de imagen en collage («mixed media») y **anotaciones de datos encima de la imagen** (líneas finas, cifras, etiquetas mono) | Una imagen por pieza puede salirse del contenedor o de la grilla de 12 en un solo borde, con 2–4 anotaciones en la fuente mono del lenguaje; las anotaciones apuntan a algo real de la imagen (gramaje, costura, talla), nunca decoran | A hero (foto de la polera con cotas de gramaje y costura) |
| 2 | **Transiciones espaciales de estado**: una barra de comandos que se transforma en la vista completa en vez de cortar a otra pantalla | Cambio de vista como transformación continua del mismo elemento, con duración de la tabla de motion v2 (rutina 100–250 ms; solo una excepción larga por pantalla) y `prefers-reduced-motion` que la reduce a corte | C dashboard (barra de comandos que abre el filtro/vista) |
| 3 | **Base monocroma** con **micro-acentos solo en el elemento focal** | Presupuesto de color de HALLAZGOS 5 (≤6 grupos) con una regla extra: el acento aparece solo en el foco de la pantalla (una señal, no cinco) | A hero, C landing y dashboard |
| 4 | **Contraste de arte inesperado**: grabados clásicos enmarcando un input de tecnología | Permitir una imagen de contraste de época/medio distinto al producto, solo si enmarca un elemento funcional (input, CTA) y con licencia libre acreditada; no aplicable aún (las imágenes de la galería son generadas) | Pendiente (sin pieza; requiere imagen de dominio público acreditada) |
| 5 | **Proporciones sobredimensionadas con confianza**: un KPI gigante | Un solo número dominante por pantalla, ≥ 8× el cuerpo, con etiqueta pequeña al lado (coherente con la regla v2 de decks: titular-conclusión + UN elemento dominante) | B slide (2,1×) y C dashboard (KPI principal) |
| 6 | **Jerarquía tipográfica en lugar de bordes y tarjetas** | Preferir filas separadas por espacio y tipografía; las tarjetas con borde se reservan para elementos accionables (coincide con la fila «filas sin tarjetas» pendiente de C) | B servicios (filas), C landing/dashboard |
| 7 | **Layout literal al tema** (para moda, una línea de percha) | El layout puede imitar el objeto del rubro con una sola decisión estructural (una línea horizontal con piezas colgadas), sin ilustración literal ni clip-art | A hero (línea de percha para la colección) |
| 8 | **Textura especular/3D contenida en UN solo elemento hero** | Solo texturas medidas del sistema (regla v2 de texturas); si hay brillo especular, en un único elemento y sin animación continua (si se anima, <900 ms y pausable) | A hero (un solo elemento, p. ej. la etiqueta/colgante), nunca en el fondo |

## Cómo se relaciona con el corpus medido
- 3, 5 y 6 **coinciden** con lo medido en los productos vara: Linear/Vercel usan 1–2 familias y pocos grupos de color (HALLAZGOS 2 y 5, `productos-vara.md`); no es coincidencia que un reel «que no parece IA» se apoye en jerarquía y restricción.
- 1, 4, 7 y 8 son gestos de **portafolio/editorial**: caben en el lenguaje A y, con más contención, en B; en C (producto denso) solo 2, 3, 5 y 6.
- Riesgo declarado: copiar el estilo literal del reel sería lo contrario del objetivo. Se transfieren **principios** (un foco, anotación con sentido, restricción), no composiciones.

