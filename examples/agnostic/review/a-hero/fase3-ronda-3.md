Fui pieza por pieza. No pude correr la medición automática de píxeles porque el permiso fue denegado, así que **los px y % que doy salen de leer las capturas (desktop 1440, móvil 390), no de una medición exacta**. Ojo también con un dato: la captura de Balenciaga sale tapada por el modal de ubicación y el banner de cookies. Como referencia visual vale poco, así que para Balenciaga uso las medidas que traía el encargo.

## Puntajes

| Criterio | Nota | Por qué |
|---|---|---|
| Jerarquía | **6** | El hero funciona: el wordmark manda y la foto acompaña. Pero en la compra el h2 "POLERA BORDES, NEGRA" (~48px, la misma display) compite con el wordmark. Además hay dos CTA primarios con estilos distintos: "COMPRAR LA TANDA" es un link subrayado y "Agregar — talla M" es un botón blanco relleno. El ojo no sabe cuál es el gesto. |
| Tipografía | **6** | Hay 4 voces: display condensada, sans de texto, versalitas espaciadas ("TALLA", "LA COSTURA", "STGO · CL") y mono. Para lujo austero sobra una, las versalitas espaciadas. El wordmark en desktop mide ~590px, un 41% del ancho, bajo el 50% de Affinity. En móvil mide ~320px, un 82%, y eso sí está bien. |
| Espacio y ritmo | **5** | El hero desktop está lleno: el wordmark ocupa ~590×500 de una columna de ~806, y la foto llena la otra mitad, de borde a borde. El espacio negativo del primer viewport anda por un 30–35%, lejos del 84% de Affinity. En la compra hay tres columnas desalineadas (x≈48, 507 y 621) y en móvil el h2 queda pegado al párrafo, con 0px entre medio. |
| Color | **6** | El fondo se ve negro azulado (tipo #101820), no rgb(0,0,0). Además hay al menos 3 grises: el del texto secundario, el de los bordes y el de las líneas divisorias. Lo bueno es que la foto es el único color, y la bici lima hace de acento solita. |
| Copy | **7** | El tú chileno está bien logrado ("devuelves la polera y te la reponemos", "Cuando se acaba, no vuelve esta tela"). Lo que falla son las repeticiones de la siguiente sección y que el producto tiene dos nombres ("Polera Bordes 02" / "Polera Bordes, Negra"). |
| Accesibilidad | **6** | Las tallas de ~52px y el contraste del texto principal están bien. Los problemas: "Cierre: lun 21 dic…" va en gris a ~13px, el chip mono es ~12px sobre una foto oscura, y la polera negra sobre el fondo negro casi se pierde. |
| **Global (¿diseñador humano / marca de lujo?)** | **5,5** | **No llega a 7.** El hero tiene actitud, pero la grilla lo delata como plantilla: hero partido 50/50, compra en tres columnas, bordes de 1px por todas partes. Se ve como un buen streetwear indie, no como lujo austero. |

## Lo que pedía la ronda 3, uno por uno

- **Compra en una columna:** ❌ en desktop, ✅ en móvil. En desktop las tallas quedan en x=48 y "Agregar" en x=507, a ~460px de distancia, así que no son adyacentes.
- **Detalle 4:5:** ❌ en las dos versiones. En desktop la foto mide ~648×560, una relación ~1,16:1 (apaisada). En móvil mide ~342×557, ~0,61 (más alta de la cuenta).
- **Sin repetir 320 ni tallas:** ❌. "320" sale en el chip y en "320 gramos". Las tallas salen 3 veces: "Tallas S a XL", el selector y "Agregar — talla M". "Barrio Franklin" también aparece 2 veces.
- **Mono solo en la anotación:** ✅ en cuanto a dónde se usa, pero la ejecución es un chip con fondo y borde flotando sobre la pared. No apunta a la tela, así que no hace de anotación sino de etiqueta.

## 5 correcciones medibles

1. **Compra de verdad en una columna (desktop).** Un solo bloque de 420px en x=48: nombre → precio con "IVA incluido · envío desde $3.990" → tallas → "Agregar", 16px bajo las tallas y del mismo ancho que la fila de tallas (4×56 + 3×8 = 248px). La descripción va debajo, con un máximo de 56ch. Hay que eliminar la tercera columna en x=621. En móvil, el h2 necesita `margin-bottom: 16px`.
2. **Detalle a 4:5 exacto.** En desktop pasa de 648×560 a 648×810. En móvil, de ~342×557 a 342×428. El texto de "La costura" se alinea al borde superior de la foto y a x=806, la misma columna de la foto del hero; hoy está en x≈860 y queda flotando en otro eje.
3. **Quitar repeticiones (deja una sola de cada cosa):**
   - Subtítulo del hero: de "320 gramos, costura gruesa, calce recto" a "Costura gruesa, calce recto". El 320 queda solo en la anotación.
   - Borrar "Tallas S a XL" de la descripción y dejar "probadas en cuerpos reales, no solo en la M".
   - Botón: "Agregar al carro". La talla elegida ya se ve en el selector.
   - "Barrio Franklin" queda solo en el pie de "La costura".
   - Un solo nombre de producto: "Polera Bordes 02".
4. **Anotación mono estilo esnupy.** Sacarle el fondo y el borde al chip de ~92×34. Dejar el texto mono a 11px en blanco, más una línea de 1px y 48–64px que vaya al punto exacto de la tela (pecho o ruedo deshilachado), no a la pared. Una sola anotación en el hero y ningún otro mono en la página.
5. **Un gesto, dos colores, cero líneas.**
   - Fondo a rgb(0,0,0) y texto con solo dos valores: blanco 100% y blanco 64%.
   - Eliminar las líneas de 1px del header, del corte en y≈875 y del footer; el espacio separa solo. Las tallas sin seleccionar también pierden el borde: van en texto plano y la M queda subrayada.
   - Header de ~55px a 45px.
   - Bajar el h2 de compra a 32px sans, para que el wordmark sea lo único en display.
   - Un solo CTA primario: el botón "Agregar". Si quieres el acento Affinity, que sea lima solo en ese botón. "COMPRAR LA TANDA" pasa a ser un link que baja a la compra, sin versalitas.
   - Borrar "Corrida en enero · Barrio Franklin" del hero para recuperar ~80px de aire.

Con 1, 2 y 3 aplicados cumples la ronda. Las correcciones 4 y 5 son las que pueden llevar la pieza del 5,5 a un 7–7,5.
