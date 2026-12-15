# mobile first

**390px primero: 1 columna, acción primaria visible, nada crítico escondido tras un menú.**

Haz
- Diseña a 390×844: 1 columna, fichas apiladas, titular con quiebre manual, textura quieta.
- Targets ≥24px (meta 44px en la acción primaria móvil); cuerpo ≥16px; sin overflow horizontal medido (`scrollWidth ≤ innerWidth` a 1440/390, v2 S11).
- En C: fila de 72px sin tarjeta o tabla densa 48–56px; URL como estado (`vista=`, filtros) para compartir y recargar la misma vista.
- Reordenar, no ocultar: lo crítico de desktop sigue visible en móvil.
- Imágenes responsivas (`srcset/sizes`, `width/height` para no romper CLS).
No hagas
- Desktop encogido, hover como único camino, o filtros esenciales enterrados.
- Texto <16px en móvil para "que quepa".
- Tap targets pegados <24px o gestos sin alternativa visible.

Fuente(s): https://web.dev/articles/vitals y https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum
