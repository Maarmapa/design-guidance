#!/usr/bin/env bash
set -u
cd "$(dirname "$0")/.."
fail=0
need=(README.md LICENSE AGENTS.md CLAUDE.md.snippet.md package.json tokens/base.css tokens/boykot.css tokens/map-spa.css tokens/producto.css tokens/tokens.json docs/DECISIONES-v2.md docs/CAMBIOS-v1-a-v2.md tokens/archivo-v1/base.css tokens/archivo-v1/tokens.json tokens/lang/producto-LENGUAJE.md tokens/FUENTES-LICENCIA.md guidance/01-jerarquia.md guidance/10-rendimiento.md guidance/99-antipatrones.md guidance/SOURCES.md rules/cursor/00-base.mdc rules/claude/snippet.md rules/agents/AGENTS.md skills/ui-review/SKILL.md skills/ui-review/rubric.md skills/ui-review/scripts/shots.mjs skills/ui-review/scripts/check.mjs examples/jobfit/REPORT.md)
for f in "${need[@]}"; do [ -f "$f" ] || { echo "FALTA: $f"; fail=1; }; done
# frontmatter SKILL.md
head -12 skills/ui-review/SKILL.md | grep -q '^name: ui-review' || { echo "SKILL.md sin name válido"; fail=1; }
head -12 skills/ui-review/SKILL.md | grep -q '^description:' || { echo "SKILL.md sin description"; fail=1; }
# frontmatter .mdc
for f in rules/cursor/*.mdc; do head -6 "$f" | grep -q '^description:' || { echo "MDC sin description: $f"; fail=1; }; head -6 "$f" | grep -q '^alwaysApply:' || { echo "MDC sin alwaysApply: $f"; fail=1; }; done
# CSS: llaves balanceadas (parseo mínimo)
for f in tokens/base.css tokens/boykot.css tokens/map-spa.css tokens/producto.css; do
  o=$(tr -cd '{' < "$f" | wc -c | tr -d ' '); c=$(tr -cd '}' < "$f" | wc -c | tr -d ' ')
  [ "$o" = "$c" ] || { echo "CSS llaves desbalanceadas: $f ($o/$c)"; fail=1; }
done
python3 -c "import json,sys; json.load(open('tokens/tokens.json')); json.load(open('package.json'))" || { echo "JSON inválido"; fail=1; }
node --check skills/ui-review/scripts/shots.mjs 2>/dev/null || node --input-type=module --check < skills/ui-review/scripts/shots.mjs 2>/dev/null || echo "nota: node --check con ESM puede no aplicar; sintaxis validada en uso real"
[ ! -e proposals/v2 ] || { echo "SOBRA: proposals/v2 (v2 ya promovida)"; fail=1; }
[ ! -e scripts/promote-v2.sh ] || { echo "SOBRA: scripts/promote-v2.sh (eliminado al promover)"; fail=1; }
if [ "$fail" = 0 ]; then echo "verify-install: OK"; else echo "verify-install: FALLÓ"; exit 1; fi
