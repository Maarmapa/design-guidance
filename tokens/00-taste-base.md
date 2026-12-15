# Base de taste — compartida por todos los lenguajes

Esto es lo que hace que una pieza parezca hecha por una persona y no por una
plantilla de IA. Aplica a Boykot, MAP SpA y Producto. Lo propio de cada
lenguaje va en su `LENGUAJE.md`; lo que nunca se mezcla, en
`SEPARACION-MARCAS.md`.

## Principios de oficio

1. **Una idea por pantalla/lámina.** Si hay dos acciones compitiendo, sobra una.
2. **El vacío es diseño o es error: decide cuál.** Aire arriba del titular,
   marcos con regla y pie anclado = intención. Contenido apretado arriba a la
   izquierda con 40 % de lienzo huérfano = error (así se veía el deck de Anida).
3. **Tokens antes que pantallas.** Nada de tamaños ni colores arbitrarios fuera
   de la escala cerrada de cada lenguaje.
4. **Contenido realista, siempre.** Sin lorem, sin stats inventados, sin
   rankings sin evidencia. Si el dato no está verificado, la pieza no sale.
5. **Si todo es acento, nada es acento.** Un color de acción por bloque; un
   gesto de firma por pieza.
6. **Juzgar contra referencias fuertes, no contra otras piezas de IA.**
   Referencias vivas: textures.dev (textura que reacciona sin gritar),
   Frontier Design / Contra Labs (precisión de benchmark: briefs reales,
   juicio de diseñadores), Baku (campo a sangre, centro quieto, una acción),
   newsletter Boykot v6 (estándar aprobado), portafolio v2 dirección A
   "Papel. Una frase" (la v1 plana fue rechazada por Map).

## Disciplina tipográfica

- Escala cerrada por lenguaje. Interlineado display 0.95–1.02; cuerpo 1.45–1.55.
- `text-wrap: balance` en titulares; quiebres manuales en puntos con sentido
  (concepto completo por línea, nunca "stack / completo" partido).
- Cero huérfanas: la última línea no puede ser una palabra sola ni partir una
  unidad ("120 / px"). Ancho de columna se ajusta antes que forzar la frase.
- Jerarquía por tamaño + peso + tracking, no por cajas. Máximo 3 voces
  tipográficas por pieza (display / texto / monoetiqueta; la serif es
  excepción puntual declarada en MAP SpA).
- Eyebrow mono en mayúsculas con tracking 0.12–0.16 em: firma de archivo,
  no decoración repetida por sección.

## Ritmo y espacio sin vacío muerto

- Márgenes iguales izquierda/derecha, declarados por formato (72 px web MAP,
  64 px lámina 16:9, 24–28 px mail Boykot).
- Escala de espaciado cerrada (8 / 16 / 24 / 32 / 48 / 64 / 72 …). Nada de
  `margin-top: 37px` suelto.
- Reglas (hairlines) eligen dos bordes y se respetan: si una regla llega al
  margen derecho, todas llegan. Pie de lámina anclado al borde inferior.
- En láminas: distribuir filas entre titular y pie (space-evenly o grilla),
  nunca dejar el tercio inferior vacío salvo slide de título marco explícito.

## Que no se vea "AI template" (anti-slop)

Prohibido, textual de Map y verificado en las piezas rechazadas:

- Hero con gradiente genérico, glassmorphism, sombras suaves de plantilla.
- Tarjetas idénticas repetidas como relleno; íconos de librería sin criterio;
  stock genérico; emojis como adorno.
- Palabras serif itálicas como gancho repetido por bloque (fue el gesto
  "aigentic" rechazado en portafolio v2).
- Stats repetidos en tres lugares; segundo CTA compitiendo con el primero.
- Canvas/grilla/toolbar decorativa en la puerta de un sitio personal (v1).

Lo que sí delata mano humana: quiebre de titular pensado, un solo gesto de
firma (punto spray, trazo lima, textura settle), datos con estado y fecha,
números mono en cobalto solo donde hay acción.

## Movimiento y texturas

Sí:
- Texturas sutiles de textures.dev (familia "settle": rayado fino diagonal en
  Producto; cruces "+" y semitono en Boykot) que reaccionan al cursor con
  amplitud baja y se pueden pausar ("Pausar fondo" ya existe en Job Fit y
  Licitación Fit).
- El puntero mueve el fondo, nunca el texto (lección Baku).

No:
- Animación que distraiga del dato; movimiento sin `prefers-reduced-motion`;
  gradiente arcoíris de fondo; textura que baje el contraste del texto.

## Accesibilidad (contraste ≥ AA, medido)

Ratios calculados sobre los tokens entregados:

- MAP: `--tinta`/`--papel` 17,3:1 · `--acento` 6,3 · `--mute` 5,7 ·
  `--mute-2` 8,4 · spray sobre noche 6,2 · cobalto claro sobre noche 7,5.
- Boykot: blanco/`--noche` 17,9 · `--mute-sobre-noche` 11,3 · lima/negro 13,9.
- Producto: `--tinta`/`--papel` 15,3 · `--mute` 5,4 · blanco/`--acento` 4,9 ·
  blanco/`--marino` 13,9. Ojo: `--acento` (#B4552D) sobre papel da 4,22:1,
  así que como texto va solo en tamaños display/negrita; texto chico siempre
  en `--tinta` o `--mute-2`.

Foco visible obligatorio en interactivas; nunca color como único canal de
estado (los chips llevan texto "En producción", no solo color).

## Checklist de revisión (antes de mostrar una pieza)

1. Abrir el PNG real, no juzgar solo el HTML.
2. Zoom 200 %: recortes limpios, sin halos ni fringe, logo con margen de
   seguridad, descendentes sin tocar la línea siguiente, sin notas internas
   filtradas en la pieza (las notas de specimen van fuera de la pieza).
3. Sin desborde horizontal a 1440 / 390 px; sin huérfanas; quiebres con sentido.
4. Una acción por bloque; acento usado una sola vez donde corresponde.
5. Contraste AA en cada par texto/fondo usado.
6. Contenido verificado (claims, precios, estados) y marcado si es ejemplo.
7. Tokens: ninguna variable huérfana en el specimen; fuentes declaradas cargan.

## Referencias

- `in/newsletter/mc-v6.html` + `v6-part*.jpg` — estándar Boykot aprobado.
- `in/portfolio/home.html`, `direcciones-v2.md`, `v2-a-papel.jpg` — v1
  rechazada, dirección A recomendada (aprobación de Map pendiente, ver HUECOS).
- `in/jobfit/baku-home.jpg`, `in/refs/jobfit-baku-redesign.md` — Baku.
- `in/licitacion-fit/lf-list.jpg` — estado actual Producto.
- `in/anida-deck/` — deck de 63 láminas calificado de paupérrimo por Map;
  es el anti-ejemplo de esta base.
- Web (consultada 14-dic): https://textures.dev/ y
  https://contralabs.com/frontierdesign — cargaron correctamente.
