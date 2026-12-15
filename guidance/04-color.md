# color

**Color contenido: el acento vive solo donde hay acción, y todo par texto/fondo cumple AA medido.**

Haz
- Texto normal ≥4.5:1, texto grande/negrita ≥3:1 (WCAG 2.2 AA). Mide cada par que lleves a texto.
- Un color de acción por bloque/lenguaje. Deriva con `color-mix(in oklch,…)` desde la base y **re-mide todo derivado que lleve texto**: el % no garantiza el ratio (v2, S6). Lista cerrada: 0 colores fuera de token sin excepción escrita (S2).
- Estado siempre con texto, nunca solo color ("Para revisar", "Con brecha").
- Acento C (`#B4552D`) como texto solo en display/negrita (4.2:1 sobre papel); texto chico en `--tinta`/`--mute`.
No hagas
- Gradiente hero genérico, glassmorphism o glow bajo texto.
- Acento en decoración, bordes y fondos a la vez: si todo es acento, nada es acento.
- Grises inventados por elemento fuera de tokens.
- Copiar la paleta de otra marca (magenta/cian Baku, lima fuera de Boykot).

Fuente(s): https://www.w3.org/TR/WCAG22/ y https://www.w3.org/TR/css-color-5/
