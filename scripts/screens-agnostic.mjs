// Capturas de la galería agnóstica. Sin dependencias propias: server estático con node:http.
// Uso (desde la raíz del repo):  node scripts/screens-agnostic.mjs
// Requiere: npm install && npx playwright install chromium  (usa el chromium de Playwright ya cacheado)
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from 'playwright';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'examples/agnostic/screens');
fs.mkdirSync(outDir, { recursive: true });

const MIME = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.png': 'image/png', '.woff2': 'font/woff2', '.json': 'application/json', '.md': 'text/markdown' };
const server = http.createServer((req, res) => {
  const urlPath = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  const file = path.join(root, urlPath === '/' ? '/examples/agnostic/index.html' : urlPath);
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end('not found'); }
  res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const port = server.address().port;
const base = `http://127.0.0.1:${port}`;

// [ruta, nombre de captura, formato fijo|null]
const pieces = [
  ['examples/agnostic/a-editorial/hero-landing.html', 'a-hero-landing', null],
  ['examples/agnostic/a-editorial/oferta.html', 'a-oferta', null],
  ['examples/agnostic/a-editorial/grilla.html', 'a-grilla', null],
  ['examples/agnostic/a-editorial/formulario.html', 'a-formulario', null],
  ['examples/agnostic/a-editorial/newsletter-email.html', 'a-newsletter-email', null],
  ['examples/agnostic/a-editorial/post-instagram-1080x1350.html', 'a-post-instagram', [1080, 1350]],
  ['examples/agnostic/b-estudio/hero-landing.html', 'b-hero-landing', null],
  ['examples/agnostic/b-estudio/oferta.html', 'b-oferta', null],
  ['examples/agnostic/b-estudio/grilla.html', 'b-grilla', null],
  ['examples/agnostic/b-estudio/formulario.html', 'b-formulario', null],
  ['examples/agnostic/b-estudio/deck-01.html', 'b-deck-01', [1920, 1080]],
  ['examples/agnostic/b-estudio/deck-02.html', 'b-deck-02', [1920, 1080]],
  ['examples/agnostic/b-estudio/deck-03.html', 'b-deck-03', [1920, 1080]],
  ['examples/agnostic/c-producto/hero-landing.html', 'c-hero-landing', null],
  ['examples/agnostic/c-producto/precios.html', 'c-precios', null],
  ['examples/agnostic/c-producto/grilla.html', 'c-grilla', null],
  ['examples/agnostic/c-producto/formulario.html', 'c-formulario', null],
  ['examples/agnostic/c-producto/dashboard.html', 'c-dashboard', null],
  ['examples/agnostic/index.html', 'index-galeria', null], // última: sus miniaturas ya existen tras la primera corrida
];

const browser = await chromium.launch();
const problems = [];
async function shoot(route, name, fixed, mobile) {
  const [w, h] = mobile ? [390, 844] : fixed ? fixed : [1440, 900];
  const ctx = await browser.newContext({
    viewport: { width: w, height: h },
    deviceScaleFactor: mobile ? 2 : 1,
    isMobile: mobile, hasTouch: mobile,
  });
  const page = await ctx.newPage();
  page.on('response', r => { if (r.status() >= 400) problems.push(`${name}: HTTP ${r.status()} ${r.url()}`); });
  page.on('console', m => { if (m.type() === 'error') problems.push(`${name}: console ${m.text()}`); });
  await page.goto(`${base}/${route}`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  if (mobile && fixed) {
    // Pieza de formato fijo escalada a 390 de ancho (solo para esta captura; el archivo no cambia).
    await page.evaluate(([fw]) => {
      const el = document.querySelector('section');
      const s = 390 / fw;
      el.style.transform = `scale(${s})`; el.style.transformOrigin = 'top left';
      document.body.style.height = `${el.offsetHeight * s}px`;
      document.documentElement.style.height = document.body.style.height;
    }, [fixed[0]]);
  }
  const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
  const file = path.join(outDir, `${name}-${mobile ? 'mobile' : 'desktop'}.png`);
  await page.screenshot({ path: file, fullPage: !(mobile && fixed) });
  console.log(`${mobile ? 'mobile ' : 'desktop'} ${name}  overflowX=${overflow}`);
  if (overflow > 1 && !(mobile && fixed)) problems.push(`${name} ${mobile ? 'mobile' : 'desktop'}: overflowX ${overflow}px`);
  await ctx.close();
}
for (const [route, name, fixed] of pieces) {
  await shoot(route, name, fixed, false);
  await shoot(route, name, fixed, true);
}
await browser.close();
server.close();
if (problems.length) { console.log('\nPROBLEMAS:\n' + problems.join('\n')); process.exitCode = 1; }
else console.log('\nSin 404, sin errores de consola, sin overflow horizontal.');
