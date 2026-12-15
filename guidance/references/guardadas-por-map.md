# Guardadas por Map — textures.dev, Frontier Design y bookmarks de X filtrados

Fecha de consulta: 2026-12-15. Fuente de bookmarks: `~/bridge/bookmarks/bookmarks.json`
(clon de lectura de la cuenta @maarmapa, 1047 únicos al 2026-11-12 según su README;
ese repo no se modificó). Se filtró por categoría UI/UX y por palabras clave de
diseño (design system, UI/UX, tipografía, motion, mobile, Figma, tokens, grids,
interfaz, landing, animación), y luego se descartaron falsos positivos de agentes
de IA sin contenido de diseño. De cada post se cita como máximo una línea
parafraseada; nada personal fuera de diseño.

## textures.dev — texturas reactivas con nombre

Link: https://textures.dev (consultado y medido el 2026-12-15;
`mediciones/textures-dev-1440x900.json` y `mediciones/textures-dev-390x844.json`).

- Qué es: biblioteca de texturas de marca/agente («Brand Textures for AI Agents»,
  título medido) que reaccionan al cursor. El sistema ya la usa en v2 como
  catálogo nombrable (Settle, Pinch, Twist, etc.) con ficha obligatoria
  (`tokens/00-taste-base.md` § Texturas): cada trama es un token con paso,
  trazo, opacidad, amplitud y pausa.
- Lo medido en su home (JSON): h1 50px desktop / 30px móvil; una sola familia
  dominante (`suisse`); nav sticky de 64px desktop / 60px móvil; 4–5 grupos de
  color; motion CSS concentrado en 0,15–0,2s con `cubic-bezier(0.4,0,0.2,1)` y
  `ease-out` — la textura se mueve, pero la UI que la rodea transiciona corto.
  LCP aproximado medido: 1420ms desktop / 2268ms móvil (una carga, laboratorio:
  no es el p75 de campo de web.dev).
- Patrón copiable: textura = token con nombre + amplitud máxima + pausa visible;
  el puntero mueve el fondo, nunca el texto.

## Contra Labs — Frontier Design

Link: https://contralabs.com/frontierdesign (medido el 2026-12-15;
`mediciones/contralabs-frontierdesign-1440x900.json` y `-390x844.json`;
título: «Frontier Design Benchmark · Contra Labs × BenchFlow»).

- Qué es: benchmark de diseño con briefs reales y juicio de diseñadores
  (descrito en `tokens/00-taste-base.md` § Principios de oficio). Su propia home
  declara, en el párrafo medido, una rúbrica de crítica de diseño y una lista de
  «AI slop» (muestra en el JSON, campo `medida.muestra`).
- Lo medido: h1 60px (32,4px a 390px); voces tipográficas GT Standard + Geist Mono
  + GT Era Display (máximo 3–4 familias, con mono para etiquetas/datos);
  párrafo de lectura de ~42ch a 553px desktop; nav fija de 97px desktop / 52px
  móvil; motion dominante 0,2s `ease` (95 elementos) y una animación de 0,9s
  `cubic-bezier(0.2,0.7,0.2,1)` repetida (23 elementos) — un gesto largo de firma,
  resto corto. Solo 6 grupos de color.
- Patrón copiable: rúbrica escrita y lista de tells medibles antes que adjetivos;
  juicio contra referentes fuertes (`guidance/99-antipatrones.md`).

## Bookmarks de X — los 30 más relevantes para diseño

Criterio: que sugiera un patrón **medible** (un número, una lista cerrada, un
estado, un target, una duración). Ordenados por aporte al sistema, no por likes.

| # | Post (autor) | Qué aporta (1 línea) | Patrón medible que sugiere |
|---|---|---|---|
| 1 | [@JohanVillalba](https://x.com/JohanVillalba/status/2120637191244435519) | De librería Figma a tokens, contratos, MCP y evals de design system | Lista cerrada chequeable por CI: 0 colores/tamaños fuera de token |
| 2 | [@ericksky](https://x.com/ErickSky/status/2120653691506029024) | Modern Web Guidance: guías y scanner para que el agente no genere front antiguo | Reglas web.dev/WCAG como lint: INP, a11y, CSS moderno |
| 3 | [@chromiumdev](https://x.com/ChromiumDev/status/2120222458242273448) | Chrome anuncia el mismo paquete para.Cursor/Copilot/Grok | Estándar de plataforma como fuente de reglas, no blogs |
| 4 | [@metafordevs](https://x.com/MetaforDevs/status/2120657853057049012) | Astryx, design system open source de Meta listo para agentes | Componentes con contrato + tema contable (nº de componentes) |
| 5 | [@awe0_io](https://x.com/awe0_io/status/2119354093458395284) | Astryx suma 150+ componentes (botones, formularios, modales, dark) | Inventario cerrado: nombre, estados y tokens por componente |
| 6 | [@dani_avila7](https://x.com/dani_avila7/status/2120513853725294751) | Skill senior-frontend que cubre carga, vacíos y estados de UI | Checklist de estados por pieza: vacío/carga/error con alto reservado |
| 7 | [@cmchelsimehta](https://x.com/cmchelsimehta/status/2120479069271884172) | El sitio del head of design de OpenAI como referencia visual | Medir una home referente con `measure.mjs` antes de copiarla |
| 8 | [@elayadesigns](https://x.com/elayadesigns/status/2114049200749175174) | Landings diseñadas en dos meses con skill propia open source | Hero medible: h1, medida, 1 acción; skill versionada |
| 9 | [@elbyron0](https://x.com/elbyron0/status/2115804732782465424) | Recopilación de sitios para nav, footers, CTAs y heroes 3D/scroll | Inventario de patrones por bloque, no inspiración suelta |
| 10 | [@rauchg](https://x.com/rauchg/status/2119536313712230802) | Simulación física WebGL de un vinilo donde el surco es la canción | Canvas como gesto único, con presupuesto de peso/LCP declarado |
| 11 | [@fal](https://x.com/fal/status/2115599892471021865) | De descripción/video a código de animación editable (GSAP/GLSL) | Motion como código liviano (KB) en vez de video (MB) |
| 12 | [@fildotai](https://x.com/fildotai/status/2115508646541168723) | Template de motion graphics con playbook por tipo y skills de Emil | Duración/easing por tipo de pieza, en una tabla cerrada |
| 13 | [@saleh_digital](https://x.com/saleh_digital/status/2115185896601595991) | Agentes especialistas en tipografía, motion y polish | Revisión por ejes con puntaje separado, como la rúbrica ui-review |
| 14 | [@fmontes](https://x.com/fmontes/status/2120186696310432253) | Los grids como principio 80/20 del design engineering | Grilla de 12 columnas y contenedor declarado por formato |
| 15 | [@santtiagom_](https://x.com/santtiagom_/status/2111441041148559805) | «Zombie UIs»: interfaces genéricas correctas pero sin personalidad | Pregunta v2 «¿elegido o por defecto?» respondida por escrito |
| 16 | [@kimadams](https://x.com/KimAdams/status/2115338588695269466) | Generative UI organizada por intenciones, no por features | Componentes por intención con estados generativos medibles |
| 17 | [@canva](https://x.com/canva/status/2115885750013321704) | Brush: modelo que ve layout y capas de un diseño para editarlo | Checker automático de layout (overflow, alineación, contraste) |
| 18 | [@udiwertheimer](https://x.com/udiWertheimer/status/2115567592060363068) | Apps 2026 con frameworks nativos por plataforma, foco en el usuario final | Targets/gestos nativos (44pt/48dp) sobre wrappers |
| 19 | [@shopifyeng](https://x.com/ShopifyEng/status/2118369291711975654) | Shopify reescribió sus apps móviles verificando comportamiento sin device | QA en viewports reales (1440/390) como parte del build |
| 20 | [@wordpress](https://x.com/WordPress/status/2114794400899387887) | Toolkit con interfaz rediseñada sobre su design system | Sistema aplicado sobre producto existente, no greenfield |
| 21 | [@cloudflaredev](https://x.com/CloudflareDev/status/2115469200840171898) | «Access denied» también merece buen UX | Estado de error/bloqueo diseñado: causa + siguiente acción |
| 22 | [@exm7777](https://x.com/EXM7777/status/2120517146887512512) | Rediseño de escritorio de Hermes casi listo, con early access | Pieza viva con fecha: medir antes/después, no lanzar cerrado |
| 23 | [@exm7777](https://x.com/EXM7777/status/2120139418208264447) | Pide qué falta en la UI actual antes de cerrarla | Feedback como requisito: 1 acción por bloque preguntada al usuario |
| 24 | [@tebayoso](https://x.com/tebayoso/status/2116370461018001686) | Calidad de interfaz como ventaja visible de un producto de agentes | Rúbrica 0–3 por ítem aplicada a cada release visible |
| 25 | [@7uanf](https://x.com/7uanF/status/2119226083761696901) | OpenUI: UI generativa con charts, forms y tablas en streaming | Estados de streaming (carga parcial sin salto, CLS≤0,1) |
| 26 | [@imbabybrooklyn](https://x.com/imbabybrooklyn/status/2120291852624527459) | Editor de CV que se autofill desde LinkedIn, rápido | Formulario con autofill y teclado correcto; pedir solo lo necesario |
| 27 | [@derekmross](https://x.com/derekmross/status/2114071419214536953) | Omarchy Mobile: semana de updates con comunidad en la superficie móvil | Móvil como superficie propia (390px primero), no desktop encogido |
| 28 | [@sayodotfun](https://x.com/sayodotfun/status/2116555890296009168) | TestFlight móvil oficial de Hermes | Canal beta móvil para probar targets y safe areas reales |
| 29 | [@7uanf](https://x.com/7uanF/status/2119471434762252650) | Seguir la sesión desktop desde el móvil o el navegador, cifrado | Control móvil de una sesión desktop: targets ≥44px, 1 acción visible |
| 30 | [@completeskeptic](https://x.com/CompleteSkeptic/status/2120289638573326813) | Predicción de interfaces de voz como canal grande | Señal débil, sin regla todavía: no fijar valores sin medir |

Descartados a propósito: posts de agentes/IA sin contenido de diseño aunque la
categoría automática dijera UI/UX (p. ej. phishing a bandejas de IA, temas de
modelos), y duplicados obvios del mismo anuncio (se dejó una entrada por anuncio).

## Complemento: reel «Frontends que no parecen hechos con IA»
Ver [`esnupy-frontends-sin-ia.md`](esnupy-frontends-sin-ia.md): referente guardado por Map (https://x.com/esnupy333/status/2132627174934880567), con 8 técnicas transferibles y su traducción a reglas propuestas. Es observación cualitativa, no medición.
