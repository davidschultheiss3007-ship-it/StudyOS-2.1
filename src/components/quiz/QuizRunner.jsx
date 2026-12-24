import { useEffect, useRef, useState } from 'react';
import { QuestionCard } from './QuestionCard.jsx';
import { QuizResult } from './QuizResult.jsx';
import { Button } from '@/components/ui/Button.jsx';
import { saveQuizResult } from '@/app/storage.js';
import { ProgressBar } from '@/components/ui/ProgressBar.jsx';
import { cn } from '@/lib/utils.js';

export function QuizRunner({ questions, moduleId, topics }) {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState(null);
  const [revealed, setRevealed] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [done, setDone] = useState(false);

  const focusTarget = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    if (!started.current || !topics) return;
    focusTarget.current?.focus({ preventScroll: true });
    focusTarget.current?.scrollIntoView({ block: revealed ? 'nearest' : 'start' });
  }, [current, done, revealed, topics]);

  const q = questions[current];
  const isLast = current === questions.length - 1;
  const nothingSelected = selected === null || (Array.isArray(selected) && selected.length === 0);

  function checkAnswer() {
    if (nothingSelected) return;
    started.current = true;
    setRevealed(true);
  }

  function isCurrentCorrect() {
    if (q.type === 'multiple') {
      const sel = Array.isArray(selected) ? [...selected].sort().join(',') : '';
      const cor = [...q.correctAnswers].sort().join(',');
      return sel === cor;
    }
    return selected === q.correctAnswer;
  }

  function next() {
    const correct = isCurrentCorrect();
    const newAnswers = [...answers, { topicId: q.topicId, correct }];
    setAnswers(newAnswers);
    setSelected(null);
    setRevealed(false);

    if (isLast) {
      const score = newAnswers.filter(a => a.correct).length;
      saveQuizResult(moduleId, { score, total: questions.length });
      setDone(true);
    } else {
      setCurrent(c => c + 1);
    }
  }

  function retry() {
    setCurrent(0);
    setSelected(null);
    setRevealed(false);
    setAnswers([]);
    setDone(false);
  }

  if (done) {
    const score = answers.filter(a => a.correct).length;
    return (
      <QuizResult
        score={score} total={questions.length} moduleId={moduleId} onRetry={retry}
        topics={topics} answers={answers} focusTarget={focusTarget}
      />
    );
  }

  return (
    <div className={topics ? 'rounded-2xl border border-border bg-card p-4 shadow-[var(--shadow-card)] sm:p-8' : 'flex flex-col gap-5'}>
      {topics ? (
        <div className="mb-6 flex items-center gap-5">
          <span className="text-sm font-semibold tabular-nums">Frage {current + 1} von {questions.length}</span>
          <ProgressBar className="flex-1" size="sm" value={current + Number(revealed)} max={questions.length} />
        </div>
      ) : (
        <div className="flex items-center gap-4">
          <span className="shrink-0 text-sm text-muted-foreground">
            Frage {current + 1} von {questions.length}
          </span>
          <div className="flex flex-1 gap-1">
            {questions.map((_, i) => (
              <div
                key={i}
                className={cn(
                  'h-1.5 flex-1 rounded-full',
                  i < current ? 'bg-[var(--color-success)]' : i === current ? 'bg-primary' : 'bg-muted',
                )}
              />
            ))}
          </div>
        </div>
      )}
      <QuestionCard
        question={q} selected={selected} onSelect={setSelected} revealed={revealed}
        journal={Boolean(topics)} correctAnswer={revealed && isCurrentCorrect()} focusTarget={focusTarget}
      />

      <div className={topics ? 'mt-6 flex justify-end max-sm:[&>button]:w-full' : 'flex justify-end'}>
        {!revealed ? (
          <Button variant="primary" onClick={checkAnswer} disabled={nothingSelected}>
            Antwort prüfen
          </Button>
        ) : (
          <Button variant="primary" onClick={next}>
            {isLast ? 'Ergebnis anzeigen' : 'Nächste Frage'}
          </Button>
        )}
      </div>
    </div>
  );
}
