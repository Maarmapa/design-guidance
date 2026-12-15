# HOW-RAN — cómo se cargó la skill de verdad

## Setup (verificación de instalación)
1. Clon fresco: `gh repo clone Maarmapa/jobfit-mvp jobfit-clone` (base `cb78ba5`), rama local `design-guidance-demo`. Sin push, sin PR, sin deploy.
2. Skill copiada como lo haría un usuario de Claude Code:
   `cp -R design-guidance/skills/ui-review jobfit-clone/.claude/skills/ui-review`
   (la carpeta `.claude/` se borró del clon al terminar; no forma parte del parche).
3. App en local: `npm install && npm run build && npm run start -p 3100` (sin env vars; el build pasó sin secretos). Nada de producción.

## Agente que cargó la skill (pasos 1–4: detectar, mirar el antes, puntuar)
- **Claude Code 2.1.337**, comando (cwd = clon, permiso acotado a Read/Bash/Write):
  `claude -p "Usa la skill ui-review instalada en .claude/skills/ui-review … Ejecuta SOLO los pasos 1 a 4 … escribe ../repo/examples/jobfit/scores-before.json … NO edites codigo fuente…" --allowedTools "Read,Bash,Write"`
- Resultado verificado por Ember: escribió `scores-before.json` (4 objetos ruta×viewport, lenguaje "C Producto", totales 18/17/22/22) y respondió con la tabla. No tocó código fuente (confirmado con `git status`: solo `.claude/` sin trackear).
- Las capturas y el checker del "antes" los corrió Ember con los scripts de la skill (`shots.mjs`, `check.mjs`, Playwright + Chromium instalado con `npx playwright install chromium`), y revisó cada PNG con lectura de imágenes.

## Pasos 5–6 (correcciones y re-medición)
- Ember aplicó las correcciones de mayor retorno (ver `REPORT.md`), re-corrió build + `test:full-circle`, re-capturó (`after/`), re-corrió el checker (`check-after.json`) y re-puntuó (`scores-after.json`, honesto: lo no arreglado quedó en 1–2). El cambio de contraste se iteró tras un segundo probe de axe.

## Qué no funcionó tal cual
- Nada del setup de Claude Code falló. Sí falló `score.mjs` en su primera corrida (variable `rubricaMax` mal nombrada): se corrigió en origen y se re-ejecutó. El INP medido por Lighthouse quedó fuera (sin la dependencia); el checker usa PerformanceObserver y lo declara.
