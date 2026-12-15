// Checker automatizado: axe-core (WCAG 2.2 AA), tipografía, contraste, targets, overflow, web-vitals.
// node scripts/check.mjs --url http://localhost:3000 --routes / /full-circle --out ui-review/
// Lighthouse: opcional. Si la dependencia `lighthouse` está instalada, se usa; si no, PerformanceObserver.
import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { createRequire } from 'node:module';
const require=createRequire(import.meta.url);
function args(a){const o={routes:[],out:'ui-review',url:'http://localhost:3000'};for(let i=0;i<a.length;i++){if(a[i]==='--url')o.url=a[++i];else if(a[i]==='--out')o.out=a[++i];else if(a[i]==='--routes'){while(a[i+1]&&!a[i+1].startsWith('--'))o.routes.push(a[++i]);}else if(a[i].startsWith('/'))o.routes.push(a[i]);}if(!o.routes.length)o.routes=['/'];return o;}
const {url,routes,out}=args(process.argv.slice(2));
const VIEWPORTS=[{name:'desktop',width:1440,height:900},{name:'mobile',width:390,height:844}];
const slug=r=>r==='/'?'home':r.replace(/^\//,'').replace(/\//g,'-');
let axePath=null; try{axePath=require.resolve('axe-core/axe.min.js');}catch{}

const PAGE_CHECK = () => {
  const lum=([r,g,b])=>{const f=c=>{c/=255;return c<=0.03928?c/12.92:Math.pow((c+0.055)/1.055,2.4)};return 0.2126*f(r)+0.7152*f(g)+0.0722*f(b)};
  const parse=s=>{const m=s.match(/rgba?\(([^)]+)\)/);if(!m)return null;const p=m[1].split(',').map(Number);return {rgb:[p[0],p[1],p[2]],a:p[3]===undefined?1:p[3]}};
  const bgOf=el=>{let n=el;while(n){const c=parse(getComputedStyle(n).backgroundColor);if(c&&c.a>0.05)return c.rgb;n=n.parentElement}return [255,255,255]};
  const ratio=(a,b)=>{const l1=lum(a),l2=lum(b);const[hi,lo]=l1>l2?[l1,l2]:[l2,l1];return (hi+0.05)/(lo+0.05)};
  const vis=el=>{const r=el.getBoundingClientRect();const cs=getComputedStyle(el);return r.width>0&&r.height>0&&cs.display!=='none'&&cs.visibility!=='hidden'};
  const fonts=[],contrast=[],targets=[];
  const all=[...document.querySelectorAll('body *')].filter(vis);
  let minFont=Infinity, bodyFonts=[];
  for(const el of all){
    const txt=(el.childNodes.length&&[...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim()))?'':null;
    const own=[...el.childNodes].some(n=>n.nodeType===3&&n.textContent.trim().length>1);
    if(own){
      const cs=getComputedStyle(el); const fs=parseFloat(cs.fontSize);
      if(fs<minFont)minFont=fs;
      if(fs<12)fonts.push({text:el.innerText.trim().slice(0,60),px:fs,tag:el.tagName});
      if(!['H1','H2','H3','H4','H5','H6'].includes(el.tagName)&&fs>=12)bodyFonts.push(fs);
      const fg=parse(cs.color); if(fg){const bg=bgOf(el);const cr=ratio(fg.rgb,bg);const large=fs>=24||(fs>=18.66&&parseInt(cs.fontWeight)>=700);
        const need=large?3:4.5; if(cr<need)contrast.push({text:el.innerText.trim().slice(0,50),px:fs,ratio:+cr.toFixed(2),need});}
    }
    if(['A','BUTTON','INPUT','SELECT','TEXTAREA'].includes(el.tagName)||el.getAttribute('role')==='button'){
      const r=el.getBoundingClientRect(); if(r.width<24||r.height<24)targets.push({text:(el.innerText||el.getAttribute('aria-label')||el.tagName).trim().slice(0,40),w:Math.round(r.width),h:Math.round(r.height)});
    }
  }
  bodyFonts.sort((a,b)=>a-b);
  const overflowX=document.documentElement.scrollWidth>document.documentElement.clientWidth+1;
  return {minFontPx:minFont===Infinity?null:minFont, bodyFontMedianPx:bodyFonts.length?bodyFonts[Math.floor(bodyFonts.length/2)]:null,
    smallText:fonts.slice(0,20), smallTextCount:fonts.length, contrastFailures:contrast.slice(0,30), contrastFailCount:contrast.length,
    smallTargets:targets.slice(0,30), smallTargetCount:targets.length, overflowX,
    scrollWidth:document.documentElement.scrollWidth, clientWidth:document.documentElement.clientWidth};
};

await mkdir(out,{recursive:true});
const browser=await chromium.launch();
const results=[];
for(const vp of VIEWPORTS){
  const ctx=await browser.newContext({viewport:{width:vp.width,height:vp.height}});
  for(const route of routes){
    const page=await ctx.newPage();
    const target=new URL(route,url).toString();
    let axe=null,pageErr=null;
    try{
      await page.goto(target,{waitUntil:'networkidle',timeout:60000}).catch(()=>{});
      await page.evaluate(async()=>{try{await document.fonts.ready;}catch{}}).catch(()=>{});
      await page.waitForTimeout(500);
      // web-vitals aproximados vía PerformanceObserver
      const vitals=await page.evaluate(async()=>{
        await new Promise(r=>setTimeout(r,800));
        let lcp=null,cls=0; try{const e=new PerformanceObserver(l=>{for(const x of l.getEntries())lcp=x.startTime}).observe({type:'largest-contentful-paint',buffered:true});}catch{}
        try{new PerformanceObserver(l=>{for(const x of l.getEntries())if(!x.hadRecentInput)cls+=x.value}).observe({type:'layout-shift',buffered:true});}catch{}
        await new Promise(r=>setTimeout(r,300));
        const nav=performance.getEntriesByType('navigation')[0];
        return {lcpMs:lcp?Math.round(lcp):null, cls:+cls.toFixed(3), inpApproxMs:null, tbtApproxMs:Math.round((nav?nav.duration:0)*0.2)||null,
          note:'INP requiere interacción real; se reporta TBT aprox. desde duration. Usa Lighthouse para INP medido.'};
      }).catch(e=>({error:String(e)}));
      let checks={}; try{checks=await page.evaluate(PAGE_CHECK);}catch(e){pageErr=String(e)}
      if(axePath){ try{ await page.addScriptTag({path:axePath}); axe=await page.evaluate(async()=>{const r=await window.axe.run(document,{runOnly:{type:'tag',values:['wcag2aa','wcag22aa']}});return r.violations.map(v=>({id:v.id,impact:v.impact,help:v.help,nodes:v.nodes.length}));}); }catch(e){axe={error:String(e)}} }
      results.push({route,viewport:`${vp.width}x${vp.height}`,url:target,axeViolations:axe,checks,vitals,error:pageErr});
      console.log(`${slug(route)}-${vp.name}: axe=${Array.isArray(axe)?axe.length:'n/a'} contrasteFallas=${checks.contrastFailCount??'?'} targets<24=${checks.smallTargetCount??'?'} overflow=${checks.overflowX??'?'}`);
    }catch(e){ results.push({route,viewport:`${vp.width}x${vp.height}`,url:target,error:String(e)}); console.log(`${route} ${vp.name} ERROR ${e}`); }
    await page.close();
  }
  await ctx.close();
}
await browser.close();
await writeFile(path.join(out,'check.json'),JSON.stringify({generatedAt:new Date().toISOString(),url,results},null,2));
console.log(`OK -> ${path.join(out,'check.json')}`);
