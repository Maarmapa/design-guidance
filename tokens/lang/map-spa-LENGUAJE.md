# Lenguaje B — MAP SpA / Aigentic OS

Consultoría, decks, propuestas, portafolio y documentos profesionales de
Mario Maldonado. Prioridad inmediata: deck de la entrevista de Anida
(miércoles 16-dic 09:00, por Teams), a rediseñar de 63 a ~25–30 láminas con
este lenguaje (ejemplo en `specimen-16x9.png`).

## Identidad en pocas líneas

Papel plano, tinta casi negra, una frase grande con quiebre pensado y
evidencia en filas. El cobalto actúa (acción, número, foco); el spray firma
una vez por pieza. Sin canvas de laboratorio, sin cards de plantilla.

## Paleta (tokens.css)

| Token | Valor | Uso | Proporción aprox. |
|---|---|---|---|
| `--papel` | #F1F2F2 | Fondo estándar | 60 % |
| `--papel-calido` | #F7F6F2 | Solo variante web/portafolio (v2 Papel) | — |
| `--noche` / `--tinta` | #0C0D0F | Texto, bordes, láminas oscuras | 25 % |
| `--acento` | #2347D9 | Acción, números de fila, foco | 7 % |
| `--acento-ink` | #7D9DFF | Cobalto solo sobre `--noche` | <1 % |
| `--spray` | #FF5A1F | **Un** gesto por pieza (punto, palabra serif, regla corta) | 1–2 % |
| `--linea` | #D3D7DC | Hairlines, tablas | 5 % |
| `--ok` | #137A48 | Estado en producción (siempre con texto) | <1 % |

## Tipografía y pareo

- Display: **Bricolage Grotesque** 800, tracking −0.02 a −0.03 em, lh 0.98.
- Texto: **IBM Plex Sans** 400/500/600.
- Metadatos: **IBM Plex Mono** 400/500, eyebrow 12–13 px tracking 0.14 em.
- Serif itálica puntual: **Newsreader** itálica, máximo una frase por pieza
  (en el titular o una cita). Nunca como gancho repetido por sección: ese fue
  el gesto aigentic rechazado en la ronda v2 del portafolio.
- Fuentes: Google Fonts con fallback `system-ui`/`Georgia`. En
  `in/portfolio/fonts-list.txt` están los woff2 locales esperados
  (`bricolage-grotesque-latin-*-normal.woff2`, `ibm-plex-*-latin-*.woff2`,
  `newsreader-latin-*-italic.woff2`), pero **no venían los archivos** en
  `in/` (y `in/portfolio/fonts.css` llegó corrupto: es un HTML ajeno guardado
  como CSS). Ver HUECOS.md. En producción propia: alojar esos woff2 en
  `fonts/` y declarar `@font-face` como en `in/portfolio/home.html`.

## Escala tipográfica (16:9, cerrada)

120 display · 84 H1 · 56 H2 · 36 H3 · 30 lede · 22 cuerpo · 16 small · 13 eyebrow.
Nada bajo 22 px en cuerpo de lámina: es para compartir pantalla por Teams.

## Grilla y espaciado

Margen 64 px en lámina, 72 px en web 1440. Espaciado en múltiplos de 8.
Filas de tabla con padding 16–20 px y hairline inferior; una regla fuerte
(2 px tinta) solo bajo el titular de sección o sobre los datos.

## Texturas y movimiento

Ninguna textura de fondo en deck/documento. En web (variante B-web) se admite
solo el punto spray o la regla corta como gesto; cero gradientes, cero blur.
Transiciones sobrias entre láminas/secciones (fade corto), siempre con
`prefers-reduced-motion`.

## Componentes

- **Hero/lámina de título:** eyebrow mono cobalto, titular 84–120 px en 2
  líneas máximo, lede ≤30 px con **un** tramo en negrita (la tesis), fila de
  datos o stats anclada entre titular y pie, pie mono con hairline.
- **Bloque de datos:** número Bricolage 56–64 px + explicación en 2 líneas;
  acento solo en el primer número o en el gancho, no en los cuatro.
- **Tabla/lista (índice):** tabla HTML semántica, Nº en mono cobalto, título
  Bricolage, qué pasó, estado como texto ("En producción" / "Documentado"),
  nunca solo color ni un año genérico vacío.
- **Chip/etiqueta:** mono 12 px, borde 1.5 px tinta u ok, pill. Solo para estado.
- **CTA:** enlace cobalto subrayado 3 px con offset 6 px, o botón pill tinta
  único por pantalla. El spray nunca es un botón más compitiendo.
- **Card:** evitar. Si hace falta agrupar, hairlines y columnas, no cajas con
  sombra.

## Do's y don'ts propios

Sí: una frase por lámina · evidencia con estado · quiebre manual del titular ·
pie siempre presente · fondo plano con intención.
No: fondo blanco perdido con contenido arriba a la izquierda · letra chica ·
serif itálica por bloque · hero oscuro con tarjeta specimen (v1 rechazada) ·
azul en todo (titular + CTA + etiquetas a la vez).

## Adaptación por formato

- **16:9 1920×1080:** escala de arriba, margen 64, filas distribuidas entre
  titular y pie. Ver `specimen-16x9.png` (2 láminas, `slides-ejemplo.html`).
- **Web 1440:** titular ≤112 px, ancho de texto 680–760 px, una pantalla =
  una unidad (titular + bajada + franja de casos). Ver variante B-web abajo.
- **Móvil 390:** titular con quiebre manual re-hecho (no el de desktop
  encogido), márgenes 20–24 px, tabla vuelve a filas apiladas, sin overflow.
- **Documento:** misma paleta/tipo, cuerpo 17–18 px, tablas semánticas; la
  serif itálica solo para la cita destacada.

## Variantes (no lenguajes nuevos)

- **B-web (portafolio maarmapa + Aigentic OS web):** mismos tokens; fondo
  `--papel-calido`, sin escala 16:9 (titular web 80–112 px), hero de una
  frase estilo v2-A "Papel". Evidencia: la v1 (hero oscuro + canvas + cards)
  fue rechazada por Map; v2-A es la recomendación del informe `direcciones-v2.md`
  y está en `v2-a-papel.jpg`. **Su aprobación final por Map no consta en la
  evidencia: no la doy por hecha (ver HUECOS.md).** Aigentic OS web aún
  arrastra bandas aigentic rechazadas: debe migrar a esta variante.
- **B-editorial (escritos/Substack):** `--papel-calido`, cuerpo en Plex Sans
  18 px lh 1.6, Newsreader solo en cita inicial; mono solo en metadatos.

## Changelog respecto de los tokens provisionales del box

1. `--mute` desdoblado en `--mute` (5,7:1) y `--mute-2` #43464C (8,4:1) para
   texto chico crítico.
2. Agregado `--papel-calido` #F7F6F2 (v2 Papel) sin reemplazar `--papel`.
3. Newsreader restringida a una frase por pieza (antes: itálica como recurso
   general); documentado arriba por el rechazo v2.
4. Sin cambios de color en cobalto/spray/papel/tinta ni en la escala 16:9:
   la evidencia (`portfolio/home.html`) los respalda tal cual.
