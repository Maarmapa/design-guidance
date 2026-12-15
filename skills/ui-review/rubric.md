# Rúbrica ui-review — 0 a 3 por ítem (total 33)

**v2 aprobada (2026-12-14): la estructura de la rúbrica no cambió** (11 ítems, 0–33, mezcla 70/30 igual que en la corrida de Job Fit bajo v1); solo se precisaron los descriptores con los números v2. Por eso los puntajes de `examples/jobfit/` siguen siendo comparables sin re-correrlos.

La puntúa el agente mirando las capturas (subjetivo, con criterio observable). La parte objetiva sale del checker (`scripts/check.mjs`): axe, fuentes, contraste, targets, overflow, web-vitals. El puntaje final mezcla ambas con estos pesos explícitos:

- **Subjetivo (rúbrica): 70%** — estos 11 ítems, 0–33.
- **Objetivo (checker): 30%** — se traduce a 0–3 por ruta así: axe sin violaciones críticas/serias = 3 (solo moderadas = 2, serias = 1, críticas = 0); sin texto <12px ni cuerpo bajo el piso = 3; contraste sin fallas <4.5/3 = 3; targets sin <24px = 3; sin overflow horizontal = 3; LCP ≤2.5s + CLS ≤0.1 + INP aprox. ≤200ms = 3. Promedia esos 6 chequeos a escala 0–3.
- **Final = 0.7 × rúbrica + 0.3 × checker**, expresado como porcentaje del máximo. Declara ambos números por separado en el reporte.

| # | Ítem | 0 | 1 | 2 | 3 |
|---|---|---|---|---|---|
| 1 | Jerarquía / veredicto primero | Sin titular claro ni dato clave; todo al mismo peso | Título neutro, veredicto escondido | Veredicto visible, acción primaria única | Titular-conclusión + dato clave + 1 acción en <3s |
| 2 | Tipografía | Cuerpo <14px o <12px frecuente | Cuerpo chico en móvil o huérfanas | Cuerpo ≥16/18, escala cerrada, alguna huérfana | Cuerpo grande, lh correcto, sin huérfanas, numerales tabulares (.tnum) por defecto en scores/montos/conteos |
| 3 | Espaciado / ritmo | Apretado o con hueco muerto | Valores sueltos fuera de escala | Escala casi completa, márgenes ok | Ritmo 8/16/24… consistente, hairlines prolijas |
| 4 | Color / acento solo accionable | Acento por todas partes o contraste malo | Acento decorativo frecuente | Acento casi solo en acción | Un gesto de acento, AA medido en cada par |
| 5 | Movimiento + reduced-motion | Sin reduced-motion o animación distrae | Reduced-motion a medias o duraciones fuera de tabla | Dentro de la tabla v2 (botón 100–160ms … drawer 200–300ms, techo <300ms) y quieto con reduced-motion | Como el 2, más: interrupible, easings por situación, trama solo con ficha completa y pausa; reduced-motion como regla dura (estado final o crossfade instantáneo) |
| 6 | Formularios | Sin etiquetas, errores invisibles | Placeholder como etiqueta | Etiqueta visible, error junto al campo | Etiqueta + ayuda + autocomplete + error con causa |
| 7 | Estados vacío/error/carga | Pantalla blanca o spinner eterno | Vacío sin acción siguiente | Estados presentes, carga salta (CLS) | Vacío con siguiente acción, carga con skeleton de alto exacto sin salto, error con causa y reintento (por fila si aplica), sin dato con fecha, score siempre con explicación; estados de agente con texto y modelo |
| 8 | Mobile (390px) | Desktop encogido, overflow | Overflow leve o targets chicos | 1 columna, sin overflow, targets ≥24 | Reordenado sin ocultar nada crítico, meta 44px |
| 9 | Accesibilidad | Foco invisible, estado solo por color | Foco débil o alt ausente | Foco visible, semántica básica ok | AA completo: foco 2px, targets, texto en estados, landmarks |
| 10 | Rendimiento | LCP/CLS fuera de presupuesto sin medir | Sin medir o CLS alto | Medido, cerca del presupuesto | LCP ≤2.5s, CLS ≤0.1, INP ≤200ms aprox. |
| 11 | Anti-patrones IA | Gradiente+glass+cards genéricas | 2–3 tells de plantilla | 1 tell menor | Ningún tell; gesto elegido y declarado |

Uso: registra por ruta y viewport si difieren (ej. `/` desktop vs móvil). Un ítem sin evidencia en pantalla se puntúa con lo visible + lo del checker, y se anota.
