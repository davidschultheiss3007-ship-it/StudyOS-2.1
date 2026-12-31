// node tools/check-cfm-browser.mjs <playwright/index.mjs> [baseURL] [prefixes, e.g. 01,02] [outputDirectory]
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
if (!process.argv[2]) {
  console.error('Usage: node tools/check-cfm-browser.mjs <playwright/index.mjs> [baseURL] [prefixes] [outputDirectory]');
  process.exit(2);
}
const { chromium } = await import(pathToFileURL(path.resolve(process.argv[2])));
const baseURL = process.argv[3] ?? 'http://127.0.0.1:4190';
const selected = process.argv[4]?.split(',');
const root = 'src/modules/semester-5/corporate-financial-management';
const output = process.argv[5] ?? 'output/playwright/cfm-workflow';
fs.mkdirSync(output, { recursive: true });
const files = fs.readdirSync(`${root}/topics`).filter(f => /^\d\d-.*\.js$/.test(f) && (!selected || selected.includes(f.slice(0, 2)))).sort();
const entries = await Promise.all(files.map(async file => ({ file, meta: (await import(pathToFileURL(path.resolve(root, 'topics', file)))).meta })));
if (!entries.length) throw new Error('No matching topic prefixes; pass prefixes as one quoted comma-separated argument.');
const failures = [], results = [];
const browser = await chromium.launch({ headless: true, channel: process.env.PLAYWRIGHT_CHANNEL ?? 'chrome' });
const ensure = (condition, message) => { if (!condition) failures.push(message); };
async function settled(page, meta) {
  await page.locator(`#${meta.sections[0].id}`).waitFor();
  // Only the outer sections belong to the TOC. The overview embeds complete lessons.
  await page.waitForFunction(count => document.querySelector('.topic-prose').querySelectorAll(':scope > section').length === count, meta.sections.length);
  await page.evaluate(() => document.fonts.ready);
  await page.waitForFunction(() => !document.body.innerText.includes('Visualisierung wird geladen'));
  await page.waitForFunction(() => [...document.querySelectorAll('[aria-label="Diagramm"]')].every(e => e.querySelector('svg')));
  await page.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
}
function metrics() {
  const allIds = [...document.querySelectorAll('[id]')].map(e => e.id);
  const clippedText = [...document.querySelectorAll('.topic-prose p,.topic-prose h3,.topic-prose h4,.topic-prose li')]
    .filter(e => e.clientWidth > 0 && e.scrollWidth > e.clientWidth + 3 && ['hidden', 'clip'].includes(getComputedStyle(e).overflowX)).map(e => e.textContent.slice(0, 100));
  const svgClips = [], smallLabels = [];
  for (const e of document.querySelectorAll('.topic-prose svg text')) {
    if (!e.getClientRects().length || !e.textContent.trim()) continue;
    const svg = e.closest('svg');
    if (!svg.viewBox.baseVal.width) continue;
    const b = e.getBBox(), v = svg.viewBox.baseVal;
    const t = svg.getScreenCTM().inverse().multiply(e.getScreenCTM());
    if ([[b.x,b.y],[b.x+b.width,b.y],[b.x,b.y+b.height],[b.x+b.width,b.y+b.height]].some(([x,y]) => { const p = new DOMPoint(x,y).matrixTransform(t); return p.x < v.x-1 || p.y < v.y-1 || p.x > v.x+v.width+1 || p.y > v.y+v.height+1; })) svgClips.push(e.textContent);
    const scale = Math.hypot(e.getScreenCTM().a, e.getScreenCTM().b);
    const font = parseFloat(getComputedStyle(e).fontSize) * scale;
    if (font < 11.9) smallLabels.push({ text: e.textContent.slice(0,80), font });
  }
  const images = [...document.querySelectorAll('.topic-prose img')].map(e => ({ alt: e.alt, ok: e.complete && e.naturalWidth > 0 }));
  const invalidParagraphs = [...document.querySelectorAll('.topic-prose p')].filter(e => e.querySelector('div,figure,p,h2,h3,h4,table,ul,ol')).map(e => e.textContent.slice(0,100));
  return { overflow: document.documentElement.scrollWidth > innerWidth + 1,
    sections: document.querySelectorAll('.topic-prose section').length, figures: document.querySelectorAll('.topic-prose figure').length,
    katexErrors: document.querySelectorAll('.katex-error').length, duplicateIds: allIds.filter((id,i) => allIds.indexOf(id)!==i),
    clippedText, svgClips, smallLabels, images, invalidParagraphs,
    diagramErrors: [...document.querySelectorAll('p')].filter(e => e.textContent.startsWith('Diagrammfehler:')).map(e => e.textContent) };
}
try {
  for (const mode of [{name:'desktop',width:1440,height:1000,theme:'light'}, {name:'mobile',width:390,height:844,theme:'dark'}]) {
    const context = await browser.newContext({ viewport: mode, reducedMotion:'reduce' });
    await context.addInitScript(theme => localStorage.setItem('studyos_theme',theme), mode.theme);
    const page = await context.newPage();
    page.on('pageerror', e => failures.push(`${mode.name}: ${e.message}`));
    page.on('console', m => { if (m.type()==='error') failures.push(`${mode.name}: ${m.text()}`); });
    await page.goto(`${baseURL}/semester/semester-5`, {waitUntil:'networkidle'});
    await page.locator('a[href="/module/corporate-financial-management"]').click();
    await page.waitForURL('**/module/corporate-financial-management');
    await page.locator('a[href^="/topic/corporate-financial-management/"]').first().waitFor();
    ensure(await page.locator('main aside li').count()===15,'Expected 15 bibliographic references');
    ensure(await page.locator('a[href$=".pdf"]').count()===0,'PDF must not be published');
    for (const {file,meta} of entries) {
      console.log(`Checking ${mode.name} ${file}`);
      await page.goto(`${baseURL}/topic/corporate-financial-management/${meta.id}`, {waitUntil:'networkidle'});
      await settled(page, meta);
      await page.mouse.move(0,0);
      let actual = await page.evaluate(metrics);
      const exerciseButtons = page.getByRole('button',{name:'Erst selbst überlegen, dann Lösung anzeigen',exact:true});
      const exerciseCount = await exerciseButtons.count();
      for (let i=0;i<exerciseCount;i++) await exerciseButtons.first().click();
      actual = { ...actual, expanded: await page.evaluate(metrics) };
      for (const m of [actual,actual.expanded]) ensure(!m.overflow && !m.katexErrors && !m.duplicateIds.length && !m.clippedText.length && !m.svgClips.length && !m.smallLabels.length && !m.invalidParagraphs.length && !m.diagramErrors.length && m.images.every(i=>i.ok&&i.alt), {mode:mode.name,topic:meta.id,metrics:m});
      const sections = page.locator('.topic-prose section:not(:has(section))');
      for (let i=0;i<await sections.count();i++) await sections.nth(i).screenshot({path:`${output}/${mode.name}-${file.slice(0,2)}-section-${i+1}.png`});
      const figures = page.locator('.topic-prose figure');
      const figureCaptions = await figures.evaluateAll(els=>els.map(e=>e.querySelector('figcaption')?.textContent ?? e.getAttribute('aria-label') ?? 'Formel/Abbildung'));
      for (let i=0;i<await figures.count();i++) {
        const figure=figures.nth(i);
        if (!await figure.isVisible()) continue;
        await figure.screenshot({path:`${output}/${mode.name}-${file.slice(0,2)}-figure-${String(i).padStart(3,'0')}.png`});
        const scrollable=figure.locator('[role="region"],.overflow-x-auto').first();
        if(await scrollable.count() && await scrollable.evaluate(e=>e.scrollWidth>e.clientWidth+2)) {
          await scrollable.evaluate(e=>{e.scrollLeft=e.scrollWidth;});
          await figure.screenshot({path:`${output}/${mode.name}-${file.slice(0,2)}-figure-${String(i).padStart(3,'0')}-right.png`});
          await scrollable.evaluate(e=>{e.scrollLeft=0;});
        }
      }
      await page.getByRole('button',{name:'Inhaltsverzeichnis öffnen',exact:true}).click();
      const nav=page.getByRole('navigation',{name:'Inhaltsnavigation'});
      ensure(await nav.locator('.toc-panel__link').count()===meta.sections.length, `${meta.id}: TOC count`);
      await nav.locator('.toc-panel__link').last().click();
      ensure(await page.locator(`#${meta.sections.at(-1).id}`).evaluate(e=>e.getBoundingClientRect().top>=-2&&e.getBoundingClientRect().top<innerHeight),`${meta.id}: TOC destination`);
      await page.getByRole('button',{name:'Als erledigt markieren',exact:true}).click();
      await page.reload({waitUntil:'networkidle'}); await settled(page,meta);
      ensure(await page.getByRole('button',{name:'Erledigt',exact:true}).isVisible(), `${meta.id}: progress persistence`);
      await page.getByRole('button',{name:'Erledigt',exact:true}).click();
      await page.emulateMedia({media:'print'});
      ensure(await page.locator('.topic-prose section').evaluateAll(els=>els.every(e=>getComputedStyle(e).display!=='none')),`${meta.id}: print sections`);
      ensure(await page.locator('div[id][class*="print:block"]').evaluateAll(els=>els.every(e=>getComputedStyle(e).display!=='none')),`${meta.id}: print solutions`);
      await page.emulateMedia({media:'screen'});
      if(mode.name==='mobile') {
        await page.setViewportSize({width:360,height:844});
        ensure(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1), `${meta.id}: 360px overflow`);
        await page.setViewportSize({width:390,height:844});
      }
      results.push({mode:mode.name,topic:meta.id,...actual,exerciseCount,figureCaptions});
      fs.writeFileSync(`${output}/report${selected?'-'+selected.join('-'):''}.json`,JSON.stringify({failures,results},null,2));
    }
    await context.close();
  }
} finally { await browser.close(); }
console.log(JSON.stringify({failureCount:failures.length,firstFailures:failures.slice(0,3).map(f=>typeof f==='string'?f.slice(0,200):f),routes:results.length},null,2));
if(failures.length)process.exitCode=1;
