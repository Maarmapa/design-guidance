# Crítica c-landing (Northwind), ronda 2: lujo austero

**Nota global: 5/10. No llega a 7.** Hoy se ve como una plantilla SaaS editorial bien hecha (papel cálido, sans grotesca, etiquetas mono, filetes beige), pero no se siente de marca de lujo. Los cambios de la ronda 2 se aplicaron casi todos. El problema es que lo que queda alrededor sigue siendo genérico.

Medí a ojo sobre las capturas reescaladas (×1,40 en desktop y ×2,01 en móvil), así que los px tienen un margen de ±5 %. No medí el CSS.

## Lo que sí se aplicó de la ronda 2
- **h1:** está en unos 68 px en desktop. ✓
- **App bajo el titular:** ocupa el ancho completo de la columna (unos 1140 px). ✓
- **KPI:** 94 % aparece como único número grande. ✓
- **Arcilla:** solo está en el CTA del hero. "Empezar con Equipo" y el cierre van en negro. ✓
- **Código:** `Por asignar` y `Retrasado 18 min` aparecen sin fondo en el texto de funciones. ✓ Pero en la tabla, `Retrasado 18 min` sigue siendo una pastilla negra, lo que contradice la regla.

## Puntajes

| Criterio | Nota | Por qué |
|---|---|---|
| Jerarquía | 6 | El h1 manda en el hero. Pero el KPI (unos 130 px) mide 1,9× el h1 y su texto de apoyo flota sin alinearse a ninguna línea base. Precios es la sección más pesada de la página, cuando debería ser secundaria. |
| Tipografía | 5 | Hay tres voces: grotesca, mono en etiquetas y mono en la tabla. Se ve correcta, pero no tiene una tipografía propia como la serif de Affinity. El wordmark mide unos 13 px; es un logo, no identidad. |
| Espacio y ritmo | 6 | Los márgenes entre secciones son generosos (unos 130–160 px). Pero en desktop el hero deja el 60 % derecho vacío sin intención: se lee como un hueco, no como espacio negativo. |
| Color | 7 | Papel, negro y un solo acento: disciplinado. El beige de los filetes y bordes de la tabla mete un tercer tono que no está en la lista. |
| Copy | 7 | Español de Chile con tú, concreto: "lo ves antes de que el cliente llame", "sin letra chica". Desentona el footer: "Marca ficticia · ejemplo de design-guidance" deja ver el andamiaje. |
| Accesibilidad | 5 | Hay muchos textos de 10–12 px en gris claro: eyebrow, encabezados de la tabla, "Sin tarjeta…", footer. A ojo calculo que el contraste queda bajo 4,5:1. En móvil, la pastilla de "Retrasado 18 min" se parte en dos líneas y se sale de la celda. |
| **Se siente de diseñador humano / marca de lujo** | **5** | Bien ejecutada y cuidadosa, pero intercambiable. No hay un gesto seguro: hay muchos gestos correctos. |

## Comparación con los referentes
- **Affinity:** el h1 ocupa cerca del 50 % del ancho y el negro es rotundo. Acá el h1 ocupa unos 520 px (36 % del ancho) y queda alineado a la izquierda sin contrapeso.
- **Linear:** la captura de la app es el gesto principal (unos 1300 px, más o menos el 90 % del ancho, densa y bien acabada). Acá la "app" es una tabla de 3 filas con bordes beige. Se lee como un componente, no como el producto.

## 5 correcciones medibles

1. **Sacar las tarjetas de precios.**
   - Elimina el borde exterior, los 2 divisores verticales y los bordes de los botones Partida y Red (que pasan a ser enlaces subrayados).
   - Deja 3 columnas solo tipográficas, con 80 px de separación. El único botón con relleno es "Empezar con Equipo".
   - En móvil, la sección pasa de unos 1700 px (33 % de la página) a ≤1000 px: lista sin cajas y 4 características por plan, como máximo 3.

2. **Reducir los filetes de unos 18 a 4 y pasarlos a negro.**
   - Se quedan: el del header, los de las preguntas frecuentes y el de sobre el footer.
   - Se van: el filete bajo el KPI, el de bajo las funciones y los internos de precios. Se separa con 160 px de aire.
   - Color único: negro al 12 %, sin beige.

3. **Arreglar la tabla y convertirla en el gesto de producto.**
   - Usa `white-space: nowrap` en los estados.
   - En <480 px, quita la columna Ventana o pásala bajo la orden, que hoy "08:00–10:00" se corta en dos líneas.
   - Quita el fondo negro de "Retrasado 18 min": que sea texto a 600 con un punto de 6 px.
   - Sube a 5–6 filas para que se lea como producto y no como ejemplo.

4. **Subir el piso tipográfico y quitar decoración.**
   - Elimina el eyebrow "DESPACHOS · TURNOS · BODEGA": es decoración.
   - Mínimo 13 px en todo el texto: encabezados de la tabla (hoy unos 10 px), nota bajo el CTA (unos 12 px) y footer.
   - Gris con contraste ≥4,5:1 sobre papel-claro.
   - Reemplaza la línea del footer "Marca ficticia · ejemplo de design-guidance".

5. **Que la identidad la guíe el wordmark.**
   - Baja el header de unos 63 px a 45 px.
   - Quita el cuadrado negro del logo.
   - En móvil, lleva el wordmark de unos 118 px (30 %) a unos 160 px (41 % de 390).
   - En desktop, si el h1 se queda en 68 px, centra hero y tabla en una columna de 880 px, para que el vacío se lea simétrico e intencional y no como mitad derecha sin terminar. Si quieres que el blanco se sienta caro, el h1 debe ocupar ≥50 % del ancho o el bloque debe estar centrado; a 36 % alineado a la izquierda no alcanza.

**Si aplicas 1, 2 y 5, debería quedar en torno a 7.** Para pasar de 7 falta una decisión de identidad: una tipografía propia para el h1 o un wordmark que domine la pantalla. Eso es lo que hoy la hace intercambiable.
