# Ronda 3 — crítica con modelo externo (Claude Opus vía CLI) — última ronda

Prompt: misma estructura + resumen de cambios tras r2. Archivos: sbs-c-dashboard-r3.jpg + mob-c-dashboard-r3.jpg (~/dg-v2/work, no versionados). Tras esta ronda no se itera más: lo débil restante queda declarado en REVIEW.md.

# Crítica de c-dashboard r3: panel de despachos, Lenguaje C

**Ojo con el móvil:** la captura se ve muy reducida y no pude ampliarla, porque el permiso para recortar la imagen quedó pendiente y no lo tengo. Aun así, en todas las filas la segunda línea (comuna · ventana · conductor) y el "kg" se ven como texto montado encima de otro texto. Si de verdad se superponen, es un bug que no puede salir. Revísalo a tamaño real antes de cualquier otra cosa.

## Notas por eje

| Eje | Nota | Justificación |
|---|---|---|
| Jerarquía | **6** | La tabla manda, bien. Pero las barras negras del gráfico son la mancha más oscura de la página y le quitan protagonismo a la alerta, que es lo que hay que hacer ahora. El h1 (~20px) y los números KPI (26px regular) pesan casi lo mismo. |
| Tipografía | **7** | Geist y Plex Mono están bien repartidas y los números son tabulares. Pero el cuerpo de tabla a ~12px se ve chico para 48px de fila, y el eyebrow en mono mayúscula espaciada es un cliché (ver abajo). |
| Espacio y ritmo | **6** | Los KPI siguen con un hueco de ~60px muerto entre el número y la bajada. Queda una columna derecha vacía bajo "Atajos" y ~50px de aire extra antes del footer. La tabla sí tiene buen ritmo. |
| Color | **7** | Cuento unos 6 grupos (crema, tinta, gris, óxido, verde, borde), justo en el límite. El óxido está bien contado. Pero el fondo teñido de la alerta más el botón óxido son dos gestos de acento en el mismo bloque, y el verde de "Entregado" compite con él. |
| Copy / contenido | **5** | Hay contradicciones de datos visibles, detalladas abajo. Para un panel operativo eso pesa más que cualquier detalle visual. |
| Accesibilidad / usabilidad | **5** | El indicador de orden miente. En móvil, el KPI "Retrasadas" queda fuera de pantalla y las filas parecen tener texto superpuesto. Los estados con texto y el foco están bien. |

**Se siente de diseñador humano: 6/10.** La estructura y la densidad son de alguien que entiende de producto. Los errores de coherencia y el kit de piezas son de plantilla.

## Errores de contenido que vi en la imagen

1. **El orden por ventana es falso.** "Ventana ↑" está activo, pero las filas van 08:00, 08:00, 09:00, 07:30, 10:00, 07:00… El `aria-sort` le anuncia un orden que no existe a quien usa lector de pantalla.
2. **El plazo ya pasó.** El pie dice "actualizados hoy a las 09:41" y la alerta pide asignar "antes de las 08:30". El KPI dice "La primera ventana abre a las 09:00", que ya ocurrió. OC-4824 y OC-4825 ya están dentro de su ventana sin conductor. La alerta debería decir "atrasada para asignar", no dar un plazo vencido.
3. **El atraso se define de dos formas.** La nota bajo la tabla dice "sobre la salida programada, no sobre la ventana", pero el KPI de Retrasadas dice "18 y 24 min sobre la ventana". Es justo lo que la ronda 3 quería arreglar.
4. **"Salidas por hora" no cuenta salidas.** El gráfico cuenta aperturas de ventana, y según tu propia definición la salida programada es otra cosa. Cambia el título a "Ventanas por hora de apertura".
5. **Errata en la alerta:** "asignalos" debe ser "asígnalas" (son órdenes, femenino, y lleva tilde).
6. Detalle menor: OC-4831 (ventana 12:00–15:00) aparece "En ruta" a las 09:41. Es posible, pero llama la atención. Confírmalo o cámbialo.

Las cuentas sí cuadran: 5 + 4 + 2 + 3 = 14, y el gráfico (3·4·3·2·1·1) coincide con la tabla.

## Las 5 correcciones más rentables

1. **Arreglar el móvil y el orden** (bloqueantes):
   - Segunda línea de las filas: `display:flex; gap:8px; min-width:0`, con `text-overflow:ellipsis` en el conductor y sin `position:absolute`.
   - Ordenar de verdad por inicio de ventana: 07:00, 07:00, 07:30, 08:00…
2. **Coherencia temporal:**
   - Bajada del KPI Retrasadas: "18 y 24 min sobre la salida".
   - Alerta: "Dos ventanas ya abiertas sin conductor (09:00)". OC-4830 va como secundaria.
   - Gráfico: "Ventanas por hora".
   - "asígnalas".
3. **Bajar el peso del gráfico:** barras en gris tinta al ~55% (algo como `#101820` al 0.55, o un token gris existente), con un ancho de barra ≤ 60% del paso. Así la alerta pasa a ser lo más contrastado de la columna derecha.
4. **Compactar los KPI:**
   - Bajada pegada al número con un gap de 4px (alto de tarjeta ~88px en vez de ~135px).
   - Número a 28px semibold (600) para que se separe del h1, que puede subir a 24px (≤3× un cuerpo de 13px, cumple).
5. **KPIs en móvil:** el orden de la franja debe ser Retrasadas → Por asignar → En ruta → Total, porque lo urgente tiene que verse sin hacer scroll. Además:
   - Chips de filtro a ≥44px de alto en móvil.
   - Una sola fila con scroll horizontal (hoy ocupan 3 líneas).
   - El cuerpo de la tabla en desktop a 13px.

## Lo que delata "plantilla de IA"

- **El eyebrow en mono mayúscula espaciada** ("BODEGA PROVIDENCIA · VIERNES 18 DE DICIEMBRE") sobre un h1 sans. Es la firma más reconocible de los dashboards generados en 2025–26.
- **La fila de 4 KPI idénticos** (etiqueta / número grande / bajada gris) con alturas iguales y el mismo hueco interno.
- **La paleta crema + óxido** ("warm minimal"), más la columna derecha hecha de tarjetas apiladas con el mismo radio y borde (Atención / gráfico / Atajos). Ninguna rompe el molde.
- Sobre todo, **los datos que se contradicen entre bloques.** Un diseñador que armó el caso a mano no deja "sobre la ventana" justo encima de una nota que dice "no sobre la ventana".

**Sobre el referente:** la home de Stripe es una landing de marketing, no un panel operativo, así que sirve poco para juzgar densidad de tabla. Para eso compararía con una vista de lista de Linear o el dashboard de pagos de Stripe, no con su hero.

**Reglas v2:** ningún cambio de la ronda 3 choca con una regla dura. Lo único al borde es color: 6 grupos, el máximo permitido. Si quieres agregar algo, primero saca uno; el verde es el mejor candidato a pasar a tinta.
