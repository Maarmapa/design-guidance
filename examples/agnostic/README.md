# Galería agnóstica — fase 2 (6 piezas)

Seis piezas ficticias por lenguaje, construidas sobre los tokens v2 (sin modificarlos) y las fuentes de la propuesta v2.1 (`tokens/fonts-propuesta.css`, pendiente de GO de Map). Los números de cada decisión (escala, medida, color, motion) salen de `guidance/references/` (HALLAZGOS.md y `mediciones/*.json`).

| Lenguaje | Pieza | Archivo | Uso |
|---|---|---|---|
| A · Calle Norte | Hero «Bordes 02» | `a-editorial/hero.html` | Landing de drop de ropa pesada |
| A · Calle Norte | Post 1080×1350 | `a-editorial/post-instagram.html` | Póster para redes |
| B · Acme Studio | Servicios | `b-estudio/servicios.html` | Web de estudio/consultora |
| B · Acme Studio | Lámina 1920×1080 | `b-estudio/slide.html` | Deck 16:9, titular-conclusión |
| C · Northwind | Landing | `c-producto/landing.html` | SaaS de despachos y turnos |
| C · Northwind | Panel de despachos | `c-producto/dashboard.html` | Herramienta diaria densa |

`index.html` es la galería con miniaturas y el «cuándo usarlo» de cada pieza.

- **Capturas finales:** `screens/<pieza>-desktop.png` y `-mobile.png` (post y slide a tamaño nativo + versión a 390 px).
- **Crítica:** `review/<pieza>/ronda-<N>.md` (salida literal del crítico) y el resumen en `REVIEW.md`; valores medidos pieza vs. referente en `review/COMPARATIVA.md`.
- **Checker propio:** `node examples/agnostic/check.mjs` (overflow, consola/404, axe AA, targets, foco). Capturas: `node scripts/screens-agnostic.mjs`.
- **Ronda 1:** las 18 piezas anteriores quedaron en el historial git (commit `d14a7c6`) y sus PNG en `ronda-1-screens/`; los HTML/CSS de esa ronda se eliminaron del árbol en la fase 2.
- **Imágenes:** ver `assets/CREDITOS.md` (generadas con IA el 2026-12-15, sin marcas ni personas identificables).

Marca ficticia · ejemplo de design-guidance (una línea discreta en el pie de cada pieza).
