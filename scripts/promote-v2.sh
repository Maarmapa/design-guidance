#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
echo "PROPUESTA — pendiente de aprobación de Map (fila por fila en proposals/v2/CAMBIOS-v1-a-v2.md)"
printf "Escribe PROMOVER para copiar proposals/v2/*/tokens-v2.css a tokens/ (con respaldo): "
read -r ans
[ "$ans" = "PROMOVER" ] || { echo "Cancelado. Nada tocado."; exit 1; }
stamp=$(date +%Y%m%d-%H%M%S)
mkdir -p "tokens/.backup-v1-$stamp"
for f in tokens/base.css tokens/boykot.css tokens/map-spa.css tokens/producto.css; do
  [ -f "$f" ] && cp "$f" "tokens/.backup-v1-$stamp/"
done
# base-v2 se suma como base.css; por lenguaje, tokens-v2.css ya incluye v1 + adiciones v2:
cp proposals/v2/base-v2/tokens-base-v2.css tokens/base.css
cp proposals/v2/boykot/tokens-v2.css tokens/boykot.css
cp proposals/v2/map-spa/tokens-v2.css tokens/map-spa.css
cp proposals/v2/producto/tokens-v2.css tokens/producto.css
echo "Respaldo en tokens/.backup-v1-$stamp/ — revisa el diff antes de commitear."
./scripts/verify-install.sh || true
