# estados vacios y error

**Todo estado es componente: vacío con siguiente acción, carga sin salto, error con reintento.**

Haz
- Vacío: explica en una línea por qué está vacío + la siguiente acción (un CTA).
- Carga: reserva el espacio (skeleton con el alto exacto de la fila —72px en C, 52px en tabla densa—) para que CLS ≤0.1.
- Sin dato con fecha («Sin sueldo publicado · consultado {fecha}»); estados de agente siempre con texto y modelo, nunca solo spinner (C6/C10).
- Error: causa en lenguaje humano + reintento visible; nunca pantalla blanca ni console.log.
- "Sin dato" con fecha/fuente y qué hacer; score siempre con explicación (fortalezas/brechas), no solo número.
No hagas
- Spinner eterno, vacío que parece bug, o error técnico crudo para la persona.
- Ocultar el vacío dejando un hueco sin texto (el vacío es diseño o es error).

Fuente(s): https://web.dev/learn y https://www.nngroup.com
