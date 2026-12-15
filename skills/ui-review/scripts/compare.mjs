// Tabla antes/después desde scores-before.json / scores-after.json (o score-summary.json).
// Uso: node scripts/compare.mjs --before ui-review/scores-before.json --after ui-review/scores-after.json
import { readFile } from 'node:fs/promises';
function arg(a,n){const i=a.indexOf(n);return i>=0?a[i+1]:null}
const a=process.argv.slice(2);
const load=async(p)=>JSON.parse(await readFile(p,'utf8'));
let before=await load(arg(a,'--before')||'ui-review/scores-before.json');
let after=arg(a,'--after')?await load(arg(a,'--after')):null;
const norm=x=>(Array.isArray(x)?x:[x]).map(s=>({ruta:s.ruta||s.route||'/',viewport:s.viewport||'',items:s.items||s}));
const total=list=>list.reduce((sum,s)=>sum+Object.values(s.items).reduce((x,y)=>x+(typeof y==='number'?y:0),0),0);
const B=norm(before), A=after?norm(after):[];
console.log('|\u00a0Ruta/viewport | Antes | Despu\u00e9s | Delta |'); console.log('|---|---:|---:|---:|');
for(const b of B){const m=A.find(x=>x.ruta===b.ruta&&x.viewport===b.viewport);const bt=Object.values(b.items).reduce((x,y)=>x+y,0);const at=m?Object.values(m.items).reduce((x,y)=>x+y,0):null;console.log(`| ${b.ruta} ${b.viewport} | ${bt}/33 | ${at??'-'}/33 | ${at!==null?(at-bt>=0?'+':'')+(at-bt):'-'} |`);}
console.log(`\nTotal antes ${total(B)} -> despu\u00e9s ${after?total(A):'-'}`);
