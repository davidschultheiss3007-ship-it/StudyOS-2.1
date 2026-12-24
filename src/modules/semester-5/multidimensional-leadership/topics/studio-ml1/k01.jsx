import { useState } from 'react';
import { Fig } from './kit.jsx';
import './k01.css';

/* 01 · Lehrinhalte als durchgehender Kurs vom Fundament bis zur Wertgröße */
export function Kursfaden() {
  const items = [
    'Grundlagen und Funktionen des Controlling',
    'Controlling – mehr als reine Zahlenwerke',
    'Strategisches und operatives Controlling',
    'Ausgesuchte Controlling-Systeme, insbesondere Kennzahlen',
    'Ausgewählte Ansätze der werteorientierten Unternehmensführung',
    'Shareholder Value als Gesamtwertgröße',
    'Überschuss- und Renditegrößen als Grundlage der werteorientierten Unternehmensführung',
  ];
  return (
    <Fig title="Sieben Lehrinhalte laut PDF-Seite 6 (S 5)">
      <ol className="v2-ml1-kurs">{items.map((t, i) => <li key={t} style={{ '--i': i }}><b>{i + 1}</b><span>{t}</span></li>)}</ol>
    </Fig>
  );
}

export function Buecherbord() {
  const books = [
    ['17.', 'Jürgen Weber / Utz Schäffer', 'Einführung in das Controlling', ''],
    ['14.', 'Péter Horváth / Ronald Gleich / Mischa Seiter', 'Controlling', 'Angegebene ISBN-10: 3800658690.'],
    ['4.', 'Jürgen Weber / Utz Schäffer / Christoph Binder', 'Einführung in das Controlling – Übungen und Fallstudien mit Lösungen', ''],
    ['9.', 'Thomas Reichmann / Martin Kißler / Ulrike Baumöl', 'Controlling mit Kennzahlen – Die systemgestützte Controlling-Konzeption', ''],
  ];
  return (
    <Fig title="Literaturhinweise der Bildfolie S 6">
      <ul className="v2-ml1-bord">
        {books.map(([auf, wer, was, isbn]) => (
          <li key={was}><span><b>{auf}</b> Auflage</span><p><i>{was}</i><small>{wer}{isbn && <><br />{isbn}</>}</small></p></li>
        ))}
      </ul>
    </Fig>
  );
}

/* 02 · Zwei Rollenflächen, die sich im Controlling wirklich überlagern */
export function Rollenfeld() {
  return (
    <Fig title="Manager und Controller: gemeinsame Schnittmenge Controlling" source="PDF-Seite 8 · S 7 · Weber/Schäffer 2016">
      <div className="v2-ml1-rollen">
        <span className="v2-ml1-rollen__m" aria-hidden="true" /><span className="v2-ml1-rollen__c" aria-hidden="true" />
        <div className="v2-ml1-rollen__l">
          <p>Manager</p><b>Ergebnisverantwortlich als</b>
          <ul><li>Cost Center</li><li>Services Center</li><li>Profit Center</li></ul>
          <b>sowie für strategische Erfolgspositionen</b>
        </div>
        <div className="v2-ml1-rollen__x">
          <p>Controlling</p>
          <span>Zielfindung</span><span>Planung</span><span>Steuerung</span>
        </div>
        <div className="v2-ml1-rollen__r">
          <p>Controller</p><b>Transparenzverantwortlich als Lotse zum Gewinn mit</b>
          <ul><li>Informations-Service</li><li>Entscheidungs-Service</li><li>Koordinations-Service</li></ul>
          <b>sowie als Planungsmoderator</b>
        </div>
      </div>
    </Fig>
  );
}

const KRIT = ['Marke & Image', 'Vertriebskanäle', 'Mitarbeiter / Motivation', 'Innovation / Technologie', 'Wettbewerbsposition', 'Customer Value'];

/* 03 · Ring der Quelle (S 8) und Trichter zum Erfolg (S 9) in einer Lesebewegung */
export function Kriterienring() {
  const at = [[62, 128], [118, 46], [242, 46], [298, 128], [274, 226], [86, 226]];
  const text = [['Marke &', 'Image'], ['Vertriebs-', 'kanäle'], ['Mitarbeiter', 'Motivation'], ['Innovation', 'Technologie'], ['Wettbewerbs-', 'position'], ['Customer', 'Value']];
  return (
    <div className="v2-ml1-ring">
      <Fig title="Bewertungskriterien im Kreis · S 8" source="PDF-Seite 9 · S 8 · gleiche Kriterien und Ringstruktur">
        <svg viewBox="0 0 360 330" role="img" aria-label="Sieben Kriterien auf einem Ring: Marke und Image, Vertriebskanäle, Mitarbeitermotivation, Innovation und Technologie, Wettbewerbsposition, Wirtschaftlichkeit, Customer Value.">
          <ellipse cx="180" cy="150" rx="122" ry="112" fill="none" stroke="var(--mlx-line)" strokeWidth="14" />
          {at.map(([x, y], i) => (
            <g key={i}>
              <circle cx={x} cy={y} r="44" fill="var(--learning-sheet-bg)" stroke="var(--mlx-ink)" strokeWidth="1.5" />
              {text[i].map((l, j) => <text key={l} x={x} y={y - 2 + j * 15} textAnchor="middle" fontSize="12.5" fontWeight="600">{l}</text>)}
            </g>
          ))}
          <rect x="112" y="250" width="136" height="60" rx="30" fill="var(--color-text-primary)" />
          <text x="180" y="285" textAnchor="middle" fontSize="14" fontWeight="700" style={{ fill: 'var(--learning-sheet-bg)' }}>Wirtschaftlichkeit</text>
        </svg>
        <p className="v2-ml1-ring__t"><b>Wirtschaftlichkeit</b> auf S 8: Umsatz / Kosten → Gewinn; Investition / Finanzierung → Rendite → Wachstum → Risiko</p>
      </Fig>
      <Fig title="Vom Kriterienbündel über Wirtschaftlichkeit zum Erfolg · S 9" source="PDF-Seite 10 · S 9">
        <div className="v2-ml1-buendel">
          <ul>{['Marke & Image', 'Customer Value', 'Vertriebskanäle', 'Mitarbeiter / Motivation', 'Wettbewerbsposition', 'Innovation / Technologie'].map(k => <li key={k}>{k}</li>)}</ul>
          <span aria-hidden="true">↓</span>
          <div><b>Wirtschaftlichkeit</b>
            <dl><div><dt>Umsatz / Kosten</dt><dd>→ Gewinn</dd></div><div><dt>Investition / Finanzierung</dt><dd>→ Rendite</dd></div></dl><p>Wachstum / Risiko</p>
          </div>
          <span aria-hidden="true">↓</span>
          <strong>Erfolg</strong>
        </div>
      </Fig>
    </div>
  );
}

const STUFEN = ['dagegen', 'offen', 'dafür'];

/* Eigene Übungshilfe: der Kreis nennt Kriterien, die Waage erzwingt ein Urteil */
export function Abwaegung() {
  const all = ['Wirtschaftlichkeit', ...KRIT];
  const [v, setV] = useState(() => all.map(() => 1));
  const pro = v.filter(x => x === 2).length;
  const con = v.filter(x => x === 0).length;
  const others = v.slice(1);
  let verdict = 'Trage für eine eigene Handlungsoption ein, wofür jedes Kriterium spricht. Offene Zeilen sind Informationsbedarf.';
  if (pro + con > 0) {
    const eco = ['Wirtschaftlich spricht das Bild gegen die Option', 'Die Wirtschaftlichkeit ist noch offen', 'Wirtschaftlich spricht das Bild für die Option'][v[0]];
    verdict = `${eco}; von den weiteren Kriterien sprechen ${others.filter(x => x === 2).length} dafür und ${others.filter(x => x === 0).length} dagegen, ${others.filter(x => x === 1).length} sind offen. Die Zahl ersetzt keine Gewichtung.`;
  }
  return (
    <Fig className="v2-ml1-waage" title="Vom Kreis zur Abwägung: Wofür spricht jedes Kriterium?">
      <div className="v2-ml1-waage__kopf" aria-hidden="true"><span>Kriterium</span>{STUFEN.map(s => <span key={s}>{s}</span>)}</div>
      {all.map((k, i) => (
        <div key={k} className="v2-ml1-waage__z" role="radiogroup" aria-label={k} data-eco={i === 0 || undefined}>
          <span>{k}</span>
          {STUFEN.map((s, j) => (
            <label key={s} data-j={j}><input type="radio" name={`v2-ml1-waage-${i}`} checked={v[i] === j} onChange={() => setV(o => o.map((x, n) => (n === i ? j : x)))} /><i>{s}</i></label>
          ))}
        </div>
      ))}
      <p className="v2-ml1-waage__u" aria-live="polite">{verdict}</p>
      <p className="v2-ml1-src">Eigene Übungshilfe zu den Kriterien auf S 8–9. Die Folien nennen weder Gewichte noch eine Entscheidungsregel.</p>
    </Fig>
  );
}

/* 04 · Nennungen als Rangband; Umrahmungen der Quelle bleiben Teil der Zeile */
export function Faehigkeiten() {
  const rows = [
    ['Kritisch hinterfragen / Schwachstellen erkennen', 84, 1], ['Kommunikationsfähigkeit', 60, 1], ['Beherrschen der Controlling-Instrumente', 57],
    ['Geschäftsverständnis', 55, 1], ['Standfestigkeit / Rückgrat', 29], ['Überzeugungsfähigkeit', 29, 1], ['Fachwissen anwenden und vermitteln können', 25],
    ['Rechnungswesenkenntnisse', 20], ['Teamfähigkeit', 14], ['Neutralität', 13], ['Führungskompetenz', 10], ['IT-Kenntnisse', 9],
  ];
  return (
    <Fig title="Die wichtigsten Fähigkeiten eines Controllers · Nennungen in %, Skala 0–100" source="PDF-Seite 11 · S 10 · gedruckte Prozentwerte; zitiert nach Weber/Zubler/Krüger 2008, S. 10">
      <ol className="v2-ml1-faehig">
        {rows.map(([n, p, hot]) => <li key={n} data-hot={hot || undefined}><span>{n}</span><b>{p}</b><i style={{ width: `${p}%` }} /></li>)}
      </ol>
    </Fig>
  );
}

export function Entwicklung() {
  const s = ['Informationsversorgung des Managements', 'Planung und Kontrolle', 'Koordination', 'Rationalitätssicherung der Führung'];
  return (
    <Fig title="Entwicklung zum Ansatz der Rationalitätssicherung · S 11" source="PDF-Seite 12 · S 11 · symbolische Entwicklungsstufen ohne numerische Skala">
      <div className="v2-ml1-stufen">
        <span className="v2-ml1-stufen__y">Breite der zu unterstützenden Führungsaspekte ↑</span>
        {[3, 2, 1, 0].map(i => <div key={i} style={{ '--s': i }}><b>{i + 1}</b><span>{s[i]}</span></div>)}
        <span className="v2-ml1-stufen__x"><span>Fehlen eines ausgeprägten Controllings</span><span>zeitliche Entwicklung →</span></span>
      </div>
    </Fig>
  );
}

/* 05 · Zwei Prüffragen führen als Weiche zu drei Aufgaben */
export function Defizitweiche() {
  const wege = [
    { k: 'nein', w: '', d: 'Könnensdefizit', a: 'Ergänzungsaufgaben', p: ['Der Manager kann die Aufgabe hinsichtlich Umfang, Inhalt und Ergebnis nicht insgesamt einschätzen.', 'Er kann Art und Wichtigkeit übersehen, hält einen unabhängigen zweiten Blick aber für sinnvoll.', 'Oder eine höhere Instanz zwingt ihn, Ergänzung zuzulassen.'] },
    { k: 'ja', w: 'ja', d: 'Kapazitätsdefizit', a: 'Entlastungsaufgaben', p: ['Delegation an Controller, damit Aufgaben besser, schneller oder weniger aufwändig erfüllt werden.', 'Beispiele: Berichtswesen, Abweichungsanalyse, Methodenhoheit über Planungsverfahren.', 'Zulieferfunktion der Controller.'] },
    { k: '', w: 'nein', d: 'Wollensdefizit', a: 'Begrenzungsaufgaben', p: ['Sonderfall der Ergänzung des Managers.', 'Controller als „Hüter der ökonomischen Moral“, weil beim Manager Wollensprobleme bestehen.'] },
  ];
  return (
    <Fig title="Welche Unterstützung benötigt der Manager?" source="PDF-Seite 13 · S 12 · in Anlehnung an Weber/Schäffer 2016; Rollen aus PDF-Seite 8 · S 7">
      <div className="v2-ml1-weiche">
        <p className="v2-ml1-weiche__start">Ausgangspunkt: eine Entscheidung durch ein rationales Modell unterstützen</p>
        <div className="v2-ml1-weiche__f" aria-hidden="true"><span><b>Kann</b> der Manager mit dem Modell arbeiten?</span><span><b>Will</b> der Manager mit dem Modell arbeiten?</span><span>Defizit → Aufgabe des Controllers</span></div>
        {wege.map(z => (
          <div key={z.d} className="v2-ml1-weiche__z">
            <span data-a={z.k}>{z.k && <><small>Kann er?</small>{z.k}</>}</span>
            <span data-a={z.w}>{z.w && <><small>Will er?</small>{z.w}</>}</span>
            <div><p><em>{z.d}</em> <b>{z.a}</b></p><ul>{z.p.map(p => <li key={p}>{p}</li>)}</ul></div>
          </div>
        ))}
      </div>
    </Fig>
  );
}

/* 06 · Die Lücke selbst trägt die Hebel */
export function GapBild() {
  return (
    <Fig className="v2-ml1-gap" title="Gap-Analyse: operative und strategische Lücke" source="PDF-Seite 15 · S 14 · nach Fischer/Möller; Abbildung in Anlehnung an Kreikebaum 2011, S. 203 · symbolische Kurven ohne Werte oder Zeitabstände">
      <div className="v2-ml1-gap__g">
        <svg viewBox="0 0 360 300" role="img" aria-label="Drei Kurven über der Zeit. Oben Plan, darunter angepasstes Ist bei optimierten operativen Prozessen, unten Ist. Zwischen Ist und angepasstem Ist liegt die operative, zwischen angepasstem Ist und Plan die strategische Lücke.">
          <path d="M40 250 C85 95 190 38 330 34 L330 118 C200 98 90 140 40 250Z" fill="var(--mlx-tint-strong)" />
          <path d="M40 250 C90 140 200 98 330 118 L330 172 C190 132 95 160 40 250Z" fill="color-mix(in srgb, var(--color-module-teal) 26%, transparent)" />
          <path d="M40 250 C85 95 190 38 330 34" fill="none" stroke="var(--mlx-ink)" strokeWidth="2.5" />
          <path d="M40 250 C90 140 200 98 330 118" fill="none" stroke="var(--color-module-teal)" strokeWidth="2.5" strokeDasharray="6 4" />
          <path d="M40 250 C95 160 190 132 330 172" fill="none" stroke="var(--color-text-primary)" strokeWidth="2.5" />
          <path d="M40 18V262H346M36 24 40 16 44 24M340 258 348 262 340 266" fill="none" stroke="var(--color-text-muted)" strokeWidth="1.4" />
          <text x="48" y="22" fontSize="12" className="v2-ml1-mut">Zielgröße</text><text x="346" y="280" textAnchor="end" fontSize="12" className="v2-ml1-mut">Zeit</text>
          <text x="172" y="42" textAnchor="end" fontSize="13" fontWeight="700">Plan</text>
          <text x="196" y="170" textAnchor="middle" fontSize="13" fontWeight="700">Ist</text>
          <text x="318" y="84" textAnchor="end" fontSize="13" fontWeight="650">Strategische Lücke</text>
          <text x="322" y="146" textAnchor="end" fontSize="12.5" fontWeight="650">Operative Lücke</text>
          <path d="M150 210 148 142M144 150 148 141 153 150" fill="none" stroke="var(--color-module-teal)" strokeWidth="1.3" />
          <text x="96" y="224" fontSize="11.5">Angepasstes Ist bei optimierten</text><text x="96" y="239" fontSize="11.5">operativen Prozessen</text>
        </svg>
        <div className="v2-ml1-gap__h">
          <div data-g="s"><p>Strategisch heißt</p><ul><li>Welche Produkte für welche Kunden auf welchen Märkten?</li><li>Welche Fähigkeiten?</li><li>Welcher Wettbewerbsvorteil?</li></ul></div>
          <div data-g="o"><p>Operativ heißt zum Beispiel</p><ul><li>Kostensenkung.</li><li>Optimierung der Steuerung.</li><li>Rabatte und Preise.</li><li>Werbung.</li></ul></div>
        </div>
      </div>
    </Fig>
  );
}
