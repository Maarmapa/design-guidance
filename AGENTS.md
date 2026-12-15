# AGENTS.md — cómo usar esta guía en un proyecto

Esta repo es un servicio de guía de diseño cargable. Para usarla en otro proyecto:

1. Elige lenguaje (A Boykot / B MAP SpA / C Producto) según `tokens/README.md`. Para una app/web de producto usa **C**.
2. Importa `tokens/base.css` + `tokens/producto.css` (o el del lenguaje). Fuentes OFL en `tokens/fonts.css` (opcional).
3. Lee `guidance/` (un principio por archivo, con Haz/No hagas y fuente). Las reglas duras están en `rules/agents/AGENTS.md`.
4. Para auditar/mejorar una pantalla, carga la skill `skills/ui-review/SKILL.md` y sigue su procedimiento (capturas, checker, rúbrica, cambios, re-medición).
5. Cursor: copia `rules/cursor/*.mdc` a `.cursor/rules/`. Claude Code: copia `skills/ui-review` a `.claude/skills/ui-review` y pega `CLAUDE.md.snippet.md` en el CLAUDE.md del proyecto.
6. v2 está aprobada y activa desde el 2026-12-14 (C-241): `tokens/` es la v2; la v1 queda solo de referencia en `tokens/archivo-v1/`.

Frase de uso para tu agente: "corre la skill ui-review en /ruta1 y /ruta2".
