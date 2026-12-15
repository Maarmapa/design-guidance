# Hallazgos — los 10 más importantes de la Fase 1A

Fecha: 2026-12-15. Cada hallazgo separa **MEDIDO** (JSON de `mediciones/` o guía
oficial citada) de **CITADO** (fuente pública con link). La regla propuesta es
una propuesta para v2.1: ninguna entra a v2 sin GO de Map.

## 1. El h1 de producto vive entre 2,75× y 4,75× el cuerpo; el de marketing, más arriba en móvil

- Evidencia (MEDIDO): Linear 44px/2,75×, Stripe 48px/3×, Vercel 64px/4×, Arc
  76px/4,75×, Apple iPhone 80px/4,71× (desktop); a 390px: 24–52px y 1,5–3,25×.
  JSON en `mediciones/<producto>-1440x900.json`, campo `relacionH1Body`.
- Regla propuesta (B y C marketing/hero): h1 ≥3× el cuerpo en desktop, con techo
  de quiebre pensado (balance); en producto denso (C app), h1 ≤3× y titular de
  pantalla como veredicto, no como póster.
- Pieza de galería: B hero-landing y C hero-landing (subir el contraste de escala
  o declararlo: hoy el titular compite con bajada del mismo peso relativo).

## 2. Dos voces tipográficas bastan: familia de texto + mono de datos

- Evidencia (MEDIDO): las seis vara usan 1–2 familias dominantes por cantidad de
  texto (Linear Inter+Berkeley Mono; Vercel GeistSans+Geist Mono; Apple SF Text+SF
  Display) y la mono aparece para etiquetas/datos. Contra Labs: GT Standard +
  Geist Mono + GT Era Display — 3 como máximo. JSON campo `familias`.
- CITADO: Apple HIG pide minimizar typefaces
  (https://developer.apple.com/design/human-interface-guidelines/typography).
- Regla propuesta (A/B/C): máximo 2 familias por pieza en C, 3 en A/B con la
  tercera solo display; mono reservada a etiquetas, folios y números tabulares.
- Pieza: C dashboard (mono solo en scores/columnas) y B deck-01 (display ≠ texto).

## 3. La medida de lectura real va de ~30 a ~60ch; el contenedor de página no manda

- Evidencia (MEDIDO): prosa válida más larga — Linear ~57ch/736px, Arc ~42ch/590px,
  Locomotive ~31ch/670px; Stripe 75ch/920px es nota legal, no lectura principal.
  En varios ganadores el «párrafo» del script era una etiqueta y se descartó
  (ver `productos-vara.md`). JSON campo `medida` (+ `muestra` para auditar).
- Regla propuesta (A/B/C): medida de prosa larga 55–68ch como rango de chequeo
  en el checker; bajadas de marketing 20–45ch; nunca medir el ancho de `main`.
- Pieza: A newsletter-email (prosa en 640px) y C hero-landing (bajada corta
  contra titular grande, patrón Apple iPhone 80px/20ch).

## 4. La grilla de 12 se sostiene en desktop aunque cambie todo lo demás

- Evidencia (MEDIDO): grids de 12 tracks en Vercel (1392px), Stripe (1266px),
  Locomotive e Immersive Garden/Lusion a 1440px; a 390px bajan a 2–6 tracks
  visibles. JSON campo `grids`.
- Regla propuesta (B/C): contenedor web declarado (p. ej. 1392–1440px borde a
  borde con padding de sistema) sobre grilla de 12; a 390px, 1 columna de lectura
  y grilla solo de componentes. El margen lateral se declara por lenguaje, no
  por pantalla.
- Pieza: B grilla (casos) y C grilla (lista de trabajo): mostrar la grilla de
  fondo como ficha en la pieza, no solo el resultado.

## 5. El presupuesto de color se cuenta en grupos, y el rango sano es 3–9 (con outliers declarados)

- Evidencia (MEDIDO): grupos con tolerancia — Locomotive 2, Lusion 2, Immersive
  Garden 3, Teenage 3, Vercel/Apple CL 6, Linear 9, Arc 9; Stripe 28 por
  gradientes/foto (outlier que se declara, no se promedia). JSON
  `coloresDistintosAgrupados` y `coloresTop6`.
- Regla propuesta (A/B/C): lista cerrada por lenguaje con **máximo 6 grupos de
  color en texto/UI** (sin contar fotografía) y conteo automático en el checker;
  todo grupo nuevo entra como token o no entra.
- Pieza: C dashboard y A grilla (hoy la grilla de productos usa bloques de color
  como «foto»: contarlos dentro del presupuesto o declararlos excepción).

## 6. El motion rutinario de producto vive en 100–300ms con 1–2 curvas; lo largo es firma única

- Evidencia (MEDIDO): Linear 0,1–0,15s, Vercel 0,1–0,15s
  `cubic-bezier(0.4,0,0.2,1)`, Stripe 0,3s, Arc 0,2s de rutina + 0,7s de pieza.
  Ganadores: Locomotive 0,9s, Lando Norris 0,75s `cubic-bezier(0.65,0.05,0,1)`.
  JSON campo `motionCss`.
- CITADO: Material 3 separa entrar (250–400ms) de salir (200ms) y escala por
  tamaño de transición (https://m3.material.io/styles/motion/easing-and-duration);
  la tabla v2 propia ya baja la rutina a <300ms.
- Regla propuesta (A/B/C): rutina 100–250ms ease-out con una curva de sistema
  por lenguaje; máximo **una** excepción de pieza de 300–900ms declarada por
  pantalla; esto ya es v2 — la propuesta es agregarla al checker como conteo
  (duraciones fuera de tabla = excepción escrita o falla).
- Pieza: C hero-landing (settle pausable) y B deck-03 (crossfade de láminas).

## 7. El gesto canvas/WebGL se paga en peso: sin techo declarado, el ganador experimental transfiere 7–15 MB

- Evidencia (MEDIDO): Igloo Inc ~15.039 KB y Bruno Simon ~7.042 KB transferidos
  en la carga medida, con 0 elementos de texto DOM; producto-vara va de ~328 KB
  (Linear móvil) a ~2.469 KB (Apple CL desktop). Textures.dev: ~533 KB con LCP
  1420/2268ms. JSON campo `peso`.
- CITADO: CWV p75 LCP ≤2,5s / INP ≤200ms / CLS ≤0,1
  (https://web.dev/articles/vitals).
- Regla propuesta (C primero): todo gesto canvas/WebGL lleva ficha con
  presupuesto: KB transferidos de entrada, LCP de laboratorio a 390px y degradación
  quieta en móvil/reduced-motion (la ficha de trama v2 ya lo pide: endurecerla
  con número de KB y LCP medidos en la pieza).
- Pieza: C hero-landing (settle) — publicar su peso real en la captura de review.

## 8. Targets reales: el piso es 24px (WCAG AA), la meta móvil útil es 44–48px con aire

- Evidencia (CITADO): WCAG 2.2 §2.5.8 ≥24×24px
  (https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html);
  Apple HIG ≥44×44pt (https://developer.apple.com/design/human-interface-guidelines/buttons);
  Material 3 ≥48×48dp (https://m3.material.io/foundations/designing/structure);
  NN/g ~1cm físico con separación entre targets
  (https://www.nngroup.com/articles/touch-target-size/); Baymard 2024: 86% de
  sitios móviles sin targets suficientemente grandes, 74% sin espacio suficiente
  entre ellos (https://baymard.com/blog/mobile-ux-ecommerce).
- Regla propuesta (C móvil, A escaparate): acción primaria móvil ≥44px de alto
  con ≥8px libres a cualquier otro target; filas de lista = target completo.
  (Ya parcialmente en v2: esto lo sube a chequeo con conteo de targets <44px.)
- Pieza: C grilla (fila 72px) y A formulario (checkbox/radio a target completo).

## 9. La nav global no cambia de alto entre 1440 y 390 en la vara de producto

- Evidencia (MEDIDO): Vercel 64px/64px, Linear 72px/64px, Apple 44px/48px,
  Stripe 76px/66px. Excepciones que se descartan como dato: Arc (header
  capturado incluye bloque superior) y Teenage (sin bloque nav detectado).
  JSON campo `nav`.
- Regla propuesta (C): alto de nav declarado por lenguaje e idéntico en ambos
  viewports; si cambia, se declara en el espécimen. En B deck no hay nav: el pie
  de lámina (folio) cumple ese rol estable.
- Pieza: índice de galería y C dashboard (header de herramienta).

## 10. El sistema gana cuando es lista cerrada + checker, no cuando es consejo

- Evidencia (CITADO, desde guardadas): Johan Villalba (@JohanVillalba) de Figma
  a tokens/contratos/MCP/evals; Modern Web Guidance de Chrome con scanner
  (@ericksky, @chromiumdev); skill senior-frontend con estados de UI
  (@dani_avila7) — links en `guardadas-por-map.md`.
- Evidencia (MEDIDO, de esta carpeta): todo lo anterior pudo afirmarse porque
  existe `mediciones/*.json` auditable; y tres ganadores no medibles por DOM
  (hallazgo 7) muestran el límite de medir solo estilos CSS.
- Regla propuesta (A/B/C): cada regla nueva de v2.1 entra con (a) valor, (b)
  script o chequeo que la mide, y (c) pieza de galería que la demuestra. Sin
  (b), la regla queda como principio en `guidance/`, no como token.
- Pieza: las tres galerías A/B/C completas, re-medidas con el checker extendido.

---

## Reglas propuestas que podrían entrar a v2.1 (para GO de Map)

Ninguna está activa: son candidatas con su evidencia arriba.

| # | Regla propuesta | Lenguaje | Valor |
|---|---|---|---|
| 1 | h1 hero ≥3× cuerpo (desktop), quiebre con balance | B, C marketing | ≥3×; techo declarado por pieza |
| 2 | Máximo de familias por pieza | C: 2 · A/B: 3 | contable en checker |
| 3 | Medida de prosa larga | A, B, C | 55–68ch (chequeo); bajada 20–45ch |
| 4 | Grilla desktop 12 + contenedor declarado | B, C | 12 tracks; `main` no es la medida |
| 5 | Presupuesto de color en grupos (sin foto) | A, B, C | máx. 6 grupos en UI/texto |
| 6 | Motion: rutina acotada + 1 excepción de firma | A, B, C | rutina 100–250ms; excepción ≤900ms declarada |
| 7 | Ficha canvas/WebGL con KB y LCP medidos | C (y B web) | KB entrada + LCP 390px publicados en la pieza |
| 8 | Targets móviles con conteo | C, A | primario ≥44px, ≥8px de aire; piso WCAG 24px |
| 9 | Alto de nav estable entre viewports | C | mismo px a 1440 y 390, o excepción escrita |
| 10 | Regla sin checker no entra como token | A, B, C | valor + medición + pieza demo |

Lo que **no** se propone: copiar paletas, familias ni curvas de los referentes
(la regla es el presupuesto y el chequeo, no el valor literal de otra marca);
ni subir la tabla de motion de v2 (<300ms rutina), que lo medido confirma.

## Complemento (2026-12-15): referente guardado por Map
El reel de @esnupy333 refuerza los hallazgos 2, 5 y 6 (restricción tipográfica, presupuesto de color, jerarquía sin tarjetas) y aporta 5 gestos de portafolio (collage con anotaciones, transición espacial de estado, acento solo en el foco, layout literal al tema, textura especular en un solo elemento). Detalle y límites en [`esnupy-frontends-sin-ia.md`](esnupy-frontends-sin-ia.md); es observación, no medición.

## Complemento Fase 3 (2026-12-15): dirección lujo austero (Affinity + Balenciaga)

Medido en `lujo-austero-affinity-balenciaga.md` + JSON `mediciones/affinity-*.json` y `balenciaga-*.json`: Balenciaga trabaja con **2 grupos de color** (negro y blanco puros) y header estable de 45 px; Affinity lidera con un titular serif de 148 px (50 % del viewport, 79 % en móvil) sobre hero negro con 84 %/63 % de espacio negativo aprox. Refuerza los hallazgos 2 (dos voces), 5 (presupuesto de color: la meta de dirección es 2–3 grupos, bajo el techo v2 de 6), 6 (rutina 0,1–0,2 s) y 9 (nav de alto estable). Reglas transferibles numeradas en el archivo nuevo; ninguna entra a v2 sin GO de Map.
