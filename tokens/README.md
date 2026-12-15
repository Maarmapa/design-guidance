# tokens/ — v2 aprobada (sistema activo)

Aprobada por Map el 2026-12-14 (C-241). Cada CSS por lenguaje conserva todas las variables de v1 y suma las adiciones v2 marcadas `v2:`. La v1 completa quedó en `archivo-v1/` (solo referencia). Decisiones: `../docs/DECISIONES-v2.md` · `../docs/CAMBIOS-v1-a-v2.md`.

| Archivo | Qué es |
|---|---|
| `base.css` | Base compartida v2: escala 8–96 (v1 conservada), tabla de motion con techo <300 ms, ficha de trama, `prefers-reduced-motion` regla dura, foco ≥2 px, targets 24/44, `.tnum` |
| `boykot.css` | Lenguaje A — Boykot (v1 + v2: ficha semitono/cruces, still en mail). Lima solo en el CTA |
| `map-spa.css` | Lenguaje B — MAP SpA / Aigentic (v1 + v2: margen lámina 96 px, versión send, derivados) |
| `producto.css` | Lenguaje C — Producto / Job Fit (v1 + v2: fila 72 px, tabla densa, ficha settle cerrada) |
| `tokens.json` | Export regenerado desde los CSS v2 (`:root`), 0.2.0 |
| `fonts.css` + `fonts/` | woff2 OFL (ver `FUENTES-LICENCIA.md`) |
| `lang/` | `LENGUAJE.md` **v2** de A/B/C |
| `00-taste-base.md`, `SEPARACION-MARCAS.md` | Base de taste v2 y separación de marcas |
| `archivo-v1/` | v1 completa, solo referencia |

## Qué lenguaje para qué pieza
- **A Boykot:** newsletter/mail, social, tienda Boykot.
- **B MAP SpA:** decks (present/send), propuestas, portafolio, escritos, Aigentic OS.
- **C Producto:** apps/web de producto (Job Fit, Licitación Fit). Por defecto para una app/web.
- Nunca mezcles acentos entre lenguajes. Una acción por bloque; acento solo donde hay acción.

Uso mínimo: importar `base.css` + el CSS del lenguaje elegido. Ejemplo:
`@import url("./tokens/base.css"); @import url("./tokens/producto.css");`
