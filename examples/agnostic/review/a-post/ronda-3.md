# Ronda 3 — crítica con modelo externo (Claude Opus vía CLI) — última ronda

Prompt: misma estructura + resumen de cambios tras r2. Archivos: sbs-a-post-r3.jpg + mob-a-post-r3.jpg (~/dg-v2/work, no versionados). Tras esta ronda no se itera más: lo débil restante queda declarado en REVIEW.md.

Lo juzgué solo a partir de las dos capturas, porque en `work/` no está el HTML ni el CSS. Las medidas salen de la captura: el panel izquierdo está a ~0,79× del lienzo de 1080.

## Hallazgo principal: el cambio central de la ronda 3 no se ve en el render

**"Sáb 19 dic · 12:00" no sale a 44px en Syne 700.** En la captura mide unos 11px, lo que da unos **14px en el lienzo**, y se ve como una sans genérica en negrita, no como Syne. En móvil pasa lo mismo. La fecha sigue siendo el texto más chico del bloque de datos, más chica que el lugar y el folio, así que el escalonado sigue invertido, igual que en la ronda 2. Antes de iterar más, revisa el estilo calculado de ese nodo. Puede ser una clase que no se aplica, un `clamp()` con el mínimo pisando el valor, o Syne 700 sin cargar y cayendo a la fuente de respaldo.

## Notas por eje

| Eje | Nota | Justificación |
|---|---|---|
| Jerarquía | **5** | Foto → BORDES funciona. Pero en el bloque de datos el folio (24px) se lee antes que la fecha (~14px), y la fecha es el dato clave del cartel. |
| Tipografía | **6** | Syne 800 ancha a 116px tiene carácter y "02" en segunda línea es buena decisión. Pero son 3 familias (Syne, Schibsted, mono) más una cuarta voz aparente en la fecha. El referente usa 1. |
| Espacio y ritmo | **6** | Márgenes laterales de 56px y foto de 756px están bien. Los espacios del bloque de datos van 54 → 38 → 60px aprox. (no calzan con la grilla de 56). El bloque inferior se siente cargado arriba y con aire muerto abajo a la izquierda. |
| Color | **8** | Noche, papel y mute están bien resueltos. El tick lima es el único acento y la foto aporta los cálidos. La disciplina de color se nota. |
| Copy/contenido | **5** | La bajada repite "sin logo" y "300 unidades", que aparecen de nuevo en el folio ("300 un.", "Sin logo"). Arreglaste una redundancia y creaste otra. |
| Accesibilidad/usabilidad | **4** | La fecha a ~14px en un póster de 1080 queda ilegible en el feed. En móvil (390) la pieza ocupa solo ~55% del alto y el resto es noche vacía. La bajada tiene ~15 caracteres por línea, bajo el mínimo de 20 de la regla v2: **choca con una regla dura**. |

**Se siente de diseñador humano: 6/10.** La foto con los bordes deshilachados es una idea que conecta con el nombre "BORDES", y eso es humano. Lo que lo frena es la ejecución del bloque inferior.

## 5 correcciones más rentables

1. **Arreglar el render de la fecha.** Debe medir 44px en el estilo calculado, en Syne 700 de verdad, y con números tabulares (`font-variant-numeric: tabular-nums`). Cómo se mide: su altura de mayúscula debe quedar en ≥1,8× la del folio.
2. **Ensanchar la bajada a 24–30 caracteres por línea.** Hoy mide ~190px. Súbela a ~300px de ancho (columna desde x≈760 hasta el margen de 1024) o baja el titular a ~104px para hacer espacio. Meta: 3 líneas como máximo y ≥20 caracteres por línea.
3. **Sacar la redundancia del copy.** Si el folio dice "Tanda única · 300 un. / 320 gsm · Sin logo", la bajada tiene que decir otra cosa: el porqué o la textura, por ejemplo "Algodón pesado, cantos crudos. Se cosen y se acaban." Nada de cifras. Cada dato debe aparecer una sola vez en la pieza.
4. **Pasar el bloque de datos a la grilla de 56.** Hairline → fecha: 56px. Fecha → lugar: 28px (media unidad). Lugar → folio: 56px. Margen inferior: 56px, igual que los laterales (hoy son ~88px). Lo que sobre va encima de la hairline, separando titular y datos.
5. **Que el móvil se vea como póster.** Si es un póster de 1080×1350, en 390 tiene que escalar con `aspect-ratio: 4/5` y quedar en 390×488 sin vacío debajo, o la foto tiene que estirarse hasta llenar. Lo que no puede pasar es que ~45% de la pantalla quede vacía.

Extra: unificar la bajada en mono o en Syne y sacar Schibsted. Así la pieza baja a 2 familias y se acerca a la disciplina del referente.

## Qué delata "plantilla de IA"

- **El tick lima de 24×6px pegado a la hairline.** Parece una barra de progreso o la marca de un sistema de UI, no un gesto de cartel. Es el acento lima tímido de siempre. En un póster, el acento tiene que significar algo: subrayar la fecha, marcar el "02", o tener tamaño suficiente para verse a 2 metros (≥48×8px). Si no, mejor no ponerlo.
- **El bloque de tres tamaños, cada uno en una fuente distinta** (fecha sans chica, lugar mono, folio mono alineado a la derecha). Es la típica receta de "metadatos" generada por plantilla: muchas fuentes y ninguna jerarquía.
- **La mitad inferior es un panel plano de un solo color con texto encima.** Ningún elemento cruza el corte entre foto y panel (ni el titular, ni la foto, ni el tick), y eso deja la composición como dos bloques apilados, no como un cartel. Un diseñador probablemente subiría BORDES unos 30–40px sobre la foto o rompería el borde de alguna forma.
