// Heftlokale Bausteine für den QM-Hefteintrag. Alle Texte kommen als Kinder aus
// dem MDX, damit Aussagen und Belege dort zusammenstehen.
import { Cite } from '@/components/learning/notebook/NotebookParts.jsx';
import { useCopyMode } from '@/components/learning/notebook/notebookMode.js';
import { Klassenskala } from './figuren/Grundlagen.jsx';
import './heft.css';

// Beleg mit Rückfall: Fehlt ein Linkziel, erscheint im Lesemodus das volle Label.
export function HeftCite(props) {
  const copyMode = useCopyMode();
  if (props.href) return <Cite {...props} />;
  if (copyMode || !props.label) return null;
  return <span className="text-xs text-muted-foreground" title={props.title}>[{props.label}]</span>;
}

// Abschnittskopf: Überschrift, Zeitbudget und Kernaussage, wahlweise mit Bild daneben.
export function Auftakt({ bild, children }) {
  return (
    <header className="qmh-auftakt" data-bild={bild ? '' : undefined}>
      <div className="qmh-auftakt-text">{children}</div>
      {bild ? <div className="qmh-auftakt-bild">{bild}</div> : null}
    </header>
  );
}

// Fläche mit Kopfzeile. art: merk | satz | rechnung | warnung | uebung | fall | notiz | platte
export function Blatt({ art = 'notiz', marke, kopf, children }) {
  return (
    <div className="qmh-blatt" data-art={art}>
      {marke || kopf ? (
        <p className="qmh-blatt-kopf">
          {marke ? <span className="qmh-marke">{marke}</span> : null}
          {kopf ? <b>{kopf}</b> : null}
        </p>
      ) : null}
      <div className="qmh-blatt-inhalt">{children}</div>
    </div>
  );
}

// Selbstumbrechendes Raster. min = kleinste Spaltenbreite in rem.
export function Raster({ min = 16, art, children }) {
  return <div className="qmh-raster" data-art={art} style={{ '--min': `${min}rem` }}>{children}</div>;
}

// Bild und Text nebeneinander, auf schmalen Seiten untereinander. breit = links | rechts
export function Doppel({ breit, children }) {
  return <div className="qmh-doppel" data-breit={breit}>{children}</div>;
}

// Begriffsverzeichnis. Das erste fett gesetzte Wort eines Eintrags wird zum Stichwort.
export function Register({ art = 'liste', children }) {
  return <div className="qmh-register" data-art={art} role="list">{children}</div>;
}
export function Eintrag({ marke, children }) {
  return (
    <div className="qmh-eintrag" role="listitem">
      {marke ? <span className="qmh-marke">{marke}</span> : null}
      <div>{children}</div>
    </div>
  );
}

// Stationen entlang einer Linie. art: weg (senkrecht) | reihe (nebeneinander)
export function Strang({ art = 'weg', children }) {
  return <ol className="qmh-strang" data-art={art}>{children}</ol>;
}
export function Etappe({ marke, children }) {
  return (
    <li>
      <span className="qmh-knoten">{marke}</span>
      <div>{children}</div>
    </li>
  );
}

// Umhüllt Markdown-Tabellen und bestimmt ihre Zeichnung.
// art: register | gegenueber | matrix | formular | rechnung
export function Tafel({ art = 'register', children }) {
  return <div className="qmh-tafel" data-art={art}>{children}</div>;
}

// Ablauf als durchgehende Linie mit Stationen. steps = [{ k?, t, d? }], loop = Rücklauf.
export function Kette({ steps, loop, label }) {
  return (
    <div className="qmh-kette" role="group" aria-label={label}>
      <ol style={{ '--n': steps.length }}>
        {steps.map((s, i) => (
          <li key={i}>
            <i aria-hidden="true" />
            {s.k ? <em>{s.k}</em> : null}
            <b>{s.t}</b>
            {s.d ? <span>{s.d}</span> : null}
          </li>
        ))}
      </ol>
      {loop ? <p className="qmh-ruecklauf"><span aria-hidden="true">↺</span> {loop}</p> : null}
    </div>
  );
}

const Zeile = ({ r }) => (
  <tr>
    <th scope="row">{r.k}<small>{r.name}</small></th>
    <td>{r.calc}</td>
    <td>{r.punkte}</td>
    <td>× {r.w}</td>
    <td>{r.out}</td>
  </tr>
);
const Summe = ({ name, r }) => (
  <tr className="is-summe">
    <th scope="row">{name}</th>
    <td colSpan={3}>{r.calc}</td>
    <td>{r.out}</td>
  </tr>
);

// Ausgefülltes Formular: zwei Gewichtungsstufen bis zur Klasse.
// qz und stufe2 = [{ k, name, calc, punkte, w, out }]
export function Bewertungsbogen({ kopf, qz, q, stufe2, g, klassen, marke, hinweis }) {
  return (
    <div className="qmh-bogen" role="group" aria-label="Bewertungsbogen Lieferantenbewertung">
      <p className="qmh-bogen-kopf"><b>Lieferantenbewertung</b><span>{kopf}</span></p>
      <div className="overflow-x-auto" tabIndex={0} role="group" aria-label="Rechentabelle, seitlich scrollbar">
        <table>
          <thead>
            <tr><th scope="col">Größe</th><th scope="col">Rechnung</th><th scope="col">Punkte</th><th scope="col">Gewicht</th><th scope="col">gewichtet</th></tr>
          </thead>
          <tbody>
            <tr className="is-stufe"><th colSpan={5} scope="rowgroup">Stufe 1 · Qualitätsnote Q aus vier Qualitätszahlen</th></tr>
            {qz.map(r => <Zeile key={r.k} r={r} />)}
            <Summe name="Q = Summe" r={q} />
          </tbody>
          <tbody>
            <tr className="is-stufe"><th colSpan={5} scope="rowgroup">Stufe 2 · Gesamtpunktzahl G aus Qualität und Logistik</th></tr>
            {stufe2.map(r => <Zeile key={r.k} r={r} />)}
            <Summe name="G = Summe" r={g} />
          </tbody>
        </table>
      </div>
      <Klassenskala klassen={klassen} marke={marke} />
      <p className="qmh-bogen-fuss">{klassen.map(k => `${k.k} ${k.text}`).join(' · ')}</p>
      {hinweis ? <p className="qmh-bogen-fuss">{hinweis}</p> : null}
    </div>
  );
}
