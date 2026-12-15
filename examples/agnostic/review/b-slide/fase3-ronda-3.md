# Ronda 3 de b-slide: no llega a 7

Medí sobre las capturas con un margen de unos ±4 px. No revisé el código, así que los tamaños de fuente son inferidos desde lo que se ve.

## Puntajes

| Eje | Nota | Por qué |
|---|---|---|
| Jerarquía | **6,5** | El orden es correcto: número, luego titular, luego dato, luego pie. Pero el número ocupa solo **256 px de ancho, el 13 % del lienzo**. Affinity pone su h1 al 50 %. Es el elemento principal y no domina la pantalla. |
| Tipografía | **6** | La display condensada del wordmark y del "2" forman un buen sistema. El problema es la **x**: es un glyph tipo ícono "cerrar" (✖) de **56 px, el 12 % de la altura del 2 y no el 32 % pedido**, y queda **27 px sobre la línea base** (abajo en y=645, el 2 en y=672). Se lee como adorno o asterisco, no como "2x". |
| Espacio y ritmo | **5** | El blanco no está trabajado, sobra. El **75 % derecho está vacío y no hay nada que lo tensione**, así que parece una diapositiva sin terminar, no lujo. Bajo el número hay **~138 px visuales, no 96**. En móvil quedan **~165 px muertos bajo el pie** y el pie flota en y=685. |
| Color | **8** | Es un bicolor limpio y no aparece el lima, lo que está bien porque no hay CTA. Lo único es que el negro tira a #101010. Hay que fijarlo en un solo valor. |
| Copy | **7** | El titular es concreto y medible, y está bien escrito en chileno. La bajada suena a ficha técnica ("Seis semanas de medición, marzo de 2026, distribuidora en Maipú"). "Acme Studio" sale 2 veces en el pie y en la cabecera. |
| Accesibilidad | **7** | El contraste está bien (gris del pie ≈ 7:1). El pie móvil a 14 px está en el límite. Queda la viuda "personal." en móvil. No puedo comprobar si "2×" se anuncia bien a lectores de pantalla porque no vi el DOM. |
| **Global: ¿diseñador humano o marca de lujo?** | **5,5** | Es ordenado y correcto, pero no tiene seguridad. El gesto existe pero es tímido: ni Balenciaga ni Affinity dejarían su elemento principal en un octavo del ancho. |

## 5 correcciones medibles

1. **Agrandar el número en escritorio, de 484 a ~720 px de altura (67 % de 1080).** Tiene que llegar a **≥ 380 px de ancho, el 20 %**. Para resolver el vacío, saca el titular y la bajada de abajo y ponlos en una columna desde **x = 1056 (55 %)**, con la línea base del titular alineada a la del "2". Así el vacío pasa a ser una diagonal con intención. Esto suspende la regla de "96 px bajo el número" en escritorio; si quieres mantenerla, el titular se queda abajo y el vacío de la derecha sigue sin resolverse.
2. **Rehacer la x.** Usa la "x" minúscula de la misma display y no el ✖. Tamaño: **32 % de la altura del 2** (≈155 px ahora, ≈230 px si aplicas el punto 1). Ponla **sobre la línea base** (y=672) y **pegada, a 0–4 px** del "2". Hoy está 10 px separada y 27 px más arriba.
3. **Ajustar el espacio a lo pedido.** En **móvil**, el aire entre el pie del "2" y el tope de la mayúscula del titular debe ser **96 px reales**: hoy mide 138 px en escritorio y ~95 px en móvil, así que ahí ya se cumple casi exacto. En móvil, además, fija el pie a **24 px del borde inferior** para eliminar los 165 px muertos. Sube el número de 220 a **~300 px de altura, ≥ 45 % del ancho** (hoy 29 %).
4. **Llevar el wordmark móvil a la medida Balenciaga.** Pasa de **120 px (31 %) a 160 px (41 % de 390)**. En escritorio deja el cuerpo en 42 px. Alinea la línea base de "03 / 12" con la del wordmark.
5. **Quitar decoración y repeticiones.**
   - Elimina el filete gris sobre el pie.
   - Deja el pie en **una sola línea**: "Marca ficticia · Datos de ejemplo". La cabecera ya dice Acme Studio y el pie igual cumple lo que exige el encargo.
   - En la bajada, escribe una frase, no una lista: "De 190 a 380 clientes nuevos al mes, medido durante seis semanas en una distribuidora de Maipú."
   - Aplica `text-wrap: balance` al titular móvil para que no quede "personal." sola.

Si se aplican el 1 y el 2, la pieza debería subir a ~7,5. Esos dos son los que hacen que el "2x" se lea como el único gesto seguro.
