import { useEffect, useRef, useState } from 'react';
import { getModuleById } from '@/data/moduleRegistry.js';
import './ExamPaper.css';
import { ExamCard } from './ExamCard.jsx';
import { ExamViewer } from './ExamViewer.jsx';

export function ExamArea({ exams = [], moduleId }) {
  const [activeExam, setActiveExam] = useState(null);

  const paper = getModuleById(moduleId)?.semesterId === 'semester-5';
  const [lastOpened, setLastOpened] = useState(null);
  const opener = useRef(null);
  const title = useRef(null);

  useEffect(() => {
    if (!paper) return;
    const target = activeExam ? title.current : opener.current;
    target?.focus({ preventScroll: true });
    target?.scrollIntoView({ block: activeExam ? 'start' : 'nearest' });
  }, [paper, activeExam]);

  if (activeExam) {
    return <ExamViewer paper={paper} titleRef={title} exam={activeExam} onBack={() => setActiveExam(null)} />;
  }

  return (
    <section className={paper ? 's5-exams flex flex-col gap-5' : 'flex flex-col gap-5'}>
      <div>
        <h2 className="text-xl font-semibold text-foreground">Prüfungen</h2>
        <p className="text-sm text-muted-foreground">Aufgabenblätter zur schriftlichen Bearbeitung auf Papier.</p>
      </div>

      {exams.length === 0 ? (
        <p className="rounded-lg border border-dashed border-border p-6 text-center text-sm text-muted-foreground">
          Für dieses Modul sind noch keine Prüfungen hinterlegt.
        </p>
      ) : (
        <div className="grid gap-4">
          {exams.map(exam => (
            <ExamCard
              key={exam.id} exam={exam} paper={paper}
              onOpen={() => { setLastOpened(exam.id); setActiveExam(exam); }}
              openRef={lastOpened === exam.id ? opener : undefined}
            />
          ))}
        </div>
      )}
    </section>
  );
}
