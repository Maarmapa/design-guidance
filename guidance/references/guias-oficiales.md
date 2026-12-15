# Guías oficiales — regla → valor → fuente

Consultado el 2026-12-15. Cada valor lleva su fuente; si una guía cambió de
redacción, el link manda. Esto es un resumen de consulta, no una copia de las guías.

## Tabla regla → valor → fuente

| Regla | Valor | Fuente (consultada 2026-12-15) |
|---|---|---|
| Core Web Vitals: LCP | ≤ 2,5 s al p75 | https://web.dev/articles/vitals — «LCP should occur within 2.5 seconds» |
| Core Web Vitals: INP | ≤ 200 ms al p75 | https://web.dev/articles/vitals — «pages should have a INP of 200 milliseconds or less» |
| Core Web Vitals: CLS | ≤ 0,1 al p75 | https://web.dev/articles/vitals — «maintain a CLS of 0.1 or less» |
| Umbral de medición CWV | percentil 75, segmentado móvil/desktop | https://web.dev/articles/vitals |
| Fuente: mostrar texto rápido | `font-display: swap` es la estrategia que menos retrasa el render; entregar la fuente temprano | https://web.dev/articles/font-best-practices |
| Fuente: evitar salto de layout | fallback proporcionado parecido, preload de fuente crítica, dimensionar imágenes/video con `width`/`height` | https://web.dev/articles/css-web-vitals y https://web.dev/articles/optimize-cls |
| Imágenes: reservar espacio | `width` y `height` siempre; `srcset`/`sizes` para servir el tamaño correcto por dispositivo | https://web.dev/articles/optimize-cls |
| Contraste texto normal (AA) | ≥ 4,5:1 | WCAG 2.2, https://www.w3.org/TR/WCAG22/ (Recomendación W3C 2024-12-12) |
| Contraste texto grande (AA) | ≥ 3:1 | WCAG 2.2, https://www.w3.org/TR/WCAG22/ |
| Target mínimo (AA) §2.5.8 | ≥ 24×24 px CSS, o espaciado equivalente | https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html |
| Foco visible (AA) §2.4.7 | indicador de foco visible; nunca quitar el outline sin reemplazo | WCAG 2.2, https://www.w3.org/TR/WCAG22/ |
| Foco: no oscurecido §2.4.11 (AA, nuevo en 2.2) | el foco no queda tapado por sticky headers u otro contenido | WCAG 2.2, https://www.w3.org/TR/WCAG22/ |
| Apple HIG: botón táctil | hit region ≥ 44×44 pt (iOS/iPadOS; 60×60 pt en visionOS) | https://developer.apple.com/design/human-interface-guidelines/buttons |
| Apple HIG: texto iOS | tamaño por defecto 17 pt, mínimo 11 pt (iOS/iPadOS) | https://developer.apple.com/design/human-interface-guidelines/typography |
| Apple HIG: tipografía dinámica | usar text styles del sistema para que el texto responda al ajuste de tamaño del usuario (Dynamic Type) | https://developer.apple.com/design/human-interface-guidelines/typography |
| Apple HIG: safe areas | respetar las safe areas del sistema (Dynamic Island, notch, home indicator) | https://developer.apple.com/design/human-interface-guidelines/layout |
| Material 3: touch target | ≥ 48×48 dp (el elemento visual puede ser 24dp con padding hasta completar el target) | https://m3.material.io/foundations/designing/structure |
| Material 3: pointer target | ≥ 44×44 dp | https://m3.material.io/foundations/designing/structure |
| Material 3: densidad | el target por defecto ≥ 48×48 px CSS; no aplicar densidad a targets sin cautela | https://m3.material.io/foundations/layout/grids-spacing/density |
| Material 3 motion (sistema easing/duración): entrar a pantalla | emphasized decelerate 400 ms; standard decelerate 250 ms | https://m3.material.io/styles/motion/easing-and-duration |
| Material 3 motion: salir de pantalla | emphasized accelerate 200 ms; standard accelerate 200 ms | https://m3.material.io/styles/motion/easing-and-duration |
| Material 3 motion: en pantalla (entra y sale) | emphasized 500 ms; standard 300 ms | https://m3.material.io/styles/motion/easing-and-duration |
| Material 3 motion: escala por tamaño | transiciones chicas cortas (ej. 200 ms), grandes largas (ej. 500 ms) | https://m3.material.io/styles/motion/easing-and-duration |
| Material 3 type scale | 15 estilos baseline + 15 emphasized, de Display Large a Label Small; no se necesitan todos | https://m3.material.io/styles/typography/type-scale-tokens |

Nota sobre motion: Material anuncia que su sistema nuevo de física/springs
(reemplaza al de easing y duración) está en https://m3.material.io/styles/motion/overview
y que el sistema clásico «sigue usándose en transiciones» pero «ya no se mantiene».
Los valores de la tabla de arriba son del sistema clásico, vigentes en la página
consultada el 2026-12-15.

## Cómo usar esta tabla en el sistema

- Los techos CWV (2,5 s / 200 ms / 0,1) son los mismos que ya manda `guidance/10-rendimiento.md`.
- El piso WCAG 24px (§2.5.8) es piso legal AA; la meta móvil propia del sistema
  (44px en acción primaria) viene del HIG de Apple y de Material (48dp), no de WCAG.
- Las duraciones Material (200–500 ms) son más largas que la tabla v2 propia
  (<300 ms rutina): la tabla v2 es más estricta a propósito; Material sirve como
  contraste cruzado, no como reemplazo.
