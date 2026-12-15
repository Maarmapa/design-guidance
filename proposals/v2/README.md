> **PROPUESTA — pendiente de aprobación de Map (fila por fila en CAMBIOS-v1-a-v2.md)**
> v2 no rige hasta la firma de Map. No copiar estos tokens a producción. La promoción es manual (ver `PROMOTE.md`).

# Sistema de diseño de Map — Propuesta v2

**Estado: PROPUESTA.** La v1 (`in/design-system-v1/`) sigue vigente y sin tocar hasta que Map apruebe cada cambio por fila en `CAMBIOS-v1-a-v2.md`. Nada aquí reemplaza a v1 por sí solo. Sin publicación, sin envíos, sin tocar sistemas vivos ni repos vivos.

Fecha: 14-dic-2026 (America/Santiago). Base: v1 completa + los dos estudios terminados en `out/` (`research-report.md`, `referencias.csv` con 97 URLs verificadas, `bookmarks-analysis.md`, `bookmarks-design-curated.csv`, `css-findings.txt`) + las críticas de Job Fit (`in/jobfit-audit.md`, `in/jobfit-ember-critique.md`).

## Qué cambia y por qué — resumen de una página

La tesis de v2 no es «otro estilo»: es **v1 con contrato medible**. Lo que v1 ya hacía bien (escala cerrada, una acción por bloque, anti-slop, settle pausable, separación de marcas) se mantiene; lo que estaba en prosa, disperso en auditorías o sin números, pasa a ficha verificable. Y se agrega la pregunta que el propio estudio detecta como necesaria —«¿esto fue elegido o es por defecto?»— porque el «look anti-IA» (serif itálica + grano + grotesca expresiva) ya se convirtió en el segundo default: convertirlo en receta sería el error exacto a evitar.

**Base.** Motion con tabla y techo <300 ms (Emil Kowalski, verificado); `prefers-reduced-motion` como regla dura definida en los 3 lenguajes; ficha de trama obligatoria (paso, diámetro, opacidad, amplitud al cursor, pausa) para settle/cruces/semitono; derivación de color con `color-mix(in oklch,…)` y **re-medición** de todo derivado con texto; objetivo táctil ≥24 px (WCAG 2.2) con meta móvil 44 px y foco visible ≥2 px; numerales tabulares por defecto; un borde por estructura; y el contrato de lista cerrada verificable (DESIGN.md por lenguaje + checklist medible + procedencia por regla con URL verificada o «criterio propio» explícito).

**A · Boykot.** El semitono/cruces pasan a ficha medida y **still exportable** (nada de WebGL/MP4 en mail, donde el motion no es confiable); la composición social/banners adopta la gramática de póster histórico (titular condensado grande, bloque de datos con hairline, una frase de oferta) con una sola promesa numérica sustentada; sobre foto, grano/halftone medido en vez de gradiente; las limitaciones de mail quedan explícitas como regla de producción. **Intacto:** logo real o Agrandir exacta con placeholder rotulado (nunca sustituto presentado como real), lima solo en el CTA del mail, sin magenta, firma «— Boykot Crew».

**B · MAP SpA.** Cada lámina pasa a **titular-conclusión + un elemento dominante** (número, tabla o diagrama mucho mayor que lo demás); el deck existe en dos versiones declaradas —*present* (≥30 px cuerpo, mín. 24 px, detalle en notas) y *send* (leído solo)—; el margen de lámina sube a **96 px** con grilla de 5 bandas que llena el tercio inferior (el vacío muerto del specimen v1 queda prohibido por construcción); registro de **8 pareos tipográficos medidos** con espécimen; el gesto spray queda en **lista cerrada de 4 formas, uno por pieza y contado**; receta positiva de «lámina rica sin cards» (reglas, numerales, diagramas de 1 eje, foto a sangre solo con material real) con ritmo oscuro/claro declarado; B-web con **un solo** gesto scroll-driven declarado o ninguno; B-editorial con una demo/tabla viva por ensayo; entrega como página viva con procedencia por regla.

**C · Producto.** V2 sube al lenguaje lo que hoy vive en las críticas de Job Fit: **fila de 72 px sin tarjeta** (cargo primero, sueldo con moneda+base junto al título, una sola acción primaria siempre visible), **tabla densa 48–56 px** como vista alternativa en la misma URL, **URL como estado** con filtros como texto y conteo, numerales tabulares e incertidumbre visible (`~`), **estados completos** como componentes (vacío con siguiente acción, carga sin salto, error con causa y reintento, sin dato con fecha, score siempre con explicación), view transition lista→ficha con fallback, **ficha settle cerrada** (paso 7 px, 45°, 3,5 %, amplitud máx. 6 px, pausa obligatoria, quieta en móvil/reduced-motion) y catálogo de estados de agente.

**Lo que decidimos NO adoptar** (detalle en `CAMBIOS-v1-a-v2.md` § Considerado y rechazado): el paquete «anti-IA» como receta; gradiente hero y glass bajo texto; WebGL/MP4 en mail; deck oscuro tipo plantilla; la «consola oscura» como tema de Producto (se roba su tabla, no su uniforme); bento como lista; kinetic/parallax por defecto; maximalismo cromático; copiar marcas con paleta/logo; bibliotecas «stunning» sin estados; shader a sangre en la puerta; y land-book/lapa/siteinspire como referencias citadas (403/429 el 14-dic: no verificadas).

## Índice

| Archivo | Qué es |
|---|---|
| `CAMBIOS-v1-a-v2.md` | Tabla de decisión por fila (S base, A Boykot, B MAP SpA, C Producto): qué cambia vs v1 con cita, por qué, evidencia (URL verificada o «criterio propio»), riesgo y recomendación (adoptar / adoptar con prueba / no adoptar). Cierra con «Considerado y rechazado». |
| `base-v2/00-taste-base-v2.md` | La base completa actualizada (no solo el diff), con procedencia por regla nueva. |
| `base-v2/tokens-base-v2.css` | Solo los tokens nuevos/compartidos: motion, ficha de trama, foco/targets, numerales, regla reduced-motion. |
| `base-v2/specimen-sistema.html` + `specimen-sistema.png` / `@2x` | Hoja de sistema: timelines de motion como rangos con techo dibujado, curvas con línea de destino, fichas de trama, derivados de color con ratio medido. |
| `boykot/LENGUAJE-v2.md` · `tokens-v2.css` | Lenguaje A completo (cambios al inicio) y tokens v1 + adiciones `v2:` sin quitar nada de v1. |
| `boykot/specimen-v2.html` + PNGs | Social 1080×1350 y mail 600 con ficha de semitono/cruces, noche, lima solo en CTA; anotaciones fuera de la pieza. |
| `map-spa/LENGUAJE-v2.md` · `tokens-v2.css` | Lenguaje B completo, registro de 8 pareos, anatomía de lámina, gesto spray cerrado, ritmo y variantes B-web/B-editorial. |
| `map-spa/specimen-v2-16x9.html` + 4 PNGs, 2 @2x y hoja de contactos | 4 láminas 1920×1080 distintas (portada; conclusión + número dominante; evidencia en filas; cierre oscuro), márgenes 96 px, mín. 24 px, todo rotulado EJEMPLO. |
| `producto/LENGUAJE-v2.md` · `tokens-v2.css` | Lenguaje C completo con las reglas de Job Fit subidas al lenguaje. |
| `producto/specimen-v2.html` + PNGs 1440/390 (1× y @2x) | Puerta quieta + Explorer en filas de 72 px con detalle, tabla densa y estados; móvil 390 reordenado sin ocultar nada crítico. Contenido rotulado «ejemplo». |
| `fonts/` | woff2 locales de todos los specimen (Bricolage, Plex, Newsreader de v1; Young Serif + Schibsted Grotesk bajados de Fontsource para esta propuesta). |
| `QA.md` | Revisión obligatoria: qué se abrió, qué se midió, qué se corrigió por iteración y qué queda. |
| `HUECOS-v2.md` | Lo no verificable y lo que depende de Map (logo Boykot real, Agrandir, aprobaciones pendientes, versiones de fuente a fijar, etc.). |

## Cómo aprobar / rechazar por piezas

1. Lee `CAMBIOS-v1-a-v2.md` y firma por ID: «aprueba B1, B3, C1–C6; rechaza B7 hasta verla en B-web real», por ejemplo. Cada fila se aprueba sola; nada pasa en bloque.
2. «Adoptar» entra al lenguaje al firmar. «Adoptar con prueba» entra solo cuando la prueba indicada existe y la ves en el specimen correspondiente (A1 en el mail v2, A2 en el social v2, B4 en las láminas, B6 en láminas 3–4, S6 en la hoja de sistema, C9 en el Explorer real, C10 en el primer panel de agente, B8 en el primer ensayo real).
3. Lo rechazado queda escrito en «Considerado y rechazado» y en el banco de bookmarks: se corta la adopción, no la evidencia.
4. Hasta tu firma, **v1 rige**. Si firmas una fila de B y rechazas otra de B, el lenguaje B vigente es v1 + las filas firmadas, y así se declara (nunca se presenta la mezcla como «v2 aprobada» completa).

## Reglas duras respetadas en esta propuesta

v1 intacto (nada en `./in/` modificado); nada publicado ni enviado; ningún sistema vivo tocado (tienda, Mercado Libre, BSale, Vercel, Kinsta, Mercado Público); sin secretos, datos de clientes ni costos; citas solo a URLs de `referencias.csv` o registradas como tales en los estudios; contenido de ejemplo siempre rotulado «ejemplo»; reglas de marca Boykot y `SEPARACION-MARCAS.md` de v1 intactas en todo el paquete.
