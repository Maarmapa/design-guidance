# tokens/ — v1 estable

| Archivo | Qué es |
|---|---|
| `base.css` | Compartido: escala 8–96, foco visible ≥2px, targets 24/44, reduced-motion, `.tnum` |
| `boykot.css` | Lenguaje A — Boykot (copia fiel de v1). Lima solo en el CTA |
| `map-spa.css` | Lenguaje B — MAP SpA / Aigentic (copia fiel de v1) |
| `producto.css` | Lenguaje C — Producto / Job Fit (copia fiel de v1) |
| `tokens.json` | Export de todo lo anterior |
| `fonts.css` + `fonts/` | woff2 OFL (ver `FUENTES-LICENCIA.md`) |
| `lang/` | `LENGUAJE.md` de A/B/C copiados de v1, sin reescribir |
| `00-taste-base.md`, `SEPARACION-MARCAS.md`, `README-v1-original.md` | Copias fieles de la entrega v1 aprobada |

## Qué lenguaje para qué pieza
- **A Boykot:** newsletter/mail, social, tienda Boykot.
- **B MAP SpA:** decks, propuestas, portafolio, escritos, Aigentic OS.
- **C Producto:** apps/web de producto (Job Fit, Licitación Fit). Por defecto para una app/web.
- Nunca mezcles acentos entre lenguajes. Una acción por bloque; acento solo donde hay acción.

Uso mínimo: importar `base.css` + el CSS del lenguaje elegido. Ejemplo:
`@import url("./tokens/base.css"); @import url("./tokens/producto.css");`
