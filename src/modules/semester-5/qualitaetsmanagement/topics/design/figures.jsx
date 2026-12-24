import { QmFigure } from './QmTopic.jsx';

// Authored key graphics for Qualitätsmanagement. Labels and numbers come from
// the chapter text they sit in; each note names its source slides and marks
// own condensations or derived illustrations.

const go = id => document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });

/* ------------------------------------------------------- 00 Gesamtansicht */
const PHASES = ['Verstehen', 'Erzeugen', 'Strukturieren', 'Verbessern', 'Methoden', 'Werkzeuge', 'Systematisieren'];

export function QmChapterMap({ chapters }) {
  const max = Math.max(...chapters.map(c => c.estimatedMinutes ?? 0));
  return (
    <QmFigure
      title="Sieben Kapitel, ein Weg: vom Qualitätsverständnis zum QM-System"
      note={<><strong>Eigene Kapitelkarte.</strong> Titel, Folienbereiche und Lesezeiten stammen aus den Kapitel-Metadaten; die Phasenwörter oben sind redaktionelle Orientierung, keine Gliederung des Skripts. Balken: Lesezeit relativ zum längsten Kapitel. Jede Karte springt zum Kapitel.</>}
    >
      <ol className="qmx-map">
        {chapters.map((c, i) => (
          <li key={c.id}>
            <button type="button" className="qmx-map__item" onClick={() => go(`qm-gesamt-kapitel-${i + 1}`)}>
              <span className="qmx-map__phase">{PHASES[i]}</span>
              <span className="qmx-map__n">{i + 1}</span>
              <span className="qmx-map__title">{c.title.replace(/^Kapitel \d+ · /, '')}</span>
              <span className="qmx-map__bar" aria-hidden="true"><span style={{ width: `${((c.estimatedMinutes ?? 0) / max) * 100}%` }} /></span>
              <span className="qmx-map__meta">ca. {c.estimatedMinutes} min · {c.sections?.length ?? 0} Abschnitte</span>
            </button>
          </li>
        ))}
      </ol>
    </QmFigure>
  );
}

/* ------------------------------------------------------------- 01 */
export function QmQualityDefinition() {
  return (
    <QmFigure
      title="Qualität ist ein Erfüllungsgrad – nicht ein Merkmal"
      note={<><strong>Eigene Verdichtung</strong> der Definition nach ISO EN 9000:2005 („Grad, in dem ein Satz inhärenter Merkmale alle Anforderungen erfüllt“), der drei Anforderungsperspektiven, der harten und weichen Merkmale sowie der Kano-Tabelle dieses Kapitels. Die Kano-Kurven der Quelle sind qualitativ.</>}
    >
      <div className="qmx-chain">
        <div className="qmx-tile qmx-tile--accent">
          <span className="qmx-tile__kicker">Anforderungen</span>
          <p className="qmx-tile__title">Wer fordert?</p>
          <ul><li>Allgemeinheit</li><li>Kunden</li><li>Unternehmen</li></ul>
        </div>
        <div className="qmx-arrow" aria-hidden="true">⇄</div>
        <div className="qmx-tile qmx-tile--ink">
          <span className="qmx-tile__kicker">Inhärente Merkmale</span>
          <p className="qmx-tile__title">Was hat das Produkt?</p>
          <ul><li>harte Merkmale</li><li>weiche Merkmale</li><li>verlangen unterschiedliche Mess- und Bewertungsverfahren</li></ul>
        </div>
        <div className="qmx-arrow" aria-hidden="true">→</div>
        <div className="qmx-tile qmx-tile--teal">
          <span className="qmx-tile__kicker">Qualität</span>
          <p className="qmx-tile__title">Grad der Erfüllung</p>
          <p className="qmx-tile__text">Ein messbares Qualitätsmerkmal ist nicht die Qualität selbst; Qualität entsteht erst im Abgleich mit allen Anforderungen.</p>
        </div>
      </div>
      <p className="qmx-fig__lead" style={{ marginTop: '1.1rem' }}>Kano: Wie wirkt der Erfüllungsgrad auf die Zufriedenheit?</p>
      <div className="qmx-grid3">
        <div className="qmx-tile"><span className="qmx-tile__kicker">unausgesprochen, selbstverständlich</span><p className="qmx-tile__title">Basisforderungen</p><p className="qmx-tile__text">Selbstverständliche Grundanforderungen.</p></div>
        <div className="qmx-tile"><span className="qmx-tile__kicker">ausgesprochen, bewusst</span><p className="qmx-tile__title">Qualitäts- und Leistungsforderungen</p><p className="qmx-tile__text">Beispiel der Quelle: hohe Lebensdauer; Rost als unerfüllte Erwartung.</p></div>
        <div className="qmx-tile"><span className="qmx-tile__kicker">unausgesprochen, noch nicht bewusst</span><p className="qmx-tile__title">Begeisterungsfaktoren</p><p className="qmx-tile__text">Beispiel der Quelle: Sonderausstattung.</p></div>
      </div>
    </QmFigure>
  );
}

/* ------------------------------------------------------------- 02 */
export function QmPlanCheckControl() {
  return (
    <QmFigure
      title="Planen, prüfen, lenken: wo die Rückkopplung sitzt"
      note={<><strong>Eigene Verdichtung</strong> von Qualitätsplanung, Prüfplanung und Qualitätslenkung dieses Kapitels (PDF-Seiten 136–173). Prüfen allein erzeugt keine Qualität: Erst die Lenkung wirkt auf Tätigkeiten, Ergebnisse oder Voraussetzungen zurück.</>}
    >
      <div className="qmx-chain">
        <div className="qmx-tile qmx-tile--accent">
          <span className="qmx-tile__kicker">Qualitätsplanung</span>
          <p className="qmx-tile__title">Festlegen</p>
          <ul><li>Qualitätsziele</li><li>Ausführungsprozesse und Ressourcen</li><li>Merkmale, Sollwerte, Toleranzen</li></ul>
        </div>
        <div className="qmx-arrow" aria-hidden="true">→</div>
        <div className="qmx-tile qmx-tile--ink">
          <span className="qmx-tile__kicker">Prüfplanung · vier Schritte</span>
          <p className="qmx-tile__title">Prüfen</p>
          <ol style={{ margin: '0.45rem 0 0', paddingLeft: '1.1rem', fontSize: '0.82rem', lineHeight: 1.45, color: 'var(--color-text-secondary)' }}>
            <li>Merkmalauswahl</li><li>Prüfplanbestimmung</li><li>Prüfmittelüberwachung</li><li>Prüfdatenauswertung und -dokumentation</li>
          </ol>
        </div>
        <div className="qmx-arrow" aria-hidden="true">→</div>
        <div className="qmx-tile qmx-tile--teal">
          <span className="qmx-tile__kicker">Qualitätslenkung</span>
          <p className="qmx-tile__title">Eingreifen</p>
          <ul><li><b>unmittelbar:</b> Tätigkeiten (einschließlich Prozessen) und Ergebnisse direkt beeinflussen</li><li><b>mittelbar:</b> Voraussetzungen künftiger Realisierungen verbessern</li></ul>
        </div>
      </div>
      <p className="qmx-feedback">↺ Rückkopplung: Erkenntnisse aus Prüfung und Lenkung fließen in Planung und Prozess zurück</p>
    </QmFigure>
  );
}

/* ------------------------------------------------------------- 03 */
export function QmRegelUeberwachung() {
  const cell = (abbr, name, flow) => (
    <div className="qmx-matrix__cell qmx-matrix__cell--hit">
      <span className="qmx-matrix__abbr">{abbr}</span>
      <p className="qmx-matrix__name">{name}</p>
      <p className="qmx-matrix__text">{flow}</p>
    </div>
  );
  return (
    <QmFigure
      title="Regeln oder überwachen? Zwei Fragen ordnen die vier Verfahren"
      note={<><strong>Eigene Matrix</strong> aus den vier Ablaufbildern der Zusatzunterlagen Prozessmanagement (PDF-Seiten 1–7). Unterscheidend sind die Prüfart (Stichprobe oder 100 %) und das, was nach der Auswertung geschieht: Rückkopplung zum Prozess oder Zuordnung gut/schlecht.</>}
    >
      <div className="qmx-matrix" style={{ '--cols': 2 }}>
        <div className="qmx-matrix__row"><span /><span className="qmx-matrix__h">Stichprobenprüfung</span><span className="qmx-matrix__h">100-%-Prüfung</span></div>
        <div className="qmx-matrix__row">
          <span className="qmx-matrix__rh">Regelung<small>Auswertung → Rückkopplung zum Prozess</small></span>
          {cell('SPC', 'Statistische Prozessregelung', 'Prozess → Stichprobe → Auswertung/Rückkopplung → Prozess')}
          {cell('KPR', 'Kontinuierliche Prozessregelung', 'Prozess → 100-%-Prüfung → Auswertung/Rückkopplung → Prozess')}
        </div>
        <div className="qmx-matrix__row">
          <span className="qmx-matrix__rh">Überwachung<small>Zuordnung gut / schlecht</small></span>
          {cell('SQÜ', 'Statistische Prozessüberwachung', 'Prozess → Stichprobe → Auswertung → Zuordnung gut/schlecht')}
          {cell('KQÜ', 'Kontinuierliche Prozessüberwachung', 'Prozess → Prüfautomat/100-%-Prüfung → Zuordnung gut/schlecht')}
        </div>
      </div>
      <p className="qmx-fig__lead" style={{ marginTop: '0.9rem', marginBottom: 0 }}>Eine 100-%-Prüfung ist deshalb nicht automatisch Regelung: Entscheidend ist die Rückkopplung.</p>
    </QmFigure>
  );
}

/* ------------------------------------------------------------- 04 */
export function QmEfficiencyChain() {
  return (
    <QmFigure
      title="Leistungsarten und Wirkungsgrad: warum die Kette multipliziert"
      note={<><strong>Quelle:</strong> Leistungskriterien und Definitionen PDF 217–218 (Benes, Groh 2014), Formeln der Prozesskette PDF 219. <strong>Das Rechenbeispiel ist eine eigene Illustration</strong> mit frei gewählten Werten, keine Skriptzahl.</>}
    >
      <div className="qmx-matrix" style={{ '--cols': 2 }}>
        <div className="qmx-matrix__row"><span /><span className="qmx-matrix__h">werterhöhend</span><span className="qmx-matrix__h">nicht werterhöhend</span></div>
        <div className="qmx-matrix__row">
          <span className="qmx-matrix__rh">geplant<small>optimierbar</small></span>
          <div className="qmx-matrix__cell qmx-matrix__cell--hit"><p className="qmx-matrix__name">Nutzleistung</p><p className="qmx-matrix__text">wertschöpfend, z. B. Fräsen, Montieren, Bestellung aufnehmen</p></div>
          <div className="qmx-matrix__cell"><p className="qmx-matrix__name">Stützleistung</p><p className="qmx-matrix__text">notwendig unterstützend, z. B. Entspanen, Ausrichten, Ablage</p></div>
        </div>
        <div className="qmx-matrix__row">
          <span className="qmx-matrix__rh">nicht geplant<small>vermeidbar</small></span>
          <div className="qmx-matrix__cell qmx-matrix__cell--empty"><p className="qmx-matrix__text">kein Feld in der Quelle</p></div>
          <div className="qmx-matrix__cell"><p className="qmx-matrix__name">Blind- und Fehlleistung</p><p className="qmx-matrix__text">stehende Maschine, verkehrte Tätigkeit · Nacharbeit, Ausschuss, Rückruf, Reklamation</p></div>
        </div>
      </div>
      <div className="qmx-grid2" style={{ marginTop: '0.9rem' }}>
        <div className="qmx-tile qmx-tile--ink">
          <span className="qmx-tile__kicker">Formeln der Quelle</span>
          <p className="qmx-eq">η<sub>Prozess</sub> = Nutz / (Stütz + Fehl + Blind + Nutz)</p>
          <p className="qmx-eq">η<sub>Pi</sub> = η<sub>i</sub> · η<sub>Maschine</sub></p>
          <p className="qmx-eq">η<sub>Pges</sub> = η<sub>P1</sub> · η<sub>P2</sub> · η<sub>P3</sub> · …</p>
        </div>
        <div className="qmx-tile qmx-tile--warn">
          <span className="qmx-tile__kicker">Eigenes Rechenbeispiel</span>
          <p className="qmx-eq">0,9 · 0,8 · 0,9 = 0,648 <small>→ 64,8 %</small></p>
          <p className="qmx-tile__text">Jeder Teilprozess wirkt nur auf das, was der vorige übrig lässt. Die Summe 2,6 wäre sinnlos; der Gesamtwirkungsgrad ist kleiner als jeder einzelne Teilwirkungsgrad.</p>
        </div>
      </div>
    </QmFigure>
  );
}

/* ------------------------------------------------------------- 05 */
function Scale({ low, high }) {
  return (
    <>
      <div className="qmx-scale" aria-hidden="true">
        {Array.from({ length: 10 }, (_, i) => <span key={i} style={{ '--i': i + 1 }}>{i + 1}</span>)}
      </div>
      <div className="qmx-scale__ends"><span>1 · {low}</span><span>{high} · 10</span></div>
    </>
  );
}

export function QmRpzRelation() {
  return (
    <QmFigure
      title="Drei getrennte Bewertungen, ein Produkt: die Risikoprioritätszahl"
      note={<><strong>Quelle:</strong> RPZ = B · A · E mit 1 ≤ A, B, E ≤ 10 (PDF 240–244, Benes, Groh 2011); Formblatt und Stoßstangenbeispiel PDF 246–247 / Folien 280–281. Farbintensität = höhere Bewertungsziffer, keine Wahrscheinlichkeit.</>}
    >
      <div className="qmx-rpz">
        <div className="qmx-tile"><span className="qmx-tile__kicker">B · Bedeutung für den Kunden</span><p className="qmx-tile__title">Wie schwer wiegt die Fehlerfolge?</p><Scale low="unwahrscheinlich wahrnehmbar" high="äußerst schwerwiegend" /></div>
        <div className="qmx-tile"><span className="qmx-tile__kicker">A · Auftreten</span><p className="qmx-tile__title">Wie wahrscheinlich tritt der Fehler auf?</p><Scale low="unwahrscheinlich" high="hoch, nahezu sicher" /></div>
        <div className="qmx-tile qmx-tile--warn"><span className="qmx-tile__kicker">E · Entdeckung vor Auslieferung · umgekehrt gepolt</span><p className="qmx-tile__title">Hohe Entdeckungswahrscheinlichkeit = kleines E</p><Scale low="hoch, über 99,99 %" high="nicht prüfbar, unter 90 %" /></div>
      </div>
      <div className="qmx-calc" role="table" aria-label="Stoßstangenbeispiel">
        <div className="qmx-calc__row qmx-calc__row--head" role="row"><span role="columnheader">Formblatt · Einfallstelle, schlechte Optik</span><span role="columnheader">B</span><span role="columnheader">A</span><span role="columnheader">E</span><span role="columnheader" style={{ textAlign: 'right' }}>RPZ</span></div>
        <div className="qmx-calc__row" role="row"><span role="cell">Ungünstiges Wanddickenverhältnis · keine Prüfung</span><b role="cell">6</b><b role="cell">10</b><b role="cell">10</b><b role="cell">600</b></div>
        <div className="qmx-calc__row" role="row"><span role="cell">Materialspezifikation falsch · Laborprüfung</span><b role="cell">6</b><b role="cell">3</b><b role="cell">8</b><b role="cell">144</b></div>
        <div className="qmx-calc__row" role="row"><span role="cell">nach konstruktiver Änderung der Wandstärken</span><b role="cell">6</b><b role="cell" data-changed="">1</b><b role="cell">10</b><b role="cell">60</b></div>
      </div>
      <p className="qmx-fig__lead" style={{ marginTop: '0.9rem', marginBottom: 0 }}>Der Rückgang von 600 auf 60 folgt allein aus A. Bedeutung 6 und Entdeckung 10 bleiben – RPZ 60 ist nicht null, und gleiche RPZ heißt nicht gleicher Risikotyp.</p>
    </QmFigure>
  );
}

/* ------------------------------------------------------------- 06 */
export function QmChartLadder() {
  const zones = [
    { k: 'pattern', where: 'zuerst: Muster prüfen', status: 'Ungewöhnliche Anordnung (Run, Trend)', act: 'Systematische Ursache möglich – gegebenenfalls eingreifen, dann neue Stichprobe' },
    { k: 'ok', where: 'innerhalb UWG–OWG · μ ± 2σ · 95,45 %', status: 'Unter Kontrolle', act: 'Teile freigeben; zyklisch nächste Stichprobe' },
    { k: 'warn', where: 'zwischen Warn- und Eingriffsgrenze', status: 'Achtung / Instabilität', act: 'Teile freigeben; sogleich nächste Stichprobe' },
    { k: 'out', where: 'außerhalb UEG–OEG · μ ± 3σ · 99,73 %', status: 'Prozess außer Kontrolle', act: 'Eingreifen; Teile 100 % prüfen' },
  ];
  return (
    <QmFigure
      title="Regelkarte lesen: erst das Muster, dann die Lage zu den Grenzen"
      note={<><strong>Eigene Entscheidungsleiter</strong> aus den Folien 314 und 328–329. Warn- und Eingriffsgrenzen beziehen sich auf die Verteilung der dargestellten Stichprobenkenngröße; Toleranzgrenzen (OTG/UTG) sind davon getrennte Spezifikationsgrenzen und gehören nicht in diese Leiter.</>}
    >
      <div className="qmx-ladder">
        {zones.map(z => (
          <div key={z.k} className={`qmx-ladder__zone qmx-ladder__zone--${z.k}`}>
            <span className="qmx-ladder__where">{z.where}</span>
            <span className="qmx-ladder__status">{z.status}</span>
            <span className="qmx-ladder__do">{z.act}</span>
          </div>
        ))}
      </div>
    </QmFigure>
  );
}

/* ------------------------------------------------------------- 07 */
export function QmAuditMatrix() {
  const cols = ['Intern · first party', 'Extern · second party', 'Extern · third party'];
  const rows = [
    ['Prozess-Audit', ['Eigene Auditoren prüfen die Funktionsweise einer Produktionsstraße', null, null]],
    ['Produkt-Audit', [null, null, null]],
    ['System-Audit', [null, 'Ein Kunde prüft beim Lieferanten dessen QM-System', 'Eine Zertifizierungsstelle prüft im Auftrag der Geschäftsleitung das QM-System für ein Zertifikat']],
  ];
  return (
    <QmFigure
      title="Zwei unabhängige Fragen: Was wird auditiert – und von wem?"
      note={<><strong>Eigene Matrix</strong> der Auditbeispiele von Folien 368–371. Gefüllt sind nur die drei Fälle der Quelle; leere Felder sind keine Aussage, dass die Kombination nicht vorkommt. Eine Zertifizierung ist ein third-party-System-Audit, kein Produkt-Audit.</>}
    >
      <div>
        <div className="qmx-matrix qmx-matrix--audit" style={{ '--cols': 3 }}>
          <div className="qmx-matrix__row"><span className="qmx-matrix__h">Gegenstand ↓ · Partei →</span>{cols.map(c => <span key={c} className="qmx-matrix__h">{c}</span>)}</div>
          {rows.map(([g, cells]) => (
            <div key={g} className="qmx-matrix__row">
              <span className="qmx-matrix__rh">{g}</span>
              {cells.map((c, i) => c
                ? <div key={i} className="qmx-matrix__cell qmx-matrix__cell--hit" data-col={cols[i]}><p className="qmx-matrix__text" style={{ marginTop: 0 }}>{c}</p></div>
                : <div key={i} className="qmx-matrix__cell qmx-matrix__cell--empty" aria-label="kein Beispiel in der Quelle" />)}
            </div>
          ))}
        </div>
      </div>
    </QmFigure>
  );
}
