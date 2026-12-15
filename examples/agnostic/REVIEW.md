# REVIEW — galería agnóstica

## Método y una advertencia honesta

`skills/ui-review/` **no existe en este repo público**: el `.gitignore` incluye la línea
`ui-review/` y la skill nunca se publicó (package.json y el README principal la mencionan,
pero los archivos no están). Por eso esta revisión usa herramientas propias:

1. **`examples/agnostic/check.mjs`** (Playwright + axe-core ya instalados): por pieza y por
   vista (1440 / 390) mide desborde horizontal (`scrollWidth`), 404 y errores de consola,
   violaciones axe WCAG 2/2.1/2.2 AA, objetivos táctiles menores de 24 px y foco visible
   al tabular. Resultado final: **0 hallazgos en las 38 capturas** (`check-results.json`).
2. **Revisión visual de cada PNG** como director de arte, en 3 rondas (hojas de contacto
   por lenguaje + piezas individuales conflictivas). Abajo: qué se corrigió.
3. **Rúbrica propia 0–3 sobre los 11 principios de `guidance/`** (01 jerarquía,
   02 tipografía, 03 espaciado, 04 color, 05 movimiento, 06 formularios, 07 estados,
   08 mobile-first, 09 accesibilidad, 10 rendimiento, 11 antipatrones). 3 = cumple sin
   observaciones; 2 = cumple con detalle menor; 1 = cumple a medias; 0 = no cumple.
   Lo no aplicable se marca «–» y el total se expresa sobre el máximo aplicable.
   No es la rúbrica de la skill ui-review (no publicada): es una adaptación declarada.

## Puntajes por pieza

| Pieza | Jer | Tip | Esp | Color | Mov | Form | Estados | Mobile | Acces | Rend | Anti | Total |
|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A hero-landing | 3 | 2 | 2 | 3 | 2 | – | – | 3 | 3 | 3 | 2 | 23/27 |
| A oferta | 3 | 2 | 2 | 3 | 2 | – | – | 3 | 3 | 3 | 2 | 23/27 |
| A grilla | 2 | 2 | 3 | 3 | 2 | – | – | 3 | 3 | 3 | 1 | 22/27 |
| A formulario | 3 | 3 | 2 | 3 | 2 | 3 | 2 | 3 | 3 | 3 | 2 | 29/33 |
| A newsletter-email | 3 | 2 | 3 | 3 | 3 | – | – | 2 | 3 | 3 | 2 | 24/27 |
| A post-instagram | 3 | 2 | 2 | 3 | 3 | – | – | 1 | 3 | 3 | 2 | 22/27 |
| B hero-landing | 3 | 3 | 2 | 3 | 2 | – | – | 3 | 3 | 3 | 2 | 24/27 |
| B oferta | 3 | 3 | 3 | 3 | 2 | – | – | 3 | 3 | 3 | 2 | 25/27 |
| B grilla | 3 | 3 | 3 | 3 | 2 | – | – | 3 | 3 | 3 | 2 | 25/27 |
| B formulario | 3 | 3 | 2 | 3 | 2 | 3 | 2 | 3 | 3 | 3 | 2 | 29/33 |
| B deck-01 | 3 | 3 | 2 | 3 | 2 | – | – | 1 | 3 | 3 | 2 | 22/27 |
| B deck-02 | 3 | 3 | 3 | 3 | 2 | – | – | 1 | 3 | 3 | 2 | 23/27 |
| B deck-03 | 2 | 3 | 2 | 3 | 2 | – | – | 1 | 3 | 3 | 2 | 21/27 |
| C hero-landing | 3 | 3 | 2 | 3 | 2 | – | – | 3 | 3 | 3 | 2 | 24/27 |
| C precios | 3 | 3 | 3 | 3 | 2 | – | – | 3 | 3 | 3 | 2 | 25/27 |
| C grilla | 3 | 3 | 3 | 3 | 2 | – | 2 | 3 | 3 | 3 | 2 | 27/30 |
| C formulario | 3 | 3 | 2 | 3 | 2 | 3 | 2 | 3 | 3 | 3 | 2 | 29/33 |
| C dashboard | 3 | 3 | 3 | 2 | 2 | – | 3 | 3 | 3 | 3 | 2 | 27/30 |
| Index galería | 3 | 2 | 2 | 3 | 2 | – | – | 2 | 3 | 3 | 2 | 22/27 |

Lectura honesta: ninguna pieza llega a «tercio perfecto» (Anti = 2 en casi todo) porque
son plantillas *de demostración* sin fotografía de producto: la estructura se reconoce
como molde aunque el contenido sea ficticio y la composición esté trabajada. El Mobile = 1
de decks/post no es un rediseño responsive: es el formato fijo escalado a 390, como pide
la tarea; a ese tamaño la microtipografía de lámina queda bajo el mínimo legible.

## Qué se corrigió (3 rondas visuales + checker)

Ronda 1 (desktop):
- A hero: el tercio derecho era vacío negro → se agregó un póster de oferta como segundo
  foco; el titular decía «Tres cosas» habiendo dos bloques → «Dos promesas…».
- A grilla: los titulares de bloque se recortaban arriba (line-height + flex-end) → bloque
  centrado con padding; el copy prometía «foto de color» → «bloque de color»; se agregó
  acción «Pedir esta pieza» a cada tarjeta.
- A formulario: la opción del select se truncaba → texto más corto.
- B deck-02: las barras colapsaban a una franja (altura % sin padre con alto y flex-shrink)
  → wrapper flex con altura real; mayo (57) ahora supera a abril (48) y enero (20) queda
  bajo; se agregó la anotación del dato destacado.
- B deck-01/03: contenido pegado arriba-izquierda → distribución `space-evenly`, número
  gigante a la derecha y bajada/frase ancladas a la derecha.
- A post 1080×1350: centro vacío → tres bloques de especificación que ocupan el centro
  (`flex:1`); se corrigió un dato confuso (480 g ≈ 17 oz, no 14 oz) → tercer bloque «CRUDO».
- C hero: derecha vacía → panel de vista previa de la lista, estirado al alto del hero
  con una cuarta fila.

Ronda 2 (móvil):
- A newsletter: en móvil las 3 columnas de precios se leían como una sola cadena → media
  query que apila cada precio en su propia línea.
- A oferta / C precios: la meta del precio quedaba huérfana («…/ persona al / mes») →
  meta en bloque propio bajo el monto.
- C grilla: conteos imposibles (Todas 12 con 31 terminadas) → Todas 42 = 5+4+2+31.
- Formularios A y C: checkbox de consentimiento pre-marcado → desmarcado; C traía plan
  pago preseleccionado con botón «Crear cuenta gratis» → parte en Starter $0.
- Index: el titular de 72 px inline monopolizaba la primera pantalla móvil → token
  `--t-h1` con ancho máximo; el grupo A ahora se asoma en el primer scroll.

Ronda 3 (checker):
- Checkboxes de 13 px de ancho → objetivo de 44×44 (token `--target-movil`).
- Enlace «Date de baja» del correo con alto 15 px → 24+ px con padding inline.
- Contraste axe en C: la píldora de aviso usaba `--aviso` como texto (4,42:1) → texto en
  `--acento-texto-chico` (derivado ya declarado en tokens, ≈6,4:1), borde en `--aviso`.
- Falso positivo del checker en piezas sin elementos enfocables (post y decks): ahora se
  reporta como «sin elementos enfocables», no como falla de foco.

## Verificaciones finales

- `check.mjs`: 0 hallazgos en 38/38 (overflow, red/consola, axe AA, targets ≥24, foco).
- Grep de marcas: 0 coincidencias de marcas reales en el contenido; la única aparición de
  la palabra del lenguaje A es la ruta de import obligada `../../../tokens/<lenguaje-A>.css`
  en `a-editorial/ejemplo.css` (nombre de archivo de tokens existente, no contenido).
- Grep de voseo/usted: 0 coincidencias. Copy en español chileno con tú.
- Variables: las 70 variables `var(--…)` usadas existen en los CSS de tokens del repo;
  0 hex fuera del correo (donde los hex son los valores de token inline, necesarios en email).
- Rutas: sin 404 en consola de Playwright al capturar (fuentes y tokens resuelven).

## Pendiente / límites declarados

- `skills/ui-review/` sigue sin publicarse en el repo por el `.gitignore` (`ui-review/`):
  Map debe decidir si se levanta esa línea y se publica la skill, o si esta carpeta queda
  como su reemplazo público. No se tocó ni `skills/` ni `.gitignore` en esta tarea.
- Sin fotografía de producto (por diseño de la tarea): las piezas A se resuelven con
  bloques de color y tipo; en producción real esos bloques serían foto real recortada.
- Los decks y el post no tienen rediseño móvil: su captura a 390 es el formato fijo
  escalado (la microtipografía de lámina queda chica, como se declara arriba).
- El estado de validación de los formularios es estático (error de correo ya renderizado
  junto al campo, con `aria-invalid`/`aria-describedby`); no hay JS de validación.
- El botón «Pausar fondo» de C hero es el control visible de la ficha settle; en este
  ejemplo estático la textura ya nace quieta (sin WebGL), el botón declara el contrato.
