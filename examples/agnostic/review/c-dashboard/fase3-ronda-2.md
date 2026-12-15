Las mediciones son estimadas a ojo sobre las capturas. No me aprobaron recortar la imagen ni tomar muestras de color con script, así que no medí ningún px ni contraste con herramienta.

# Crítica c-dashboard, ronda 2

**Veredicto: no llega a 7.** Es un dashboard correcto, ordenado y con datos coherentes. Pero no es lujo austero: se ve como un SaaS bien hecho, no como un sistema de marca medido contra Balenciaga o Affinity. Hay también un error de copy que contradice los datos, y eso pesa más que cualquier detalle estético.

## Lo que quedó bien de la ronda 2
- En móvil las filas no se solapan y el wordmark se ve.
- El fondo papel-claro se lee consistente.
- Revisé las sumas una por una: 14 = 4 entregadas + 5 en ruta + 2 retrasadas + 3 por asignar. El gráfico (3/4/3/2/1/1) calza con las ventanas de la tabla.
- Que la serifa gigante y el lima no estén está bien resuelto. Esta pieza no debe tomar recursos de A ni de B.

## Puntajes

| Criterio | Nota | Por qué |
|---|---|---|
| Jerarquía | 5,5 | El "2" (~80px) es un buen gesto, pero compite con dos CTA de distinto color (negro "+ Nueva orden" y terracota "Asignar conductores"), 5 chips y 4 cajas. El h1 de ~28px queda chico al lado del KPI. Hay dos protagonistas y ninguno manda. |
| Tipografía | 6 | La grotesca y la mono para datos están bien escogidas. Hay demasiados tamaños y pesos sin escala clara: unos 7 tamaños solo en el hero. Los rótulos mono en mayúsculas del móvil ("COMUNA", "VENTANA") se ven de ~9px. La línea "14 órdenes…" a ~18px flota en x≈345 sin calzar con ninguna columna (la columna Ventana parte en ~361). |
| Espacio y ritmo | 5 | Nada de espacio negativo de lujo: el hero ocupa ~25% del primer pantallazo y el resto es tabla y cajas. En móvil cada orden mide ~205px y 14 órdenes son ~2.900px de scroll de ficha repetida. |
| Color | 5,5 | El terracota aparece en 6 lugares: rótulo RETRASADAS, estado, minutos de atraso, borde izquierdo del aviso, botón y estado de entrega. Además hay puntos verdes. El acento dejó de ser un acento. La regla dice "un acento, solo en el CTA". |
| Copy | 5 | Ver los errores abajo. |
| Accesibilidad | 6 | El estado no depende solo del color (punto + texto), bien. Hay grises de bajo contraste en textos chicos ("Buscar", rótulos móviles, nota al pie). No vi estados de foco. En móvil desaparecen Turnos, Bodegas y Reportes, y no hay menú visible. |
| **Global: "diseñador humano / marca de lujo"** | **5** | Se siente diseñado por alguien competente usando un kit, no por una dirección de arte. Le faltan rotundidad, renuncia y un solo gesto. |

## Errores de copy (de verdad, no de gusto)
1. **"— la primera ventana abre a las 09:00" es falso.** OC-4812 y OC-4814 abren a las 07:00. Lo que abre a las 09:00 es la primera orden *sin conductor*.
2. **La hora contradice las instrucciones.** El pie dice "actualizados hoy a las 09:41", pero el aviso dice "asígnalos antes de las 08:30" y "abren a las 09:00". A las 09:41 ese plazo ya venció y esas ventanas ya abrieron. O la hora de los datos es otra, o el aviso tiene que decir que el plazo ya pasó.
3. **"asignalos" va sin tilde**, en desktop y en móvil. Es "asígnalos".
4. **"La mayoría sale entre 07:00 y 09:00"** solo es cierto si cuentas las órdenes que abren justo a las 09:00 (9 de 14). Lo que se ve en las barras 07 y 08 suma 7 de 14, o sea la mitad. Mejor: "La mitad abre antes de las 09:00".

## 5 correcciones medibles

1. **Un solo CTA y un solo acento.** Saca el terracota de todo menos el botón "Asignar conductores".
   - RETRASADAS, "Retrasado", "18 min" y "24 min" pasan a negro #101820 en peso 600.
   - El retraso se marca con tipografía, no con color.
   - Quita el borde izquierdo de 3px del aviso.
   - "+ Nueva orden" baja a botón de texto o con contorno de 1px. Hoy son 2 rellenos; tiene que quedar 1.

2. **Quita las cajas.** Elimina el borde de la tabla y los bordes de las 3 cajas laterales.
   - Separa con espacio (48px entre bloques laterales) y con filetes de 1px solo entre filas.
   - Saca "Atajos" de la vista: pásalo a un tooltip con `?`.
   - Meta: de 4 cajas a 0. La línea negra de 2px bajo el hero se queda como único filete fuerte.

3. **Un gesto con escala real.** El "2" pasa de ~80px a 160px (11% del ancho desktop). El h1 sube de 28px a 40px.
   - "14 órdenes…" baja a 15px en gris oscuro, alineado a la misma columna que el KPI, no flotando en x=345.
   - Sube el hero a ~420px de alto, unos 45% del primer pantallazo, para ganar espacio negativo de verdad.
   - En móvil, el "2" a 96px (25% de 390), y "+ Nueva orden" baja debajo del aviso.

4. **Los filtros pasan de 5 chips con borde a texto.** Usa "Todas 14 · Entregadas 4 · …" en 14px, con el activo subrayado de 2px (como el nav). Quita los rellenos negros. Así ganas ~40px de alto y desaparece la sensación de UI genérica.

5. **Fila compacta en móvil.** Pasa de ~205px a ~72px por orden: dos líneas, "OC-4821 · Providencia" en 16px/600 y "08:00–10:00 · Tomás Rojas · En ruta" en 13px. Peso y atraso solo si existen. Quita los rótulos mono de 9px.
   - Con eso 14 órdenes ocupan ~1.000px en vez de ~2.900px.
   - Devuelve la navegación con un menú de 44×44px.
   - El wordmark: hoy está en ~18% del ancho. Si la fase exige el 41% de Balenciaga, no cabe en un dashboard operativo. Decidan si este criterio aplica a C; yo lo dejaría en 24–28% (~100px).

**En resumen:** primero arreglen el copy (puntos 1 y 2 de los errores), porque cambia lo que el operador hace. Después, acento único y cero cajas. Con eso solo debería llegar a ~7.
