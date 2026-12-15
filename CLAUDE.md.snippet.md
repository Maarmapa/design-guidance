## Guía de diseño (Maarmapa/design-guidance) — v2 aprobada, sistema activo
- Antes de tocar UI: detecta lenguaje A/B/C (tokens/README.md). App/web de producto = C. La v1 está archivada en tokens/archivo-v1/ (solo referencia).
- Veredicto primero, una acción primaria por bloque, acento solo en lo accionable. Pregunta de control por pieza: «¿elegido o por defecto?», con respuesta escrita.
- Cuerpo ≥16px móvil / ≥18px desktop recomendado; nada <12px salvo etiquetas mono. Numerales tabulares (.tnum) por defecto en scores/montos/conteos.
- Contraste AA (≥4.5 normal / ≥3 grande, derivados color-mix re-medidos), foco visible ≥2px, targets ≥24px (meta 44 móvil).
- Movimiento con tabla: botón 100–160ms, tooltip 125–200, dropdown 150–250, modal/drawer 200–300 de rutina, techo micro <300ms. prefers-reduced-motion es regla dura: apaga loops/scroll-driven/parallax y deja estado final o crossfade instantáneo. Toda trama con ficha obligatoria (paso, trazo, ángulo, opacidad, amplitud, pausa).
- Espaciado en escala 8/16/24/32/48/64/96; un borde por estructura; sin cards dentro de cards ni gradiente hero genérico. En C: fila-lista de 72px sin tarjeta y tabla densa 48–56px.
- Estados como componentes (vacío con siguiente acción, carga de alto exacto, error con causa y reintento, sin dato con fecha, score siempre con explicación). Performance: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1.
- Para revisar una pantalla: corre la skill ui-review (capturas 1440x900 + 390x844, checker y rúbrica).
