# Lenguaje A — Boykot (retail)

Newsletter, posts, mails y piezas de tienda. Estándar de referencia:
newsletter Cyber v6 (`in/newsletter/mc-v6.html`, renders `v6-part0..4.jpg`),
que Map usa como vara de "taste, look and feel".

> Las reglas de marca de abajo son de `in/brand/marca-boykot-SKILL.md` y
> **no las cambia este documento**. Si este lenguaje y la skill difieren,
> manda la skill.

## Reglas de marca Boykot (vigentes, no negociables)

- "Boykot" en una gráfica = **logo real**
  (`https://boykot-nu.vercel.app/mail/logo-lima.png`) o Agrandir exacta.
  Nunca fuente sustituta. Si falta el asset, parar y pedirlo. En el specimen,
  el logo es un placeholder rotulado del asset, deliberadamente.
- Lima **#D4F000** + negro **#101820**. NO magenta (rosa solo Copic Award).
- Motivo de cruces "+". En mails, lima en **una sola cosa**: el CTA.
- Firma **"— Boykot Crew"**, jamás "Mario".
- Claims verificados en el sitio del fabricante antes del copy. Precios del
  catálogo web (`products-index.json`); no mezclar con precios de MELI salvo
  pedido expreso. (Los precios del specimen son de ejemplo y están rotulados.)
- Flujo: plan → GO de Map → generar → contact sheet → correcciones. Nada se
  publica sin GO.

## Identidad

Noche `#101820` a sangre, cruces "+" tenues, semitono de puntos arriba,
titular condensado pesado en mayúsculas, etiquetas Courier como archivo de
tienda. El lima es el encendido: si prenden dos cosas, no prende ninguna.

## Paleta (tokens.css, extraída de mc-v6.html)

| Token | Valor | Uso |
|---|---|---|
| `--noche` | #101820 | Fondo maestro (241 usos en v6) |
| `--papel` | #FFFFFF | Texto sobre noche, banner invertido |
| `--papel-hueso` | #E6E8E0 | Fondos claros puntuales |
| `--acento` | #D4F000 | En mail: solo el CTA (2 usos en 82 KB de v6) |
| `--mute` / `--mute-sobre-noche` | #5B6168 / #C9CED3 | Secundarios |
| `--linea` | #C9CED3 | Bordes de card sobre noche |

Proporción en mail: noche ~85 %, blanco ~12 %, lima ~3 % (un botón).

## Tipografía y pareo

- Titular real: **Agrandir exacta** (web/post) — es marca, no una fuente más.
- En mail, los clientes no cargan webfonts de forma fiable: v6 usa
  `Helvetica, Arial` en negrita/mayúsculas con tracking apretado como
  fallback honesto (`--f-display-mail: "Arial Narrow", Helvetica, Arial`).
  En el specimen el titular se renderiza con Archivo/Arial Narrow solo como
  **aproximación visual del fallback**, no como titular de marca.
- Etiquetas, fechas, precios secundarios y tokens: **Courier New**
  (83 usos en v6, es la voz de archivo de la tienda).
- Cuerpo de mail: Helvetica/Arial 15 px, lh 1.45 (tamaños reales de v6:
  10/13/15/20/22 px).

## Escala, grilla y espaciado

Mail: ancho 600–640 px, padding 24–28 px, cards en 3 columnas en desktop que
apilan en móvil. Titular 44–64 px condensado, eyebrow Courier 13 px con
tracking 0.16 em y motivo "+" entre palabras. Banner de oferta a sangre
(blanco sobre noche o noche sobre blanco; el lima queda para el CTA).

## Texturas y movimiento

- Cruces "+" en grilla muy tenue sobre la noche (CSS en `tokens.css`).
- Franja de **semitono** de puntos arriba del mail (como en v6).
- Sin animación en mail (los clientes la bloquean). En web/post: nada que
  compita con el producto; el grano lo pone la foto real.

## Componentes

- **Card de producto:** foto real arriba (nunca placeholder en pieza final),
  nombre en condensada mayúsculas, una línea de descripción verificada,
  precio tachado + precio web en Courier.
- **Etiqueta/chip:** Courier 11–13 px, borde fino; para campaña/fecha/sorteo.
- **Hero:** eyebrow Courier con "+", titular condensado 2 líneas, fecha en
  Courier, banner de % a sangre. Una sola promesa numérica por pieza y que
  los productos mostrados la sustenten.
- **CTA:** pill lima, texto noche en condensada mayúsculas. Es **la** cosa
  lima del mail.
- **Bloque de datos:** fecha/plazo/descuento en Courier; nada de stats inventados.

## Do's y don'ts propios

Sí: foto real recortada limpia · precio de catálogo · claim chequeado en el
fabricante · firma Boykot Crew · QR completos sin cropear.
No: logo tipeado con fuente sustituta · magenta · lima en logo + banner +
botón a la vez en un mail · "Mario" firmando · inventar % o claims (caso
Acrea: pigmento opaco, marca plano, no acuarelable).

## Adaptación por formato

- **Email 600 px:** como el specimen (`boykot/specimen.html`, columna
  centrada; al leer en 1440 se ve el mail, no un diseño web).
- **Web:** Agrandir exacta o logo; mismos colores; el lima puede ir en CTA +
  precio de oferta como máximo, nunca en fondo completo.
- **Móvil 390:** cards apiladas, titular re-quebrado, CTA full-width.
- **Post IG (variante A-social, no lenguaje nuevo):** lienzo 1080×1350,
  titular Agrandir, cruces y semitono, logo real con margen de seguridad;
  en carrusel, una idea por lámina y el CTA lima solo en la última. La regla
  "lima en una sola cosa" es de mail; en post rige la proporción (lima ≤5 %).

## Qué NO es este lenguaje

No es MAP SpA con lima: acá no hay cobalto, ni spray, ni Bricolage, ni firma
personal. Ver `../SEPARACION-MARCAS.md`.
