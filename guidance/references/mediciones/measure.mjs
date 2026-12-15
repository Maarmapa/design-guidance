#!/usr/bin/env node
// Fase 1A — mide estilos computados de una home publica. Una carga por URL/viewport.
// Uso: node measure.mjs [slug=url ...]  (sin args: lista por defecto)
// Salida: mediciones/<slug>-1440x900.json y <slug>-390x844.json + RESUMEN.md (regenerado al final si --resumen)
import { chromium } from 'playwright';
import { writeFileSync, mkdirSync, existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const OUT = dirname(fileURLToPath(import.meta.url));
mkdirSync(OUT, { recursive: true });

const DEFAULT = {
  'linear-app': 'https://linear.app',
  'stripe': 'https://stripe.com',
  'vercel': 'https://vercel.com',
  'arc': 'https://arc.net',
  'teenage-engineering': 'https://teenage.engineering',
  'apple-cl': 'https://www.apple.com/cl/',
  'apple-cl-iphone': 'https://www.apple.com/cl/iphone/',
  'textures-dev': 'https://textures.dev',
  'contralabs-frontierdesign': 'https://contralabs.com/frontierdesign',
  'lusion': 'https://lusion.co',
  'igloo-inc': 'https://www.igloo.inc',
  'lando-norris': 'https://landonorris.com',
  'locomotive': 'https://locomotive.ca/en',
  'noomo': 'https://www.noomo.agency',
  'active-theory': 'https://www.active-theory.com',
  'immersive-garden': 'https://immersive.garden',
  'bruno-simon': 'https://bruno-simon.com',
};

const VIEWPORTS = [
  { name: '1440x900', width: 1440, height: 900 },
  { name: '390x844', width: 390, height: 844 },
];

function parseArgs() {
  const a = process.argv.slice(2);
  if (!a.length) return DEFAULT;
  const o = {};
  for (const x of a) { const i = x.indexOf('='); if (i > 0) o[x.slice(0, i)] = x.slice(i + 1); }
  return Object.keys(o).length ? o : DEFAULT;
}

const EXTRACT = () => {
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    if (r.width < 2 || r.height < 2) return null;
    const s = getComputedStyle(el);
    if (s.visibility === 'hidden' || s.display === 'none' || +s.opacity === 0) return null;
    return { el, r, s };
  };
  const approxCh = (el, s) => {
    // ancho en caracteres: ancho del bloque / ancho medio de un glifo medido en un span
    try {
      const span = document.createElement('span');
      span.style.cssText = 'position:absolute;visibility:hidden;white-space:nowrap;font:inherit';
      span.textContent = 'mmmmmmmmmm';
      el.appendChild(span);
      const w = span.getBoundingClientRect().width / 10;
      span.remove();
      return w > 0 ? Math.round(el.getBoundingClientRect().width / w) : null;
    } catch { return null; }
  };
  const els = [...document.querySelectorAll('body *')].slice(0, 6000);
  const textEls = [];
  for (const el of els) {
    const v = visible(el);
    if (!v) continue;
    const ownText = [...el.childNodes].some(n => n.nodeType === 3 && n.textContent.trim().length > 1);
    if (ownText) textEls.push(v);
  }
  // (a) familias por cantidad de texto
  const famMap = new Map();
  for (const { el, s } of textEls) {
    const fam = s.fontFamily.split(',')[0].replace(/["']/g, '').trim();
    const len = el.textContent.trim().length;
    famMap.set(fam, (famMap.get(fam) || 0) + len);
  }
  const familias = [...famMap.entries()].sort((a, b) => b[1] - a[1]).slice(0, 5).map(([familia, caracteres]) => ({ familia, caracteres }));
  // (b) font sizes
  const sizeSet = new Map();
  for (const { s } of textEls) { const px = parseFloat(s.fontSize); if (px) sizeSet.set(px, (sizeSet.get(px) || 0) + 1); }
  const fontSizes = [...sizeSet.keys()].sort((a, b) => a - b);
  const h1el = document.querySelector('h1');
  const h1Px = h1el ? parseFloat(getComputedStyle(h1el).fontSize) : null;
  const bodyEl = document.body;
  const bodyPx = parseFloat(getComputedStyle(bodyEl).fontSize) || 16;
  // cuerpo de lectura: <p> mas largo
  const ps = textEls.filter(({ el }) => el.tagName === 'P').sort((a, b) => b.el.textContent.length - a.el.textContent.length);
  const bodyPara = ps[0] || textEls[0];
  const ratios = [];
  for (let i = 1; i < fontSizes.length; i++) ratios.push(fontSizes[i] / fontSizes[i - 1]);
  ratios.sort((a, b) => a - b);
  const medianaRelacion = ratios.length ? +ratios[Math.floor(ratios.length / 2)].toFixed(3) : null;
  // (c) line heights
  const lhRatio = (s) => { const fs = parseFloat(s.fontSize); const lh = parseFloat(s.lineHeight); return fs && lh ? +(lh / fs).toFixed(3) : s.lineHeight; };
  // (d) medida
  let medida = null;
  if (bodyPara) {
    const { el, s } = bodyPara;
    const mw = s.maxWidth;
    medida = {
      maxWidthComputado: mw,
      anchoPx: Math.round(el.getBoundingClientRect().width),
      chAprox: approxCh(el, s),
      muestra: el.textContent.trim().slice(0, 80),
    };
  }
  // (e) contenedor y columnas
  const main = document.querySelector('main') || document.body;
  const gridCols = [];
  for (const { el, r, s } of [...els.map(e => visible(e)).filter(Boolean)]) {
    if (s.display === 'grid' && r.width > 200) {
      const tracks = s.gridTemplateColumns.split(' ').filter(Boolean).length;
      if (tracks > 1 && tracks < 13) gridCols.push({ anchoPx: Math.round(r.width), columnas: tracks });
    }
  }
  gridCols.sort((a, b) => b.anchoPx - a.anchoPx);
  // (f) espaciado
  const spMap = new Map();
  const addSp = (v) => { const n = parseFloat(v); if (n > 0 && n < 400) spMap.set(n, (spMap.get(n) || 0) + 1); };
  for (const { s } of textEls.slice(0, 800)) {
    ['paddingTop','paddingBottom','paddingLeft','paddingRight','marginTop','marginBottom','gap','rowGap','columnGap'].forEach(p => addSp(s[p]));
  }
  const espaciadoFrecuente = [...spMap.entries()].sort((a, b) => b[1] - a[1]).slice(0, 12).map(([px, n]) => ({ px, veces: n }));
  const multiplos8 = espaciadoFrecuente.filter(x => x.px % 8 === 0).length;
  const multiplos4 = espaciadoFrecuente.filter(x => x.px % 4 === 0).length;
  // (g) colores
  const colMap = new Map();
  const parseCol = (c) => { const m = c.match(/rgba?\(([^)]+)\)/); if (!m) return null; const p = m[1].split(',').map(Number); if (p[3] === 0) return null; return p.slice(0, 3); };
  const bucket = ([r, g, b]) => `${Math.round(r/32)*32},${Math.round(g/32)*32},${Math.round(b/32)*32}`;
  for (const { el, r, s } of textEls) {
    const area = r.width * r.height;
    for (const c of [s.color, s.backgroundColor, s.borderTopColor]) {
      const p = parseCol(c); if (!p) continue;
      const k = bucket(p);
      const cur = colMap.get(k) || { grupo: k, ejemplo: c, area: 0, veces: 0 };
      cur.area += area; cur.veces++; colMap.set(k, cur);
    }
  }
  const colores = [...colMap.values()].sort((a, b) => b.area - a.area);
  // (h) motion CSS
  const motMap = new Map();
  for (const { s } of els.map(e => visible(e)).filter(Boolean).slice(0, 2500)) {
    const k = `${s.transitionDuration} | ${s.transitionTimingFunction} | anim:${s.animationDuration}/${s.animationTimingFunction}`;
    if (s.transitionDuration !== '0s' || s.animationDuration !== '0s') motMap.set(k, (motMap.get(k) || 0) + 1);
  }
  const motion = [...motMap.entries()].sort((a, b) => b[1] - a[1]).slice(0, 8).map(([valor, veces]) => ({ valor, veces }));
  // (i) nav, radios
  const nav = document.querySelector('header, nav');
  const navInfo = nav ? (() => { const v = visible(nav); return v ? { altoPx: Math.round(v.r.height), anchoPx: Math.round(v.r.width), fijado: v.s.position } : null; })() : null;
  const radMap = new Map();
  for (const { s } of textEls) { const r = parseFloat(s.borderRadius); if (r >= 0) radMap.set(r, (radMap.get(r) || 0) + 1); }
  const radios = [...radMap.entries()].sort((a, b) => b[1] - a[1]).slice(0, 6).map(([px, veces]) => ({ px, veces }));
  // peso y LCP (PerformanceObserver inyectado)
  const navEntries = performance.getEntriesByType('navigation')[0];
  const resources = performance.getEntriesByType('resource');
  let transfer = 0; for (const r of resources) transfer += (r.transferSize || 0);
  const lcp = window.__lcp ?? null;
  // F3: detalle h1/wordmark y espacio negativo del primer viewport (no rompe campos previos)
  const styleOf = (el) => { if(!el) return null; const s=getComputedStyle(el); const r=el.getBoundingClientRect(); return {texto:(el.textContent||'').trim().slice(0,80), familia:s.fontFamily.split(',')[0].replace(/["']/g,'').trim(), px:parseFloat(s.fontSize), peso:s.fontWeight, letterSpacing:s.letterSpacing, textTransform:s.textTransform, lineHeight:s.lineHeight, anchoPx:Math.round(r.width), altoPx:Math.round(r.height), anchoPctViewport: Math.round(r.width/window.innerWidth*100)}; };
  const svgInHeader = nav ? [...nav.querySelectorAll('svg')].map(svg=>{const r=svg.getBoundingClientRect(); return {anchoPx:Math.round(r.width),altoPx:Math.round(r.height),pctViewport:Math.round(r.width/window.innerWidth*100)};}) : [];
  const wordmarkCandidates = [...document.querySelectorAll('header a, header [class*="logo" i], a[class*="logo" i]')].slice(0,3).map(styleOf);
  const heroSection = document.querySelector('main section, main > *:first-child, section');
  const heroRect = heroSection ? heroSection.getBoundingClientRect() : null;
  let espacioNegativoHeroPct = null;
  if (heroRect && heroRect.height>0) {
    const vw=window.innerWidth, vh=window.innerHeight;
    const heroClipped = {x1:Math.max(0,heroRect.left), y1:Math.max(0,heroRect.top), x2:Math.min(vw,heroRect.right), y2:Math.min(vh,heroRect.bottom)};
    const heroArea = Math.max(0,(heroClipped.x2-heroClipped.x1)*(heroClipped.y2-heroClipped.y1));
    let occupied = 0;
    for (const {r} of textEls) {
      const ix1=Math.max(heroClipped.x1,r.left), iy1=Math.max(heroClipped.y1,r.top), ix2=Math.min(heroClipped.x2,r.right), iy2=Math.min(heroClipped.y2,r.bottom);
      if (ix2>ix1 && iy2>iy1) occupied += (ix2-ix1)*(iy2-iy1);
    }
    // imagenes visibles en hero cuentan como ocupadas
    for (const img of document.querySelectorAll('img')) { const v=visible(img); if(!v) continue; const r=v.r; const ix1=Math.max(heroClipped.x1,r.left), iy1=Math.max(heroClipped.y1,r.top), ix2=Math.min(heroClipped.x2,r.right), iy2=Math.min(heroClipped.y2,r.bottom); if(ix2>ix1&&iy2>iy1) occupied+=(ix2-ix1)*(iy2-iy1); }
    espacioNegativoHeroPct = heroArea ? Math.round(Math.max(0,1-occupied/heroArea)*100) : null;
  }
  return {
    familias,
    fontSizesPx: fontSizes,
    h1Px, bodyPxRaiz: bodyPx,
    relacionH1Body: h1Px ? +(h1Px / bodyPx).toFixed(2) : null,
    medianaRelacionEscala: medianaRelacion,
    lineHeightCuerpo: bodyPara ? lhRatio(bodyPara.s) : null,
    lineHeightH1: h1el ? lhRatio(getComputedStyle(h1el)) : null,
    medida,
    contenedorPrincipalPx: Math.round(main.getBoundingClientRect().width),
    grids: gridCols.slice(0, 5),
    espaciadoFrecuente, multiplosDe8EnTop12: multiplos8, multiplosDe4EnTop12: multiplos4,
    coloresDistintosAgrupados: colores.length,
    coloresTop6: colores.slice(0, 6).map(c => ({ ejemplo: c.ejemplo, veces: c.veces, areaAprox: Math.round(c.area) })),
    motionCss: motion,
    nav: navInfo,
    radios,
    peso: {
      transferSizeTotalAprox: transfer,
      transferDocumento: navEntries ? (navEntries.transferSize || 0) : null,
      domContentLoadedMs: navEntries ? Math.round(navEntries.domContentLoadedEventEnd) : null,
      lcpAproxMs: lcp,
      nRecursos: resources.length,
    },
    elementosDeTextoMedidos: textEls.length,
    tituloPagina: document.title.slice(0, 120),
    f3_h1Detalle: styleOf(h1el),
    f3_wordmarkCandidatos: wordmarkCandidates,
    f3_svgEnHeader: svgInHeader,
    f3_espacioNegativoHeroPctAprox: espacioNegativoHeroPct,
    f3_fondoBody: getComputedStyle(document.body).backgroundColor,
  };
};

async function measure(browser, slug, url, vp) {
  const ctx = await browser.newContext({ viewport: { width: vp.width, height: vp.height }, userAgent: 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36' });
  const page = await ctx.newPage();
  await page.addInitScript(() => {
    window.__lcp = null;
    try {
      new PerformanceObserver((list) => { for (const e of list.getEntries()) window.__lcp = Math.round(e.startTime); }).observe({ type: 'largest-contentful-paint', buffered: true });
    } catch {}
  });
  let res;
  try {
    await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 }).catch(async () => { await page.waitForLoadState('domcontentloaded', { timeout: 10000 }).catch(() => {}); });
    // cookie trivial: solo boton claro de aceptar, una vez
    const btns = page.getByRole('button', { name: /accept|aceptar|entendido|got it|allow all/i });
    if (await btns.first().isVisible().catch(() => false)) await btns.first().click({ timeout: 2000 }).catch(() => {});
    await page.waitForTimeout(1500);
    const data = await page.evaluate(EXTRACT).catch(e => ({ errorInterno: String(e).slice(0, 300) }));
    res = { slug, urlPedida: url, urlFinal: page.url(), viewport: vp.name, fechaConsulta: '2026-12-15', medidoCon: 'mediciones/measure.mjs (Playwright, estilos computados, DOM visible)', ...data };
  } catch (e) {
    res = { slug, urlPedida: url, viewport: vp.name, fechaConsulta: '2026-12-15', error: String(e).slice(0, 400) };
  } finally { await ctx.close().catch(() => {}); }
  writeFileSync(join(OUT, `${slug}-${vp.name}.json`), JSON.stringify(res, null, 2));
  return res;
}

async function main() {
  const targets = parseArgs();
  const browser = await chromium.launch({ headless: true, ...(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {}) });
  const resumen = [];
  for (const [slug, url] of Object.entries(targets)) {
    for (const vp of VIEWPORTS) {
      const file = join(OUT, `${slug}-${vp.name}.json`);
      if (process.env.SKIP_EXISTING && existsSync(file)) { resumen.push(JSON.parse(readFileSync(file, 'utf8'))); continue; }
      process.stdout.write(`Midiendo ${slug} ${vp.name} … `);
      const r = await measure(browser, slug, url, vp);
      console.log(r.error ? `ERROR ${r.error.slice(0, 120)}` : `ok h1=${r.h1Px}px colores=${r.coloresDistintosAgrupados} LCP=${r.peso?.lcpAproxMs}ms`);
      resumen.push(r);
      await new Promise(s => setTimeout(s, 800));
    }
  }
  await browser.close();
  // RESUMEN.md
  const lines = ['# RESUMEN — mediciones F1A', '', 'Fecha de consulta: 2026-12-15 · Script: `mediciones/measure.mjs` · Una carga por URL/viewport; sin capturas ni assets de terceros.', 'Los JSON en esta carpeta son la fuente de cada cifra. Si una fila dice ERROR, el sitio bloqueó o falló dentro del timeout.', ''];
  lines.push('| Sitio | Viewport | h1 px | h1/cuerpo | familias (top) | línea cuerpo | medida ~ch | contenedor px | colores agr. | LCP aprox ms | transfer KB | nav px |', '|---|---|---|---|---|---|---|---|---|---|---|---|');
  for (const r of resumen) {
    if (r.error) { lines.push(`| ${r.slug} | ${r.viewport} | ERROR: ${r.error.replace(/\|/g, '/')} | | | | | | | | | |`); continue; }
    lines.push(`| ${r.slug} | ${r.viewport} | ${r.h1Px ?? '—'} | ${r.relacionH1Body ?? '—'} | ${(r.familias||[])[0]?.familia ?? '—'} | ${r.lineHeightCuerpo ?? '—'} | ${r.medida?.chAprox ?? '—'} | ${r.contenedorPrincipalPx ?? '—'} | ${r.coloresDistintosAgrupados ?? '—'} | ${r.peso?.lcpAproxMs ?? '—'} | ${r.peso?.transferSizeTotalAprox ? Math.round(r.peso.transferSizeTotalAprox/1024) : '—'} | ${r.nav?.altoPx ?? '—'} |`);
  }
  lines.push('', 'Detalle por sitio (escala, espaciado, motion, radios, top colores): ver cada JSON `<slug>-<viewport>.json`.', '');
  writeFileSync(join(OUT, 'RESUMEN.md'), lines.join('\n'));
  console.log('RESUMEN.md escrito. Total:', resumen.length);
}
main().catch(e => { console.error(e); process.exit(1); });
