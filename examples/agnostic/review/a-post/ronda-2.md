# Ronda 2 — crítica con modelo externo (Claude Opus vía CLI)

Prompt: idéntica estructura a ronda 1 + resumen de cambios aplicados tras r1. Archivos: sbs-a-post-r2.jpg + mob-a-post-r2.jpg (~/dg-v2/work, no versionados).

# Crítica de A-post r2: póster 1080×1350, "Calle Norte / BORDES 02"

**Ojo antes de empezar:** los px los medí en dos JPG reescalados, así que son aproximados. Algunos cambios que declaras para la ronda 2 no se ven en el render, y lo indico donde corresponde.

## Notas por eje

| Eje | Nota | Justificación |
|---|---|---|
| Jerarquía | **5** | La foto y el titular funcionan, pero la fecha, que es el dato que hace actuar a la gente, se ve como **el texto más chico del bloque**. En pantalla la fecha mide ~11 px de alto y el lugar ~13 px, o sea, el escalonado quedó al revés. Revisa si los 27 px realmente se están aplicando a ese elemento. |
| Tipografía | **6** | Syne 800 extendida tiene fuerza, pero el cartel mezcla tres voces: display, mono en mayúsculas y una sans chica en la fecha. La bajada en mono mayúscula queda en ~13 caracteres por línea, por debajo del mínimo de 20 que fija la regla v2. |
| Espacio y ritmo | **5** | La bajada **no está a la derecha del "02"**: está al lado de "BORDES" y queda a ~40 px de la S, casi tocándola. Bajo el "02" sigue un vacío de ~110 px hasta la hairline. No puedo confirmar la grilla de 56 px a simple vista. |
| Color | **8** | Lo más sólido de la pieza: tres grupos de color, un solo acento lima y nada de magenta. La hairline, eso sí, casi desaparece sobre el fondo noche. |
| Copy/contenido | **5** | "02" se repite tres veces (DROP 02, BORDES 02, Folio 02/300), "Barrio Franklin" dos y "sin logo" dos. "Folio N.° 02 / 300" se lee como "esta es la unidad 2", cuando lo que quieres decir es "drop 2, tanda de 300". |
| Accesibilidad/usabilidad | **4** | En el feed, a ~0,36× de escala, un texto de 19 px queda en ~7 px y uno de 27 px en ~10 px: los datos no se pueden leer. La captura móvil además trae ~45 % del alto vacío en azul noche, porque no muestra el lienzo 1080×1350. |

**Se siente de diseñador humano: 6/10.** La foto es una decisión de diseñador: los bordes deshilachados ilustran literalmente "BORDES". El sistema tipográfico y los metadatos, en cambio, todavía se sienten de kit.

## Las 5 correcciones más rentables

1. **Rehacer el escalonado de datos en el lienzo:** fecha a 44 px en Syne 700 con números tabulares, lugar a 28 px y folio a 24 px, con una relación fecha:lugar de al menos 1,5. Así la fecha queda en ~16 px en el feed. El mínimo absoluto para cualquier dato debería ser 24 px en el lienzo.
2. **Poner la bajada de verdad junto al "02":** que parta en x ≈ ancho del "02" + 56 px (unos 370 px), alineada con la altura de mayúscula del "02", con un ancho de 30 a 40 caracteres y en caja normal a 24–26 px. Debe quedar al menos a 56 px de "BORDES". Esto llena el vacío y cumple la regla de 20–45 caracteres.
3. **Subir la hairline** a una unidad de grilla (56 px) bajo la línea base del "02", en vez de los ~110 px actuales, y dejar un margen inferior fijo de 112 px (dos unidades).
4. **Limpiar el copy:** quitar "DROP 02" de arriba a la derecha o el "02" del folio, y dejar solo uno. Cambiar el folio por algo como "Tanda única · 300 un. · 320 gsm". Sacar "Barrio Franklin" de la bajada, porque ya aparece en los datos.
5. **Darle contraste a la hairline** de al menos 3:1 sobre #101820, por ejemplo #66717C (calculo ~3,4:1, pero confírmalo con una herramienta). Además, revisa la versión móvil exportando el 1080×1350 exacto y viéndolo a 390 de ancho, sin relleno abajo.

## Lo que delata "plantilla de IA"

- **La fórmula de esquinas:** marca en mayúsculas arriba a la izquierda y "DROP 02" en mono espaciado arriba a la derecha. Es el kit de póster streetwear que sale por defecto.
- **"Folio N.° 02 / 300":** un dato que imita lo editorial pero no significa nada concreto.
- **El tick lima sobre la hairline:** es un detalle decorativo que posa de estructural y no marca nada.
- **La bajada en mono mayúscula y angosta:** se ve técnica, pero se lee mal.

## Lo que no pude verificar

- El 11,3:1 de #C9CED3 sobre noche me da ~11:1 por cálculo, así que es plausible.
- Que la foto mida 756 px.
- Que la fecha esté efectivamente a 27 px. El render sugiere que no.

## Choque con las reglas

- La bajada de ~13 caracteres por línea incumple la regla v2 de 20–45 caracteres para bajadas.
- Si esta pieza es para Boykot y no para un ejercicio con la marca ficticia "Calle Norte", la tipografía de marca es Agrandir, no Syne. ¿Me confirmas cuál es el caso?
