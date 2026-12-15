# movimiento

**Movimiento breve y con salida: microinteracción <300ms, y `prefers-reduced-motion` apaga todo loop.**

Haz
- Duraciones: instant 120ms, fast 180ms, base 250ms, panel ≤300ms; techos con excepción escrita.
- Ease-out para entrar/salir; deja interrupción (springs solo en gestos interrumpibles).
- Textura settle con ficha (paso 7px, 45°, 3.5%, amplitud ≤6px), pausable y quieta en móvil.
- El puntero mueve el fondo, nunca el texto ni la lectura.
No hagas
- Animación sin `prefers-reduced-motion`, loops que distraen del dato o parallax por defecto.
- WebGL/MP4 en mail (motion no confiable ahí): entrega still.
- Transiciones >300ms para UI rutinaria, o overshoot en todo (firma = una vez por pieza).

Fuente(s): https://emilkowal.ski y https://github.com/emilkowalski/skills/blob/main/skills/emil-design-eng/SKILL.md
