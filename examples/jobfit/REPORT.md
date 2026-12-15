# Job Fit — ui-review antes/después

**Veredicto: la mejora es real y visible. Home 18→22 (desktop) y 17→22 (móvil); /full-circle 22→25 (desktop) y 22→24 (móvil), sobre 33 de rúbrica.**
Mezcla final (70% rúbrica manual + 30% checker, ver `skills/ui-review/rubric.md`): home desktop 58%→70%, home móvil 56%→73%, full-circle desktop 75%→83%, full-circle móvil 75%→81%. No se infló: lo que no se pudo arreglar quedó anotado abajo.

## Puntajes por ruta/viewport

| Ruta | Viewport | Rúbrica antes | Rúbrica después | Checker antes (0–3) | Checker después (0–3) |
|---|---|---:|---:|---:|---:|
| `/` | 1440x900 | 18/33 | 22/33 | 2.00 | 2.33 |
| `/` | 390x844 | 17/33 | 22/33 | 2.00 | 2.67 |
| `/full-circle` | 1440x900 | 22/33 | 25/33 | 2.83 | 3.00 |
| `/full-circle` | 390x844 | 22/33 | 24/33 | 2.83 | 3.00 |

Checker antes (resumen de la corrida, `check.json` de esa vuelta): home con 109 textos <12px, axe con color-contrast serio (2 nodos) y target-size serio en desktop; full-circle con axe limpio y 1 target <24px. Checker después completo en `check-after.json`: 0 textos <12px en ambas rutas (mínimo 12px home / 14px full-circle), contraste axe resuelto en home, axe limpio en full-circle y en home móvil; sin overflow horizontal en ninguna. Queda abierto en home desktop el target-size de la barra de categorías (segmentos de 6px de alto, decisión de diseño del gráfico, fuera del viewport) — por eso el checker de home desktop no llega a 3.

## Cambios aplicados (changes.patch, rama local design-guidance-demo del clon, sin push)

1. **Home:** CTA "Medir mi calce" de enlace subrayado a botón píldora sólido arcilla (`bg-brand-600`, blanco, min-h-11): única acción primaria, ≥44px. Subtítulo 17px→19px en `--ink`. Velo papel radial tras el centro para silenciar las manchas del fondo detrás del texto. Marca central 84px→56px (menos competencia con el titular). Microcopy 14px→15px/`ink-soft`, enlace Privacidad con área ≥24px.
2. **Nav:** marca y pestañas inactivas con targets ≥24px (meta 44 en marca/pausar) y color `ink-faint`→`ink-soft`; `kbd` 11px→12px.
3. **Base:** `body` 15px→16px en `globals.css`.
4. **Contraste:** ayudas del paso 1 en hero `ink-deep/50-60`→`/80` (axe color-contrast serio resuelto: 4.48 y 3.4 → sobre 4.5).
5. **Etiquetas:** todos los `text-[11px]` de componentes a `text-[12px]` (piso de etiquetas) — 109 textos <12px → 0.
6. **/full-circle:** ayudas/etiquetas 13px→14px en todo el panel; CTA primario negro→arcilla `bg-brand-600` min-h-11 (única acción sólida; "Subir CV en PDF" queda outline secundario, también min-h-11); marca "Job Fit" con área ≥24px; línea nueva sobre el botón: "Basta una vía: sube el PDF o pega el texto…" (sin cambiar la propuesta de valor, solo la claridad del formulario).

Build en verde y `test:full-circle` OK (16 checks). `npm run lint` sigue con 1 error preexistente (`<a>` a `/` en FullCirclePanel, presente antes de estos cambios; verificado con stash) — no introducido aquí.

## Lo que NO se tocó (a propósito)
- Copy de producto, fondo animado Baku, barra de categorías (target-size), header móvil cargado y el truncamiento del `<select>` a 390px: se anotan como deuda, no se disfrazaron.
- INP no se midió (requiere interacción real); el checker reporta LCP/CLS y TBT aproximado. Estados vacío/error/carga no aparecen en el viewport inicial y se puntuaron con lo visible.

## Imágenes (viewport, 1440x900 y 390x844, PNG <600 KB; home-desktop optimizado a paleta de 256 colores: texto legible, leve banding en degradados)

| Ruta | Antes | Después |
|---|---|---|
| `/` desktop | `before/home-desktop.png` | `after/home-desktop.png` |
| `/` móvil | `before/home-mobile.png` | `after/home-mobile.png` |
| `/full-circle` desktop | `before/full-circle-desktop.png` | `after/full-circle-desktop.png` |
| `/full-circle` móvil | `before/full-circle-mobile.png` | `after/full-circle-mobile.png` |

El parche se aplica con `git apply changes.patch` sobre el clon fresco (rama `design-guidance-demo`, base `cb78ba5`). Cómo se cargó la skill: ver `HOW-RAN.md`.
