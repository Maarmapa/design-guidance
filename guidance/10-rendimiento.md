# rendimiento

**Presupuesto (v2, S10): LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 al p75 — una textura o fuente que rompe CLS es problema de oficio.**

Haz
- Reserva espacio: `width/height` en imágenes, fuentes con `font-display:swap` y métricas estables.
- Imágenes responsivas y en formato moderno; JavaScript de vista solo cuando la vista se necesita.
- Texturas CSS (repeating-linear-gradient) antes que WebGL; todo movimiento con pausa.
- Mide con Lighthouse/PerformanceObserver en local y reporta números, no sensaciones.
No hagas
- Hero con video/WebGL de fondo sin presupuesto ni fallback quieto.
- Fuentes de pago o woff2 sin subconjunto; CLS por tarjetas que cargan tarde y empujan la página.
- Optimizar pantallazos quitando legibilidad (menos peso sí, letra chica no).

Fuente(s): https://web.dev/articles/vitals y https://css-tricks.com
