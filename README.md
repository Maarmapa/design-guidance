# design-guidance — sistema de diseño de Map, cargable en cualquier proyecto

Repo **pública** de Maarmapa (MIT; fuentes bajo OFL). Tokens, principios cortos, reglas para agentes y una skill (`ui-review`) que mide una pantalla, la mejora y vuelve a medir. Sin relleno: lo más chico que funciona bien.

**Estado:** **v2 aprobada el 2026-12-14 (C-241) — es el sistema activo** en `tokens/` (37 filas aprobadas; las 13 ideas R-A a R-M no se adoptaron — ver `docs/DECISIONES-v2.md`). La v1 completa quedó archivada en `tokens/archivo-v1/` solo como referencia. Prueba real (corrida bajo v1) en `examples/jobfit/`.

## Cómo se usa (una línea)
Pídele a tu agente: **"corre la skill ui-review en /ruta1 y /ruta2"** — levanta la app local, captura 1440x900 y 390x844, corre el checker, puntúa con rúbrica, corrige lo de mayor retorno y entrega antes/después con puntaje.
Para ver el sistema en acción sin marca real: abre `examples/agnostic/index.html` (galería de ejemplos ficticios de los lenguajes A, B y C).

## Instalación (3 pasos por herramienta)

### Claude Code
1. Copia `skills/ui-review/` a `.claude/skills/ui-review/` en tu proyecto.
2. Pega `CLAUDE.md.snippet.md` en el `CLAUDE.md` del proyecto (o fusiónalo).
3. Opcional: copia `tokens/` e importa `base.css` + el lenguaje que uses.

### Cursor
1. Copia `rules/cursor/*.mdc` a `.cursor/rules/` en tu proyecto.
2. (Opcional) Copia `tokens/` si el proyecto va a usar los valores.
3. Pídele al agente: "corre la skill ui-review en /ruta".

### Grok / Codex
1. Copia `AGENTS.md` de esta repo a la raíz de tu proyecto (o fusiónalo con el suyo).
2. (Opcional) Copia `tokens/` y la carpeta `guidance/`.
3. Pídele al agente: "corre la skill ui-review en /ruta1 y /ruta2".

### CSS plano (sin agente)
1. Clona esta repo (`git clone https://github.com/Maarmapa/design-guidance.git`) o usa un archivo suelto de `tokens/`.
2. Con npm: `npm i github:Maarmapa/design-guidance`
3. Importa `tokens/base.css` + `tokens/producto.css` (producto es el default para apps/web).

## Qué hay adentro
| Carpeta | Qué es |
|---|---|
| `tokens/` | **v2 activa**: `base.css`, `boykot.css`, `map-spa.css`, `producto.css` (v1 + adiciones v2), `tokens.json` regenerado, `lang/` v2, fuentes OFL; v1 completa en `tokens/archivo-v1/` |
| `docs/` | `DECISIONES-v2.md` (qué entró, qué no: R-A..R-M, y las filas «con prueba» pendientes) + `CAMBIOS-v1-a-v2.md` aprobado, fila por fila |
| `guidance/` | 11 principios cortos (Haz / No hagas + fuente) y `SOURCES.md` |
| `rules/` | Reglas para Cursor (`.mdc`), Claude (snippet) y agentes (AGENTS reusable) |
| `skills/ui-review/` | El corazón: `SKILL.md`, `rubric.md` (0–3 × 11 ítems), `checks-extra.md` (capa suplementaria F4: tipografía, anti-IA, método de crítica, motion y accesibilidad adaptados desde Impeccable/UI Skills/Emil con atribución) y scripts de captura/checker/score |
| `examples/jobfit/` | Prueba real (corrida bajo v1, ver nota en su `HOW-RAN.md`): capturas antes/después, puntajes, `REPORT.md`, `changes.patch`, `HOW-RAN.md` |
| `examples/agnostic/` | Galería de ejemplos sin marca real (v2): 6 piezas ficticias en lenguajes A/B/C rehechas con referentes medibles y giro a lujo austero F3 (Affinity/Balenciaga medidos), capturas en `screens/`, checker propio y `REVIEW.md` — detalle en [examples/agnostic/README.md](examples/agnostic/README.md) |
| `guidance/references/` | Corpus medible de referentes (2015–2025): `mediciones/*.json` (tipografía, escalas, medida, color, motion de Linear, Stripe, Vercel, Arc, Teenage Engineering, Apple, Locomotive, Lando Norris, textures.dev, ganadores) + `HALLAZGOS.md` con 10 hallazgos y reglas propuestas para v2.1 |
| `tokens/fonts-propuesta.css` | **Propuesta v2.1 (pendiente de GO de Map)**: Archivo variable (wdth 62–125), Syne, Fraunces y Geist Sans OFL, sin tocar los tokens aprobados de v2; ver `tokens/FUENTES-PROPUESTA-v2.1.md` |
| `scripts/` | `verify-install.sh` (chequea la instalación; verifica `tokens/archivo-v1/` y `docs/`, y que ya no exista `proposals/v2/`) |

> **Nota Job Fit:** la demo de `examples/jobfit/` se corrió cuando regía la v1 (tokens v1) y **no se re-ejecutó** al activar la v2. La rúbrica conservó su estructura (11 ítems, 33 pts, 70/30); solo cambiaron a más precisos los descriptores de movimiento/estados/tipografía. Detalle honesto en `examples/jobfit/HOW-RAN.md` § Nota v2.

## Dependencias para correr la skill (en tu proyecto)
```sh
npm i -D playwright axe-core
npx playwright install chromium   # primera vez; descarga el navegador (~150 MB)
```
En esta repo ya están como devDependencies: `npm install && npx playwright install chromium`.

## Qué falta
- **Huecos de la v2** (ver `docs/DECISIONES-v2.md`): logo real Boykot y fuente Agrandir (los entrega Map); versión fijada de Young Serif y Schibsted Grotesk; pasada de referencias chilenas/latinoamericanas; pruebas en uso real de las 11 filas «adoptar con prueba» (S6, A1–A3, B4, B6–B9, C9, C10).
- Lighthouse como dependencia opcional: el checker usa PerformanceObserver si Lighthouse no está instalado (INP queda aproximado).
- Publicar el paquete npm: hoy `private:true`, se instala solo vía GitHub con acceso a la repo.

Licencia MIT (ver `LICENSE`); las fuentes woff2 van con su licencia OFL anotada en `tokens/FUENTES-LICENCIA.md`.
