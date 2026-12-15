# Crítica de b-servicios, ronda 3: lujo austero

**Nota global: 5/10. No llega a 7.** Está bien armada y ordenada, pero se lee como la landing de una consultora o de un SaaS bien hecho, no como una marca de lujo. Por lo menos dos de los cuatro cambios prometidos para la ronda 3 no se ven en las capturas.

**Qué pude medir y qué no:** no me dejaron leer las dimensiones de los archivos con herramientas, así que tomé los anchos que reporta el visor: desktop 1440×3850 y móvil 390×4671. Son páginas web completas, no slide ni post. Todas las medidas en px son estimaciones sobre las capturas (±5%). El motion no se puede evaluar con imágenes fijas. La captura de Balenciaga está casi entera tapada por los modales de ubicación y cookies, así que como referente visual solo sirve el header. Para Balenciaga usé tus métricas.

## Cómo quedaron los cambios de la ronda 3

| Cambio prometido | Lo que se ve | Estado |
|---|---|---|
| Cierre negro a sangre con el pie adentro | En desktop el bloque negro deja unos 24px blancos a cada lado. El pie va en otra franja de ancho completo y se nota la unión. En móvil sí está bien. | ❌ desktop / ✅ móvil |
| −38% en sans negra de 112px | El tamaño anda cerca (~100–110px), pero va en peso **light** y gris azulado (~#2a2d35), no en negro ni en peso black. | ❌ |
| Proceso en un solo peso | Hay **dos pesos**: la primera frase va en semibold y el resto en regular, en desktop y en móvil. | ❌ |
| Hero recortado | La foto quedó más baja (~1250×520). | ✅ |

## Notas por eje

| Eje | Nota | Por qué |
|---|---|---|
| Jerarquía | **6** | El wordmark manda, pero el hero acumula siete cosas: wordmark, H2, párrafo, CTA, foto y caption en mono, más el header. Eso no es un solo gesto. El −38% debería ser el segundo golpe y queda débil por el peso light. |
| Tipografía | **5** | Hay cuatro voces: grotesca condensada, grotesca de texto, mono para etiquetas y precios, y además el light del −38%. El lujo austero pide dos. Los precios en mono con tracking (`$2.400.000`) se ven técnicos, no premium. |
| Espacio y ritmo | **6** | Hay buen aire a la derecha del hero, cerca del 55–60% libre (Affinity anda en 84%). Los cortes entre secciones van saltando (~180, ~195, ~120px) y en Caso queda un vacío muerto de unos 160px bajo "Quiero un caso así" que se ve sin intención. Proceso queda como un bloque huérfano en la mitad izquierda. |
| Color | **5** | El negro es un casi negro (~#0B0C0F), no `#000`. El CTA azul eléctrico (~#2447D8) es el color más corporativo posible y aparece dos veces. Eso contradice "foto/objeto como único color" y la regla del acento solo en el CTA final. Las fotos sí funcionan como único color cálido. |
| Copy | **7** | Es lo mejor de la pieza. Usa tú con naturalidad y suena chileno: "Cuéntanos qué se está atorando", "pasos que nadie diseñó". En contra: "Sin reuniones eternas" es cliché. "Respuesta en un día hábil" quedó metido en el caption de una foto, donde no le corresponde. "−38 %" lleva espacio, y en Chile se escribe "−38%". |
| Accesibilidad | **6** | El blanco sobre azul pasa bien el contraste. Las etiquetas mono van en ~11px, en mayúsculas, gris claro y con tracking amplio, así que quedan en el límite de lo legible. El pie va en ~12px. En el menú móvil falta "Caso", que en desktop sí está. |
| **¿Diseñador humano / marca de lujo?** | **5** | Se nota mano humana en la grilla de servicios con filetes y sin tarjetas, y en el copy. El lujo se pierde por el azul, el exceso de capas en el hero, la mono y el cierre con márgenes. |

## 5 correcciones medibles

1. **Cierre a sangre de verdad.** El bloque negro tiene que ir a 100vw con margen 0 y en `#000` puro, no en #0B0C0F. El pie va dentro del mismo bloque, separado por un filete de 1px `rgba(255,255,255,.2)`. Padding de 200px arriba y 48px abajo en desktop, 120 y 32px en móvil. Usa el mismo `#000` también en todo el texto negro de la página.

2. **Fuera el azul y un solo acento.** El CTA del hero pasa a botón negro `#000` con texto blanco, o a link subrayado. El único acento de color, sea lima o el que defina la marca, va solo en el CTA del cierre, con 48px de alto y sin borde. Con eso la página queda en dos grupos de color UI, como Balenciaga.

3. **Hero con un solo gesto.** Lleva el wordmark a 720px de ancho (50% de 1440) en desktop y déjalo en ~53% en móvil, que ya está bien. Junta el H2 y el párrafo en una sola línea de 22–24px y saca el H2 de ~48px. Elimina el caption mono de la foto y baja la foto unos 160px, para que el primer pantallazo sea wordmark + una línea + CTA, con cerca del 75% de espacio negativo. El header queda en 45px fijo, con un wordmark chico, y es la única repetición de la marca.

4. **Dos familias, cero mono.** Deja la condensada solo para el wordmark y una grotesca para todo lo demás. Las etiquetas (SERVICIOS, CASO, PROCESO) van en grotesca de 12px, mayúsculas, tracking 0,08em y `#000` al 60%. Los precios van en la misma grotesca con `tabular-nums`. El −38% va en grotesca **700, `#000`, 160px en desktop y 96px en móvil**, escrito "−38%" sin espacio. Proceso va en un solo peso, 400, 32px con interlineado 1,25 y ancho máximo de 760px, y se borra "Sin reuniones eternas."

5. **Ritmo fijo y sin vacíos muertos.** Todas las secciones separadas por 200px en desktop y 120px en móvil. En Caso, alinea el tope de la foto con el titular y ajusta el alto de la foto al de la columna de texto, para eliminar los ~160px muertos bajo el link. Si no, pon la foto a ancho completo debajo. Proceso arranca en la columna 2 (x≈480px), así la asimetría se ve buscada y no como un bloque abandonado.

Con estos cinco cambios, mi estimación es que llega a 7–7,5. El mayor salto viene del 2 y del 3: el azul y el hero sobrecargado son los que más la alejan del lujo.
