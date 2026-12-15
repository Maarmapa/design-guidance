---
name: ui-review
description: Audita y mejora la UI de una web/app con capturas antes/después, checker automatizado (axe, tipografía, contraste, targets, overflow, web-vitals) y rúbrica 0-3. Úsala cuando te pidan revisar, mejorar o puntuar diseño/UI/UX de pantallas reales.
---

# ui-review — procedimiento ejecutable

Eres un agente que mide antes de opinar. Parte subjetiva (rúbrica, la puntúas tú mirando capturas) y parte objetiva (checker) se separan y luego se mezclan con pesos explícitos (ver `rubric.md`).

## 1. Detecta el lenguaje
Lee `tokens/README.md` de esta guía (la **v2 aprobada el 2026-12-14 es el sistema activo**; la v1 está en `tokens/archivo-v1/` solo como referencia). App/web de producto → **C Producto**. Tienda/mail/social Boykot → A. Decks/editorial/Aigentic → B. Nunca mezcles acentos entre lenguajes. Anota el lenguaje elegido en el reporte.

## 2. Levanta la app y captura el "antes"
- Levanta la app en local (sin tocar producción ni sistemas vivos). Si falta una env var, usa los defaults/mocks del repo; si algo no corre, dilo en el reporte en vez de inventar.
- Capturas de **viewport (NO full-page)** con `scripts/shots.mjs` a 1440x900 y 390x844, a `./ui-review/before/`:
  `node scripts/shots.mjs --url http://localhost:3000 --routes / /full-circle --out ui-review/before`

## 3. Corre el checker automatizado
`node scripts/check.mjs --url http://localhost:3000 --routes / /full-circle --out ui-review/`
Entrega JSON por ruta/viewport: axe-core (violaciones WCAG 2.2 AA por impacto), fuente mínima y de cuerpo (cuerpo ≥16px móvil / ≥18px desktop recomendado, nada <12px salvo etiquetas), contraste por texto (≥4.5 normal / ≥3 grande), targets ≥24px (meta 44 móvil) y foco visible ≥2px, overflow horizontal medido (`scrollWidth ≤ innerWidth` a 1440/390) y web-vitals (LCP ≤2.5s, CLS ≤0.1, INP/TBT aprox. ≤200ms vía PerformanceObserver; Lighthouse opcional si está instalado). La rúbrica v2 no cambió de estructura (11 ítems, 33 pts, mezcla 70/30); solo se precisaron descriptores (tabla de motion, ficha de trama, estados completos en C).
Si el checker falla por entorno, deja el error textual en el reporte y sigue solo con la parte manual, marcándolo.
Capa suplementaria (F4, no puntúa): `checks-extra.md` — advisory de motion/tipografía/anti-IA del checker (`motionAdvisory`, `typeAdvisory`, `slopAdvisory`, `reducedMotionCssFound`, sin red) y método de crítica (especificidad primero, hallazgos F1…Pn, carga cognitiva, personas, puerta de evidencia, peor caso). Úsala como evidencia para los 11 ítems; la rúbrica y la mezcla 70/30 no cambian. Si Chromium de Playwright falta, `PW_CHROME=/ruta/a/chrome` usa un Chrome del sistema.

## 4. Puntúa con la rúbrica
Lee `rubric.md` y mira cada captura. Puntúa 0–3 por ítem (11 ítems, total 33) con criterios observables. Registra en `ui-review/scores-before.json` con la forma:
`{"ruta":"/","viewport":"1440x900","items":{"jerarquia":2,"tipografia":1,...},"notas":"..."}`
No infles: un 3 exige evidencia visible en la captura o en el JSON del checker.

## 5. Corrige por impacto/esfuerzo
- Tabla ordenada por impacto/esfuerzo. Aplica máx. ~10 cambios coherentes, de mayor retorno primero.
- Respeta el lenguaje y los tokens. No rompas funcionalidad, no cambies copy de producto sin razón, no toques sistemas vivos.
- Prioriza: veredicto primero y cuerpo grande, contraste, targets, estados, móvil, overflow.
- Re-corre tests/build del proyecto. Si un cambio rompe algo, revierte ese cambio.

## 6. Re-mide y reporta
- `node scripts/shots.mjs ... --out ui-review/after` y re-corre el checker.
- Re-puntúa: `ui-review/scores-after.json`. Junta todo con `scripts/score.mjs` y compara con `scripts/compare.mjs`.
- `ui-review/REPORT.md` corto: **veredicto primero** (puntaje antes → después, por ruta), luego tabla de cambios, luego pares de imágenes antes/después. Separa qué es automatizado vs. rúbrica manual y sus pesos.
- Revisa tú mismo cada PNG. Si se ve plano o roto, itera antes de entregar.

## Límites
Sin producción, sin deploy, sin secretos en el reporte. Los PNG de viewport pesan <600 KB c/u (optimiza si hace falta).
