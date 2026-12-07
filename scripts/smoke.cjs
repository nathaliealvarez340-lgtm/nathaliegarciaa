/*
 * Prueba de navegador (Chromium + Playwright) sobre la build de producción.
 *   npm run build && npm run test:e2e
 * Variables: BASE_URL (por defecto levanta `next start` en el puerto 3100), SCREENSHOTS=1 guarda capturas en ./screenshots
 *
 * Verifica: 6 resoluciones del brief, 3 idiomas, redirección y preferencia de idioma,
 * navegación expandible, menú móvil, desbordamientos, errores de consola, casos de estudio,
 * sitemap/robots, ausencia de formas circulares decorativas, de cursivas y de botones de descarga,
 * y la trayectoria horizontal (fijada en escritorio, carril táctil en móvil y con movimiento reducido).
 */
const { spawn } = require('node:child_process');
const path = require('node:path');
const fs = require('node:fs');
const { chromium } = require('playwright');

const PORT = 3100;
const BASE = process.env.BASE_URL || `http://localhost:${PORT}`;
const SHOTS = process.env.SCREENSHOTS ? path.join(__dirname, '..', 'screenshots') : null;
if (SHOTS) fs.mkdirSync(SHOTS, { recursive: true });

const widths = [
  { w: 360, h: 780 },
  { w: 390, h: 844 },
  { w: 768, h: 1024 },
  { w: 1024, h: 768 },
  { w: 1440, h: 900 },
  { w: 1920, h: 1080 },
];
const locales = ['es', 'en', 'it'];
const titles = { es: 'Estrategia en acción.', en: 'Strategy in action.', it: 'Strategia in azione.' };

const failures = [];
const check = (ok, msg) => {
  if (!ok) failures.push(msg);
  console.log(`${ok ? '✓' : '✗'} ${msg}`);
};
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function waitForServer() {
  for (let i = 0; i < 80; i++) {
    try {
      const r = await fetch(`${BASE}/es`);
      if (r.ok) return;
    } catch {}
    await wait(250);
  }
  throw new Error('El servidor no respondió');
}

async function scrollThrough(page, vh) {
  const height = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < height; y += vh * 0.8) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await wait(60);
  }
}

async function main(browser) {
  // --- Rutas y SEO ---
  const root = await fetch(`${BASE}/`, { redirect: 'manual' });
  check(root.status === 307 && root.headers.get('location')?.endsWith('/es'), 'la raíz redirige al español por defecto');
  const pref = await fetch(`${BASE}/`, { redirect: 'manual', headers: { cookie: 'NEXT_LOCALE=it' } });
  check(pref.headers.get('location')?.endsWith('/it'), 'la raíz respeta la preferencia de idioma guardada');
  const sitemap = await (await fetch(`${BASE}/sitemap.xml`)).text();
  check(sitemap.includes('/en/work/orbit-nexus') && sitemap.includes('hreflang'), 'sitemap con proyectos y alternativas lingüísticas');
  check((await fetch(`${BASE}/robots.txt`)).ok, 'robots.txt disponible');
  check((await fetch(`${BASE}/es/opengraph-image`)).headers.get('content-type')?.includes('image/png'), 'imagen Open Graph generada');

  for (const locale of locales) {
    const html = await (await fetch(`${BASE}/${locale}`)).text();
    check(html.includes('"@type":"Person"'), `[${locale}] datos estructurados Person`);
    check(/<link rel="canonical"/.test(html) && html.includes('hrefLang="x-default"'), `[${locale}] canónica y hreflang`);
    check(!/download/i.test(html.match(/<a[^>]+download[^>]*>/)?.[0] ?? ''), `[${locale}] sin botones de descarga (no hay archivos aún)`);
  }

  // --- Resoluciones × idiomas ---
  for (const { w, h } of widths) {
    for (const locale of locales) {
      const label = `${locale} ${w}px`;
      const context = await browser.newContext({ viewport: { width: w, height: h }, deviceScaleFactor: 1, hasTouch: w < 1024 });
      const page = await context.newPage();
      const errors = [];
      page.on('console', (m) => m.type() === 'error' && errors.push(m.text()));
      page.on('pageerror', (e) => errors.push(e.message));

      await page.goto(`${BASE}/${locale}`, { waitUntil: 'networkidle' });
      await wait(400);
      check((await page.getAttribute('html', 'lang'))?.startsWith(locale), `[${label}] atributo lang`);
      check((await page.locator('h1').count()) === 1, `[${label}] un único h1`);
      check((await page.locator('#proyectos').textContent()).includes(titles[locale]), `[${label}] contenido traducido`);

      await scrollThrough(page, h);
      await wait(300);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
      check(overflow <= 1, `[${label}] sin desborde horizontal (${overflow}px)`);

      if (SHOTS && (locale === 'es' || w === 1440)) {
        await page.evaluate(() => window.scrollTo(0, 0));
        await wait(1200);
        await page.screenshot({ path: path.join(SHOTS, `${locale}-${w}-hero.png`) });
        await page.locator('#proyectos').scrollIntoViewIfNeeded();
        await wait(1200);
        await page.screenshot({ path: path.join(SHOTS, `${locale}-${w}-proyectos.png`) });
      }

      // Navegación
      if (w >= 1024) {
        await page.evaluate(() => window.scrollTo(0, 0));
        const item = page.locator('header nav[aria-label] a[href$="#trayectoria"]').first();
        const before = (await item.boundingBox()).width;
        await item.hover();
        await wait(700);
        const after = (await item.boundingBox()).width;
        check(after > before + 30, `[${label}] el botón de navegación se expande al pasar el cursor (${Math.round(before)}→${Math.round(after)}px)`);
        await page.mouse.move(5, h - 5);
        await wait(700);
        const back = (await item.boundingBox()).width;
        check(Math.abs(back - before) < 2, `[${label}] y se contrae al retirarlo`);
      } else {
        await page.evaluate(() => window.scrollTo(0, 0));
        await page.click('button[aria-controls="mobile-menu"]');
        await wait(800);
        check(await page.locator('#mobile-menu').isVisible(), `[${label}] el menú móvil abre`);
        await page.keyboard.press('Escape');
        await wait(900);
        check((await page.locator('#mobile-menu').count()) === 0, `[${label}] el menú móvil cierra con Escape`);
      }

      // Formas prohibidas: elementos cuadrados con border-radius ≥ 50 % (burbujas/esferas)
      const round = await page.evaluate(() =>
        Array.from(document.querySelectorAll('body *')).filter((el) => {
          const cs = getComputedStyle(el);
          const r = el.getBoundingClientRect();
          const radius = parseFloat(cs.borderTopLeftRadius);
          return r.width > 16 && Math.abs(r.width - r.height) < 2 && (cs.borderTopLeftRadius.includes('%') ? parseFloat(cs.borderTopLeftRadius) >= 50 : radius >= r.width / 2);
        }).length,
      );
      check(round === 0, `[${label}] sin burbujas ni esferas`);

      const italics = await page.evaluate(() => Array.from(document.querySelectorAll('body *')).filter((el) => getComputedStyle(el).fontStyle === 'italic').length);
      check(italics === 0, `[${label}] sin cursivas (${italics})`);

      // Trayectoria: escritorio fijada + scrub horizontal; móvil/tablet: carril táctil
      const tray = await page.evaluate(async (vh) => {
        const sec = document.getElementById('trayectoria');
        const track = sec.querySelector('ol');
        const top = sec.getBoundingClientRect().top + window.scrollY;
        window.scrollTo(0, top + (sec.offsetHeight - vh) * 0.6);
        await new Promise((r) => setTimeout(r, 1500));
        const r = { pinned: sec.offsetHeight > vh * 2, transform: getComputedStyle(track).transform, chapters: sec.querySelectorAll('article').length, label: sec.querySelector('[aria-live]').textContent };
        return r;
      }, h);
      check(tray.chapters === 6, `[${label}] la trayectoria tiene 6 capítulos`);
      if (w >= 1024) check(tray.pinned && tray.transform !== 'none' && !tray.label.startsWith('01'), `[${label}] trayectoria fijada con desplazamiento horizontal (${tray.label.trim()})`);
      else check(!tray.pinned, `[${label}] trayectoria como carril táctil`);

      check(errors.length === 0, `[${label}] sin errores de consola${errors.length ? ': ' + errors.slice(0, 3).join(' | ') : ''}`);
      await context.close();
    }
  }

  // --- Cambio de idioma con persistencia ---
  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    await page.goto(`${BASE}/es`, { waitUntil: 'networkidle' });
    await page.locator('header a[hreflang="it"]').first().click();
    await page.waitForURL(/\/it$/);
    const cookies = await context.cookies();
    check(cookies.some((c) => c.name === 'NEXT_LOCALE' && c.value === 'it'), 'el selector guarda la preferencia de idioma');
    await page.goto(`${BASE}/`, { waitUntil: 'networkidle' });
    check(page.url().endsWith('/it'), 'la siguiente visita abre en el idioma guardado');
    await context.close();
  }

  // --- Casos de estudio ---
  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(`${BASE}/es#proyectos`, { waitUntil: 'networkidle' });
    const cards = await page.locator('#proyectos a[href*="/work/"]').count();
    check(cards === 11, `11 tarjetas de proyecto (${cards})`);
    await page.locator('#proyectos button[aria-pressed]').nth(2).click();
    await wait(1800);
    const own = await page.locator('#proyectos a[href*="/work/"]').count();
    check(own === 2, `el filtro "Productos propios" muestra 2 proyectos (${own})`);

    // Vista previa animada de un caso
    await page.locator('#proyectos button[aria-pressed]').nth(0).click();
    await wait(800);
    await page.locator('#proyectos button[aria-label]').first().click();
    await wait(1200);
    check(await page.locator('[role="dialog"]').isVisible(), 'la vista previa del caso se abre');
    await page.keyboard.press('Escape');
    await wait(900);
    check((await page.locator('[role="dialog"]').count()) === 0, 'la vista previa se cierra con Escape');

    for (const slug of ['industrial-dryx', 'ntt-data', 'orbit-nexus']) {
      for (const locale of locales) {
        const res = await page.goto(`${BASE}/${locale}/work/${slug}`, { waitUntil: 'networkidle' });
        check(res.status() === 200, `[${locale}] caso ${slug} responde 200`);
      }
    }
    await page.goto(`${BASE}/es/work/ntt-data`, { waitUntil: 'networkidle' });
    check((await page.textContent('main')).includes('Reconocimiento obtenido en equipo.'), 'los reconocimientos de equipo se indican como tales');
    const ext = await page.locator('main a[target="_blank"]').count();
    check(ext === 0, 'NTT DATA no muestra enlaces externos inventados');
    await page.goto(`${BASE}/es/work/k-bang`, { waitUntil: 'networkidle' });
    check((await page.locator('main a[href="https://boletos.k-bang.com.mx/"]').count()) === 1, 'K-BANG enlaza a su sistema de boletos');
    if (SHOTS) await page.screenshot({ path: path.join(SHOTS, 'caso-k-bang.png') });
    const missing = await page.goto(`${BASE}/es/work/no-existe`);
    check(missing.status() === 404, 'un caso inexistente devuelve 404');
    check(errors.length === 0, 'casos de estudio sin errores de ejecución');
    await context.close();
  }

  // --- Movimiento reducido ---
  {
    const context = await browser.newContext({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    const errors = [];
    page.on('pageerror', (e) => errors.push(e.message));
    await page.goto(`${BASE}/es`, { waitUntil: 'networkidle' });
    check(!(await page.evaluate(() => document.documentElement.classList.contains('lenis'))), 'prefers-reduced-motion desactiva el smooth scroll');
    const opacity = await page.evaluate(() => getComputedStyle(document.querySelector('#perfil h2')).opacity);
    check(opacity === '1', 'con movimiento reducido el contenido es visible sin animar');
    const trayH = await page.evaluate(() => document.getElementById('trayectoria').offsetHeight);
    check(trayH < 1800, `con movimiento reducido la trayectoria no se fija (${trayH}px)`);
    check(errors.length === 0, 'movimiento reducido sin errores');
    await context.close();
  }
}

(async () => {
  let server;
  if (!process.env.BASE_URL) {
    server = spawn('npx', ['next', 'start', '-p', String(PORT)], { cwd: path.join(__dirname, '..'), stdio: 'ignore' });
  }
  const browser = await chromium.launch();
  try {
    await waitForServer();
    await main(browser);
  } finally {
    await browser.close();
    server?.kill();
  }
  console.log(failures.length ? `\n${failures.length} comprobación(es) fallaron:\n- ${failures.join('\n- ')}` : '\nTodas las comprobaciones pasaron.');
  process.exit(failures.length ? 1 : 0);
})().catch((e) => {
  console.error(e);
  process.exit(1);
});
