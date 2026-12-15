# Crítica de dirección de arte: b-slide (lámina 16:9)

Las medidas son estimaciones sobre la captura (1920×1080 en desktop y unos 390 px de ancho en móvil). No las saqué del CSS.

## Diagnóstico corto

La pieza está ordenada y es casi monocroma, pero **no es lujo austero**. Tiene **tres héroes peleando**: el titular de 2 líneas (~105 px de altura de mayúscula), el numeral "2×" (~370 px de alto) y el gráfico de barras. Además, el mismo dato aparece tres veces: "duplicó", "2×" y "190 → 380". En vez de un gesto seguro hay tres gestos tímidos. La condensada black en caja alta se lee como afiche de calle, no como marca de lujo. Affinity y Balenciaga ganan con **un solo elemento enorme y silencio alrededor**. Acá el silencio solo existe a la derecha.

## Problemas concretos que vi

- **Choque tipográfico:** el acento de la "Ó" de DUPLICÓ toca la base de la "D" de DE, en la línea de arriba (se ve como "Ḍ"). El interlineado es de ~0,88. Es un error de producción, no una decisión.
- **El numeral pega con el titular:** hay ~10 px entre la base de "ALTAS" (y≈385) y la parte de arriba del "2" (y≈395). Después hay ~12 px entre el "2" y "ALTAS AL MES", y ~70 px entre ese rótulo y la bajada. El ritmo vertical no responde a ninguna escala.
- **Color:** el negro parece ~rgb(16,17,19), no #000. La barra gris clara (~#D4D7DB), el texto secundario gris (~#4A4F57), el pie gris y la línea fina suman **4–5 grupos de color**, contra los 2 del referente. La barra gris funciona como una tarjeta, aunque no lo sea.
- **Espacio negativo:** el contenido va de y≈70 a y≈1000, casi todo el alto. El vacío estimado es de ~55–60 %, lejos del ~84 % del hero de Affinity.
- **Identidad:** no hay wordmark. La marca queda en un pie gris de 24 px ("Acme Studio · Marca ficticia"). La identidad no la guía el wordmark.
- **Móvil:** el sobretítulo se corta ("…EN / MAIPÚ") y el contador **"03 / 12" se parte en dos líneas**. El titular queda en 4 líneas, con "PASOS" y "ALTAS" huérfanas. **Desaparecen la bajada y el pie**, así que se pierde la fuente del dato. Debajo de las barras queda ~20 % de pantalla vacía sin intención.

## Notas (0–10)

| Criterio | Nota | Por qué |
|---|---|---|
| Jerarquía | **5** | Tres focos compiten (titular, 2× y barras) y el dato se repite tres veces |
| Tipografía | **5** | Hay colisión de acento, el interlineado está demasiado apretado y la condensada es "poster", no lujo. Se mezclan 3 voces (display, rótulo espaciado y sans de texto) |
| Espacio y ritmo | **4** | Separaciones de 10, 12 y 70 px sin escala. El espacio negativo es ~55 %, no ~80 % |
| Color | **6** | Casi blanco y negro, pero con negro sucio, barra gris y dos grises de texto |
| Copy | **7** | El titular es concreto y en buen español de Chile. "Sin sumar personal." funciona. Sobra la redundancia |
| Accesibilidad | **6** | Los contrastes de texto están bien (gris ~8:1), pero hay choque de glifos, el contador se rompe en móvil y la fuente del dato se pierde en móvil |
| **Global (¿diseñador humano / marca de lujo?)** | **4,5** | **No llega a 7.** Se ve como una lámina limpia de consultora, no como lujo austero |

## 5 correcciones medibles

1. **Un solo gesto: el "2×".**
   - Sube el "2×" a ~600 px de alto (55 % del alto de la lámina) y déjalo solo en la mitad izquierda.
   - Baja el titular a una línea de apoyo: 48 px, peso 500, sin caja alta ("Pasar de 9 a 3 pasos duplicó las altas."), y ponlo abajo.
   - **Quita las barras.** Reemplázalas por una sola línea de texto de 36 px: "190 → 380 altas al mes".

2. **Arregla la colisión y define una escala vertical.**
   - Si mantienes la condensada, el interlineado del titular tiene que ser ≥ 0,95. Revisa que ningún acento toque la línea de arriba.
   - Usa una escala de separaciones de 24/48/96 px: titular→numeral ≥ 96 px y numeral→rótulo = 24 px. Nada de 10–12 px.

3. **Dos grupos de color, de verdad.**
   - Negro a `rgb(0,0,0)` puro y blanco a `rgb(255,255,255)`.
   - Elimina el gris #D4D7DB y la línea fina del pie.
   - El texto secundario va en negro, distinguido por tamaño o peso, no por un gris. Si necesitas un tercer valor, que sea uno solo y en ≤ 2 elementos.

4. **Espacio negativo ≥ 75 %.**
   - Concentra todo en una columna de ≤ 900 px a la izquierda, con la derecha vacía.
   - Quita el pie "Acme Studio · Marca ficticia / Datos de ejemplo" del área visible o llévalo a 14 px.
   - Fusiona sobretítulo y contador en una franja de 45 px arriba.
   - Total: de 7 bloques de texto a 4 (sobretítulo, numeral, línea de apoyo, fuente).

5. **Wordmark como identidad y un móvil que no se rompa.**
   - Pon el wordmark arriba a la izquierda, en lugar del sobretítulo espaciado (~160 px en desktop y ~40 % del ancho en móvil).
   - En móvil, el contador en una sola línea (`white-space: nowrap`, 12 px) y el sobretítulo acortado ("Operación · Maipú").
   - El titular en ≤ 3 líneas, con `text-wrap: balance` y sin huérfanas.
   - **Restituye la fuente** ("Seis semanas de medición, marzo de 2026") en móvil. Sin eso, el dato no tiene respaldo.

Bonus, por si quieres acercarte más al referente: probar una serif 700 para el titular de apoyo, como hace Affinity, y dejar la condensada solo para el "2×". Esa sola decisión movería la pieza de "afiche" a "marca".
