# AGENTS — guía de diseño reusable
Copia este bloque a la raíz del proyecto (o fusiónalo con su AGENTS.md).

1. Detecta el lenguaje: A Boykot (tienda/mail/social Boykot) · B MAP SpA (decks/editorial) · C Producto (app/web). Por defecto para producto: C. Detalle en tokens/README.md.
2. Importa `tokens/base.css` + `tokens/<lenguaje>.css`. No inventes valores fuera de la escala.
3. Reglas duras: veredicto primero · una acción primaria · cuerpo grande (§guidance/) · contraste AA medido · foco visible · targets ≥24/44px · reduced-motion · estados completos.
4. Cero gradiente hero genérico, glass bajo texto, cards en cards, ni texto <12px salvo etiquetas.
5. Si te piden revisar UI, usa la skill `ui-review`: screenshots de viewport (no full-page) a 1440x900 y 390x844, checker automatizado y rúbrica 0–3 por ítem. Deja antes/después y REPORTE con veredicto primero.
6. No cambies copy de producto ni rompas funcionalidad para "que se vea mejor". Máx. ~10 cambios coherentes por pasada.
