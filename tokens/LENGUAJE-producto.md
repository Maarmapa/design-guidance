# Lenguaje C — Herramientas de producto (Job Fit / Licitación Fit)

UI de trabajo: alguien viene a medir un calce y a decidir rápido. Densa en la
herramienta, quieta en la puerta. Referencia: rediseño Baku
(`in/refs/jobfit-baku-redesign.md`, capturas en `in/jobfit/baku-*.jpg`,
`in/licitacion-fit/lf-*.jpg`).

## Identidad en pocas líneas

Papel cálido con textura settle que reacciona al cursor y se pausa; centro
quieto con una frase serif y una sola acción; debajo, fichas planas y
legibles con score, plazo y monto. El color vive en el campo, no en los botones.

## Paleta (tokens.css)

| Token | Valor | Uso |
|---|---|---|
| `--papel` | #F3EDE6 | Fondo cálido |
| `--papel-claro` | #FBF8F3 | Header, superficies de trabajo |
| `--papel-hondo` | #E9DDD2 | Tracks, fondos hundidos |
| `--tinta` | #1C1714 | Texto principal |
| `--mute` | #6B5E52 | Secundario (5,4:1) |
| `--acento` | #B4552D | Arcilla: acción, score, subrayado de CTA. Como texto solo display/negrita (4,2:1 sobre papel); botón con blanco da 4,9:1 |
| `--marino` | #1E2B4D | Campo difuso y dato secundario; nunca acción principal |
| `--oro` | #C9A227 | Hilo decorativo mínimo del campo Baku |

## Tipografía y pareo

- Display: **Young Serif** para la frase de puerta ("Mide cuánto calzas con
  el cargo.") y el nombre del producto. Fallback Georgia.
- Herramienta: **Schibsted Grotesk** (UI y cuerpo 16 px, lh 1.5).
- Metadatos: mono del sistema (`ui-monospace`), scores y estados.
- Fuentes vía Google Fonts con fallback; no hay woff2 locales en la evidencia.

## Escala, grilla y espaciado

Puerta: columna centrada ≤760 px, titular 72–84 px en 3 líneas con quiebre
manual. Herramienta: ancho máx. 1180 px, grilla de cards 3 columnas, tabla
de fichas a ancho completo. Radio 14 px en cards (único lenguaje con radio
suave; el tacto es papel, no terminal).

## Texturas y movimiento

- Textura **settle**: rayado fino diagonal al 3,5 % sobre el papel, en la
  puerta y el header. Reacciona al cursor con amplitud baja (Baku: el puntero
  mueve el fondo, no el texto; hay control "Pausar fondo").
- Campos difusos arcilla/marino desenfocados rodeando el centro, sin tocar
  la legibilidad.
- `prefers-reduced-motion`: fondo quieto, sin WebGL. En móvil la textura
  queda estática por diseño.

## Componentes

- **Hero de puerta:** marca (dos círculos), titular serif, bajada de 2–3
  líneas, **un** CTA-enlace subrayado en arcilla, microcopy de confianza
  ("Sin cuenta. Tu CV se lee en memoria y no se guarda.").
- **Card/ficha:** fondo blanco plano, borde `--linea`, score serif grande
  arriba a la derecha, organización en mono, título 20 px, meta con plazo y
  monto separados por hairline, barra de calce, botón alineado al pie.
  Nada de sombras duras de offset (se quitaron en el rediseño Baku).
- **Chip/filtro:** pill con borde tinta; activo = relleno tinta. Estados
  completos: vacío, carga y error visibles (checklist que Map pidió auditar).
- **Bloque de datos / tabla:** cabecera mono, filas con hairline, estado
  siempre como texto ("Para revisar", "Con brecha", "Descartada").
- **Botón/CTA:** arcilla con blanco es la acción primaria única; marino solo
  para acción secundaria de lectura ("Ver ficha" alterna, nunca compite).

## Do's y don'ts propios

Sí: una acción por pantalla en la puerta · textura pausable · herramienta
plana y densa · score con explicación (fortalezas/brechas), no solo número.
No: dial oscuro ni sombra dura sobre el papel · magenta/cian de Baku copiados
como marca (se tomó el tacto, no la paleta) · gradiente hero genérico ·
bloquear la puerta con formularios antes de la frase.

## Adaptación por formato

- **Web 1440:** puerta centrada + Explorer en 3 columnas (ver specimen).
- **Móvil 390:** puerta igual (centro quieto), fichas apiladas, filtros en
  hoja inferior; la textura queda quieta.
- **Consola/Mapa de calce:** mismos tokens; densidad mayor, serif solo en
  titulares de sección, nunca en datos.

## Nota de evidencia

Job Fit y Licitación Fit comparten este lenguaje tal cual en las capturas
(`baku-home.jpg`, `lf-list.jpg`): misma puerta, misma textura, misma serif.
Son dos productos, un lenguaje. Si Licitación diverge en el futuro (datos
públicos más densos), se documenta como variante de tabla, no como lenguaje.
