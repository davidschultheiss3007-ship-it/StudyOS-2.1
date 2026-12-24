import { useState } from 'react';
import { Bookmark, RotateCcw } from 'lucide-react';
import './ChapterReview.css';

// A self-check for this reading session. The course completion state is independent.
export function ChapterReview({ topic }) {
  const { keyTakeaways = [], examFocus = [], pitfalls = [] } = topic;
  const [marked, setMarked] = useState([]);
  const [onlyMarked, setOnlyMarked] = useState(false);
  if (!keyTakeaways.length && !examFocus.length && !pitfalls.length) return null;

  function toggle(index) {
    const next = marked.includes(index) ? marked.filter(i => i !== index) : [...marked, index];
    setMarked(next);
    if (!next.length) setOnlyMarked(false);
  }

  return (
    <footer className="chapter-review">
      {keyTakeaways.length > 0 && (
        <div className="chapter-review__summary">
          <h3>Das Wichtigste</h3>
          <ol>
            {keyTakeaways.map((text, i) => <li key={i}>{text}</li>)}
          </ol>
        </div>
      )}
      <div className="chapter-review__spread">
        {examFocus.length > 0 && (
          <div>
            <h3>Prüfungsfokus</h3>
            {marked.length > 0 ? (
              <button type="button" className="chapter-review__filter" onClick={() => setOnlyMarked(!onlyMarked)}
                aria-pressed={onlyMarked}>
                <RotateCcw aria-hidden="true" size={15} />
                {onlyMarked ? 'Alle Lernziele zeigen' : 'Nur Markierungen zeigen (' + marked.length + ')'}
              </button>
            ) : (
              <p className="chapter-review__help">Markiere, was du in dieser Sitzung wiederholen möchtest.</p>
            )}
            <ul>
              {examFocus.map((text, i) => (
                <li key={i} className={onlyMarked && !marked.includes(i) ? 'is-filtered' : undefined}>
                  <button type="button" onClick={() => toggle(i)} aria-pressed={marked.includes(i)}>
                    <Bookmark aria-hidden="true" size={17} fill={marked.includes(i) ? 'currentColor' : 'none'} />
                    <span>{text}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        )}
        {pitfalls.length > 0 && (
          <div className="chapter-review__pitfalls">
            <h3>Prüfungsfallen</h3>
            <ul>{pitfalls.map((text, i) => <li key={i}>{text}</li>)}</ul>
          </div>
        )}
      </div>
    </footer>
  );
}
