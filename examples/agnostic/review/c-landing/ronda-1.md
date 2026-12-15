# Ronda 1 — crítica con modelo externo (Claude Opus vía CLI, claude -p --model opus --allowedTools Read)

Prompt: ver prompt guardado en el resumen de trabajo; archivos leídos: sbs-c-landing-r1.jpg + mob-c-landing-r1.jpg (en ~/dg-v2/work, no versionados).

# Crítica de la pieza C · landing Northwind (r1)

**Antes de las notas:** las medidas salen de JPGs reducidos. El desktop está a escala ~0,42 (1440 → ~606 px) y el móvil viene muy angosto. Los px que doy son estimados con ±10–15 %. Hay cosas que no pude ver en una imagen estática: el contraste exacto, el foco, el motion y los targets reales. La comparación tampoco es pareja: tu pieza es la página completa achicada y Linear es un recorte del viewport a casi el doble de escala. Así tu pieza se ve más tímida de lo que es. Para la r2 conviene capturar ambas a 1440×900.

## Notas por eje

| Eje | Nota | Justificación |
|---|---|---|
| Jerarquía | **6** | El h1 manda bien (~48 px), pero la fila de 3 stats compite con los CTA. Además el CTA final queda débil (h2 de ~24 px con un botón chico). En móvil los h2 se ven casi del mismo tamaño que el h1. |
| Tipografía | **6** | El par Geist + Plex Mono está bien elegido, pero la mono está en todas partes: eyebrows, números, pills, chips y tabla, y deja de significar "dato". En la tabla del hero los IDs y horarios se cortan en dos líneas ("OC-/4821", "08:00–/10:00"), un error que un diseñador no deja pasar. |
| Espacio y ritmo | **5** | El hero está apretado: los stats quedan pegados al microcopy y a la línea divisoria. Desde Funciones hacia abajo todas las secciones tienen el mismo gap y el mismo patrón (eyebrow, h2, bajada, filas con hairline), así que el ritmo es plano. Hay hairlines en cada fila y eso resta. |
| Color | **7** | El papel cálido es sobrio y hay cero gradientes. El problema: la arcilla se escapa del CTA hacia los eyebrows, los "01/02/03" y el badge "EL MÁS USADO", y rompe tu propia regla. Además los pills de estado confunden: "En ruta" y "Entregado" son el mismo pill oscuro relleno, y el único que de verdad importa ("Retrasado 18 min") es el más débil. |
| Copy / contenido | **8** | Lo mejor de la pieza. Es concreto y local (comunas, CLP, IVA, "120 pedidos de ejemplo", "antes de que el cliente llame"). El OC-4819 de la tabla vuelve a aparecer en el texto de Funciones, y esa coherencia es muy de humano. Descuento: "94 % entregas en ventana, 2026" no tiene fuente, y "−21 min" es ambiguo (¿atraso que baja?). |
| Accesibilidad / usabilidad | **5** | En 390 la tabla se corta a la derecha ("T. Ro", "C. Me") sin ninguna señal de scroll. Las FAQ no muestran nada que indique que se abren (ni + ni chevron). El microtexto gris de ~12 px se ve bajo AA, pero desde un JPG no lo puedo confirmar. |

**Se siente de diseñador humano: 6/10.** El contenido parece de humano y el esqueleto parece de plantilla.

## Qué delata "plantilla de IA"

**El orden canónico del SaaS genérico, completo y sin desviarse:** eyebrow mono en mayúsculas sobre cada sección → hero partido 50/50 → fila de 3 stats → 3 features numeradas → 3 planes con el del medio destacado ("EL MÁS USADO") → FAQ → banda de CTA final.

Ninguna decisión de layout nace del producto. Cambias "despachos" por "facturas" y la página sirve igual. Los 3 stats sin fuente y los eyebrows en cada sección son los dos tics más reconocibles.

## Las 5 correcciones más rentables

1. **Arreglar la tabla del hero, que es tu imagen principal.**
   - En las columnas Orden y Ventana: `white-space: nowrap` + `font-variant-numeric: tabular-nums`.
   - Grid del hero en 5/7 en vez de ~1/1, para que la tabla tenga ≥640 px de ancho.
   - En 390: filas apiladas (línea 1: ID + estado; línea 2: comuna · ventana · conductor), o `overflow-x` con un fade visible.
   - Meta: 0 celdas cortadas a 1440 y a 390.

2. **Arcilla solo en CTA, de verdad.**
   - Eyebrows, números 01–03 y badge pasan al token `ink-muted`.
   - Meta: cantidad de elementos en arcilla = cantidad de CTA primarios (3: hero, plan Equipo y CTA final). Uno por bloque.
   - De paso, saca el eyebrow de Funciones, Precios y Preguntas: el h2 ya dice lo mismo.

3. **Medida del texto.**
   - Descripciones de Funciones: `max-width: 60ch` (hoy rondan ~82 caracteres por línea).
   - Bajadas de sección: `max-width: 42ch` (hoy rondan ~88).
   - Bajada del hero: 45ch (hoy ~55).
   - Las tres están fuera de tu regla de 55–68ch para prosa y 20–45ch para bajadas.

4. **Jerarquía de los estados en la tabla.**
   - Máximo 1 pill relleno por tabla, y que sea "Retrasado" (peso 600 + punto). "En ruta" va en outline. "Entregado" va como texto `ink-muted` sin pill.
   - Así el atraso, que es la promesa del titular, se lee en menos de 1 s sin sumar un grupo de color.

5. **Escala en móvil y FAQ.**
   - En 390: h1 36 / h2 24 / CTA final 28 px, o sea h2 ≤ 0,67× h1. Hoy se ven casi iguales y el CTA final ocupa 4 líneas.
   - FAQ con `<details>` e indicador +, filas ≥48 px de alto y foco de 2 px en `summary`.
   - Los stats: o los sacas, o les pones fuente ("piloto con 3 bodegas, oct–nov 2026").

Si aplicas la 1, la 2 y la 4, creo que pasas a ~7,5: la tabla se vuelve la pieza que firma un humano. Para llegar a 8 o más tienes que romper el esqueleto. Por ejemplo, que Funciones muestre tres estados reales de la misma tabla en vez de filas 01/02/03.
