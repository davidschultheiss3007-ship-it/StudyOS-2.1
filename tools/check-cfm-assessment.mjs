// node tools/check-cfm-assessment.mjs <playwright/index.mjs> [baseURL] [outputDirectory]
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { questions } from '../src/modules/semester-5/corporate-financial-management/questions.js';
import { exams } from '../src/modules/semester-5/corporate-financial-management/exams.js';
if (!process.argv[2]) {
  console.error('Usage: node tools/check-cfm-assessment.mjs <playwright/index.mjs> [baseURL] [outputDirectory]');
  process.exit(2);
}
const { chromium } = await import(pathToFileURL(path.resolve(process.argv[2])));
const baseURL = process.argv[3] ?? 'http://127.0.0.1:4190';
const output = process.argv[4] ?? 'output/playwright/cfm-workflow';
fs.mkdirSync(output, { recursive: true });
const browser = await chromium.launch({ headless: true, channel: process.env.PLAYWRIGHT_CHANNEL ?? 'chrome' });
const errors = [], external = new Set(), results = [];
try {
  for (const mode of [{name:'desktop',width:1440,height:1000,theme:'light'}, {name:'mobile',width:390,height:844,theme:'dark'}]) {
    const context = await browser.newContext({ viewport: mode, reducedMotion:'reduce' });
    await context.addInitScript(theme=>localStorage.setItem('studyos_theme',theme),mode.theme);
    const page = await context.newPage();
    page.on('pageerror',e=>errors.push(`${mode.name}: ${e.message}`));
    page.on('console',m=>{if(m.type()==='error')errors.push(`${mode.name}: ${m.text()}`);});
    page.on('request',r=>{if(!r.url().startsWith(baseURL)&&!r.url().startsWith('data:')&&!r.url().startsWith('blob:'))external.add(r.url());});
    await page.goto(`${baseURL}/module/corporate-financial-management`,{waitUntil:'networkidle'});
    await page.getByRole('tab',{name:'Prüfungen',exact:true}).click();
    await page.getByRole('button',{name:'Prüfung öffnen',exact:true}).first().waitFor();
    assert.equal(await page.getByRole('button',{name:'Prüfung öffnen',exact:true}).count(),exams.length);
    for (const exam of exams) {
      const card=page.locator('article').filter({has:page.getByRole('heading',{name:exam.title,exact:true})});
      await card.getByRole('button',{name:'Prüfung öffnen',exact:true}).click();
      await page.getByRole('heading',{name:exam.title,exact:true}).waitFor();
      const count=exam.sections.reduce((sum,s)=>sum+s.tasks.length,0);
      const local=page.getByRole('button',{name:'Lösung anzeigen',exact:true});
      assert.equal(await local.count(),count);
      await local.first().click();
      assert.equal(await page.getByRole('heading',{name:'Musterlösung',exact:true}).count(),1);
      await page.getByRole('button',{name:'Aufgaben + Lösungen',exact:true}).click();
      assert.equal(await page.getByRole('heading',{name:'Musterlösung',exact:true}).count(),count);
      assert.equal(await page.getByRole('heading',{name:'Bewertungshinweise',exact:true}).count(),count);
      const metrics=await page.evaluate(()=>({overflow:document.documentElement.scrollWidth>innerWidth+1,
        clipped:[...document.querySelectorAll('main p,main h2,main h3,main h4,main li')].filter(e=>e.clientWidth>0&&e.scrollWidth>e.clientWidth+3&&['hidden','clip'].includes(getComputedStyle(e).overflowX)).map(e=>e.textContent.slice(0,100))}));
      assert(!metrics.overflow&&!metrics.clipped.length,JSON.stringify({exam:exam.id,mode:mode.name,metrics}));
      await page.screenshot({path:`${output}/${mode.name}-exam-${exam.id}.png`,fullPage:true});
      results.push({mode:mode.name,exam:exam.id,tasks:count,...metrics});
      await page.getByRole('button',{name:'Nur Aufgaben',exact:true}).click();
      await page.getByRole('button',{name:'Zurück zu Prüfungen',exact:true}).click();
    }
    if(mode.name==='mobile') {
      await page.goto(`${baseURL}/quiz/corporate-financial-management`,{waitUntil:'networkidle'});
      for (let i=0;i<questions.length;i++) {
        const q=questions[i];
        await page.getByText(q.question,{exact:true}).waitFor();
        const options=page.locator('main button').filter({has:page.locator('span.size-6')});
        assert.equal(await options.count(),q.options.length);
        for(const answer of q.type==='multiple'?q.correctAnswers:[q.correctAnswer])await options.nth(answer).click();
        await page.getByRole('button',{name:'Antwort prüfen',exact:true}).click();
        await page.getByText('Erklärung:',{exact:true}).waitFor();
        assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),`Quiz overflow ${q.id}`);
        await page.getByRole('button',{name:i===questions.length-1?'Ergebnis anzeigen':'Nächste Frage',exact:true}).click();
      }
      await page.getByText(`${questions.length} / ${questions.length} richtig`,{exact:true}).waitFor();
      const saved=await page.evaluate(()=>JSON.parse(localStorage.getItem('studyos_quiz_results'))['corporate-financial-management']);
      assert.equal(saved.score,questions.length);assert.equal(saved.total,questions.length);
      await page.screenshot({path:`${output}/mobile-quiz-result.png`});
      results.push({mode:mode.name,quiz:saved});
    }
    await context.close();
  }
  assert.deepEqual(errors,[]);assert.equal(external.size,0,'Content should not need external requests');
} finally { await browser.close(); }
fs.writeFileSync(`${output}/assessment-report.json`,JSON.stringify({errors,externalRequests:[...external],results},null,2));
console.log(JSON.stringify({result:'PASS',quizQuestions:questions.length,exams:exams.length,examViews:results.filter(r=>r.exam).length,errors},null,2));
