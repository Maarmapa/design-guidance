# Lenguaje A — Boykot (retail) — v2

Estado: **PROPUESTA v2**. La v1 (`in/design-system-v1/boykot/LENGUAJE.md`) sigue vigente hasta que Map apruebe por pieza en `../CAMBIOS-v1-a-v2.md`. Este documento es el lenguaje completo: las reglas de marca no se tocan.

## Cambios vs v1 (resumen; detalle y evidencia en CAMBIOS-v1-a-v2.md)

- **A1 — Semitono/cruces con ficha de trama v2 y still exportable.** El semitono deja de ser «una franja arriba» de memoria y pasa a ficha medida (paso, diámetro, opacidad, sin lima). En mail entra como still PNG/CSS estático; nada de WebGL ni MP4 (los clientes bloquean motion).
- **A2 — Cantera de póster histórico como gramática de composición** (titular condensado grande, bloque de datos con hairline, una frase de oferta) para social 1080×1350 y banners. Es composición, no nostalgia: cada pieza sigue con una sola promesa numérica sustentada por los productos mostrados.
- **A3 — Grano/halftone medido en vez de gradiente sobre foto.** Si una foto necesita atmósfera, se trata con la ficha de trama; el swirl/degradé como fondo por defecto queda fuera (es el hero genérico de la lista negra v1).
- **A4 — Limitaciones de mail declaradas en el lenguaje** (sin webfonts confiables, sin motion confiable, fallback Arial Narrow/Helvetica honesto) — ya implícito en v1, ahora explícito como regla de producción.
- **Sin cambio:** logo real o Agrandir exacta (nunca sustituto presentado como real; el specimen usa placeholder rotulado del asset `logo-lima.png`), lima #D4F000 + noche #101820, sin magenta, lima solo en el CTA del mail, firma «— Boykot Crew», claims verificados en el fabricante, precios del catálogo web, QR completos sin cropear, nada se publica sin GO de Map.

## Reglas de marca Boykot (vigentes, no negociables)

- «Boykot» en una gráfica = **logo real** (`https://boykot-nu.vercel.app/mail/logo-lima.png`) o Agrandir exacta. Nunca fuente sustituta. Si falta el asset, parar y pedirlo. En el specimen, el logo es un placeholder rotulado del asset, deliberadamente.
- Lima **#D4F000** + negro **#101820**. NO magenta (rosa solo Copic Award).
- Motivo de cruces «+». En mails, lima en **una sola cosa**: el CTA.
- Firma **«— Boykot Crew»**, jamás «Mario».
- Claims verificados en el sitio del fabricante antes del copy. Precios del catálogo web (`products-index.json`); no mezclar con precios de MELI salvo pedido expreso. (Los precios del specimen son de ejemplo y están rotulados.)
- Flujo: plan → GO de Map → generar → contact sheet → correcciones. Nada se publica sin GO.

> Si este lenguaje y la skill de marca difieren, manda la skill. Este documento no cambia ninguna regla de marca.

## Identidad

Noche `#101820` a sangre, cruces «+» tenues, semitono de puntos arriba, titular condensado pesado en mayúsculas, etiquetas Courier como archivo de tienda. El lima es el encendido: si prenden dos cosas, no prende ninguna. *(v1, sin cambio)*

## Paleta (tokens.css, extraída de mc-v6.html)

| Token | Valor | Uso |
|---|---|---|
| `--noche` | #101820 | Fondo maestro (241 usos en v6) |
| `--papel` | #FFFFFF | Texto sobre noche, banner invertido |
| `--papel-hueso` | #E6E8E0 | Fondos claros puntuales |
| `--acento` | #D4F000 | En mail: solo el CTA (2 usos en 82 KB de v6) |
| `--mute` / `--mute-sobre-noche` | #5B6168 / #C9CED3 | Secundarios |
| `--linea` | #C9CED3 | Bordes de card sobre noche |

Proporción en mail: noche ~85 %, blanco ~12 %, lima ~3 % (un botón). *(v1, sin cambio)*

**v2 — Derivados permitidos (sin crear grises nuevos por elemento):** bordes y fondos de card se derivan de `--noche`/`--papel` con `color-mix` en porcentajes fijos declarados en `tokens-v2.css` (p. ej. superficie de card = papel al 4 % sobre noche; línea tenue = papel al 14 %). Todo derivado que lleve texto se re-mide: el texto sobre noche va en blanco (17,9:1) o en `--mute-sobre-noche` (11,3:1), nunca en un gris derivado sin medir. Procedencia: regla de base v2 § Color — https://www.w3.org/TR/css-color-5/ (verificado).

## Tipografía y pareo

- Titular real: **Agrandir exacta** (web/post) — es marca, no una fuente más. *(v1)*
- En mail, los clientes no cargan webfonts de forma fiable: v6 usa `Helvetica, Arial` en negrita/mayúsculas con tracking apretado como fallback honesto (`--f-display-mail: "Arial Narrow", Helvetica, Arial`). En el specimen el titular se renderiza con Archivo/Arial Narrow solo como **aproximación visual del fallback**, no como titular de marca. *(v1; v2 lo explicita como limitación de producción — A4)*
- Etiquetas, fechas, precios secundarios y tokens: **Courier New** (83 usos en v6, es la voz de archivo de la tienda). *(v1)*
- Cuerpo de mail: Helvetica/Arial 15 px, lh 1.45 (tamaños reales de v6: 10/13/15/20/22 px). *(v1)*
- **v2:** `text-wrap: balance` en titular web/post (nunca en mail, donde el motor manda); escala cerrada 64/44/28/20/15 sin tamaños intermedios inventados. Procedencia: base v2 § Tipografía — https://linear.app (inspeccionado en el estudio).

## Escala, grilla y espaciado

Mail: ancho 600–640 px, padding 24–28 px, cards en 3 columnas en desktop que apilan en móvil. Titular 44–64 px condensado, eyebrow Courier 13 px con tracking 0.16 em y motivo «+» entre palabras. Banner de oferta a sangre (blanco sobre noche o noche sobre blanco; el lima queda para el CTA). *(v1, sin cambio)*

## Texturas y movimiento — ficha v2

- Cruces «+» en grilla muy tenue sobre la noche (paso 32 px, blanco al 4,5 %).
- Franja de **semitono** de puntos arriba del mail (como en v6): **paso 9 px, punto Ø ≈3,2 px** (`radial-gradient` en v1 medía 1,6 px de radio = 3,2 px de diámetro), tinta sobre hueso o blanco tenue sobre noche según pieza. La ficha completa está en `../base-v2/00-taste-base-v2.md` § Texturas.
- **v2 (A1): el semitono es un still.** En mail se entrega como imagen PNG a la resolución del banner o como CSS estático sin capas externas; en social como fondo rasterizado al exportar. Nada de WebGL, MP4 ni `background-clip` exótico en mail: el cliente lo bloquea o lo recorta. La trama **nunca lleva lima**: el fondo es noche/papel; el lima sigue siendo solo el CTA. — Procedencia: still exportable de los catálogos de shaders registrados en `bookmarks-analysis.md` §4.3.31–32 (scrolltide/backgrounds.supply) + criterio propio (limitación de mail). Esos dominios no están en las 97 verificadas de `referencias.csv`; se citan como registro del estudio, no como evidencia del CSV. Declarado así a propósito.
- **v2 (A3): sobre foto de producto, grano/halftone medido, no gradiente.** El degradé swirl/aurora como fondo por defecto queda fuera: es el «hero con gradiente genérico» de la lista negra v1 y nadie lo muestra con contraste medido. Si una pieza social necesita atmósfera sobre foto, se aplica la ficha de trama (paso/diámetro/opacidad declarados) y se re-mide el contraste del texto encima. — Procedencia: regla v1 + `bookmarks-analysis.md` §5 (modas) + criterio propio.
- Sin animación en mail (los clientes la bloquean). En web/post: nada que compita con el producto; el grano lo pone la foto real. *(v1; v2 agrega: el «movimiento» del mail es secuencial —orden de bloques— y no se persigue interacción donde el cliente la bloquea.)*

## Gramática de póster (v2 — A2)

Cantera histórica barrio-comercial, no plantilla: **titular condensado grande en 1–2 líneas con quiebre pensado + bloque de datos con hairline (fecha, plazo, % con su sustento) + una frase de oferta**. Es la estructura de los pósters de carrera/Olivetti registrados como cantera en el estudio de bookmarks (§3 H8: pósters GP, Olivetti, Batchelder 1910) leída como primitivas de composición para social y banners. Procedencia: `bookmarks-analysis.md` §3-H8 y §7.2.2 (fuente: tu archivo de bookmarks; los enlaces `t.co` de oct-nov no se expandieron en aquella pasada — se declara, no se afirma su destino).

Reglas de uso:
- Una sola promesa numérica por pieza, sustentada por los productos visibles (el % mayor tiene que existir en la grilla; si no, se baja el titular, no se infla el número).
- El bloque de datos va con hairlines que llegan al margen; ningún dato suelto flotando.
- En carrusel: una idea por lámina; el CTA lima solo en la última (proporción v1: lima ≤5 % del lienzo).

## Componentes

- **Card de producto:** foto real arriba (nunca placeholder en pieza final), nombre en condensada mayúsculas, una línea de descripción verificada, precio tachado + precio web en Courier. *(v1)*
- **Etiqueta/chip:** Courier 11–13 px, borde fino; para campaña/fecha/sorteo. *(v1)*
- **Hero:** eyebrow Courier con «+», titular condensado 2 líneas, fecha en Courier, banner de % a sangre. *(v1, con la gramática de póster v2 de arriba)*
- **CTA:** pill lima, texto noche en condensada mayúsculas. Es **la** cosa lima del mail. *(v1)*
- **Bloque de datos:** fecha/plazo/descuento en Courier; nada de stats inventados. *(v1)*
- **v2 — Notas de producción fuera de la pieza.** El specimen rotula fuera del bloque de mail (panel de anotación separado) qué es ejemplo y qué asset falta; ningún texto de brief («precio verificado», «sin sustituto») se escribe como copy visible dentro de la pieza de cliente. Es la lección del specimen v1, donde las notas de producción se leían como copy. — criterio propio.

## Do's y don'ts propios

Sí: foto real recortada limpia · precio de catálogo · claim chequeado en el fabricante · firma Boykot Crew · QR completos sin cropear. *(v1)*
No: logo tipeado con fuente sustituta · magenta · lima en logo + banner + botón a la vez en un mail · «Mario» firmando · inventar % o claims (caso Acrea: pigmento opaco, marca plano, no acuarelable). *(v1)*
**v2:** No: gradiente swirl sobre foto como atmósfera por defecto · WebGL/MP4 en mail · trama con lima · notas de brief dentro de la pieza.

## Adaptación por formato

- **Email 600 px:** columna centrada sobre fondo neutro de lectura del specimen; la pieza es el bloque de 600 px, no la pantalla de 1440. *(v1)*
- **Web:** Agrandir exacta o logo; mismos colores; el lima puede ir en CTA + precio de oferta como máximo, nunca en fondo completo. *(v1)*
- **Móvil 390:** cards apiladas, titular re-quebrado, CTA full-width. *(v1)*
- **Post IG (variante A-social, no lenguaje nuevo):** lienzo 1080×1350, titular Agrandir, cruces y semitono, logo real con margen de seguridad; en carrusel, una idea por lámina y el CTA lima solo en la última. La regla «lima en una sola cosa» es de mail; en post rige la proporción (lima ≤5 %). *(v1)*

## Qué NO es este lenguaje

No es MAP SpA con lima: acá no hay cobalto, ni spray, ni Bricolage, ni firma personal. Ver `../SEPARACION-MARCAS.md` en v1 (vigente). *(v1, sin cambio)*
