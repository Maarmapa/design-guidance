# Sistema de diseño de Map — índice

Entrega en `~/design-system-work/out/`, 14-dic-2026. Sin push, sin repos
vivos, sin publicación. Todo nace de la evidencia en `../in/`.

## Qué lenguaje para qué pieza

| Pieza | Lenguaje | Tokens | Notas |
|---|---|---|---|
| Newsletter/mail Boykot | A — Boykot | `boykot/tokens.css` | Lima solo en el CTA; logo real o Agrandir |
| Posts y carruseles IG Boykot | A — variante social | `boykot/tokens.css` | 1080×1350; lima ≤5 %; CTA lima solo en última lámina |
| Web/tienda Boykot | A | `boykot/tokens.css` | Agrandir exacta; nunca fuente sustituta para el logo |
| Deck Anida (16-dic) y propuestas MAP SpA | B — MAP SpA | `map-spa/tokens.css` | 16:9, letra grande Teams; ver `map-spa/specimen-16x9.png` |
| Portafolio maarmapa.cl | B — variante web | `map-spa/tokens.css` | Papel cálido, hero de una frase (v2-A). Aprobación pendiente |
| Aigentic OS (web) | B — variante web | `map-spa/tokens.css` | Migrar fuera de las bandas aigentic rechazadas |
| Escritos / Substack | B — variante editorial | `map-spa/tokens.css` | Newsreader solo en cita |
| Job Fit | C — Producto | `producto/tokens.css` | Puerta Baku + Explorer denso |
| Licitación Fit | C — Producto | `producto/tokens.css` | Mismo lenguaje que Job Fit hoy |
| Documentos profesionales MAP SpA | B | `map-spa/tokens.css` | Tablas semánticas, mismos tokens |

## Archivos

- `00-taste-base.md` — base compartida: oficio, tipografía, anti-slop,
  texturas, accesibilidad y checklist de revisión 200 %.
- `boykot/` · `map-spa/` · `producto/` — por lenguaje: `LENGUAJE.md`,
  `tokens.css`, `specimen.html` + `specimen.png` (1440 px, revisado a 1x y 2x).
  MAP SpA suma `specimen-16x9.png` (2 láminas 1920×1080) y sus cortes por lámina.
- `SEPARACION-MARCAS.md` — qué es marca Boykot vs. estilo MAP SpA.
- `HUECOS.md` — lo no verificado y lo que falta.
- `RESULT.md` — resumen de la entrega.

Regla de oro: la base de taste aplica siempre; el lenguaje se elige por
pieza según esta tabla, nunca se mezclan acentos entre lenguajes.
