# movimiento

**Movimiento breve y con salida: microinteracción <300ms, y `prefers-reduced-motion` apaga todo loop.**

Haz
- Tabla v2 (S3): botón/presión 100–160ms, tooltip 125–200, hover 120–180, dropdown 150–250, expandir fila 180–250, modal/drawer 200–300 de rutina, view transition lista→ficha 200–250; techo micro <300ms, sobre eso excepción escrita.
- Ease-out para entrar/salir; deja interrupción (springs solo en gestos interrumpibles).
- Toda trama solo con ficha obligatoria: paso, trazo/diámetro, ángulo, opacidad, amplitud al cursor, pausa y degradación (v2, S5). Settle C: paso 7px, línea 1px a 45°, 3,5%, amplitud máx. 6px, pausa obligatoria, solo puerta/header.
- El puntero mueve el fondo, nunca el texto ni la lectura.
No hagas
- Animación sin `prefers-reduced-motion` como regla dura (apaga loops, scroll-driven y parallax; deja estado final o crossfade instantáneo), loops que distraen del dato o parallax por defecto.
- WebGL/MP4 en mail (motion no confiable ahí): entrega still.
- Transiciones >300ms para UI rutinaria, o overshoot en todo (firma = una vez por pieza).

Fuente(s): https://emilkowal.ski y https://github.com/emilkowalski/skills/blob/main/skills/emil-design-eng/SKILL.md
