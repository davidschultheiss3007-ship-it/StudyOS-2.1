// Optional browser regression check. Uses an existing Playwright installation.
// node tools/check-wr-browser.mjs [path/to/playwright/index.mjs] [baseURL]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const { chromium } = process.argv[2]
  ? await import(pathToFileURL(path.resolve(process.argv[2])))
  : await import('playwright');
const baseURL = process.argv[3] ?? 'http://127.0.0.1:4175';
const { questions } = await import('../src/modules/semester-5/wirtschaftsrecht/questions.js');
const { exams } = await import('../src/modules/semester-5/wirtschaftsrecht/exams.js');
const output = 'tmp/wirtschaftsrecht/flow';
fs.mkdirSync(output, { recursive: true });
const browser = await chromium.launch({ headless: true, channel: process.env.PLAYWRIGHT_CHANNEL ?? 'chrome' });
const errors = [];
const results = [];
try {
  for (const mode of [{ name: 'desktop', width: 1440, height: 1000, theme: 'light' }, { name: 'mobile', width: 390, height: 844, theme: 'dark' }]) {
    const context = await browser.newContext({ viewport: mode, reducedMotion: 'reduce' });
    await context.addInitScript(theme => localStorage.setItem('studyos_theme', theme), mode.theme);
    const page = await context.newPage();
    page.on('pageerror', error => errors.push(`${mode.name}: ${error.message}`));
    page.on('console', message => { if (message.type() === 'error') errors.push(`${mode.name}: ${message.text()}`); });
    await page.goto(`${baseURL}/semester/semester-5`, { waitUntil: 'networkidle' });
    await page.getByRole('link', { name: /Wirtschaftsrecht/ }).first().click();
    await page.waitForURL('**/module/wirtschaftsrecht');
    await page.getByRole('heading', { name: 'Wirtschaftsrecht', exact: true }).waitFor();
    const topics = await page.locator('a[href^="/topic/wirtschaftsrecht/"]').count();
    assert(topics >= 10, 'All topics reachable from module');
    const sources = await page.locator('a[href*=".pdf"]').evaluateAll(links => links.map(link => link.href));
    assert.equal(sources.length, 9, 'Nine source links');
    const clippedLinks = await page.locator('main a[href^="/topic/wirtschaftsrecht/"], main aside a').evaluateAll(links =>
      links.filter(link => link.getBoundingClientRect().right > innerWidth + 1 || link.getBoundingClientRect().left < -1)
        .map(link => link.textContent));
    assert.deepEqual(clippedLinks, [], 'Topic/source links fit the viewport, including inside clipping ancestors');
    for (const source of sources) {
      const response = await context.request.get(source);
      assert.equal(response.status(), 200, source);
      assert((response.headers()['content-type'] ?? '').includes('pdf'), source);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.screenshot({ path: `${output}/${mode.name}-module.png`, fullPage: true });
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false, 'Module page overflow');

    // Both paper exams, every task and the complete marking guidance.
    await page.getByRole('button', { name: 'Prüfungen', exact: true }).first().click();
    for (const exam of exams) {
      const card = page.locator('article').filter({ has: page.getByRole('heading', { name: exam.title, exact: true }) });
      await card.getByRole('button', { name: 'Prüfung öffnen' }).click();
      await page.getByRole('heading', { name: exam.title, exact: true }).waitFor();
      for (const task of exam.sections.flatMap(section => section.tasks)) {
        assert(await page.getByText(task.title, { exact: true }).count(), `${task.id}: task visible`);
      }
      await page.getByRole('button', { name: 'Aufgaben + Lösungen', exact: true }).click();
      await page.screenshot({ path: `${output}/${mode.name}-${exam.id}.png` });
      assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false, `${exam.id}: overflow`);
      await page.getByRole('button', { name: 'Zurück zu Prüfungen' }).click();
    }

    // Complete the real runner with the source-based answer keys.
    await page.goto(`${baseURL}/quiz/wirtschaftsrecht`, { waitUntil: 'networkidle' });
    for (let i = 0; i < questions.length; i++) {
      const q = questions[i];
      await page.getByText(q.question, { exact: true }).waitFor();
      const answers = q.type === 'multiple' ? q.correctAnswers : [q.correctAnswer];
      for (const index of answers) await page.locator('button').filter({ has: page.getByText(q.options[index], { exact: true }) }).click();
      await page.getByRole('button', { name: 'Antwort prüfen', exact: true }).click();
      await page.getByText(q.explanation, { exact: false }).waitFor();
      await page.getByRole('button', { name: i === questions.length - 1 ? 'Ergebnis anzeigen' : 'Nächste Frage', exact: true }).click();
    }
    await page.screenshot({ path: `${output}/${mode.name}-quiz-result.png` });
    const stored = await page.evaluate(() => Object.fromEntries(Object.entries(localStorage).filter(([key]) => key.includes('quiz'))));
    assert(Object.values(stored).some(value => value.includes(`"score":${questions.length}`)), 'Full quiz score persists');
    assert.equal(await page.evaluate(() => document.documentElement.scrollWidth > innerWidth + 1), false, 'Quiz overflow');

    // Topic completion updates local state and is reversible.
    await page.goto(`${baseURL}/topic/wirtschaftsrecht/wr-kaufleute`, { waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Als erledigt markieren', exact: true }).click();
    await page.getByRole('button', { name: 'Erledigt', exact: true }).waitFor();
    await page.reload({ waitUntil: 'networkidle' });
    await page.getByRole('button', { name: 'Erledigt', exact: true }).click();
    await page.getByRole('button', { name: 'Als erledigt markieren', exact: true }).waitFor();
    results.push({ mode: mode.name, topicLinks: topics, pdfDownloads: sources.length,
      completedQuizQuestions: questions.length, correctScorePersisted: true,
      practiceExamsOpened: exams.length, completionPersistsAndReverses: true });
    await context.close();
  }
  assert.deepEqual(errors, [], 'Browser console/runtime errors');
  const report = { result: 'PASS', results, errors };
  fs.writeFileSync(`${output}/report.json`, JSON.stringify(report, null, 2));
  console.log(JSON.stringify(report, null, 2));
} finally {
  await browser.close();
}
