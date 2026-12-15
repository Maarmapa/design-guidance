# Ronda 3 — crítica con modelo externo (Claude Opus vía CLI) — última ronda

Prompt: misma estructura + resumen de cambios tras r2. Archivos: sbs-b-servicios-r3.jpg + mob-b-servicios-r3.jpg (~/dg-v2/work, no versionados). Tras esta ronda no se itera más: lo débil restante queda declarado en REVIEW.md.

# Crítica r3: Acme Studio, servicios (Lenguaje B)

## Primero: el referente no sirve como comparación

La mitad derecha de `sbs-b-servicios-r3.jpg` no es el sitio de Immersive Garden. Es una página de Spaceship que vende el dominio `immersive.garden`: dice "Domain for sale", "Buy now $7,999" y tiene botón "Next". Además trae gradiente morado, que tus propias reglas prohíben.

Por eso no puedo validar "Immersive Garden h1 72px/4,5×, 3 grupos de color". Lo más probable es que esa medida salga de esta página de venta y no del estudio. Tampoco verifiqué lo de Locomotive (70px). Con eso, el h1 de 72px queda sin respaldo. En una landing editorial la regla "≤3× el cuerpo para producto denso" no aplica de forma estricta, así que no lo cuento como choque con la regla, pero el argumento para usar 72px hay que rehacerlo con una captura válida.

**Qué medí y qué no:** tu pieza en desktop se ve a ~⅓ de escala y la captura móvil es casi una miniatura. No pude medir contrastes, tamaños exactos ni targets. Todo lo de móvil y lo de accesibilidad es lectura visual, no medición.

## Notas

| Eje | Nota | Justificación |
|---|---|---|
| Jerarquía | **7** | El h1, el −38 % en oscuro y la secuencia de secciones se leen bien. Pero el CTA final queda débil y en las filas el ojo se va a "3 semanas" antes que al precio. |
| Tipografía | **7** | Buena pareja, y Fraunces aparece en una sola frase, como declaraste. Pero los títulos de fila parten en dos líneas ("Mapa de flujo y / recorte") por una columna angosta, y abunda la letra chica gris. |
| Espacio y ritmo | **6** | Hay un vacío grande a la derecha del hero. Las bullets de servicios terminan en ~x=330 de 437, así que queda una franja muerta antes del precio. Todas las secciones repiten el mismo esquema: hairline, H2 a la izquierda y metadato a la derecha. |
| Color | **8** | Contenido y bien usado. En el bloque oscuro parece haber dos gestos de acento: el eyebrow azulado y "tiempo de ciclo" en #7D9DFF. En móvil el −38 % también se ve azul. |
| Copy/contenido | **8** | Es lo más humano de la pieza: "De 26 a 16 horas por pedido, medido sobre 412 pedidos", precios reales, "se está atorando". El "38 %" con espacio es correcto en español. |
| Accesibilidad/usabilidad | **6** | No es verificable desde la imagen. Mucho texto gris de ~13–14px, captions mono de 12px en mayúsculas y links del nav móvil que se ven más bajos que 44px. Sin medición no le pongo más. |

**Se siente de diseñador humano: 6/10**

## Las 5 correcciones más rentables

1. **Filas de servicios: menos líneas y columnas reales.** Saca la hairline entre bullets y deja solo el separador entre filas (1px). Usa una grilla de columnas `48px / 280px / 1fr / 200px` con gap de 32px. Así el título cabe en una línea y desaparece el hueco de ~100px (a escala) antes del precio. Bullets a 15px/1.5 con 6px entre ítems.
2. **El precio manda en la fila.** Hoy "3 semanas" se ve más pesado que "desde $2.400.000". Si los dos ya están en 17px/600, el render no lo muestra así. Deja el precio en 17px/600 tabular como dato principal y la duración en 14px/400 en tinta secundaria, debajo y alineada a la derecha.
3. **Cierra el vacío del hero.** Hay dos opciones:
   - Grilla 7/5 con la foto en la columna derecha (4:5, máx. 520px de alto), arriba del pliegue.
   - Mantener la foto abajo y bajar el espacio entre CTA y foto de ~125px a 64px.

   La primera es la que más cambia la percepción.
4. **CTA final.** El título y el botón están separados por ~900px en desktop, así que el botón queda huérfano. Pon el botón 32px debajo del título, alineado a la izquierda, y sube el título de ~28px a 48px. Es el segundo momento más importante de la página y hoy pesa igual que "Proceso".
5. **Un solo acento en el bloque oscuro.** El eyebrow del caso pasa a gris neutro (~#A3A9B2, que tendría que dar ≥4,5:1 sobre el fondo). #7D9DFF queda solo en "tiempo de ciclo". El −38 % en blanco en desktop y en móvil (ahora no coinciden).

## Lo que delata "plantilla de IA"

- **Las fotos, más que nada.** Escritorio con café, laptop, cuaderno y diagramas de flujo es el stock más genérico que existe. Las manos señalando un muro con un gráfico también. El pie de foto mono intenta darles historia, pero la imagen no la sostiene. Una foto real del proceso (pizarra fea, post-its de verdad, una planilla impresa con marcas) haría más que cualquier ajuste de tipografía.
- **El esqueleto del hero:** eyebrow mono en mayúsculas → h1 → bajada → párrafo gris → botón píldora + "Respuesta en un día hábil". Es la estructura canónica.
- **El ritmo idéntico entre secciones:** hairline, H2, metadato a la derecha y numeración 01/02/03 en acento, todo repetido en Servicios y Proceso. Un diseñador rompe el patrón al menos una vez fuera del bloque oscuro. Por ejemplo, Proceso como línea de tiempo horizontal con un solo paso destacado, o sin numeración.

El bloque oscuro del caso es lo mejor de la pieza y ahí sí se nota criterio. Eso es lo que hay que llevar al resto de la página.
