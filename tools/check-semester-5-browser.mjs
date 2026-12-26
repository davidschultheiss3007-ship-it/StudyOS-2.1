// node tools/check-semester-5-browser.mjs <playwright/index.mjs> [origin] [output] [module-id]
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const [, , library, origin = 'http://127.0.0.1:5186', out = 'tmp/s5-matrix', filter] = process.argv;
const { chromium } = await import(library ? pathToFileURL(path.resolve(library)).href : 'playwright');
const root = 'src/modules/semester-5';
const routes = [{ url: '/semester/semester-5', key: 'semester', selector: '.s5-subject' }];
for (const id of fs.readdirSync(root)) {
  const { module: mod } = await import(pathToFileURL(path.resolve(root, id, 'module.js')));
  routes.push({ url: '/module/' + id, key: id, selector: '.s5-index' });
  for (const t of mod.topics) {
    routes.push({ url: '/topic/' + id + '/' + t.id, key: t.id, selector: '#' + t.sections[0].id,
      anchors: t.sections.map(s => s.id) });
  }
}
routes.push({ url: '/module/qualitaetsmanagement?ansicht=hefteintrag', key: 'heft', selector: '.topic-prose' });
for (const id of fs.readdirSync(root)) {
  const file = path.join(root, id, 'zusammenfassung/index.mdx');
  if (!fs.existsSync(file)) continue;
  const anchors = [...fs.readFileSync(file, 'utf8').matchAll(/<section id="([^"]+)"/g)].map(m => m[1]);
  for (const mode of ['Lesemodus', 'Abschreibmodus']) {
    routes.push({ url: '/module/' + id + '?ansicht=zusammenfassung', key: 'zusammenfassung-' + id + '-' + mode.toLowerCase(),
      selector: '.topic-prose', anchors, mode });
  }
}

function measure(anchors) {
  const root = document.querySelector('main');
  const ids = [...document.querySelectorAll('[id]')].map(e => e.id);
  const clipped = [...root.querySelectorAll('h1,h2,h3,h4,p,li,button,td,th,figcaption,[class*="overflow-hidden"]')]
    // A one-pixel, absolutely positioned screen-reader description is deliberately clipped.
    .filter(e => !(e.clientWidth === 1 && e.clientHeight === 1 && getComputedStyle(e).position === 'absolute'))
    .filter(e => e.clientWidth > 0 && e.scrollWidth > e.clientWidth + 3 && ['clip', 'hidden'].includes(getComputedStyle(e).overflowX))
    .map(e => e.innerText?.trim().slice(0, 60));
  const labels = [], small = [];
  for (const t of root.querySelectorAll('svg text')) {
    const svg = t.closest('svg');
    const v = svg.viewBox.baseVal;
    if (!v.width || !t.getClientRects().length || !t.textContent.trim()) continue;
    const rect = t.getBoundingClientRect(), box = svg.getBoundingClientRect();
    if (rect.left < box.left - 2 || rect.right > box.right + 2 || rect.top < box.top - 2 || rect.bottom > box.bottom + 2) {
      labels.push(t.textContent.slice(0, 72));
    }
    const matrix = t.getScreenCTM();
    if (parseFloat(getComputedStyle(t).fontSize) * Math.hypot(matrix.a, matrix.b) < 11) small.push(t.textContent.slice(0, 48));
  }
  return {
    theme: document.documentElement.dataset.theme || 'light',
    title: root.querySelector('h1')?.innerText,
    overflow: Math.max(document.documentElement.scrollWidth - innerWidth, root.scrollWidth - root.clientWidth),
    missing: anchors.filter(id => !document.getElementById(id)),
    duplicate: ids.filter((id, i) => ids.indexOf(id) !== i),
    broken: [...root.querySelectorAll('img')].filter(e => e.complete && !e.naturalWidth).map(e => e.alt),
    math: root.querySelectorAll('.katex-error').length,
    diagram: root.innerText.includes('Diagrammfehler:'),
    clipped, labels, small,
  };
}

fs.mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: process.env.PLAYWRIGHT_CHANNEL ?? 'msedge' });
const tasks = routes.filter(r => !filter || r.url.includes(filter));
assert(tasks.length, 'Keine passende Route');
const failures = [];
async function worker() {
  const page = await browser.newPage({ viewport: { width: 1440, height: 960 }, reducedMotion: 'reduce' });
  const errors = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text().slice(0, 250)); });
  page.on('requestfailed', r => { if (r.failure()?.errorText !== 'net::ERR_ABORTED') errors.push(r.url()); });
  await page.routeWebSocket('**/*', () => {});
  while (tasks.length) {
    const { url, key, selector, anchors = [], mode } = tasks.shift();
    const results = [];
    errors.length = 0;
    try {
      await page.goto(origin + url, { waitUntil: 'domcontentloaded', timeout: 90000 });
      await page.locator(selector).first().waitFor({ timeout: 25000 });
      if (mode) await page.getByRole('button', { name: mode, exact: true }).click();
      await page.evaluate(() => document.fonts.ready);
      await page.waitForFunction(() => !document.body.innerText.includes('Visualisierung wird geladen') &&
        [...document.querySelectorAll('[aria-label="Diagramm"]')].every(e => e.querySelector('svg')));
      for (const [theme, widths] of [['light', [1440, 1280, 768, 390, 360]], ['dark', [360, 390, 768, 1280, 1440]]]) {
        if (await page.evaluate(() => document.documentElement.dataset.theme || 'light') !== theme) {
          await page.evaluate(() => document.querySelector('.sidebar__theme').click());
        }
        for (const width of widths) {
          await page.setViewportSize({ width, height: 960 });
          await page.waitForTimeout(225);
          const data = await page.evaluate(measure, anchors);
          const name = width + '-' + theme + '-' + key;
          if (!data.title || data.theme !== theme || data.overflow > 1 || data.missing.length || data.math ||
              data.diagram || data.duplicate.length || data.broken.length || data.clipped.length || data.labels.length) failures.push(name);
          results.push({ width, ...data });
          if ([1440,390].includes(width) || failures.includes(name)) {
            await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
            await page.screenshot({ path: path.join(out, name + '.jpg'), quality: 80 });
          }
          if (process.env.S5_SECTIONS && ((width === 1440 && theme === 'light') || (width === 390 && theme === 'dark'))) {
            for (const [i, id] of anchors.entries()) {
              await page.evaluate(anchor => document.getElementById(anchor).scrollIntoView({ behavior: 'instant', block: 'start' }), id);
              await page.waitForTimeout(50);
              await page.screenshot({ path: path.join(out, name + '-' + i + '.jpg'), quality: 75 });
            }
            await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
          }
        }
      }
    } catch (e) { errors.push(e.message.slice(0,400)); }
    if (errors.length || results.length !== 10) failures.push(key);
    fs.writeFileSync(path.join(out, key + '.json'), JSON.stringify({ url, results, errors }, null, 2));
    console.log(key, results.length, errors.length);
  }
  await page.close();
}
try { await Promise.all([worker(), worker(), worker()]); }
finally { await browser.close(); }
console.log('Auffällige Ansichten', failures);
if (failures.length) process.exitCode = 1;
