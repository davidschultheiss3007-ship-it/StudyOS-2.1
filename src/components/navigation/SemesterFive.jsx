import { nextLesson } from './nextLesson.js';
import { useState } from 'react';
import { TopicCard } from '@/components/cards/TopicCard.jsx';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ArrowRight } from 'lucide-react';
import { getCompletedTopics, getLastTopic } from '@/app/storage.js';
import { getQuestionsForModule, getExamsForModule } from '@/data/moduleRegistry.js';
import { ProgressBar } from '@/components/ui/ProgressBar.jsx';
import './SemesterFive.css';

// Small subject illustrations, independent of the quantitative figures in lessons.
const drawings = {
  'data-science': <>
    {Array.from({ length: 10 }, (_, i) => <path key={i} opacity={1 - i * .075}
      d={`M8 ${106-i*3} C62 ${106-i*3} 55 ${15+i*2} ${94+i*4} ${15+i*2} S132 ${106-i*3} 192 ${106-i*3}`} />)}
    <path d="M94 15V106" strokeDasharray="3 4"/><circle cx="94" cy="15" r="4" fill="currentColor"/>
  </>,
  'corporate-financial-management': <>
    {[28,47,38,64,96].map((h,i) => <g key={h} transform={`translate(${16+i*35} ${110-h})`}>
      <path d={`M0 0l11 -6h22l-11 6H0v${h}h22V0m0 ${h}l11 -6V-6`}/>
      <rect width="22" height={h} fill="currentColor" opacity={.09+i*.07} stroke="none"/>
    </g>)}
  </>,
  industrieoekonomik: <>
    {Array.from({length:7},(_,i)=><path key={i} opacity={1-i*.1} d={`M14 ${106-i*5} Q104 ${106-i*6} 182 ${9+i*4}`}/>)}
    <path d="M14 12Q68 97 182 108" strokeWidth="3" /><circle cx="97" cy="79" r="5" fill="currentColor"/>
  </>,
  'multidimensional-leadership': <>
    {[0,120,240].map(a=><g key={a} transform={`rotate(${a} 100 64)`}>
      {[14,20,26,32].map(r=><circle key={r} r={r} cx="100" cy="39" />)}
    </g>)}
  </>,
  qualitaetsmanagement: <>
    {[0,90,180,270].map(a=><g key={a} transform={`rotate(${a} 100 60)`}>
      {[32,38,44,50].map(r=><path key={r} d={`M100 ${60-r}a${r} ${r} 0 0 1 ${r} ${r}l-9 -9`} />)}
    </g>)}<path d="m84 60 11 11 21-24" strokeWidth="4"/>
  </>,
  wirtschaftsrecht: <>
    <path d="M18 37 100 8l82 29H18l8 6h148M22 104h156M14 111h172M56 31l44-15 44 15Z"/>
    {[35,65,95,125,155].map(x=><path key={x} d={`M${x-4} 48h18l-3 5v40l3 5h-18l3-5V53Zm9 5v40`}/>)}
  </>,
};

export function SubjectArt({ mod }) {
  return <svg className="s5-art" style={{ '--subject': mod.accent }} viewBox="0 0 200 120" aria-hidden="true"
    fill="none" stroke="currentColor" strokeLinejoin="round" strokeWidth="1.6">{drawings[mod.id]}</svg>;
}

export function SemesterOpening({ modules, semester }) {
  const completed = getCompletedTopics();
  const last = getLastTopic();
  const topics = modules.flatMap(m => m.topics);
  const count = topics.filter(t => completed.includes(t.id)).length;
  const recent = modules.find(m => m.id === last?.moduleId && m.topics.some(t => t.id === last.topicId));
  const pending = modules.filter(m => {
    const next = nextLesson(m, completed);
    return next && !completed.includes(next.id);
  });
  const mod = pending.includes(recent) ? recent : pending[0] ?? recent ?? modules[0];
  const next = mod && nextLesson(mod, completed);
  return <header className="s5-opening">
    <div>
      <h1>{semester.title}</h1>
      <p>{modules.length} Module · {count} von {topics.length} Themen abgeschlossen</p>
    </div>
    {next && <Link className="s5-resume" to={`/topic/${mod.id}/${next.id}`}>
      <span>{completed.includes(next.id) ? 'Wiederholen' : count || last?.moduleId === mod.id ? 'Weiterlernen' : 'Lernen starten'} · {mod.shortTitle ?? mod.title}</span>
      <strong>{next.title}</strong><ArrowRight size={20} aria-hidden="true"/>
    </Link>}
  </header>;
}

export function SubjectLink({ mod }) {
  const completed = getCompletedTopics();
  const done = mod.topics.filter(t => completed.includes(t.id)).length;
  const n = mod.topics.length;
  const exams = getExamsForModule(mod.id).length;
  return <Link to={`/module/${mod.id}`} className="s5-subject" style={{ '--subject': mod.accent }}>
    <div className="s5-cover">
      <SubjectArt mod={mod} />
      <ArrowUpRight size={20} aria-hidden="true" />
    </div>
    <div className="s5-caption">
      <h2>{mod.title}</h2>
      <p>{getQuestionsForModule(mod.id).length} Quizfragen{exams > 0 && ` · ${exams} Prüfungstrainings`}</p>
      <div className="mt-4 flex items-center gap-4">
        <ProgressBar className="flex-1" value={n ? done / n * 100 : 0} color={mod.accent} size="sm"/>
        <span className="text-xs tabular-nums">{done} / {n} Themen</span>
      </div>
    </div>
  </Link>;
}

const divisions = {
  'cfm-einfuehrung': 'Finanzberichte und Bewertung',
  'cfm-principal-agent-theorie': 'Anreize und Eigenkapital',
  'cfm-fremdkapital-grundlagen': 'Fremdfinanzierung',
  'cfm-kapitalstrukturpolitik': 'Finanzierungspolitik',
  'cfm-risikomanagement': 'Risiken und Absicherung',
  'ds-einfuehrung': 'Grundlagen und R',
  'ds-eda-datenimport': 'Explorative Datenanalyse',
  'ds-normalverteilung': 'Verteilungen, Tests und Modelle',
  'ioek-teil-1': 'Konkurrenz und Marktmacht',
  'ioek-teil-4': 'Oligopol und strategische Entscheidungen',
  'ioek-teil-9': 'Praktische Fragen der Industrieökonomik',
  'ml-controlling-grundlagen': 'Controlling und Führung',
  'ml-wertorientierung-dcf-eva-und-cva': 'Bewertung, Planung und Kontrolle',
  'ml-rechenwege-und-formeluebersicht': 'Prüfungsvorbereitung',
  'ml-koordinationsbasiertes-controlling': 'Vertiefung und Anwendung',
  'qm-bedeutung-und-eigenschaften-der-qualitaet': 'Grundlagen',
  'qm-prozessmanagement': 'Prozesse, Techniken und Werkzeuge',
  'qm-normen-und-qm-systeme': 'Normen und Systeme',
  'wr-kaufleute': 'Handelsrecht',
  'wr-personengesellschaften': 'Gesellschaftsrecht',
  'wr-gesetzestexte-und-definitionen': 'Nachschlagen',
};

export function ChapterIndex({ mod, topics }) {
  const [query, setQuery] = useState('');
  const term = query.trim().toLocaleLowerCase('de');
  const matches = text => text.toLocaleLowerCase('de').includes(term);
  const items = topics.flatMap(topic => {
    const sections = term ? topic.sections.filter(s => matches(s.title)) : [];
    if (!matches(topic.title) && !sections.length) return [];
    return (
      <div key={topic.id}>
        {!term && divisions[topic.id] && <h3>{divisions[topic.id]}</h3>}
        <TopicCard topic={topic} moduleId={mod.id} />
        {sections.length > 0 && <ul>
          {sections.map(s => <li key={s.id}>
            <Link to={`/topic/${mod.id}/${topic.id}#${s.id}`}>{s.title}</Link>
          </li>)}
        </ul>}
      </div>
    );
  });
  return <>
    <input type="search" value={query} onChange={event => setQuery(event.target.value)}
      aria-label="Kapitel und Abschnitte suchen" placeholder="Kapitel und Abschnitte suchen"
      className="mb-4 w-full rounded-xl border border-border bg-card px-4 py-3 text-base print:hidden" />
    {items.length > 0 ? <div className="s5-index">{items}</div> :
      <p role="status">Kein Treffer. Versuche einen kürzeren Suchbegriff.</p>}
  </>;
}
