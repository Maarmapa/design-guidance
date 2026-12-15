# Promover v2 a tokens/ — SOLO cuando Map apruebe por fila

> PROPUESTA — pendiente de aprobación de Map (fila por fila en CAMBIOS-v1-a-v2.md)

## Antes de promover
1. Map firma cada fila en `CAMBIOS-v1-a-v2.md` (adoptar / adoptar con prueba / rechazar).
2. Las filas "adoptar con prueba" necesitan su prueba vista en el specimen correspondiente.
3. Confirma qué filas entraron: una v2 parcial aprobada se declara "v1 + filas firmadas", nunca "v2 completa".

## Promoción (manual, con Map presente)
```sh
cp proposals/v2/PROMOTE.md /tmp/  # este archivo no se promueve como token
./scripts/promote-v2.sh          # copia tokens-v2.css sobre tokens/*.css con respaldo
```
- `promote-v2.sh` pide confirmación escribiendo `PROMOVER`, deja respaldo en `tokens/.backup-v1-<fecha>/`,
  reinyecta la cabecera "PROPUESTA" fuera (pasa a estable), regenera `tokens/tokens.json` si puede
  y corre `scripts/verify-install.sh`.
- Revisa el diff a mano antes del commit. Si algo calza mal, restaura desde `.backup-v1-<fecha>/`.
- Actualiza el README raíz: v2 deja de figurar como propuesta.
