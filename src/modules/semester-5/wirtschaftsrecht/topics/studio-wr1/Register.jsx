import { NORM_SECTIONS } from '../../components/normen.data.js';
import './register.css';

// Die Gesamtansicht enthält dieselben Abschnittsanker wie die Einzelkapitel.
export function Kapitelweg({ kapitel, frage }) {
  return (
    <nav className="v2-wr1-kapitelweg" aria-label={kapitel.title}>
      <p>{frage}</p>
      <ol>
        {kapitel.sections.map(s => (
          <li key={s.id}><a href={`#${s.id}`}><small>{s.pages}</small>{s.title}</a></li>
        ))}
      </ol>
    </nav>
  );
}

export function Wiederholung({ kapitel }) {
  return (
    <div className="v2-wr1-rueckseite">
      <section>
        <h4>Kernaussagen</h4>
        <ol>{kapitel.keyTakeaways.map(t => <li key={t}>{t}</li>)}</ol>
      </section>
      <div>
        <section>
          <h4>Prüfungsschwerpunkte</h4>
          <ul>{kapitel.examFocus.map(t => <li key={t}>{t}</li>)}</ul>
        </section>
        <section>
          <h4>Typische Fehler</h4>
          <ul>{kapitel.pitfalls.map(t => <li key={t}>{t}</li>)}</ul>
        </section>
      </div>
    </div>
  );
}

// Greift für die thematischen Einstiege direkt auf das unveränderte Normenverzeichnis zu.
export function Lesepfad({ fach, frage, auswahl, children }) {
  const { norms } = NORM_SECTIONS.find(section => section.id === fach);
  return (
    <div className="v2-wr1-gesetz">
      <aside className="v2-wr1-fundstellen">
        <p>{frage}</p>
        <ol>
          {auswahl.map(nr => {
            const eintrag = norms.find(n => n.norm === nr);
            if (!eintrag) return null;
            return (
              <li key={nr}>
                <strong>{nr}</strong>
                <span>{eintrag.heading}</span>
                <small>{eintrag.page}</small>
              </li>
            );
          })}
        </ol>
      </aside>
      {children}
    </div>
  );
}
