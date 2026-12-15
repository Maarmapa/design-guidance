// Checker propio de la galería agnóstica (skills/ui-review no está publicada en este repo).
// Uso: node examples/agnostic/check.mjs   -> imprime resumen y deja check-results.json
// Mide por pieza (1440 y 390): desborde horizontal, 404/errores de consola, axe-core (AA),
// objetivos táctiles <24px y foco visible al tabular. No corrige: solo reporta.
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path';
import { fileURLToPath } from 'node:url'; import { chromium } from 'playwright';
const here = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(here, '../..');
const MIME={'.html':'text/html; charset=utf-8','.css':'text/css','.png':'image/png','.woff2':'font/woff2','.json':'application/json','.md':'text/markdown'};
const server=http.createServer((req,res)=>{const u=decodeURIComponent(new URL(req.url,'http://x').pathname);const f=path.join(root,u);if(!f.startsWith(root)||!fs.existsSync(f)||fs.statSync(f).isDirectory()){res.writeHead(404);return res.end('nf')}res.writeHead(200,{'Content-Type':MIME[path.extname(f)]||'application/octet-stream'});fs.createReadStream(f).pipe(res)});
await new Promise(r=>server.listen(0,'127.0.0.1',r)); const base=`http://127.0.0.1:${server.address().port}`;
const pieces=[
 ['a-editorial/hero-landing.html','a-hero-landing',null],['a-editorial/oferta.html','a-oferta',null],
 ['a-editorial/grilla.html','a-grilla',null],['a-editorial/formulario.html','a-formulario',null],
 ['a-editorial/newsletter-email.html','a-newsletter-email',null],['a-editorial/post-instagram-1080x1350.html','a-post-instagram',[1080,1350]],
 ['b-estudio/hero-landing.html','b-hero-landing',null],['b-estudio/oferta.html','b-oferta',null],
 ['b-estudio/grilla.html','b-grilla',null],['b-estudio/formulario.html','b-formulario',null],
 ['b-estudio/deck-01.html','b-deck-01',[1920,1080]],['b-estudio/deck-02.html','b-deck-02',[1920,1080]],['b-estudio/deck-03.html','b-deck-03',[1920,1080]],
 ['c-producto/hero-landing.html','c-hero-landing',null],['c-producto/precios.html','c-precios',null],
 ['c-producto/grilla.html','c-grilla',null],['c-producto/formulario.html','c-formulario',null],['c-producto/dashboard.html','c-dashboard',null],
 ['index.html','index-galeria',null]];
const browser=await chromium.launch(); const results=[];
for(const [route,name,fixed] of pieces){
 for(const mobile of [false,true]){
  const [w,h]=mobile?[390,844]:fixed?fixed:[1440,900];
  const ctx=await browser.newContext({viewport:{width:w,height:h},deviceScaleFactor:mobile?2:1,isMobile:mobile,hasTouch:mobile});
  const page=await ctx.newPage(); const probs=[];
  page.on('response',r=>{if(r.status()>=400)probs.push(`HTTP ${r.status()} ${r.url()}`)});
  page.on('console',m=>{if(m.type()==='error')probs.push(`console: ${m.text()}`)});
  await page.goto(`${base}/examples/agnostic/${route}`,{waitUntil:'networkidle'});
  await page.evaluate(()=>document.fonts.ready);
  if(mobile&&fixed){await page.evaluate(([fw])=>{const el=document.querySelector('section');const s=390/fw;el.style.transform=`scale(${s})`;el.style.transformOrigin='top left';document.body.style.height=`${el.offsetHeight*s}px`},[fixed[0]])}
  const data=await page.evaluate(()=>{
    const overflow=document.documentElement.scrollWidth-document.documentElement.clientWidth;
    const small=[];
    for(const el of document.querySelectorAll('a,button,input,select,textarea,[tabindex]')){
      const r=el.getBoundingClientRect(); const st=getComputedStyle(el);
      if(st.display==='none'||st.visibility==='hidden'||r.width===0)continue;
      if(r.height<24||r.width<24)small.push(`${el.tagName.toLowerCase()} "${(el.textContent||el.getAttribute('aria-label')||'').trim().slice(0,30)}" ${Math.round(r.width)}x${Math.round(r.height)}`);
    }
    return {overflow,small:small.slice(0,8),smallCount:small.length};
  });
  let axeViol=[]; try{await page.addScriptTag({path:path.join(root,'node_modules/axe-core/axe.min.js')}); const ax=await page.evaluate(async()=>{const r=await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2a','wcag2aa','wcag21a','wcag21aa','wcag22aa']}});return r.violations.map(v=>`${v.id} (${v.nodes.length}) ${v.nodes[0]?(v.nodes[0].target+' :: '+(v.nodes[0].any[0]?.message||'')) : ''}`)}); axeViol=ax;}catch(e){axeViol=[`axe no corrió: ${e.message.slice(0,80)}`]}
  // foco visible: tabular hasta el primer elemento enfocable y medir outline
  const nFocusables=await page.evaluate(()=>document.querySelectorAll('a[href],button,input,select,textarea,[tabindex]').length);
  await page.keyboard.press('Tab'); await page.waitForTimeout(60);
  const focus=await page.evaluate(()=>{const el=document.activeElement; if(!el||el===document.body)return{ok:false,why:'sin foco'}; const cs=getComputedStyle(el); return {ok:cs.outlineWidth!=='0px'&&cs.outlineStyle!=='none',tag:el.tagName,outline:`${cs.outlineWidth} ${cs.outlineStyle}`}});
  if(nFocusables===0) Object.assign(focus,{ok:true,why:'pieza sin elementos enfocables (formato fijo)'});
  const rec={pieza:name,vista:mobile?'mobile':'desktop',overflowX:data.overflow,targets:data.smallCount,targetsDetalle:data.small,axe:axeViol,foco:focus,redConsola:probs};
  results.push(rec);
  console.log(`${name} ${mobile?'mobile':'desktop'} overflow=${data.overflow} targets<24=${data.smallCount} axe=${axeViol.join(';')||'0'} foco=${focus.ok?'ok':'FALLA'} red=${probs.length}`);
  await ctx.close();
 }
}
await browser.close(); server.close();
fs.writeFileSync(path.join(here,'check-results.json'),JSON.stringify(results,null,2));
const bad=results.filter(r=>r.overflowX>1||r.targets>0||r.axe.length||!r.foco.ok||r.redConsola.length);
console.log(`\nPiezas con hallazgos: ${bad.length} de ${results.length}. Detalle en check-results.json`);
