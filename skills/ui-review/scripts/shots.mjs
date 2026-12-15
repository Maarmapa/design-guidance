// Capturas de viewport (NO full-page) con Playwright. Uso:
// node scripts/shots.mjs --url http://localhost:3000 --routes / /full-circle --out ui-review/before
import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import path from 'node:path';
function args(a){const o={routes:[],out:'ui-review/before',url:'http://localhost:3000'};for(let i=0;i<a.length;i++){if(a[i]==='--url')o.url=a[++i];else if(a[i]==='--out')o.out=a[++i];else if(a[i]==='--routes'){while(a[i+1]&&!a[i+1].startsWith('--'))o.routes.push(a[++i]);}else if(a[i].startsWith('/'))o.routes.push(a[i]);}if(!o.routes.length)o.routes=['/'];return o;}
const {url,routes,out}=args(process.argv.slice(2));
const VIEWPORTS=[{name:'desktop',width:1440,height:900},{name:'mobile',width:390,height:844}];
const slug=r=>r==='/'?'home':r.replace(/^\//,'').replace(/\//g,'-');
await mkdir(out,{recursive:true});
const browser=await chromium.launch();
const manifest=[];
for(const vp of VIEWPORTS){
  const ctx=await browser.newContext({viewport:{width:vp.width,height:vp.height}});
  for(const route of routes){
    const page=await ctx.newPage();
    const target=new URL(route,url).toString();
    await page.goto(target,{waitUntil:'networkidle',timeout:60000}).catch(async()=>{await page.waitForTimeout(1500);});
    await page.evaluate(async()=>{try{await document.fonts.ready;}catch{}}).catch(()=>{});
    await page.waitForTimeout(400);
    const file=`${slug(route)}-${vp.name}.png`;
    const buf=await page.screenshot({path:path.join(out,file),fullPage:false});
    manifest.push({route,viewport:`${vp.width}x${vp.height}`,file,bytes:buf.length});
    console.log(`${file} (${buf.length} bytes)`);
    await page.close();
  }
  await ctx.close();
}
await browser.close();
await writeFile(path.join(out,'manifest.json'),JSON.stringify(manifest,null,2));
console.log(`OK ${manifest.length} capturas en ${out}`);
