// Render every topic in light/desktop and dark/mobile, including reduced motion.
// node tools/check-ml-browser.mjs path/to/playwright/index.mjs [baseURL]
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
const { chromium } = await import(pathToFileURL(process.argv[2]));
const baseURL = process.argv[3] ?? 'http://127.0.0.1:4186';
const root = 'src/modules/semester-5/multidimensional-leadership';
const output = 'output/playwright/multidimensional-leadership';
fs.mkdirSync(output, { recursive: true });
const browser = await chromium.launch({ headless: true, channel: process.env.PLAYWRIGHT_CHANNEL ?? 'chrome' });
const failures = [];
const results = [];
const files = fs.readdirSync(`${root}/topics`).filter(f => /^\d\d-.*\.js$/.test(f)).sort();
const { module: moduleData } = await import(pathToFileURL(path.resolve(root, 'module.js')));
const entries = await Promise.all(files.map(async file => ({ file, meta: (await import(pathToFileURL(path.resolve(root, 'topics', file)))).meta })));
async function settled(page) {
  await page.waitForSelector('h1', { timeout: 120000 });
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => !document.body.innerText.includes('Visualisierung wird geladen'), { timeout: 120000 });
  const expected = await page.locator('[aria-label="Diagramm"]').count();
  if (expected) await page.waitForFunction(() => [...document.querySelectorAll('[aria-label="Diagramm"]')].every(el => el.querySelector('svg')), { timeout: 120000 });
}
function attach(page, tag) {
  page.on('pageerror', e => failures.push(`${tag}: ${e.message}`));
  page.on('console', m => { if (m.type() === 'error') failures.push(`${tag}: ${m.text()}`); });
}
for (const mode of [{ name: 'desktop', width: 1440, height: 1000, theme: 'light' }, { name: 'mobile', width: 390, height: 844, theme: 'dark' }]) {
  const context = await browser.newContext({ viewport: mode, reducedMotion: 'reduce' });
  await context.addInitScript(theme => localStorage.setItem('studyos_theme', theme), mode.theme);
  const page = await context.newPage();
  attach(page, mode.name);
  await page.goto(`${baseURL}/semester/semester-5`, { waitUntil: 'networkidle' });
  await page.locator('a[href="/module/multidimensional-leadership"]').click();
  await page.waitForURL('**/module/multidimensional-leadership');
  await page.locator(`a[href="/topic/multidimensional-leadership/${entries.at(-1).meta.id}"]`).first().waitFor({ timeout: 30000 }).catch(() => {});
  if (await page.locator('a[href^="/topic/multidimensional-leadership/"]').count() < entries.length) failures.push('Missing topic links');
  const pdfLinks = await page.locator('aside a[target="_blank"]').evaluateAll(els => els.map(el => el.href));
  if (pdfLinks.length) failures.push('Source PDFs must not be linked');
  if (await page.locator('main aside li').count() !== moduleData.sources.length) failures.push(`Expected ${moduleData.sources.length} bibliographic source references`);
  await page.screenshot({ path: `${output}/${mode.name}-module.png`, fullPage: true });
  for (const { file, meta } of entries) {
    console.log(`Checking ${mode.name} ${meta.id}`);
    await page.goto(`${baseURL}/topic/multidimensional-leadership/${meta.id}`, { waitUntil: 'networkidle', timeout: 120000 });
    await settled(page);
    const metrics = await page.evaluate(() => {
      const allIds = [...document.querySelectorAll('[id]')].map(el => el.id);
      const smallLabels = [...document.querySelectorAll('svg.flowchart .nodeLabel')].map(el => {
        const svg = el.closest('svg');
        const box = svg.getBoundingClientRect();
        const scale = box.width / svg.viewBox.baseVal.width;
        const font = parseFloat(getComputedStyle(el).fontSize) * scale;
        return { text: el.textContent.slice(0, 80), size: Math.round(font * 10) / 10 };
      }).filter(label => label.size < 11.9);
      const clippedText = [...document.querySelectorAll('.topic-prose p, .topic-prose h3, .topic-prose h4, .topic-prose li')]
        .filter(el => el.clientWidth > 0 && el.scrollWidth > el.clientWidth + 3 && ['hidden', 'clip'].includes(getComputedStyle(el).overflowX))
        .map(el => el.textContent.slice(0, 90));
      const clippedSvgText = [...document.querySelectorAll('.topic-prose svg[role="img"] text')].filter(el => {
        const svg = el.closest('svg');
        if (!svg.viewBox.baseVal.width || svg.classList.contains('flowchart')) return false;
        const box = el.getBBox();
        const view = svg.viewBox.baseVal;
        // getBBox ignores the text's rotate transform. Compare transformed
        // corners in viewBox coordinates to avoid flagging vertical labels.
        const transform = svg.getScreenCTM().inverse().multiply(el.getScreenCTM());
        const corners = [[box.x, box.y], [box.x + box.width, box.y], [box.x, box.y + box.height], [box.x + box.width, box.y + box.height]];
        return corners.some(([x, y]) => {
          const point = new DOMPoint(x, y).matrixTransform(transform);
          return point.x < view.x - 1 || point.y < view.y - 1 || point.x > view.x + view.width + 1 || point.y > view.y + view.height + 1;
        });
      }).map(el => el.textContent.slice(0, 90));
      return { overflow: document.documentElement.scrollWidth > innerWidth + 1,
        duplicateIds: allIds.filter((id, i) => allIds.indexOf(id) !== i),
        figureCount: document.querySelectorAll('.topic-prose figure').length,
        sections: document.querySelectorAll('.topic-prose section').length,
        smallLabels, clippedText, clippedSvgText,
        diagramErrors: [...document.querySelectorAll('p')].filter(el => el.textContent.startsWith('Diagrammfehler:')).map(el => el.textContent),
        paletteCards: document.querySelectorAll('.topic-prose .rounded-xl').length,
      };
    });
    const images = await page.locator('.topic-prose img').evaluateAll(els => els.map(el => ({alt: el.alt, ok: el.complete && el.naturalWidth > 0})));
    if (images.some(img => !img.ok || !img.alt)) failures.push({topic: meta.id, images});
    if (metrics.sections !== meta.sections.length) failures.push(`${meta.id}: section count`);
    if (metrics.overflow || metrics.duplicateIds.length || metrics.diagramErrors.length || metrics.clippedText.length || metrics.clippedSvgText.length || metrics.smallLabels.length) failures.push({ mode: mode.name, topic: meta.id, metrics });
    await page.screenshot({ path: `${output}/${mode.name}-${file.slice(0, -3)}.png` });
    {
      const figures = page.locator('.topic-prose figure');
      for (let i = 0; i < await figures.count(); i++) {
        await figures.nth(i).screenshot({ path: `${output}/${mode.name}-${file.slice(0, 2)}-figure-${String(i).padStart(3, '0')}.png`, timeout: 30000 });
      }
    }
    await page.getByRole('button', { name: 'Inhaltsverzeichnis öffnen' }).click();
    const nav = page.getByRole('navigation', { name: 'Inhaltsnavigation' });
    const tocButtons = nav.locator('button').filter({ hasNotText: /^$/ });
    const tocLabels = await tocButtons.allTextContents();
    await nav.locator('.toc-panel__link').last().click();
    const lastAnchor = await page.locator(`#${meta.sections.at(-1).id}`).boundingBox();
    if (!lastAnchor || lastAnchor.y < -2 || lastAnchor.y > mode.height) failures.push(`${meta.id}: last TOC destination not in view`);
    results.push({ mode: mode.name, topic: meta.id, ...metrics, tocLabels });
    if (file.startsWith('01-')) {
      await page.getByRole('button', { name: 'Als erledigt markieren', exact: true }).click();
      await page.reload({ waitUntil: 'networkidle' });
      await settled(page);
      await page.getByRole('button', { name: 'Erledigt', exact: true }).click();
      if (!await page.getByRole('button', { name: 'Als erledigt markieren', exact: true }).count()) failures.push('Completion state did not reset');
    }
  }
  await context.close();
}
await browser.close();
fs.writeFileSync(`${output}/report.json`, JSON.stringify({ failures, results }, null, 2));
console.log(JSON.stringify({ failures, routes: results.length, smallLabelCounts: results.map(r => [r.mode,r.topic,r.smallLabels.length]) }, null, 2));
if (failures.length) process.exitCode = 1;
