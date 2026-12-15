# HUECOS-v2 — lo que no se pudo verificar y lo que depende de Map

Estado: PROPUESTA v2 (14-dic-2026). v1 sigue vigente. Este archivo no es un trámite: cada hueco dice qué falta, quién lo cierra y qué bloquea.

## Dependen de Map (decisión o asset suyo)

1. **Logo Boykot real (`logo-lima.png`) y Agrandir exacta.** No están como archivo en esta carpeta de trabajo. Todos los specimen Boykot usan **placeholder rotulado del asset**, deliberadamente: nunca un sustituto presentado como logo (regla de marca v1). Bloquea: cualquier pieza Boykot final en web/post/mail. Lo cierra Map entregando el asset (o el enlace interno ya citado en v1: `https://boykot-nu.vercel.app/mail/logo-lima.png`) y, si existe, el archivo de Agrandir. Sin eso, A-social/A-mail quedan en nivel «sistema demostrado con placeholder honesto», no «pieza publicable».
2. **Aprobación del portafolio v2-A («Papel. Una frase») y del lenguaje B completo.** En la evidencia de v1 figura como dirección recomendada por Hermes, con aprobación de Map **no registrada**. Esta propuesta v2 tampoco la da por aprobada: B-web se describe como variante propuesta. Bloquea: declarar B-web como estándar cerrado y migrar Aigentic OS web a ella.
3. **Firma por fila de `CAMBIOS-v1-a-v2.md`.** Toda la v2 es propuesta hasta que Map apruebe/rechace por ID (S/A/B/C). Las filas «adoptar con prueba» además esperan su prueba en pieza real (ver README § Cómo aprobar).
4. **El gesto scroll-driven único de B-web (B7).** Debe declararlo Map en una frase (qué se mueve, cuándo, cómo se apaga) antes de construirlo. Sin declaración, en B-web rige «ninguno», que es válido.
5. **El rediseño del deck de Anida (de 63 a ~25–30 láminas).** Fuera del alcance de esta tarea: aquí solo se entrega el lenguaje y 4 láminas de ejemplo. Construirlo exige el sistema B firmado + GO de Map. No se tocó ningún archivo del deck real.
6. **Precios, % y claims reales de cualquier pieza Boykot.** Los del specimen son de ejemplo y están rotulados (incluido el cálculo: el «HASTA 30%» lo sostiene el producto −30% de la grilla). Una pieza real toma precios del catálogo web y claims del fabricante, con GO de Map. Nada de esto se verificó en sistemas vivos (regla de la tarea).
7. **Datos reales en los specimen B y C.** Las 4 láminas MAP y el Explorer rotulan «EJEMPLO»; scores, montos, conteos y fechas son de muestra. Sirven para juzgar el sistema, no como evidencia de ningún caso.

## No verificable en esta pasada (declarado, no citado como hecho)

8. **URLs fuera de las 97 verificadas.** transitions.dev, scrolltide.co/shaders, backgrounds.supply, designsystems.surf y los bookmarks de X se citan en los documentos **como registro de los estudios** (`bookmarks-analysis.md` / `research-report.md`), no como evidencia del CSV de 97. Sus valores (duraciones 100–260 ms de transitions.dev; salidas still de scrolltide) constan en esos estudios; para promoverlos a estándar hay que abrirlos y verificarlos en el navegador.
9. **Enlaces `t.co` de oct-nov** (cantera de pósters/Olivetti/Batchelder de A2): no expandidos en ninguna de las dos pasadas. La gramática de póster se apoya en el texto guardado del bookmark + criterio propio, y se declara así en A2.
10. **land-book.com (403), lapa.ninja (403), siteinspire.com (429)** el 14-dic-2026: no verificadas, excluidas de las 97 y de toda recomendación (ver R-M en CAMBIOS). Si Map quiere usarlas como vara, hay que abrirlas desde su navegador.
11. **Derivados `color-mix(in oklch,…)` en producción.** Los ratios publicados en la hoja de sistema y los lenguaje son de la mezcla srgb equivalente declarada, calculados por luminancia WCAG. Al implementar en oklch, el valor computado puede variar levemente: la regla S6 exige **re-medir en el motor real** antes de publicar cada derivado. No se hizo esa medición en navegador porque los specimen usan los hex equivalentes directos (declarado en cada ficha).
12. **Versión fijada de las fuentes de Producto.** Young Serif y Schibsted Grotesk se bajaron de Fontsource (`@latest` vía jsdelivr) el 2026-12-14 y quedaron como woff2 locales en `fonts/` (OFL). Antes de producción hay que fijar versión exacta y hash, como se hace con cualquier dependencia.
13. **Fotos reales de producto (A) y fotografía/figura a sangre (B).** No hay material autorizado en esta carpeta: los specimen usan bloques rotulados «FOTO REAL» y composición tipográfica. La regla B6 («a sangre solo cuando exista material real») queda sin ejemplo fotográfico hasta tener ese material.
14. **Comportamiento real de la view transition (C9) y del panel de estados de agente (C10)** en el Explorer de producción: aquí están especificados y mostrados como specimen estático. Su prueba exige el producto real (fuera de alcance y sin GO para tocarlo).
15. **Rendimiento de campo (CrUX/Lighthouse) de los sitios citados** y pruebas con usuarios: no se midieron en ningún estudio; los umbrales citados vienen de web.dev/WCAG (verificado) y la inspección fue de HTML/CSS servido.
16. **Diseño chileno/latino contemporáneo como vara externa:** los estudios miraron mayoritariamente la web pública en inglés (+ landings LATAM preguntadas sin respuestas guardadas). Una segunda pasada con criterio chileno explícito queda propuesta, no ejecutada.

## Heredados de v1 que siguen abiertos (sin cambio en v2)

- Newsletter v6 vive en esta carpeta como `in/newsletter-v6/` (v1 lo citaba como `in/newsletter/`): misma evidencia, ruta actualizada en los documentos v2.
- `in/portfolio/fonts.css` corrupto en la evidencia original de v1: en esta carpeta de trabajo el problema decisivo (woff2 MAP ausentes) ya no aplica —los archivos existen bajo `in/design-system-v1/map-spa/fonts/` y se copiaron—, pero el archivo corrupto original sigue sin valor como fuente.
- La aprobación de Map sobre el lenguaje B completo y sobre v2-A (punto 2 de arriba) es la misma deuda de v1, no resuelta por esta propuesta.

## Qué NO es un hueco (cerrado en esta pasada, para que no se reabra)

- Fuentes woff2 locales de MAP SpA: existen y están en `fonts/` (B10). Specimen v1 16:9 con vacío muerto y cuerpo a 22 px: corregido por construcción en v2 (B3) y re-medido en QA.
- Young Serif / Schibsted Grotesk sin archivos locales: cerrados con woff2 en `fonts/` (C11), salvo fijar versión (punto 12).
- Reglas de Job Fit dispersas en auditorías: subidas al lenguaje C (C1–C10) con cita a la crítica de origen.
