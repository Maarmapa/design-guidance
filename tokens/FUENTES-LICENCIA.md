# Fuentes — licencia
Todas las woff2 en `tokens/fonts/` son **SIL Open Font License 1.1 (OFL)**:
Bricolage Grotesque, IBM Plex Sans, IBM Plex Mono, Newsreader,
Schibsted Grotesk y Young Serif (Fontsource; woff2 locales de la v2 aprobada).

- **Hueco abierto:** la versión exacta (y hash) de Young Serif y Schibsted Grotesk quedó sin fijar (woff2 de Fontsource bajados el 2026-12-14). Fijarla antes de producción — ver `docs/DECISIONES-v2.md § Huecos abiertos`.

- Texto completo OFL 1.1 con el copyright de cada familia en `tokens/licenses/` (`OFL-<familia>.txt`; origen: github.com/google/fonts). También https://openfontlicense.org/ (aviso en `tokens/fonts.css`).
- OFL permite usarlas, incrustarlas y redistribuirlas con la licencia; no se venden solas replanteadas.
- No incluye fuentes de pago, logos de terceros ni imágenes propietarias.

Si un proyecto no quiere cargarlas, usa los fallbacks declarados en cada `tokens/*.css`
(Georgia, system-ui, ui-monospace). No sustituyas el logo Boykot por una fuente sustituta.
