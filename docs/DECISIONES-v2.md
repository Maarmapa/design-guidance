# Decisiones v2 — qué entró y qué no (resumen)

Estado: **v2 aprobada por Map el 2026-12-14** («Ok está bien vamos», C-241). Rige en `tokens/`; la v1 completa quedó en `tokens/archivo-v1/` (solo referencia). Detalle fila por fila, con evidencia: [CAMBIOS-v1-a-v2.md](CAMBIOS-v1-a-v2.md).

## Aprobadas: 37 filas (26 adoptar + 11 adoptar con prueba)

- **Base S1–S11:** pregunta «¿elegido o por defecto?» escrita por pieza; contrato de lista cerrada verificable; tabla de motion (botón 100–160 ms, tooltip 125–200, dropdown 150–250, modal/drawer 200–300 de rutina, techo micro <300 ms); `prefers-reduced-motion` como regla dura (apaga loops/scroll-driven/parallax, deja estado final o crossfade instantáneo); ficha de trama obligatoria; derivación `color-mix(in oklch,…)` con re-medición de todo derivado con texto; targets ≥24 px (meta móvil 44) y foco visible ≥2 px; numerales tabulares por defecto; un borde por estructura; rendimiento como criterio (LCP ≤2,5 s, INP ≤200 ms, CLS ≤0,1 p75); desborde horizontal medido (`scrollWidth ≤ innerWidth` a 1440/390).
- **A Boykot A1–A5:** semitono/cruces con ficha y still en mail/social (sin lima en la trama, sin WebGL/MP4 en mail); gramática de póster histórico en social; grano/halftone medido sobre foto en vez de gradiente; limitaciones de mail como regla de producción; notas de producción fuera de la pieza.
- **B MAP SpA B1–B10:** titular-conclusión + un elemento dominante por lámina; versiones present/send del deck; margen de lámina 96 px, grilla de 5 bandas y mínimo 24 px también para etiquetas/pie (send: mín. 18 px); registro de 8 pareos tipográficos medidos; gesto spray de lista cerrada (4 formas, uno por pieza); lámina rica sin cards y ritmo oscuro/claro declarado; B-web con un solo gesto scroll-driven declarado o ninguno; B-editorial con una demo tocable o tabla viva por ensayo; entrega como página viva con procedencia por regla; fuentes woff2 locales.
- **C Producto C1–C11:** fila-lista de 72 px sin tarjeta; tabla densa 48–56 px como vista persistida (`vista=`); URL como estado y filtros como texto con conteo; sueldo con moneda + base + fuente junto al título (nunca mezclar monedas; n<3 suprime la mediana); una acción primaria por fila siempre visible; estados completos como componentes (vacío con siguiente acción, carga de alto exacto, error con causa y reintento, sin dato con fecha, score siempre con explicación); numerales tabulares y `~` de incertidumbre; ficha settle cerrada (paso 7 px, 1 px a 45°, 3,5 %, amplitud máx. 6 px, pausa obligatoria, solo puerta/header); motion acotado y view transition lista→ficha con fallback; catálogo de estados de agente siempre con texto y modelo; Young Serif + Schibsted Grotesk en woff2 locales.

## Adoptar con prueba — ya rigen, prueba pendiente en uso real (11)

S6 (re-medir cada derivado `color-mix` con texto en el motor real), A1–A3 (pieza real de campaña mail/social), B4 (pareos en láminas reales), B6–B9 (láminas/ensayo/página viva reales), C9 (view transition en el Explorer real, incl. motor sin soporte), C10 (primer panel de agente real en C). Si una prueba falla, la fila se revierte con registro — ver CAMBIOS.

## NO adoptadas: 13 (R-A a R-M) — no aplicar

R-A receta «look anti-IA»; R-B gradiente hero; R-C glassmorphism/Liquid Glass bajo texto; R-D WebGL/MP4 en mail Boykot; R-E deck oscuro permanente con cards specimen; R-F «consola oscura» como tema de C; R-G bento grid para listas en C; R-H kinetic typography/parallax/cursor-follow en cada hero; R-I dopamine colors/maximalismo cromático; R-J copiar marcas por capa (paleta/logo ajenos); R-K biblioteca de componentes «stunning» sin estados como sistema; R-L shader WebGL a sangre en la puerta de C; R-M land-book/lapa.ninja/siteinspire como referencias citadas (no verificadas).

## Huecos abiertos

1. Logo real Boykot y fuente Agrandir exacta (los entrega Map; placeholder rotulado, nunca sustituto).
2. Versiones fijadas (versión y hash) de Young Serif y Schibsted Grotesk: hoy woff2 de Fontsource bajados el 2026-12-14.
3. Pasada de referencias de diseño chileno/latinoamericano: los estudios miraron sobre todo web en inglés.
4. Pruebas en uso real de las 11 filas «adoptar con prueba» (arriba).
