# Patrones móviles — qué manda cada guía y qué se ve en la práctica

Consultado el 2026-12-15. Mobbin exige login y no se raspó: lo «Mobbin-style» de
acá son patrones comunes de apps (onboarding, listas, hojas inferiores,
pull-to-refresh, tabs) descritos desde las guías oficiales y estudios públicos
citados, sin copiar pantallas de terceros.

## Targets y espacio para el dedo

| Fuente | Valor | Link |
|---|---|---|
| WCAG 2.2 §2.5.8 (AA) | mínimo 24×24 px CSS, o espaciado equivalente | https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html |
| Apple HIG (Buttons) | hit region ≥ 44×44 pt en iOS/iPadOS | https://developer.apple.com/design/human-interface-guidelines/buttons |
| Material 3 | touch target ≥ 48×48 dp; puntero ≥ 44×44 dp | https://m3.material.io/foundations/designing/structure |
| Nielsen Norman Group | mínimo práctico ~1cm×1cm físico (0,4 in) para selección rápida y sin error de dedo; el espacio entre targets importa tanto como el tamaño | https://www.nngroup.com/articles/touch-target-size/ |
| Baymard (benchmark móvil 2024) | 86% de los sitios móviles evaluados no hace los elementos suficientemente grandes (hit area ≥7mm×7mm medido en pantalla) y 74% no deja suficiente espacio entre elementos tocables (mínimo ~2mm, más cuando el error cuesta) | https://baymard.com/blog/mobile-ux-ecommerce |

Lectura para el sistema: el piso duro es 24px (WCAG AA). La meta útil en móvil es
44–48px con separación: es lo que coinciden Apple, Material, NN/g y Baymard, por
caminos distintos. Un link inline en una frase es la excepción contemplada por
WCAG («Inline»), no la norma para navegación.

## Márgenes, safe areas y layout

- **Safe areas primero.** Apple pide respetar las safe areas del sistema para que
  la Dynamic Island, el notch o el home indicator no tapen contenido ni controles:
  https://developer.apple.com/design/human-interface-guidelines/layout
- **Layout por espacio disponible, no por aparato.** Apple recomienda decidir por
  «size classes» (regular/compact) y no por tipo de dispositivo ni orientación: misma fuente, sección Adaptability.
Material, en su misma línea, organiza el layout por clases de tamaño de ventana
(compacto/medio/expandido) dentro de la sección de layout de m3.material.io;
consultar ahí la versión vigente de los cortes.
- **Márgenes de lectura.** En lo medido en esta carpeta, las homes a 390px dejan el
  contenido en 1 columna con el contenedor principal a todo el ancho útil menos el
  padding lateral del sitio (JSON `contenedorPrincipalPx` en `mediciones/*-390x844.json`).
  No hay un ancho único de la industria: lo que se repite es 1 columna y acción
  primaria visible sin scroll horizontal.

## Tipografía en móvil

- iOS: tamaño por defecto 17pt y mínimo 11pt, con Dynamic Type para que la persona
  ajuste el tamaño del sistema (Apple HIG Typography, 2026-12-15).
- En web: cuerpo de lectura ≥16px evita el zoom automático de iOS al enfocar inputs
  (regla ya presente en `guidance/06-formularios.md`); en lo medido, el tamaño raíz
  es 16px en las seis homes de producto-vara (relación h1/cuerpo sobre 16px en cada
  JSON de `mediciones/`).
- Jerarquía por peso/tamaño, pocas familias: Apple pide «minimizar el número de
  typefaces» aunque la interfaz sea muy customizada (HIG Typography).

## Patrones tipo Mobbin (descritos desde guías, sin raspar Mobbin)

1. **Onboarding en 1–3 pantallas con salida visible.** Patrón consistente con la
   divulgación progresiva de Apple («progressive disclosure makes layouts cleaner»,
   HIG Layout): mostrar lo mínimo, dejar saltar, y no pedir datos antes de entregar
   valor. En el sistema ya está como regla de formularios (pide poco, arriba).
2. **Listas de una columna, fila completa tocable.** NN/g: listas de links y botones
   apilados fallan por targets pegados; la fila tiene que ser el target, no el texto
   suelto adentro (https://www.nngroup.com/articles/touch-target-size/). Es la misma
   idea de la fila de 72px en lenguaje C.
3. **Hojas inferiores (bottom sheets).** Material las define como contenido secundario
   anclado abajo, con entrada decelerate y salida accelerate en su sistema de motion
   (https://m3.material.io/styles/motion/easing-and-duration). Regla derivada: la hoja
   no tapa la acción primaria ni el foco; con `prefers-reduced-motion`, sin desplazamiento.
4. **Pull-to-refresh solo donde hay lista que recargar.** Patrón nativo de listas;
   no aplica a páginas de lectura ni a formularios a mitad de llenado. Si se usa,
   el gesto necesita alternativa visible (botón recargar), igual que ningún gesto
   sin alternativa en `guidance/08-mobile-first.md`.
5. **Tabs / barra de navegación inferior.** Material y Apple coinciden en que la
   navegación principal de una app vive abajo al alcance del pulgar, con targets
   ≥44–48px; en web responsive el equivalente medido es header compacto + menú, no
   calcar una tab bar nativa en un sitio de lectura.

## Rendimiento móvil (web.dev)

- LCP ≤2,5s, INP ≤200ms, CLS ≤0,1 al p75 segmentado móvil/desktop:
  https://web.dev/articles/vitals
- Reservar espacio de imágenes con `width`/`height` y servir tamaños por dispositivo
  con `srcset`/`sizes`: https://web.dev/articles/optimize-cls
- El hero WebGL/canvas pesado se paga en LCP móvil: en `mediciones/RESUMEN.md`
  comparar `peso.lcpAproxMs` 1440 vs 390 en ganadores experimentales.
