# Ronda 3 — crítica con modelo externo (Claude Opus vía CLI) — última ronda

Prompt: misma estructura + resumen de cambios tras r2. Archivos: sbs-b-slide-r3.jpg + mob-b-slide-r3.jpg (~/dg-v2/work, no versionados). Tras esta ronda no se itera más: lo débil restante queda declarado en REVIEW.md.

# Crítica de la lámina B, ronda 3

Medí todo sobre los JPG, así que los px son aproximados (±5 %). En desktop usé un factor de ~1,42 de imagen a lámina de 1920. En móvil, 646 px de imagen equivalen a 390 css, o sea DPR ~1,66. No vi el código, solo los píxeles.

## Notas por eje

| Eje | Nota | Justificación |
|---|---|---|
| Jerarquía | **6** | En desktop se lee bien: titular, gráfico, apoyo. Pero el lede está en bold 36 casi completo y compite con el titular (84/36 = 2,3×, contra 4,7× del referente). En móvil el footer queda más fuerte que el cuerpo: inversión total. |
| Tipografía | **6** | La grotesca está bien elegida, el titular va con interlínea ~1,0 y los valores en tabular. Sobran semibold: header, lede, etiquetas, valores y footer en peso medio-alto, así que todo suena igual de fuerte. En móvil el texto del gráfico cae a ~7–8 px css. |
| Espacio y ritmo | **6** | El margen de 96 se cumple arriba, abajo y a la izquierda. Fallas: la etiqueta "Antes" queda ~25 px más arriba que la primera línea del lede; el gráfico termina ~165 px antes del borde derecho de la grilla; entre la regla del header y el titular hay solo ~50 px. En móvil hay 14 px del cuerpo al gráfico y ~50 px del gráfico al footer: el ritmo está invertido. |
| Color | **7** | Es sobrio y tiene un solo acento, como pediste. Pero la barra gris (~#a0a3a8 sobre ~#f0f1f1) da ~2,3:1, bajo el 3:1 para elementos no textuales. |
| Copy/contenido | **5** | Ver abajo: hay una definición circular, un período que no cuadra y dos números que compiten con la historia principal. |
| Accesibilidad/usabilidad | **4** | En desktop está bien. En móvil, "Antes", "Después", "0" y "altas al mes" quedan en ~7–8 px y los valores en ~11 px. Eso rompe tu propio mínimo de 14 px. |

**Se siente de diseñador humano: 6/10.** Si veo solo el desktop, sería un 7. El móvil y el copy lo bajan.

## Lo que la ronda 3 dice que hizo y no cumple

1. **"Una sola historia numérica en el cuerpo": no se cumple.** El cuerpo todavía trae 412 pedidos y 26 → 16 horas. Son dos historias más.
2. **"Seis semanas de medición, marzo de 2026" no cuadra.** Marzo tiene ~4,4 semanas. Además, 412 pedidos en 6 semanas da ~290 al mes, no 380. Un lector atento intenta cuadrar esos números y no puede.
3. **"Las altas —pedidos nuevos dados de alta—" es una definición circular:** define "altas" usando "dados de alta".
4. **"Móvil mínimo 14 px": no se cumple dentro del SVG.** El texto escala con el `viewBox`. Además, el gráfico termina en x≈333 css y el borde de la columna está en ~366, así que tampoco es ancho completo.
5. **El footer móvil quedó en ~24 px**, el token de desktop. Se coló sin el reacomodo y pesa más que el cuerpo de 19.

Choque con una regla v2: el cuerpo del desktop tiene ~30ch, bajo la medida de prosa de 55–68ch. Para mí es aceptable en una lámina, pero entonces hay que declararlo como bajada (20–45ch) y no como prosa.

## Las 5 correcciones más rentables

1. **Texto del gráfico en móvil a tamaño real.** Saca etiquetas y valores del SVG a HTML, o fija `font-size` sin `viewBox` escalado:
   - etiquetas en 14 px y valores en 19 px tabular;
   - barras hasta x = 366 css (ancho completo);
   - 32 px entre el cuerpo y el gráfico.
2. **Footer móvil a 14 px y color muted.** Deja 32 px entre el gráfico y la regla del footer, en vez de ~50. Así el footer vuelve a ser lo último en la jerarquía.
3. **Limpiar el copy.**
   - Lede: "Los pedidos nuevos subieron de **190 a 380 al mes** sin sumar personal." Bold solo en la cifra, no en el 85 % de la frase.
   - Cuerpo: "Medición de seis semanas, feb–mar 2026." Elimina 412 y 26 → 16, o pásalos a una lámina aparte.
4. **Alinear y extender la grilla en desktop.**
   - El cap-height de "Antes" a la misma altura que la primera línea del lede (subirlo ~25 px).
   - Escala del gráfico para que 380 termine en x = 1824, el borde derecho del contenido.
   - Regla del header → titular a 72 px.
   - Quitar el eje de un solo tick: un tick sin valor numérico confunde. Mejor una línea vertical de cero de 2 px en tinta que cruce ambas barras, y la unidad junto a "Después".
5. **Barra gris a ≥3:1.** Prueba ~#868b92 (≈3,1:1 sobre el fondo); confírmalo con el hex real. Y baja el lede a peso regular 36 con solo la cifra en semibold: la relación visual con el titular pasa de 2,3× a algo más cercano al referente sin tocar tamaños.

## Lo que delata "plantilla de IA"

**La regla naranja corta bajo el titular.** Es plana, mide 120×6 y está pegada al h1. Es exactamente el subrayado decorativo que genera cualquier plantilla de slides. No tiene textura ni borde de spray, así que nadie la lee como firma de spray: se lee como "accent bar".

La salida que sigue respetando "un solo acento": quítala del titular y pinta en naranja solo el tramo 190 → 380 de la barra "Después". Así el único color de la lámina es la diferencia que prueba el titular. Eso parece una decisión de diseñador; la regla bajo el h1 parece un default.

El segundo delator es la estructura completa: metadata · número de página / línea / titular / acento / dos columnas texto + gráfico / línea / metadata. Es el esqueleto genérico de "slide de consultora". Si mueves el acento al dato, ya rompes la parte más reconocible.
