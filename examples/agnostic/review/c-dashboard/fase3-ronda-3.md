# Crítica c-dashboard, ronda 3: lujo austero

Lo vi en las dos capturas (desktop 1440×1449 y móvil 390×4121) y en los dos referentes. Medí a ojo sobre la imagen, sin abrir el CSS. Por eso los px son aproximados y los contrastes no los verifiqué.

## Veredicto corto
Ahora el copy está ordenado y los datos cuadran, pero el lenguaje visual sigue siendo de SaaS de operaciones y no de lujo austero. Tiene fondo crema, tres tarjetas con borde, la tabla encerrada en una caja, puntos verdes, texto café y un panel de atajos decorativo. Comparado con Affinity, no hay un gesto que domine la pantalla. Comparado con Linear, no hay contraste rotundo. **No llega a 7.**

## Notas

| Eje | Nota | Por qué |
|---|---|---|
| Jerarquía | **6** | El "2" es el ancla correcta, pero compite con un h1 sans de ~32px, con el CTA terracota de la barra lateral y con el botón "+ Nueva orden". En la pantalla hay 3 focos, no 1. |
| Tipografía | **5** | Es sans neutra en todos lados y sin serif. El "2" tiene ~110px de alto visible y ocupa ~8% del ancho desktop, cuando Affinity usa 50%. La mono de "PROVIDENCIA · VIE 18 DIC" agrega una tercera voz. El wordmark "Northwind" de ~17px con su cuadrado negro es genérico y no guía la identidad. |
| Espacio y ritmo | **4,5** | En el hero, el resumen queda flotando con ~310px muertos entre el "2" y el texto. Ese espacio negativo no está compuesto: sobra. El móvil mide **4.121px**: las 14 filas ocupan ~2.450px (~175px por fila, 5 líneas cada una). No están compactas. |
| Color | **4** | El objetivo es negro y blanco puros, y aquí el fondo es crema (~#F8F6F1). "Entregado" va con punto verde y texto café/terracota, así que la terracota **no** quedó solo en "Asignar conductores". Lo veo como café en la captura; confírmalo en el CSS. |
| Copy | **7** | Los números cuadran: 5+4+2+3=14, el histograma 3/4/3/2/1/1 coincide con la tabla, 7 de 14 antes de las 09:00 da la mitad, y 18 y 24 min calzan con las filas. Quedan tres detalles. El título dice "la primera **sale** a las 09:00" y el resumen dice "**abre**". "9 antes de las 12:00" en realidad cuenta las ventanas que *cierran* a más tardar a las 12:00 (incluye 4824 y 4825). Y el footer dice "ejemplo de design-guidance", que es jerga en inglés y metatexto. |
| Accesibilidad | **6** | Tiene estructura semántica, estados con glifo además del color (● y ○) y atajos de teclado. Sin embargo, hay rótulos de ~11–12px en gris sobre crema ("Buscar", encabezados de tabla, nota al pie) que probablemente quedan al límite de AA, aunque no lo medí. En móvil los filtros saltan a 2 líneas. |
| **¿Diseñador humano o marca de lujo?** | **4,5** | Se siente como una buena plantilla de producto, prolija y competente, pero no como una marca. Si le quitas el nombre, podría ser cualquier dashboard de logística. |

## 5 correcciones medibles

1. **Quitar todas las tarjetas.** Hay que eliminar el borde de la caja de la tabla y las 3 cajas de la barra lateral. El panel "Atajos" se borra entero y se reemplaza por una pista "?" de 12px en el header. El footer de metatexto también se borra. Las secciones se separan solo con líneas de 1px #000 y con ≥64px de aire. La tabla pasa a ancho completo (1376px) sin barra lateral.
2. **Dejar el color en 2 grupos.** Fondo #FFFFFF y texto #000000, con el gris secundario solo para metadatos y nunca bajo 4,5:1. Hay que quitar el verde y el café de "Entregado"; el estado se marca con glifo y peso (Retrasado en 700, el resto en 400). La terracota sigue **solo** en "Asignar conductores". Ojo con una inconsistencia: el brief de fase pide acento lima y la ronda 3 pide terracota, así que hay que elegir uno solo.
3. **Un solo gesto por pantalla, y que sea el "2".**
   - Desktop: el "2" sube a ~220px/700, ~15% del ancho. Puede ser serif, para traer la voz de Affinity.
   - Móvil: el "2" va a ~120px, ~31% del ancho.
   - "Despachos de hoy" se degrada de h1 visual a rótulo de 13px en mayúsculas.
   - "Asignar conductores" sube al hero, a la derecha del "2" y alineado a su base. Así el mensaje se lee como un solo bloque: problema, número y acción.
   - "+ Nueva orden" baja a enlace de texto en el header.
4. **Que las filas móviles sean compactas de verdad.** Hay que pasar de ~175px a **≤64px por fila, en 2 líneas**:
   - Primera línea: "OC-4821 · Providencia", con el atraso alineado a la derecha.
   - Segunda línea: "08:00–10:00 · Tomás Rojas · En ruta".

   Con eso las 14 filas bajan de ~2.450px a ~900px. Los filtros se reducen a 3 en una sola línea (Todas · Retrasadas · Por asignar), o pasan a scroll horizontal sin salto de línea. El histograma sube y queda antes de la lista.
5. **Que el wordmark guíe la identidad y el header quede en 45px estables.** Hoy el header mide ~55px. Hay que quitar el cuadrado negro y dibujar "Northwind" como wordmark de ~20px con tracking ajustado. La nav activa se marca solo con peso o subrayado de 1px, no con una barra de 2px que queda más ancha que el texto. Para terminar, corregir "sale" por "abre" en el título del aviso y cambiar el resumen a "9 cierran a más tardar a las 12:00".

Si se hacen solo la 1 y la 2, la pieza debería subir a ~6. Para llegar a 7 o más hace falta la 3, porque es la que crea el gesto que hoy no existe.
