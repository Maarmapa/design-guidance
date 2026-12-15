# Ronda 1 — crítica con modelo externo (Claude Opus vía CLI, claude -p --model opus --allowedTools Read)

Prompt: ver prompt guardado en el resumen de trabajo; archivos leídos: sbs-a-hero-r1.jpg + mob-a-hero-r1.jpg (en ~/dg-v2/work, no versionados).

## Antes de puntuar: el referente no cargó

El panel derecho está en blanco salvo la marca de agua, el logo L7, el botón STORE y la tarjeta NEXT RACE. El hero de lando-norris.com no renderizó en la captura, así que **el lado a lado no sirve para comparar**; juzgo tu pieza contra las medidas que me pasas, no contra lo que se ve.

Dicho eso, incluso el referente vacío te dice algo: Lando gasta un viewport entero en casi nada y pone el h1 en 38px. Tú compras autoridad gritando (104px); él la compra callándose. Son estrategias opuestas y la suya demuestra que el tamaño no es requisito.

---

## Puntuación por eje

**Jerarquía — 6/10**
El orden de lectura es correcto y se recorre sin esfuerzo (volanta → h1 → bajada → CTA → prueba → ficha → cifras), pero entre 104px y 16px hay un cañón sin escalón intermedio: el salto es ~5,8× contra el ≤3× que pide tu propio sistema para h1 de producto denso — y esta página *es* densa, lleva precio, stock y talla en el mismo scroll.

**Tipografía — 7/10**
Buen trío (expandida 900 / Schibsted / Plex Mono), y hay oficio visible: la unidad en cuerpo menor ("320 g", "2 cm"), el espacio fino antes de la unidad, el precio tabular y el formato CLP con punto de miles bien puesto. Lo que la ensucia: la etiqueta mono tracked aparece ~9 veces y carga sola todo el trabajo de "editorial".

**Espacio y ritmo — 6/10**
El hero está bien compuesto y hay un detalle que solo hace alguien mirando: el pie de foto y la línea "320 GSM · 100% ALGODÓN" comparten línea base. Pero la sección "LA COSTURA" deja ~300px de columna derecha vacía sin nada que ancle el pie — no lee como silencio decidido, lee como que se acabó el contenido.

**Color — 8/10**
Es el eje más disciplinado: la lima aparece exactamente una vez, en el CTA, y la bici amarillo-verde del fondo de la foto le rima sin repetir token (sea deliberado o afortunado, funciona). 5 grupos bajo el techo de 6. La duda: blanco, hueso y mute-sobre-noche son tres neutros que a esta escala cuesta distinguir — si dos están a ΔE<8 no están haciendo trabajo, están ocupando presupuesto.

**Copy / contenido — 8/10**
Lo mejor de la pieza y por bastante. "Doble puntada de seis milímetros en el hombro. Es lo primero que se rompe en una polera pesada", "si se desarma antes de los treinta lavados, la devuelves y la reponemos", "Quedan 47 de 300", "cierre dom 21 dic, 23:59", "Retiro en Barrio Franklin". Registro chileno, cero aire de marketing, cero emoji, cero "Potencia tu". Le resto por la línea más débil, que es justo el h1: "SIN LOGO" es actitud abstracta colgando debajo de un wordmark, mientras todo lo de abajo es concreto y material.

**Accesibilidad / usabilidad — 5/10**
Los chips de talla en móvil miden ~32px de alto: fallo duro contra tu propia regla de ≥44px, y es el control que más se toca. La microtipografía mono de 10–11px en gris mute sobre noche hay que medirla, sospecho que no pasa AA. El estado "M seleccionada" se comunica solo por inversión, sin `aria-pressed`. El CTA sí está impecable: negro sobre #D4F000 es contraste de sobra.

---

## **Se siente de diseñador humano: 6,5/10**

El texto lo escribió alguien que ha roto una polera por el hombro. El layout lo armó un sistema obediente. Esa disparidad — escritura mejor que maquetación — es exactamente lo que delata la pieza.

---

## Las 5 correcciones más rentables

**1. Cierra el cañón tipográfico.** h1 de 104 → **72px** (line-height 0,92, tracking −0,01em), bajada de 16 → **20px/30**, medida 38–42ch. Ratio resultante 3,6× — todavía por encima del ≤3×, pero defendible. *Alternativa si quieres conservar los 104px:* entonces compromételo — saca ficha y cifras del primer viewport y que el hero sea póster puro a 100vh. Lo que no funciona es póster y ficha de producto peleando en la misma pantalla.

**2. Rompe el trío de cifras.** Hoy son tres celdas idénticas: mismo filete, mismo tamaño, misma longitud de caption, mismo ancho. Hazlas **5fr / 3fr / 3fr**, sube "320 g" a 56px y baja "100 %" y "2 cm" a 28px. La historia es el gramaje; las otras dos son notas al pie, no hermanas.

**3. Arregla los targets móviles.** Chips de talla a **48×48px** mínimo (gap 8px), CTA a **min-height 52px**, foco visible 2px offset 2px en hueso, y `aria-pressed="true"` en la talla activa. Es el único fallo que rompe una regla dura del sistema.

**4. Cierra el vacío de "LA COSTURA" y permite una colisión.** Ancla el bloque de texto al pie de la foto (`align-self: end`, base del texto a ≤24px de la base de la imagen) y sube la línea de garantía a 20px como pull-quote. Y de paso: deja que **un** elemento rompa la grilla — que la última línea del h1 invada 40px sobre la foto, o que la banda de cifras sangre por la izquierda. Una sola, no dos.

**5. Fusiona neutros y recupera legibilidad.** Mide blanco/hueso/mute: si dos están a ΔE<8, elimina uno y baja a **4 grupos UI**. Reinvierte el presupuesto subiendo la micro-mono de mute a hueso hasta **≥4,5:1** (ideal 7:1 a ese tamaño) y de 10–11px a **12px con 0,08em** de tracking.

---

## Qué delata "plantilla de IA"

**El tell principal:** la banda de tres cifras. Es la tarjeta idéntica con ícono, con el ícono quitado — mismo esqueleto, misma simetría, misma presunción de que tres datos valen lo mismo. Tu sistema prohíbe el ícono y la plantilla se coló igual por debajo.

**Los secundarios:**
- **104px como sustituto de jerarquía.** Agrandar es el reflejo por defecto cuando no se sabe cómo ordenar. Lando ordena con 38px.
- **La etiqueta mono en todos los bloques** (~9 veces). Cuando una señal marca *todo*, deja de marcar.
- **Cero colisiones.** Nada se solapa, nada sangra fuera de grilla, todos los bordes se dan la razón. Editorial de calle siempre tiene al menos una decisión que incomoda; aquí no hay ninguna.
- **La bajada con la primera cláusula en negrita.** Patrón conocido de generación automática.

**Sobre el motion:** no puedo juzgarlo desde capturas estáticas. Pero 120/180ms cumple la regla y no dice nada — es correcto y anónimo. Tu sistema con techo de 300ms te impide, por diseño, tener el gesto de 0,75s que es justamente lo que hace memorable al referente. Si quieres firma, esa regla es la que hay que negociar, no el tamaño del h1.
