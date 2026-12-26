import { nextLesson } from '@/components/navigation/nextLesson.js';
import { ChapterIndex, SubjectArt } from '@/components/navigation/SemesterFive.jsx';
import { memo, useEffect, useState } from 'react';
import { useLocation, useNavigate, useParams, useSearchParams, Link } from 'react-router-dom';
import { TopicContent } from '@/components/learning/ContentSection.jsx';
import { CalendarDays, FileText } from 'lucide-react';
import { getModuleById, getTopicsForModule, getQuestionsForModule, getExamsForModule } from '@/data/moduleRegistry.js';
import { getSemesterById } from '@/data/semesters.js';
import { TopicCard } from '@/components/cards/TopicCard.jsx';
import { ExamArea } from '@/components/exams/ExamArea.jsx';
import { Breadcrumbs } from '@/components/navigation/Breadcrumbs.jsx';
import { Badge } from '@/components/ui/Badge.jsx';
import { Button, buttonVariants } from '@/components/ui/Button.jsx';
import { SegmentedControl } from '@/components/ui/SegmentedControl.jsx';
import { ProgressBar } from '@/components/ui/ProgressBar.jsx';
import { PageShell, PageError } from '@/components/layout/PageShell.jsx';
import { getCompletedTopics, getNotebookCopyMode, setNotebookCopyMode } from '@/app/storage.js';
import { NotebookModeContext } from '@/components/learning/notebook/notebookMode.js';
import { moduleInitials } from '@/lib/utils.js';

function getStatusBadge(status) {
  switch (status) {
    case 'done': return { label: 'Fertig', variant: 'success' };
    case 'in-progress': return { label: 'Aktiv', variant: 'primary' };
    case 'planned': return { label: 'Geplant', variant: 'default' };
    default: return { label: status, variant: 'default' };
  }
}

const TABS = [
  { id: 'learn', label: 'Lernbereich' },
  { id: 'quiz', label: 'Quiz' },
  { id: 'exams', label: 'Prüfungen' },
];

const NotebookContent = memo(TopicContent);

function NotebookNavigation({ sections }) {
  const { search, hash } = useLocation();
  const navigate = useNavigate();
  const target = sections.find(([id, , previous]) => id === hash.slice(1) || previous?.includes(hash.slice(1)))?.[0];

  useEffect(() => {
    if (!target) return;
    let cancelled = false;
    const frame = requestAnimationFrame(async () => {
      await document.fonts.ready;
      if (!cancelled) document.getElementById(target)?.scrollIntoView({ behavior: 'instant' });
    });
    return () => {
      cancelled = true;
      cancelAnimationFrame(frame);
    };
  }, [target]);

  function jump(id) {
    if (id === target) document.getElementById(id)?.scrollIntoView({ behavior: 'instant' });
    else navigate({ search, hash: '#' + id });
  }

  return (
    <nav aria-label="Heftabschnitte" className="s5-notebook-nav sticky top-2 max-[901px]:top-28 z-10 mb-4 flex w-fit max-w-full items-center gap-2 rounded-xl border border-border bg-card p-1 shadow-sm print:hidden">
      <select aria-label="Zum Heftabschnitt springen" value="" onChange={event => jump(event.target.value)}
        className="min-w-0 max-w-full rounded-lg bg-card px-2 py-2 text-sm font-medium text-foreground">
        <option value="" disabled>Zum Heftabschnitt …</option>
        {sections.map(([id, title], index) => <option key={id} value={id}>{index + 1} · {title}</option>)}
      </select>
      <button type="button" className="shrink-0 whitespace-nowrap rounded-lg px-3 py-2 text-sm hover:bg-muted" onClick={() => {
        navigate({ search }, { replace: true });
        window.scrollTo({ top: 0, behavior: 'instant' });
      }}>Anfang</button>
    </nav>
  );
}

export function Module() {
  const { moduleId } = useParams();
  const [params] = useSearchParams();
  const [activeArea, setActiveArea] = useState('learn');
  const [copyMode, setCopyMode] = useState(getNotebookCopyMode);
  const changeCopyMode = value => {
    const enabled = value === 'copy';
    setCopyMode(enabled);
    setNotebookCopyMode(enabled);
  };
  const mod = getModuleById(moduleId);
  // Beide Abschreibfassungen teilen Rahmen, Sprungnavigation und Modusschalter.
  const sheets = [
    mod?.Notebook && { id: 'hefteintrag', title: 'Hefteintrag', Content: mod.Notebook, sections: mod.notebookSections },
    mod?.Summary && { id: 'zusammenfassung', title: 'Zusammenfassung', Content: mod.Summary, sections: mod.summarySections },
  ].filter(Boolean);
  const sheet = sheets.find(s => s.id === params.get('ansicht'));
  const sheetId = sheet?.id;
  useEffect(() => {
    if (mod?.Notebook || mod?.Summary) window.scrollTo({ top: 0, behavior: 'instant' });
  }, [mod, sheetId]);

  if (!mod) return <PageError message="Modul nicht gefunden." />;

  const semester = getSemesterById(mod.semesterId);
  const views = sheets.length > 0 && (
    <nav aria-label="Lernansichten" className="mt-5 flex flex-wrap gap-2 print:hidden">
      <Link to={`/module/${moduleId}`} aria-current={!sheet ? 'page' : undefined}
        className={buttonVariants({ variant: sheet ? 'secondary' : 'primary', size: 'sm' })}>Einzelthemen</Link>
      {mod.overviewId && (
        <Link to={`/topic/${moduleId}/${mod.overviewId}`}
          className={buttonVariants({ variant: 'secondary', size: 'sm' })}>Gesamtansicht</Link>
      )}
      {sheets.map(s => (
        <Link key={s.id} to={`?ansicht=${s.id}`} aria-current={s === sheet ? 'page' : undefined}
          className={buttonVariants({ variant: s === sheet ? 'primary' : 'secondary', size: 'sm' })}>{s.title}</Link>
      ))}
    </nav>
  );
  if (sheet) {
    return (
      <PageShell>
        <Breadcrumbs items={[
          { label: 'Startseite', to: '/' },
          { label: mod.title, to: `/module/${moduleId}` },
          { label: sheet.title },
        ]} />
        {views}
        <article className="max-[901px]:[&_.topic-prose>section]:scroll-mt-44 max-sm:[&_.topic-prose>section>h3]:text-xl mx-auto mt-5 max-w-5xl rounded-xl border border-border bg-card p-3 [overflow-wrap:anywhere] sm:p-8 print:border-0 print:p-0 [&_figure]:break-inside-avoid [&_h3]:break-after-avoid [&_h4]:break-after-avoid [&_table]:[overflow-wrap:normal] max-sm:[&_td]:px-2 max-sm:[&_th]:px-2">
          <header className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-border pb-5">
            <div>
              <p className="text-sm font-medium text-muted-foreground">{mod.title}</p>
              <h1 className="text-3xl font-bold tracking-tight">{sheet.title}</h1>
              <p className="mt-1 max-w-[60ch] text-sm text-muted-foreground">
                {copyMode
                  ? 'Abschreibmodus · Belege, Herleitungshinweise und Nur-lesen-Blöcke sind ausgeblendet.'
                  : 'Lesemodus · mit Belegen zum Skript und Kontextblöcken, die nicht ins Heft müssen.'}
              </p>
            </div>
            <SegmentedControl
              role="group"
              size="sm"
              ariaLabel={`Darstellung · ${sheet.title}`}
              className="print:hidden"
              options={[{ value: 'read', label: 'Lesemodus' }, { value: 'copy', label: 'Abschreibmodus' }]}
              value={copyMode ? 'copy' : 'read'}
              onChange={changeCopyMode}
            />
          </header>
          {sheet.sections && <NotebookNavigation sections={sheet.sections} />}
          <NotebookModeContext.Provider value={copyMode}>
            <NotebookContent Content={sheet.Content} />
          </NotebookModeContext.Provider>
        </article>
        <Link to={`/module/${moduleId}`} className={buttonVariants({ variant: 'secondary', className: 'mt-5 print:hidden' })}>
          Zurück zum Lernbereich
        </Link>
      </PageShell>
    );
  }
  const topicData = getTopicsForModule(moduleId);
  const questions = getQuestionsForModule(moduleId);
  const exams = getExamsForModule(moduleId);
  const completed = getCompletedTopics();

  const allTopics = mod.topics ?? [];
  const totalTopics = allTopics.length;
  const doneCount = allTopics.filter(t => completed.includes(t.id)).length;
  const progress = totalTopics > 0 ? Math.round((doneCount / totalTopics) * 100) : 0;

  const { label, variant } = getStatusBadge(mod.status);
  const fifth = mod.semesterId === 'semester-5';
  const firstTopic = fifth ? nextLesson(mod, completed) : allTopics[0];

  return (
    <PageShell className={fifth ? 's5-module' : mod.Notebook ? 'max-sm:[&_h1]:text-xl max-sm:[&_h1]:[overflow-wrap:anywhere]' : undefined}>
      <Breadcrumbs items={[
        { label: 'Startseite', to: '/' },
        { label: semester?.title ?? mod.semesterId, to: `/semester/${mod.semesterId}` },
        { label: mod.title },
      ]} />

      {/* Header card — monogram tile identity, no side stripe */}
      <div className={fifth ? 's5-jacket' : 'mt-5 flex flex-col gap-5 rounded-xl border border-border bg-card p-6 shadow-[var(--shadow-card)]'} style={fifth ? { '--subject': mod.accent } : undefined}>
        {fifth && <SubjectArt mod={mod} />}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex min-w-0 items-start gap-4">
            {!fifth && <span
              className={`flex size-12 shrink-0 items-center justify-center rounded-[12px] text-base font-bold tracking-tight ${mod.Notebook ? 'max-sm:hidden' : ''}`}
              style={{ color: mod.accent, background: `color-mix(in srgb, ${mod.accent} 14%, transparent)` }}
              aria-hidden="true"
            >
              {moduleInitials(mod.title)}
            </span>}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h1 className="text-2xl font-bold tracking-[-0.015em] text-foreground">{mod.title}</h1>
                <Badge variant={variant}>{label}</Badge>
              </div>
              {mod.description && (
                <p className="mt-1 max-w-[60ch] text-sm leading-relaxed text-muted-foreground">{mod.description}</p>
              )}
              {mod.examDate && (
                <p className="mt-3 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <CalendarDays className="size-4" aria-hidden="true" />
                  Prüfung: {new Date(mod.examDate).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' })}
                </p>
              )}
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2">
            {firstTopic && (
              <Link to={`/topic/${moduleId}/${firstTopic.id}`} className={buttonVariants({ variant: 'primary', size: 'sm' })}>{fifth && completed.includes(firstTopic.id) ? 'Wiederholen' : fifth && doneCount ? 'Weiterlernen' : 'Lernen starten'}</Link>
            )}
            <Link to={`/quiz/${moduleId}`} className={buttonVariants({ variant: 'secondary', size: 'sm' })}>Quiz starten</Link>
            <Button variant="secondary" size="sm" onClick={() => setActiveArea('exams')}>Prüfungen</Button>
          </div>
        </div>

        {/* Progress */}
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between text-sm">
            <span className="text-muted-foreground">Fortschritt</span>
            <span className="font-medium text-foreground">{doneCount} / {totalTopics} {fifth ? 'Themen' : 'Topics'} · {progress}%</span>
          </div>
          <ProgressBar value={progress} size="sm" color={mod.accent} />
        </div>
      </div>

      {/* Module area tabs — shared segmented control */}
      <SegmentedControl
        className="mt-6"
        ariaLabel="Modulbereiche"
        options={TABS.map(t => ({ value: t.id, label: t.label }))}
        value={activeArea}
        onChange={setActiveArea}
      />

      {/* Tab panels */}
      {activeArea === 'learn' && views}
      <div className="mt-6">
        {activeArea === 'learn' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_260px]">
            <div className="min-w-0">
              <div className="mb-4 flex items-baseline justify-between gap-3">
                <h2 className="text-lg font-semibold text-foreground">{fifth ? 'Inhaltsverzeichnis' : 'Topics'}</h2>
                {!fifth && totalTopics > 0 && (
                  <span className="text-sm font-medium tabular-nums text-muted-foreground">{doneCount} / {totalTopics} abgeschlossen</span>
                )}
              </div>
              {fifth ? <ChapterIndex key={moduleId} mod={mod} topics={topicData} /> : (
              <div className="flex flex-col gap-2">
                {allTopics.length === 0 ? (
                  <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border px-4 py-12 text-center">
                    <span
                      className="flex size-11 items-center justify-center rounded-[12px] text-base font-bold tracking-tight"
                      style={{ color: mod.accent, background: `color-mix(in srgb, ${mod.accent} 14%, transparent)` }}
                      aria-hidden="true"
                    >
                      {moduleInitials(mod.title)}
                    </span>
                    <p className="text-sm font-medium text-foreground">
                      {mod.status === 'planned' ? 'Dieses Modul ist in Vorbereitung' : 'Noch keine Topics hinterlegt'}
                    </p>
                    <p className="max-w-[34ch] text-xs leading-relaxed text-muted-foreground">
                      {mod.status === 'planned'
                        ? 'Sobald die Skripte vorliegen, erscheinen hier die Lerninhalte, Quizfragen und Probeklausuren — im gewohnten StudyOS-Format.'
                        : 'Für dieses Modul sind noch keine Lerninhalte verfügbar.'}
                    </p>
                  </div>
                ) : allTopics.map(t => {
                  const loaded = topicData.find(td => td.id === t.id);
                  return <TopicCard key={t.id} topic={loaded ?? t} moduleId={moduleId} />;
                })}
              </div>)}
            </div>

            <aside className={fifth ? 's5-sources' : 'min-w-0 lg:sticky lg:top-6 lg:self-start'}>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-wide text-muted-foreground">Quellen</h3>
              {mod.sources?.length > 0 ? (
                <ul className="flex flex-col gap-3">
                  {mod.sources.map(source => (
                    <li key={source.title}>
                      <div className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 text-sm">
                        <FileText className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                        <span className="min-w-0">
                          <span className="block font-semibold text-foreground">{source.title}</span>
                          <span className="mt-1 block text-xs leading-relaxed text-muted-foreground">{source.detail}</span>
                        </span>
                      </div>
                    </li>
                  ))}
                </ul>
              ) : (
                <div className="flex flex-col items-center gap-3 rounded-xl border border-dashed border-border px-4 py-8 text-center">
                  <span className="flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground" aria-hidden="true">
                    <FileText className="size-5" />
                  </span>
                  <p className="text-sm font-medium text-foreground">Noch keine Quellen</p>
                  <p className="max-w-[22ch] text-xs leading-relaxed text-muted-foreground">
                    Quellenangaben erscheinen hier, sobald sie hinterlegt sind.
                  </p>
                </div>
              )}
            </aside>
          </div>
        )}

        {activeArea === 'quiz' && (
          <section className="max-w-[820px]">
            <h2 className="mb-4 text-lg font-semibold text-foreground">Quiz</h2>
            {questions.length === 0 ? (
              <p className="text-sm text-muted-foreground">Keine Quizfragen vorhanden.</p>
            ) : (
              <div className="flex flex-wrap items-center justify-between gap-5 rounded-[14px] border border-border bg-card p-5">
                <div>
                  <p className="font-semibold text-foreground">Wissenscheck</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{questions.length} Fragen für dieses Modul.</p>
                </div>
                <Link to={`/quiz/${moduleId}`} className={buttonVariants({ variant: 'primary' })}>Quiz starten</Link>
              </div>
            )}
          </section>
        )}

        {activeArea === 'exams' && (
          <>
            {mod.assessment && (
              <section className="mb-6 max-w-[820px] rounded-xl border border-border bg-card p-5" aria-label="Prüfungsleistung">
                <h2 className="text-lg font-semibold text-foreground">Prüfungsleistung</h2>
                <p className="mt-2 text-sm leading-relaxed text-foreground">{mod.assessment.description}</p>
                <p className="mt-3 text-xs text-muted-foreground">Quelle: {mod.assessment.source}</p>
              </section>
            )}
            {(exams.length > 0 || !mod.assessment) && <ExamArea exams={exams} moduleId={moduleId} />}
          </>
        )}
      </div>
    </PageShell>
  );
}
