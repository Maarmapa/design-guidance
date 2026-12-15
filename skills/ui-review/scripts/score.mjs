// Junta checker (objetivo) + rúbrica manual y calcula el total mezclado (70/30).
// Uso: node scripts/score.mjs --before ui-review/scores-before.json --after ui-review/scores-after.json --check ui-review/check.json --out ui-review/score-summary.json
import { readFile, writeFile } from 'node:fs/promises';
function arg(a,n){const i=a.indexOf(n);return i>=0?a[i+1]:null}
const a=process.argv.slice(2);
const read=async(p,f)=>{try{return JSON.parse(await readFile(p,'utf8'))}catch{return f}};
const check=await read(arg(a,'--check')||'ui-review/check.json',{results:[]});
const manual=(await read(arg(a,'--before')||'ui-review/scores-before.json',null))||[];
const manualAfter=arg(a,'--after')?await read(arg(a,'--after'),null):null;
function checkerScoreFor(route,viewport){
  const r=(check.results||[]).find(x=>x.route===route&&x.viewport===viewport); if(!r)return null;
  const parts=[];
  const v=Array.isArray(r.axeViolations)?r.axeViolations:[];
  const crit=v.filter(x=>x.impact==='critical').length, ser=v.filter(x=>x.impact==='serious').length, mod=v.filter(x=>x.impact==='moderate').length;
  parts.push(crit?0:ser?1:mod?2:3);
  const c=r.checks||{};
  parts.push((c.smallTextCount||0)===0?3:(c.smallTextCount<5?2:1));
  parts.push((c.contrastFailCount||0)===0?3:(c.contrastFailCount<5?2:1));
  parts.push((c.smallTargetCount||0)===0?3:(c.smallTargetCount<5?2:1));
  parts.push(c.overflowX?0:3);
  const vt=r.vitals||{}; parts.push(vt.lcpMs&&vt.lcpMs<=2500&&(vt.cls??1)<=0.1?3:vt.lcpMs?1:2);
  return +(parts.reduce((s,x)=>s+x,0)/parts.length).toFixed(2); // 0-3
}
function summarize(list){
  if(!list)return null;
  return (Array.isArray(list)?list:[list]).map(s=>{
    const items=s.items||{}; const vals=Object.values(items).filter(v=>typeof v==='number');
    const rubric=vals.reduce((x,y)=>x+y,0), rubricMax=vals.length?vals.length*3:33;
    const chk=checkerScoreFor(s.ruta||s.route||'/',s.viewport||'1440x900');
    const mixed=chk===null?null:+(((rubric/rubricMax)*0.7)+((chk/3)*0.3)).toFixed(3); // fracción 0-1
    return {ruta:s.ruta||s.route,viewport:s.viewport,rubrica:rubric,rubricaMax:rubricMax,checker0to3:chk,mezclaPct:mixed===null?null:Math.round(mixed*100),items};
  });
}
const out={before:summarize(manual),after:summarize(manualAfter),nota:'Mezcla: 70% rúbrica manual (0-3 x ítem) + 30% checker automatizado (0-3). Ver rubric.md.'};
const dest=arg(a,'--out')||'ui-review/score-summary.json';
await writeFile(dest,JSON.stringify(out,null,2)); console.log(JSON.stringify(out,null,2));
