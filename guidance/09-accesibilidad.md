# accesibilidad

**WCAG 2.2 AA medible: contraste, foco visible, targets ≥24px y estado nunca solo por color.**

Haz
- Contraste: normal ≥4.5:1, grande ≥3:1; foco visible ≥2px con offset 2px, nunca `outline:none` sin reemplazo.
- Targets ≥24×24px (2.5.8 AA); meta 44px en móvil. Orden de tab = orden de lectura.
- Estado con texto + forma además del color; imágenes decorativas `alt=""`, informativas con alt real.
- `prefers-reduced-motion` como regla dura (estado final o crossfade instantáneo; nunca solo declararlo), `lang`, títulos únicos y landmarks (header/main/footer).
No hagas
- Color como único canal, foco invisible, o `div` clickeable sin teclado ni rol.
- Texto sobre imagen/textura sin velo medido que mantenga ≥4.5:1.
- ≥12px como piso salvo etiquetas; nada de texto que se corta al hacer zoom 200%.

Fuente(s): https://www.w3.org/TR/WCAG22/, https://webaim.org/standards/wcag/wcag22 y https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum
