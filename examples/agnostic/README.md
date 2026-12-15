# Galería agnóstica — ejemplos sin marca

Dieciocho piezas ficticias que demuestran lo que se puede lograr con el sistema v2
(tokens + guidance), sin ninguna marca real. Cada lenguaje usa su CSS de tokens del repo,
con un `ejemplo.css` mínimo por carpeta que solo usa variables de esos tokens.

| Lenguaje | Marca ficticia | Cuándo usarlo |
|---|---|---|
| **A — editorial/calle** (`a-editorial/`) | Calle Norte | Venta y difusión: landing con oferta, precios, grilla de productos, pedido, correo y pieza social vertical. |
| **B — estudio/consultora** (`b-estudio/`) | Acme Studio | Presentar y defender: propuesta comercial, portafolio de casos, brief de contacto y decks 16:9. |
| **C — producto** (`c-producto/`) | Northwind | Herramientas de uso diario: precios, lista de trabajo, alta con validación y panel con tabla y estados. |

Piezas por carpeta: `hero-landing.html`, oferta/precios/servicios, grilla, formulario y,
según el lenguaje, correo (A), post 1080×1350 (A), decks 16:9 de 1920×1080 (B) y
dashboard con estados vacío/error/carga (C).

La galería misma (`index.html`) usa el **lenguaje C** porque es una herramienta de
revisión: listar piezas, ver su captura y abrirla. Cada grupo declara su «cuándo usarlo».

## Cómo abrirlo

- Directo: abre `examples/agnostic/index.html` en el navegador (las rutas a
  `../../tokens/` y a `screens/` son relativas, sin servidor).
- O con servidor estático desde la raíz del repo: `python3 -m http.server` y entra a
  `http://localhost:8000/examples/agnostic/`.

## Cómo regenerar las capturas

Desde la raíz del repo (requiere las devDependencies ya declaradas: Playwright + axe-core):

```sh
node scripts/screens-agnostic.mjs   # capturas en examples/agnostic/screens/
node examples/agnostic/check.mjs    # checker propio; deja check-results.json
```

Las capturas de escritorio son a 1440 de ancho (full page), las móviles a 390
(deviceScaleFactor 2). El post social se captura a 1080×1350 y los decks a 1920×1080;
sus versiones «móviles» son la misma pieza de formato fijo escalada a 390 de ancho,
no un rediseño responsive.

## Notas

- Fuentes: solo las del repo (`tokens/fonts.css`, OFL). Nada se copia ni duplica.
- Las imágenes se componen con tipografía, bloques de color, las texturas medidas del
  sistema (cruces/semitono en A, settle en C) y SVG/CSS propio. Sin fotos de stock.
- `REVIEW.md` trae la revisión de diseño y el puntaje por pieza.
  Ojo: `skills/ui-review/` **no está publicada en este repo** (la línea `ui-review/` del
  `.gitignore` la excluye), así que el checker y la rúbrica de esta carpeta son propios,
  basados en `guidance/`. Que Map decida si se publica la skill.
- El correo (`a-editorial/newsletter-email.html`) es email-safe: tablas, estilos inline,
  ancho 640/600, sin variables CSS ni webfonts; usa la pila de fallback del lenguaje A
  y un solo media query soportado para apilar en móvil.
