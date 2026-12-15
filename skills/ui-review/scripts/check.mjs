// Checker automatizado: axe-core (WCAG 2.2 AA), tipografía, contraste, targets, overflow, web-vitals.
// node scripts/check.mjs --url http://localhost:3000 --routes / /full-circle --out ui-review/
// Lighthouse: opcional. Si la dependencia `lighthouse` está instalada, se usa; si no, PerformanceObserver.
// F4 (2026-12-15): grupos ADVISORY aditivos (motionAdvisory/typeAdvisory/slopAdvisory) que NO
// cambian el puntaje de score.mjs; ver ../checks-extra.md. PW_CHROME permite usar un Chrome del
// sistema si falta el Chromium de Playwright: PW_CHROME=/ruta/a/chrome node scripts/check.mjs …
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
  const motionAdv=[],typeAdv=[],slopAdv=[];
  const LAYOUT_PROPS=['width','height','top','left','right','bottom','margin','padding','margin-top','margin-bottom','margin-left','margin-right','padding-top','padding-bottom','padding-left','padding-right'];
  const msList=s=>(s||'').split(',').map(x=>{const n=parseFloat(x);return x.includes('ms')?n:x.includes('s')?n*1000:n;}).filter(n=>Number.isFinite(n));
  const label=el=>(el.innerText||el.getAttribute('aria-label')||el.tagName).trim().replace(/\s+/g,' ').slice(0,50);
  let h1Px=0;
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
    // --- F4 advisory (no puntúa): motion / tipografía / anti-IA detectables desde estilos computados ---
    const cs2=getComputedStyle(el);
    const tProps=(cs2.transitionProperty||'').split(',').map(s=>s.trim());
    const tDurs=msList(cs2.transitionDuration), aDurs=msList(cs2.animationDuration);
    const tTimings=(cs2.transitionTimingFunction||'')+' '+(cs2.animationTimingFunction||'');
    if(tProps.includes('all')&&Math.max(0,...tDurs)>0)motionAdv.push({kind:'transition-all',text:label(el)});
    const layHit=[...tProps,...(cs2.animationName&&cs2.animationName!=='none'?String(cs2.animationName).split(',').map(s=>s.trim()):[])].filter(p=>LAYOUT_PROPS.includes(p));
    if(layHit.length&&(tDurs.length||aDurs.length))motionAdv.push({kind:'layout-prop-animada',props:[...new Set(layHit)].slice(0,4),text:label(el)});
    if(/(^| )ease-in(?!-out)/.test(tTimings)||/cubic-bezier\(\s*0\.42\s*,\s*0\s*,\s*1\s*,\s*1\s*\)/.test(tTimings))motionAdv.push({kind:'ease-in-en-ui',text:label(el)});
    const maxDur=Math.max(0,...tDurs,...aDurs);
    if(maxDur>300)motionAdv.push({kind:'duracion-mayor-300ms',ms:Math.round(maxDur),text:label(el)});
    if((cs2.animationIterationCount||'').split(',').map(s=>s.trim()).includes('infinite'))motionAdv.push({kind:'loop-infinito',text:label(el)});
    if(/scale\(\s*0(?:\.0+)?\s*(?:,|\))/.test(cs2.transform||''))motionAdv.push({kind:'scale-0',text:label(el)});
    const bgImg=cs2.backgroundImage||'';
    const clipTxt=cs2.webkitBackgroundClip||cs2.backgroundClip||'';
    if(/gradient\(/.test(bgImg)&&/text/.test(clipTxt))slopAdv.push({kind:'gradient-text',text:label(el)});
    const bwSide=Math.max(parseFloat(cs2.borderLeftWidth)||0,parseFloat(cs2.borderRightWidth)||0);
    const bwOther=Math.min(parseFloat(cs2.borderTopWidth)||0,parseFloat(cs2.borderBottomWidth)||0);
    if(bwSide>=3&&bwOther<3&&(parseFloat(cs2.borderTopLeftRadius)||0)>0)slopAdv.push({kind:'side-tab',text:label(el)});
    let nest=0,n=el.parentElement;
    while(n&&n!==document.body){const nc=getComputedStyle(n);if((parseFloat(nc.borderTopWidth)||0)>=1&&(parseFloat(nc.borderTopLeftRadius)||0)>0&&/rgba?\([^)]*\)/.test(nc.borderTopColor||''))nest++;n=n.parentElement;}
    if(nest>=2&&(parseFloat(cs2.borderTopWidth)||0)>=1&&(parseFloat(cs2.borderTopLeftRadius)||0)>0)slopAdv.push({kind:'nested-card',text:label(el)});
    if(own){
      const fs=parseFloat(cs2.fontSize);
      if(el.tagName==='H1')h1Px=Math.max(h1Px,fs);
      const lh=parseFloat(cs2.lineHeight);
      if(['P','LI','TD'].includes(el.tagName)&&fs>=14&&lh>0&&lh/fs<1.35)typeAdv.push({kind:'tight-leading',ratio:+(lh/fs).toFixed(2),text:label(el)});
      const rct=el.getBoundingClientRect();
      if(el.tagName==='P'&&fs>0&&rct.width/(fs*0.48)>85)typeAdv.push({kind:'line-length-85ch',estCh:Math.round(rct.width/(fs*0.48)),text:label(el)});
      const ls=parseFloat(cs2.letterSpacing)||0;
      const txtL=(el.innerText||'').trim();
      if(ls>0&&fs>=12&&ls/fs>0.08&&txtL.length>20&&txtL===txtL.toLowerCase())typeAdv.push({kind:'wide-tracking-cuerpo',trackingEm:+(ls/fs).toFixed(2),text:label(el)});
      if(fs>=12&&txtL.length>40&&/[A-ZÁÉÍÓÚÑ]/.test(txtL)&&txtL===txtL.toUpperCase()&&/[A-ZÁÉÍÓÚÑ]{3,}/.test(txtL))typeAdv.push({kind:'all-caps-cuerpo',text:label(el)});
    }
  }
  bodyFonts.sort((a,b)=>a-b);
  const bodyMed=bodyFonts.length?bodyFonts[Math.floor(bodyFonts.length/2)]:null;
  if(h1Px&&bodyMed&&h1Px/bodyMed<1.25)typeAdv.push({kind:'flat-type-hierarchy',h1Px:Math.round(h1Px),bodyPx:bodyMed});
  let reducedMotionCssFound=null;
  try{let cssTxt='';for(const sh of document.styleSheets){try{for(const r of sh.cssRules)cssTxt+=r.cssText+'\n';}catch{}}reducedMotionCssFound=cssTxt.includes('prefers-reduced-motion');}catch{reducedMotionCssFound=null;}
  const overflowX=document.documentElement.scrollWidth>document.documentElement.clientWidth+1;
  return {minFontPx:minFont===Infinity?null:minFont, bodyFontMedianPx:bodyMed,
    smallText:fonts.slice(0,20), smallTextCount:fonts.length, contrastFailures:contrast.slice(0,30), contrastFailCount:contrast.length,
    smallTargets:targets.slice(0,30), smallTargetCount:targets.length, overflowX,
    motionAdvisory:motionAdv.slice(0,30), motionAdvisoryCount:motionAdv.length,
    typeAdvisory:typeAdv.slice(0,30), typeAdvisoryCount:typeAdv.length,
    slopAdvisory:slopAdv.slice(0,30), slopAdvisoryCount:slopAdv.length,
    reducedMotionCssFound,
    scrollWidth:document.documentElement.scrollWidth, clientWidth:document.documentElement.clientWidth};
};

await mkdir(out,{recursive:true});
const browser=await chromium.launch(process.env.PW_CHROME?{executablePath:process.env.PW_CHROME}:undefined);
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
      console.log(`${slug(route)}-${vp.name}: axe=${Array.isArray(axe)?axe.length:'n/a'} contrasteFallas=${checks.contrastFailCount??'?'} targets<24=${checks.smallTargetCount??'?'} overflow=${checks.overflowX??'?'} advisory(motion=${checks.motionAdvisoryCount??'?'},tipo=${checks.typeAdvisoryCount??'?'},slop=${checks.slopAdvisoryCount??'?'})`);
    }catch(e){ results.push({route,viewport:`${vp.width}x${vp.height}`,url:target,error:String(e)}); console.log(`${route} ${vp.name} ERROR ${e}`); }
    await page.close();
  }
  await ctx.close();
}
await browser.close();
await writeFile(path.join(out,'check.json'),JSON.stringify({generatedAt:new Date().toISOString(),url,results},null,2));
console.log(`OK -> ${path.join(out,'check.json')}`);
