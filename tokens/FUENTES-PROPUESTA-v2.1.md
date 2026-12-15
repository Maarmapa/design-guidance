# FUENTES-PROPUESTA v2.1 — propuesta, NO activa

Estado: **propuesta para GO de Map (F1B, 2026-12-15)**. No reemplaza la v2 aprobada (C-241): `tokens/fonts.css` y los `tokens/*.css`, `tokens/*.md` y `tokens/tokens.json` existentes no se tocaron. Todo lo de esta fase son archivos nuevos.

## Qué suma

- `tokens/fonts-propuesta.css` — `@font-face` de las familias nuevas + variables `--fp-a-*`, `--fp-b-*`, `--fp-c-*` (sin `size-adjust`: no se calculó en esta fase).
- woff2 OFL en `tokens/fonts/` (latin, desde jsDelivr de Fontsource): Archivo (1 variable ancho+peso), Syne (1 variable), Fraunces (1 variable), Geist Sans (400/500/600). Total nuevo: 264.564 bytes (~258 KiB), bajo el presupuesto de 1,2 MB.
- Licencias reales en `tokens/licenses/OFL-archivo.txt`, `OFL-syne.txt`, `OFL-fraunces.txt`, `OFL-geistsans.txt` (mismo formato que las existentes).

## Shortlist

Las 5 de v2 siguen (Bricolage Grotesque, IBM Plex Sans/Mono, Newsreader, Schibsted Grotesk, Young Serif) + 4 nuevas: **Archivo, Syne, Fraunces, Geist Sans**. Detalle, evidencia y pares por lenguaje: `guidance/references/fuentes.md`.

## Qué falta para activarla

1. GO de Map.
2. Decidir si Geist Sans entra estático en 3 pesos o se evalúa Instrument Sans variable como plan B documentado (no descargada).
3. Recién entonces, fusionar estas variables a los CSS de cada lenguaje en una fase aparte.

## Dirección lujo austero (Fase 3, 2026-12-15)

Suma **Anton** (1 peso, OFL, 18.612 bytes en `tokens/fonts/anton-latin-400-normal.woff2`, licencia en `tokens/licenses/OFL-anton.txt`), declarada en `fonts-propuesta.css` como `--fp-a-wordmark`/`--fp-b-wordmark` con Archivo wdth 72 %/800 de respaldo. Evidencia: hoja de prueba propia `guidance/references/hoja-prueba-f3.png` (Archivo wdth 62 se cierra como bloque; Anton conserva palabra y contadores) + popularidad F1B (npm 2.672.657/mes, Analytics #51). No aparece en los referentes F3 medidos (Affinity y Balenciaga usan familias propias): se declara así, sin inventar evidencia. Ningún grotesco nuevo: el texto neutro lo siguen cubriendo Schibsted (v2) y Geist Sans (F1B). Sigue siendo propuesta: no reemplaza v2 sin GO de Map.
