import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/Button.jsx';

const GRADES = {
  excellent: { label: 'Ausgezeichnet!', color: 'var(--color-success)' },
  good: { label: 'Gut gemacht!', color: 'var(--color-accent)' },
  ok: { label: 'Noch Verbesserungspotenzial.', color: 'var(--color-warning)' },
  retry: { label: 'Nochmal üben empfohlen.', color: 'var(--color-error)' },
};

export function QuizResult({ score, total, moduleId, onRetry, topics, answers, focusTarget }) {
  const pct = total > 0 ? Math.round((score / total) * 100) : 0;
  const grade = pct >= 80 ? 'excellent' : pct >= 60 ? 'good' : pct >= 40 ? 'ok' : 'retry';
  const { label, color } = GRADES[grade];

  if (topics) {
    const missed = new Map();
    answers.forEach(({ correct, topicId }) => {
      if (correct) return;
      missed.set(topicId, (missed.get(topicId) ?? 0) + 1);
    });
    const review = topics.filter(topic => missed.has(topic.id))
      .sort((a, b) => missed.get(b.id) - missed.get(a.id));
    return (
      <section className="rounded-2xl border border-border bg-card p-5 shadow-[var(--shadow-card)] sm:p-8">
        <h2 tabIndex={-1} ref={focusTarget} className="scroll-mt-36 text-xl font-semibold outline-none">Dein Ergebnis</h2>
        <div className="mt-3 flex flex-wrap items-baseline gap-x-4">
          <strong className="text-5xl font-semibold tracking-tight tabular-nums">{pct}%</strong>
          <span className="text-muted-foreground">{score} / {total} richtig</span>
        </div>
        {review.length > 0 && (
          <div className="mt-8">
            <h3 className="mb-2 font-semibold">Diese Kapitel kannst du wiederholen</h3>
            <ul>
              {review.map(topic => (
                <li key={topic.id} className="border-t border-border">
                  <Link to={`/topic/${moduleId}/${topic.id}`} className="flex items-center gap-3 py-3 text-sm hover:underline">
                    <span className="flex-1">{topic.title}</span>
                    <span className="text-muted-foreground">{missed.get(topic.id)} falsch</span>
                    <ArrowUpRight aria-hidden="true" size={16} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
        <div className="mt-7 flex flex-wrap gap-3">
          <Button variant="secondary" onClick={onRetry}>Nochmal versuchen</Button>
          <Link className={buttonVariants()} to={`/module/${moduleId}`}>Zurück zum Modul</Link>
        </div>
      </section>
    );
  }

  return (
    <div className="mx-auto flex max-w-md flex-col items-center gap-6 rounded-xl border border-border bg-card p-8 text-center">
      <div
        className="flex size-32 flex-col items-center justify-center rounded-full border-4"
        style={{ borderColor: color }}
      >
        <span className="text-3xl font-bold text-foreground">{pct}%</span>
        <span className="text-xs text-muted-foreground">{score} / {total} richtig</span>
      </div>
      <p className="text-lg font-medium" style={{ color }}>{label}</p>
      <div className="flex gap-3">
        <Button variant="secondary" onClick={onRetry}>Nochmal versuchen</Button>
        <Link to={`/module/${moduleId}`}>
          <Button variant="primary">Zurück zum Modul</Button>
        </Link>
      </div>
    </div>
  );
}
