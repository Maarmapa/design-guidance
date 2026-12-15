# UI Skills — nota de evaluación (Fase 4)

Fecha de consulta: **2026-12-15**.

## Corrección de fuente (verificada, importante)

La URL pedida, **https://github.com/ui-skills**, es una organización de GitHub real pero
**vacía**: la API de GitHub (consultada el 2026-12-15) reporta `public_repos: 0`, creada el
2026-11-28, sin descripción ni repos públicos. No hay nada que leer ahí.

El recurso real «UI Skills» vive en otro lado y sí es público y gratuito:

- **Sitio/registro**: https://www.ui-skills.com — un índice curado de **887 skills** de terceros
  (registro JSON público en https://www.ui-skills.com/skills/registry.json), con CLI
  (`npx ui-skills start|list|get`) y MCP (`https://www.ui-skills.com/mcp`,
  herramientas `list_skills`/`get_skill`).
- **Repo del sitio**: https://github.com/ibelick/ui-skills (commit `bbe29a27eeddca76ed1a5759e74b523aa7a4aedc`,
  2026-12-11). Es el sitio Astro/Cloudflare + CLI; **no contiene ninguna skill propia** — su
  propio `AGENTS.md` dice: «Do not add local `skills/*` files unless the repo actually hosts the
  skill markdown», y remite a las skills de ibelick a otro repo.
- **Skills del autor**: https://github.com/ibelick/skills (commit `9cbc21ecaadc099e4ba6478b051b615cbe9d066a`,
  2026-12-11) con 15 carpetas en `skills/`.

Autor verificado: Julien Thibeaut (`ibelick`, cuenta GitHub desde 2015).

Entre los 887 del registro hay publishers que ya evaluamos aparte en esta fase:
`emilkowalski` (21 skills) y `pbakaus` (18 skills, las de Impeccable). El registro es un
directorio, no una sola voz de diseño: cada skill tiene licencia propia según su repo de origen,
que **no se verificó una por una** (solo las de ibelick, abajo).

## Licencias (verificadas leyendo el archivo LICENSE)

- `ibelick/ui-skills` (sitio/CLI): **MIT**, Copyright © 2026 Julien Thibeaut —
  https://github.com/ibelick/ui-skills/blob/main/LICENSE (leído en el clon).
- `ibelick/skills` (las 15 skills de ibelick): **MIT**, Copyright © 2026 Julien Thibeaut —
  https://github.com/ibelick/skills/blob/main/LICENSE (leído en el clon).
- Las demás skills del registro (887): **licencia no verificada** en esta fase; tratar cada una
  como «todos los derechos reservados» hasta leer su LICENSE. No se copió ninguna.

## Qué contiene (leído en `ibelick/skills/skills/*/SKILL.md`)

Las 15 skills de ibelick: `ui-skills-root` (enrutador: elegir 1 skill, máximo 3, nunca más),
`baseline-ui` (lista de reglas duras estilo Tailwind), `fixing-accessibility`,
`fixing-motion-performance`, `fixing-metadata`, `improve-ui` (auditoría de solo lectura),
`create-design-md`, `extract-taste`, `refine-taste`, `component-canvas`, `create-canvas`,
`device-frames`, `filming-software`, `photographing-software`, `session-reels`.

Detalle de las que importan a nuestro critic loop:

### `baseline-ui` (85 líneas)

Reglas MUST/SHOULD/NEVER por bloque: stack Tailwind + `motion/react` + `cn`; primitivas
accesibles (Base UI/React Aria/Radix) sin mezclar sistemas y `aria-label` en botones de ícono;
`AlertDialog` para destructivo, skeletons estructurales, nunca `h-screen` (usar `h-dvh`),
safe-area, error junto a la acción, nunca bloquear pegar en inputs; animación solo si se pide,
solo propiedades de compositor, nunca >200ms en feedback de interacción, pausar loops fuera de
pantalla, nunca curvas custom salvo pedido; tipografía `text-balance`/`text-pretty`,
`tabular-nums`, nunca tocar `letter-spacing`; layout con escala fija de z-index; performance:
nunca animar blur/backdrop grandes, `will-change` solo durante la animación activa; diseño:
sin gradientes salvo pedido, sin glow como affordance, vacío con una acción clara, un acento
por vista, tokens existentes antes que nuevos.

### `fixing-motion-performance` (151 líneas)

Categorías por prioridad: (1) nunca: reads/writes de layout intercalados en el mismo frame,
animar layout continuo en superficies grandes, manejar el scroll con eventos `scroll`/`scrollY`,
loops rAF sin condición de parada, mezclar dos sistemas de animación que miden/mutan layout;
(2) mecanismo: por defecto `transform`+`opacity`, JS solo si la interacción lo exige, degradar
la técnica antes que borrar el motion; (3) medir una vez y animar con transform (FLIP),
batch reads antes que writes; (4) scroll: Scroll/View Timelines o IntersectionObserver para
pausar, nunca polling de scroll; (5) paint solo en superficies chicas y aisladas, no animar
variables CSS para transform/posición (recalc en cascada), acotar variables locales;
(6) capas: `will-change` temporal y quirúrgico; (7) blur animado ≤8px, corto, nunca continuo
ni en superficies grandes; (8) view-transitions solo para cambios de navegación, no para UI
interactiva; (9) no migrar librerías sin pedido.

### `fixing-accessibility` (135 líneas)

Por prioridad: nombres accesibles en todo control (ícono solo = `aria-label`), todo campo
etiquetado, links con texto con sentido, íconos decorativos `aria-hidden`; teclado: nada de
divs-botón sin soporte completo, todo alcanzable con Tab, foco visible, `tabindex` nunca >0,
Escape cierra; diálogos: trampa de foco, restaurar foco al disparador, foco inicial adentro;
semántica nativa antes que ARIA (no agregar ARIA si el HTML nativo ya resuelve), no saltar
niveles de título, `th` en tablas; formularios: error ligado con `aria-describedby` +
`aria-invalid`, requeridos anunciados, ayuda asociada, submit deshabilitado explicando por
qué; anuncios: errores críticos con `aria-live`, carga con `aria-busy`, toasts nunca como
único canal de info crítica, `aria-expanded`/`aria-controls`; contraste y estados, hover con
equivalente de teclado, deshabilitado nunca solo por color; medios: alt correcto, respetar
`prefers-reduced-motion`, sin autoplay con sonido.

### `improve-ui` (116 líneas) — la más valiosa para nosotros

Auditoría **estrictamente de solo lectura** (nunca modifica código del producto; las propuestas
van a planes autocontenidos para otro agente). Su núcleo es una **puerta de evidencia de tres
pruebas** para que un hallazgo exista: (1) **Contrato** — una decisión de diseño vinculante
citada para esa propiedad y superficie (un «prefer» o una ausencia no sirven); (2) **Runtime** —
probar que el valor/owner llega de verdad a esa superficie por la ruta renderizada; (3)
**Corrección** — un solo cambio determinado por la evidencia (si hacen falta alternativas o
hay que inventar intención de producto, se descarta). Luego una pasada de **falsación**: reabrir
cada fuente e intentar tumbar el hallazgo. Máximo **tres** hallazgos, ordenados por confianza/
impacto/costo, con columna Confidence; si ninguno pasa la puerta, se escribe «No supported
findings were found» sin maquillar. Descarta de entrada hallazgos de accesibilidad/ARIA,
performance o comportamiento funcional salvo pedido explícito.

### `ui-skills-root` (59 líneas)

Enrutador: si la meta no es clara, una pregunta corta; si lo es, elegir categoría y cargar el
conjunto **más chico** de skills (1 preferida, 2 si hacen falta dos ángulos, máximo 3).

## QUÉ ADOPTAR

| # | Regla adoptada | Por qué sirve para v2 | Dónde encaja |
|---|---|---|---|
| U1 | **Puerta de evidencia triple (contrato + runtime + corrección) y pasada de falsación** antes de declarar un hallazgo; «sin hallazgos sustentados» es una salida válida | Es la formalización de nuestra regla de la casa («verificar en la fuente»): evita hallazgos bonitos inventados en el critic loop | Prompt de crítica v2; `checks-extra.md` §C |
| U2 | **Tope de 3 hallazgos prioritarios** por informe (el resto va como menores, sin inflar) | Ordena por confianza/impacto/costo y obliga a elegir; calza con nuestras 3 rondas | Prompt de crítica v2 |
| U3 | **Medir una vez, batch reads→writes (FLIP); nunca conducir animación desde eventos de scroll; pausar loops fuera de pantalla (IntersectionObserver); no animar variables CSS en un padre para mover hijos; `will-change` solo temporal; blur animado solo chico (≤8px) y breve, nunca continuo** | Completa el ítem 5/10 de la rúbrica con performance de motion medible en código, sin tocar la tabla v2 de duraciones | `checks-extra.md` §D (motion/performance); checker aditivo no puede ver scroll-listeners: queda como check manual/de código |
| U4 | **Errores de formulario ligados al campo** (`aria-describedby` + `aria-invalid`), errores críticos anunciados (`aria-live`), carga con `aria-busy`/texto de estado, toasts nunca único canal crítico, submit deshabilitado explicando por qué, foco atrapado+restaurado en diálogos, Escape cierra | Detalle ejecutable que `guidance/06-07-09` enuncia en prosa pero sin los atributos concretos | `checks-extra.md` §E (accesibilidad/formularios); refuerza rúbrica ítems 6, 7 y 9 |
| U5 | **Enrutamiento «conjunto más chico» (máx. 3)** como idea: cargar 1–3 skills concretas por tarea, no todo el corpus | Evita contexto inflado en el agente; coherente con «lo más chico que funciona bien» | Solo como principio en el prompt v2, sin depender del CLI/registro en runtime |

## QUÉ RECHAZAR (y por qué)

- **Todo el stack de `baseline-ui` como norma** (Tailwind obligatorio, `motion/react`, `cn`,
  primitivas Base UI): este repo es agnóstico de stack; imponerlo rompería el propósito de
  `design-guidance`. Solo referencia.
- **`baseline-ui`: «nunca >200ms en feedback de interacción»** → **conflicto con v2**: la tabla
  aprobada llega a 200–300ms en modal/drawer y 150–250ms en dropdown. Se rechaza la regla; rige la tabla v2.
- **`baseline-ui`: «nunca curvas de easing custom salvo pedido»** → **conflicto con v2**: v2
  define `--ease-out`/`--ease-inout`/`--ease-hover`/`--ease-signature` como tokens aprobados.
  Se rechaza.
- **`baseline-ui`: «nunca modificar letter-spacing»** → **conflicto con v2**: las etiquetas mono
  aprobadas usan tracking 0,12–0,16em. Se rechaza como prohibición; el tracking se juzga por
  lenguaje (en cuerpo corrido, tracking ancho sí es advisory — ver nota Impeccable I6).
- **`baseline-ui`: «nunca gradientes / nunca glow» como veto absoluto**: v2 ya restringe acento
  y gestos; un gradiente declarado en una pieza con ficha puede ser legítimo. Queda como señal
  del detector (gradient-text/glow), no como ban importado.
- **El registro de 887 skills y su CLI/MCP en runtime**: descargar skills en caliente desde un
  registro externo hace el loop dependiente de red y de curaduría ajena, y cada skill trae su
  propia licencia no verificada. **No se adopta**; el registro se deja enlazado como directorio
  de referencia. Esto también responde al «sin red» del checker de la Fase 4.
- **`component-canvas`, `create-canvas`, `device-frames`, `filming-software`,
  `photographing-software`, `session-reels`, `extract-taste`, `refine-taste`**: fuera del
  alcance del critic loop; no evaluadas a fondo, no adoptadas. (No verificado = no se afirma nada de ellas.)

## VEREDICTO

**Adoptar parcialmente** — entran la puerta de evidencia triple con falsación (U1/U2), los checks
de performance de motion (U3) y los atributos concretos de accesibilidad/formularios (U4); el
stack Tailwind, los topes que chocan con la tabla v2 y el registro en runtime se rechazan.
Nota de fuente: la organización `github.com/ui-skills` está vacía (0 repos públicos, verificado
2026-12-15); lo evaluado es `ibelick/ui-skills` + `ibelick/skills`, que es el recurso real.

Comparación con lo nuestro: cubierto ya — reduced-motion dura, foco visible, targets, error
junto al campo en prosa, vacío con acción, skeletons sin salto. Faltaba — los atributos ARIA
concretos por caso, la performance de motion a nivel de mecanismo (FLIP, scroll, variables CSS,
blur, will-change), y una puerta formal para que un hallazgo «exista».
