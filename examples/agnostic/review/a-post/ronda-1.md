# Ronda 1 — crítica con modelo externo (Claude Opus vía CLI, claude -p --model opus --allowedTools Read)

Prompt: ver prompt guardado en el resumen de trabajo; archivos leídos: sbs-a-post-r1.jpg + mob-a-post-r1.jpg (en ~/dg-v2/work, no versionados).

He leído ambas. Juicio pieza por eje — la comparación con TE es de proporción, no de contenido, así que la juzgo como cartel.

## Ejes

**Jerarquía — 7/10**
Tres niveles limpios (titular / hairline / bloque de datos) y un solo eje izquierdo a ~56px que respetan logo, título, "02.", hairline y datos. Pierde porque la línea 2 ocupa solo el 24% del ancho y deja el 76% derecho sin contrapeso, más una banda muerta de ~167px entre "02." y la hairline: se lee, pero no resuelve.

**Tipografía — 7/10**
Syne 800 a escala de cartel es la decisión correcta y el micro-detalle es de persona: "N.º", em dash real, interpunto en `SÁB 19 DIC · 12:00`, mono tabular. Lo que la baja: cuatro roles mono (logo, drop, fecha, folio) viven entre ~14 y 18px reales — casi el mismo tamaño, o sea jerarquía plana donde debería haber escalones.

**Espacio y ritmo — 6/10**
Márgenes laterales coherentes, pero el inferior (~33px) es menor que el lateral (~56px): ópticamente la pieza se cae. Los intervalos verticales (foto 55% → 167px → hairline → 70px → datos) no pertenecen a ninguna escala común.

**Color — 8/10**
Cuatro grupos de UI (fondo #121A1F, blanco, gris dato, lima) con la foto aportando el calor. El lima aparece una sola vez y ocupa <0,1% del lienzo: disciplina real, cero gradientes. Solo pierde porque el acento nunca llega a ser señal estructural.

**Copy/contenido — 8/10**
Lo mejor de la pieza. `320 gsm · Sin logo`, `Folio N.º 02 / 300`, `BARRIO FRANKLIN, SANTIAGO` — específico, verificable, nada de relleno generado. Baja porque no hay bajada: nada dice qué *es* BORDES; el lector lo deduce de la foto.

**Accesibilidad/usabilidad — 6/10**
No es web, así que targets y foco no aplican. Pero la línea de folio está en torno a 4,3:1 sobre el navy (bajo AA), "CALLE NORTE" va en blanco sobre hormigón claro sin scrim (~3:1), y texto de 14–15px en lienzo de 1080 es ilegible al tamaño de feed. En móvil el cartel además flota sobre viewport vacío (~44% abajo) sin borde ni corte: no se ve dónde termina la pieza.

**Se siente de diseñador humano: 7/10**

## Las 5 correcciones más rentables

1. **Cerrar el vacío de la línea 2.** Bajada de 28–40ch en mono 24px/1.4, colgada a la derecha de "02." compartiendo su caja óptica (ancho máx. 420px, alineada al margen derecho de 56px). Resuelve el hueco *y* el agujero de contenido con un solo movimiento.
2. **Escalonar los datos de verdad.** Tres pasos, no cuatro casi iguales: primario (fecha) 28px / tracking 0.08em, secundario (lugar) 20px / 0.12em, folio 20px diferenciado por **color**, no por tamaño. Nada bajo 20px en un lienzo de 1080.
3. **Una sola escala vertical, base 56px.** Foto a 756px (56%), hairline a 1136px, margen inferior = lateral = 56px, salto "02."→hairline de 167px a 112px (2×56). Todos los intervalos múltiplos de 56.
4. **Contraste.** Gris de dato a ≥#9AA3AA sobre #121A1F (≥5,5:1) y scrim lineal negro 0→35% en los primeros 140px de la foto: "CALLE NORTE" pasa de ~3:1 a ≥4,5:1 sin tocar la imagen.
5. **Que el lima trabaje.** Quitar el punto tras "02" y mover el acento a una marca estructural: tick de 2×24px sobre la hairline alineado al spine de 56px, o el "02" del folio en lima. Mismo presupuesto de tinta, deja de ser puntuación decorativa.

## Qué delata "plantilla de IA"

El **punto de color después del número** (`02.`) — es el acento-puntuación genérico por excelencia, y aquí no lo sostiene ningún sistema: aparece una vez, decora, y desaparece. Reforzado por dos síntomas: el titular de una palabra sin bajada, y los cuatro textos mono a tamaños *casi* iguales. Juntos revelan composición por slots (logo / foto / titular / hairline / dos columnas de datos) en vez de decisión.

El segundo delator es el vacío a la derecha de "02.": no está cerrado ni es lo bastante grande como para leerse como intención. Un humano habría hecho una de las dos cosas.
