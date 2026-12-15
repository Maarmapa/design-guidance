# Ronda 2 — crítica con modelo externo (Claude Opus vía CLI)

Prompt: idéntica estructura a ronda 1 + resumen de cambios aplicados tras r1. Archivos: sbs-b-slide-r2.jpg + mob-b-slide-r2.jpg (~/dg-v2/work, no versionados).

# Crítica de la lámina B, ronda 2

Mido sobre la captura reducida, así que los px son aproximados. El factor es 1350 px de imagen para 1920 px de lámina, o sea ≈0,70. Las barras sí las pude comprobar: 315 contra 630 px de imagen, 1:2 exacto, y el tick cae justo donde termina la barra.

## Primero, lo grave: el móvil está roto

En `mob-b-slide-r2.jpg` el layout sí se reacomoda (el titular baja a 4 líneas), pero **encima se le sigue aplicando el escalado de lámina**. Los números calzan con 390/1920 ≈ 0,20:

- El titular debería medir 40 px. Con ese escalado queda en ~8 px CSS, y en la imagen mide ~13 px, que es justo eso multiplicado por la densidad de la captura.
- El contenido ocupa ~18 % del ancho y el resto de la pantalla queda vacío.
- El footer en mono **no** se escala. Por eso se ve más grande que el titular: la jerarquía queda al revés.
- Las etiquetas del gráfico quedan en ~3 px efectivos. No se leen.

Esto no lo vi en el CSS, lo deduzco de la captura, pero la proporción coincide demasiado bien como para ser casualidad. Mientras no se arregle, el cambio de móvil de esta ronda no cumple ni el mínimo de 14 px ni AA en la práctica.

## Notas

| Eje | Nota | Por qué |
|---|---|---|
| Jerarquía | **6** | El titular manda bien (84/30 = 2,8×, dentro de ≤3×). Pero se supone que el elemento dominante es el gráfico y no lo es: las barras tienen ~61 px de alto y el titular pesa más. Además compiten tres historias numéricas: 9→3 pasos, 26→16 h y 190→380. |
| Tipografía | **6** | El grotesk del titular está bien interletrado y corta bien. Pero hay tres voces: sans, versalitas espaciadas y mono espaciada. El eje ("0", "380 altas/mes") lo estimo en ~20 px, bajo tu mínimo de 24. |
| Espacio y ritmo | **5** | En escritorio está sólido: margen inferior ≈96–100 px y el lede alineado con el tope del gráfico. La línea del eje se pasa ~95 px del tick sin razón. En móvil, colapso total. |
| Color | **7** | Contenido, y el gris de ANTES contra el azul de DESPUÉS funciona. Pero el naranja de la regla más el azul saturado son dos acentos en una lámina, y ese azul se ve "por defecto" (tipo Tailwind blue-700). |
| Copy/contenido | **5** | El titular dice "seis semanas" y el cuerpo dice "marzo–mayo de 2026" (~13 semanas): **se contradicen**. Nunca se define qué es una "alta". El 380 aparece tres veces: en la etiqueta, dentro de la barra y en el eje. "412 pedidos" no se relaciona con 380 altas/mes. |
| Accesibilidad/usabilidad | **3** | En escritorio los contrastes se ven AA (blanco sobre gris y sobre azul, azul sobre fondo claro). El móvil queda en ~4 px efectivos y el eje está bajo 24 px. |

**Se siente de diseñador humano: 5/10.** Si miro solo el escritorio, ~6,5. El esqueleto es de alguien que sabe: titular que concluye, etiquetas directas, barras honestas y aire. Lo que lo baja son la redundancia, la incoherencia del copy y el móvil.

## Las 5 correcciones más rentables

1. **Sacar el escalado bajo 700 px.** Dentro del media query, el escalado tiene que quedar en `transform: none` (o `scale: 1`), y el footer tiene que estar dentro del mismo contenedor. Para comprobarlo a 390 px, `getBoundingClientRect()` debería dar: altura de línea del h1 ≈ 40 × line-height, cuerpo con `font-size` computado de 19 px, y ningún texto bajo 14 px, incluidas las etiquetas del SVG. Si el SVG escala con `viewBox`, a menos de 700 px usa texto HTML o un `viewBox` propio para móvil.

2. **Arreglar el copy para que cuente una sola historia.** El período tiene que ser el mismo en el titular y en el cuerpo: o "en seis semanas" con fechas de seis semanas, o "en un trimestre". Define "alta" en el cuerpo (por ejemplo, "clientes nuevos dados de alta"). Baja el 26→16 h a la segunda línea sin negrita, o sácalo: la negrita del lede debería repetir la prueba del gráfico, no abrir otro dato.

3. **Mostrar cada número una sola vez.** Las etiquetas quedan como "Antes" y "Después" en caja normal, 24 px, sin "· 190 ALTAS AL MES". El valor va una vez, en 36 px tabular, en el extremo de la barra. La unidad "altas/mes" va una vez, en la etiqueta del eje. Corta la línea del eje exactamente en el tick, para que no sobresalgan esos ~95 px.

4. **Hacer que el gráfico mande.** Sube las barras de ~61 a 96 px (un paso de tu escala), con 48 px entre barras. Estira el ancho del gráfico hasta el borde derecho del contenido (x = 1824 a 1920). Con eso la zona del gráfico pasa de ~900×330 a ~1180×400 px y supera visualmente al titular. Pasa el eje a 24 px.

5. **Un solo acento.** DESPUÉS en `#101820` (o el texto principal) y ANTES en gris al ~55 %. El naranja queda como único gesto, porque la regla de 120×6 ya está firmando. Si mantienes el azul, entonces saca la regla naranja: las dos cosas juntas no.

## Qué delata la plantilla de IA

**La metadata en mono con versalitas espaciadas**: "ACME STUDIO · MARCA FICTICIA", "DATOS DE EJEMPLO", "03 / 12". Le suman las etiquetas en mayúsculas con punto medio ("ANTES · 190 ALTAS AL MES"): hay tres "·" en la lámina. Ese "mono espaciado + punto medio" para dar aire editorial es hoy la firma más reconocible de una lámina generada. Pásalo a la misma sans en 24 px, tracking 0 y números tabulares. La segunda pista es la redundancia del 380, repetido "por si acaso", algo que un diseñador humano edita sin dudar.

## Choques con las reglas v2

- **Mínimo 24 px**: el eje está en ~20 px (estimado). Mídelo.
- **Un gesto de acento**: naranja más azul lo deja en el límite.
- **Mínimo 14 px y AA en móvil**: no se cumplen en la práctica por el escalado.
- **Ojo con el referente**: la página de iPhone es una portada de navegación con un h1 de 4,71× el cuerpo, no una lámina de datos. Sirve para la escala del titular, no para juzgar el gráfico. Tu 2,8× está bien.
