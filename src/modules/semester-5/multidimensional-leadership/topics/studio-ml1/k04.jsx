import { Fig } from './kit.jsx';
import './k04.css';

const L = ({ x }) => <ul>{x.map(i => <li key={i}>{i}</li>)}</ul>;

export function Blickfeld() {
  return (
    <Fig title="Vier Fokusse des Leaders · Anordnung der Folie 8">
      <div className="v2-ml1-blick">
        <p><b>Mein Personal</b>Personal im Blick behalten.</p><p><b>Das Unternehmen</b>Das Unternehmen im Blick behalten.</p>
        <p><b>Mein Umfeld</b>Das Umfeld im Blick behalten.</p><p><b>Ich selbst</b>Die eigene Person im Blick behalten.</p>
      </div>
    </Fig>
  );
}

export function Funktionsmeister() {
  const m = [['route clerk', 'Arbeitsverteiler'], ['instruction card clerk', 'Unterweisungsbeamter'], ['cost and time clerk', 'Kosten- und Zeitbeamter'], ['gang boss', 'Verrichtungsmeister'], ['speed boss', 'Geschwindigkeitsmeister'], ['inspector', 'Prüfmeister'], ['repair boss', 'Instandhaltungsmeister'], ['shop disciplinarian', 'Aufsichtsbeamter']];
  return (
    <Fig title="Acht Funktionsmeisterstellen · Folie 14 · Originalreihenfolge">
      <ol className="v2-ml1-meister">{m.map(([e, d], i) => <li key={e}><i>{i + 1}</i><b>{d}</b><span lang="en">{e}</span></li>)}</ol>
    </Fig>
  );
}

export function Passung() {
  return (
    <div className="v2-ml1-pass" role="img" aria-label="Interessen und Talente der Person und Charakter der beruflichen Tätigkeit sollen zusammenpassen.">
      <p><small>Person</small>Interessen und Talente</p><p><small>Job</small>Charakter der beruflichen Tätigkeit</p>
    </div>
  );
}

export function Fuehrungsaspekte() {
  const c = [['Führungsprozess', ['Planung', 'Realisation', 'Kontrolle'], 1], ['Führungstechniken', ['z. B. Portfolio-Analyse', 'Kennzahlensysteme', 'Simulation']], ['Führungsinstrumente', ['Planung & Steuerung', 'Organisation', 'Information']]];
  return (
    <Fig title="Aspekte der Führung · Folie 18" source="Hummel/Zander, Unternehmensführung 2008, S. 7 · Struktur gemäß Folie">
      <div className="v2-ml1-asp">
        <p className="v2-ml1-asp__k"><b>Führung</b>institutional | funktional</p>
        <div className="v2-ml1-asp__u"><p><b>Unternehmensführung</b></p>
          <div>{c.map(([t, l, seq]) => <div key={t}><b>{t}</b><ol data-seq={seq}>{l.map(x => <li key={x}>{x}</li>)}</ol></div>)}</div>
        </div>
        <div className="v2-ml1-asp__p"><p><b>Personalführung</b></p>Beeinflussung von Personen, insbesondere von Verhaltensweisen und Einstellungen</div>
      </div>
    </Fig>
  );
}

export function Hierarchiefelder() {
  return (
    <Fig title="Tätigkeitsschwerpunkte über die Hierarchie · Folie 19" source="Angelehnt an Hummel/Zander 2008, S. 8 · symbolisches Schema, keine quantitative Skala; die Quelle enthält keine Prozentwerte">
      <div className="v2-ml1-hier">
        <ul>
          <li><b>Top Management</b>Obere Unternehmensleitung<br />GF, Vorstände</li>
          <li><b>Middle Management</b>Mittlere Führungsebene<br />Werksleitung, Abteilungsleiter</li>
          <li><b>Lower Management</b>Untere Führungsebene<br />Büroleiter, Werkmeister</li>
        </ul>
        <svg viewBox="0 0 360 330" role="img" aria-label="Von oben nach unten schrumpft der Anteil der Zielplanung und langfristigen Entscheidungen, die Realisation wächst; dazwischen liegen Koordination und Kontrolle sowie kurzfristige Planungen und Entscheidungen.">
          <rect width="360" height="300" fill="color-mix(in srgb, var(--color-module-purple) 34%, var(--learning-sheet-bg))" />
          <path d="M0 0Q172 27 360 165V300H0Z" fill="color-mix(in srgb, var(--color-module-purple) 20%, var(--learning-sheet-bg))" />
          <path d="M0 0Q172 54 360 246V300H0Z" fill="color-mix(in srgb, var(--color-module-purple) 9%, var(--learning-sheet-bg))" />
          <path d="M0 0Q133 200 360 277V300H0Z" fill="color-mix(in srgb, var(--color-module-teal) 28%, var(--learning-sheet-bg))" />
          <path d="M0 100H360M0 200H360" stroke="var(--color-text-primary)" strokeWidth="1" strokeDasharray="3 4" />
          <rect x=".5" y=".5" width="359" height="299" fill="none" stroke="var(--color-text-primary)" />
          <text x="346" y="24" textAnchor="end" fontSize="13" fontWeight="650">Zielplanung &amp;</text><text x="346" y="41" textAnchor="end" fontSize="13" fontWeight="650">langfristige Entscheidungen</text>
          <text x="352" y="180" textAnchor="end" fontSize="12.5" fontWeight="650">Koordination</text><text x="352" y="195" textAnchor="end" fontSize="12.5" fontWeight="650">&amp; Kontrolle</text>
          <text x="188" y="146" textAnchor="middle" fontSize="13" fontWeight="650">kurzfristige</text><text x="194" y="163" textAnchor="middle" fontSize="13" fontWeight="650">Planungen &amp;</text><text x="202" y="180" textAnchor="middle" fontSize="13" fontWeight="650">Entscheidungen</text>
          <text x="24" y="250" fontSize="14" fontWeight="650">Realisation</text>
          <text x="180" y="322" textAnchor="middle" fontSize="13" className="v2-ml1-mut">Anteil der Arbeitszeit</text>
        </svg>
      </div>
    </Fig>
  );
}

export function Profil() {
  return (
    <Fig title="Profil Führungskraft · sieben Gruppen in der Anordnung der Folie 22" source="Leadership: Führungspersönlichkeit · Folie 22">
      <div className="v2-ml1-profil">
        <div data-p="s"><b>Soziale Intelligenz</b>&amp; Fähigkeit wahrzunehmen / verstehen / mitzuteilen</div>
        <div data-p="e"><b>Ständiger Einfallsreichtum</b>bei der Entwicklung von Märkten &amp; Produkten &amp; Kostenreduzierung &amp; Finanzierung</div>
        <div data-p="a"><b>Arbeitseinstellung – 5S –</b><small>besonders in KMU</small>
          <ul><li><u>S</u>elbermachen &amp; selbst aktiv sein</li><li><u>S</u>pontaneität &amp; Risikofreudigkeit</li><li><u>S</u>elbstentfaltung &amp; persönliche Entwicklung</li><li><u>S</u>ozialkontakt &amp; Gemeinsamkeit</li><li><u>S</u>ich entspannen &amp; wohlfühlen</li></ul></div>
        <div data-p="m"><strong>Führungskraft</strong><b>Bejahend-optimistische Grundeinstellung</b>mit der Fertigkeit, diese auch weiterzuvermitteln</div>
        <div data-p="o"><b>Erfolgsorientierung</b>Nicht nur planen, sondern auch vollenden!</div>
        <div data-p="p"><b>Pragmatismus</b>&amp; gesunder Menschenverstand &amp; Selbstdisziplin</div>
        <div data-p="q"><b>Hoher EQ</b></div>
      </div>
    </Fig>
  );
}

export function Erfolgsmodell() {
  return (
    <Fig title="Bedingungsmodell des Führungserfolgs" source="Leadership: Führungspersönlichkeit · Folie 23 · Lutz von Rosenstiel, Führung, in Schuler (Hrsg.), Lehrbuch der Personalpsychologie 2006, S. 353–384 · gemäß Folie. Wirkrichtungen wie im Quellschema: Situation → Person, Situation → Verhalten, Person → Verhalten, Verhalten → Erfolg. Begriffe in Anführungszeichen sind Quellwortlaut">
      <div className="v2-ml1-bed">
        <div data-b="s"><h4>Führungssituation</h4><L x={['Kultur und politisches System des Landes', 'Branchenzugehörigkeit', 'Unternehmensverfassung und rechtlicher Rahmen', 'Organisationsstruktur und -kultur', 'Funktion: Produktion, Finanzierung, Marketing, Personal etc.', 'Größe, Struktur und Klima der Gruppe', 'Persönlichkeitsmerkmale der Gruppenmitglieder', 'Machtbasis und Legitimierung der Führenden']} /></div>
        <span data-b="a1">↓ wirkt auf die Person</span><span data-b="a2">↓ wirkt auf das Verhalten</span>
        <div data-b="p"><h4>Person des Führenden</h4><L x={['Intelligenz', '„Dekoratives prozedurales Wissen“', '„Big Five“', 'Soziale Kompetenz']} /></div>
        <span data-b="a3" aria-label="wirkt auf">→</span>
        <div data-b="v"><h4>Führungsverhalten</h4><L x={['Autoritärer versus kooperativer Führungsstil', 'Dimensionen des Führungsverhaltens', 'Interpretation der Führungsrolle', 'Verstärkung des erwünschten Geführtenverhaltens', 'Transaktionale und transformationale Führung', 'Vorbildverhalten', 'Symbolische Führung']} /></div>
        <span data-b="a4">↓ wirkt auf den Erfolg</span>
        <div data-b="e"><h4>Führungserfolg</h4><div>
          <div><b>Geführtenverhalten</b><L x={['Arbeitszufriedenheit', 'Commitment', 'Selbstgesteuertes Lernen', 'Qualifizieren', 'Engagement', 'Teamorientiertes Verhalten', 'Abwesenheit am Arbeitsplatz', 'Kündigung']} /></div>
          <div><b>„Effizient“ · disaggregiert</b><L x={['Problemlösungen', 'Verbesserungsvorschläge', 'Informationsaufwand', 'Prozess- und Produkterneuerung', 'Planabweichungen', 'Arbeitsgerichtsverfahren', 'Arbeitsunfälle']} /></div>
          <div><b>„Effizient“ · aggregiert</b><L x={['Wachstum', 'Gewinn', 'Umsatz', 'Marktanteile', 'Produktivität']} /></div>
        </div></div>
      </div>
    </Fig>
  );
}

export function Verhaltensdreieck() {
  return (
    <Fig title="Komponenten des Verhaltens · Folie 26" source="Leadership: Führungspersönlichkeit · Folie 26 · symbolisches Dreieck">
      <svg className="v2-ml1-dreieck" viewBox="0 0 360 290" role="img" aria-label="Dreieck: oben Wissen und Kenntnisse, leicht zu ändern; in der Mitte Verhalten und Auftreten; unten Persönlichkeitsfaktoren und Unterbewusstes, kaum zu ändern.">
        <path d="M130 6 86 100H174Z" fill="color-mix(in srgb, var(--color-module-purple) 10%, var(--learning-sheet-bg))" />
        <path d="M84 104 42 194H218L176 104Z" fill="color-mix(in srgb, var(--color-module-purple) 22%, var(--learning-sheet-bg))" />
        <path d="M40 198 0 284H260L220 198Z" fill="color-mix(in srgb, var(--color-module-purple) 38%, var(--learning-sheet-bg))" />
        <text x="130" y="76" textAnchor="middle" fontSize="12.5" fontWeight="700">Wissen</text><text x="130" y="92" textAnchor="middle" fontSize="12.5" fontWeight="700">Kenntnisse</text>
        <text x="130" y="146" textAnchor="middle" fontSize="15" fontWeight="700">Verhalten</text><text x="130" y="166" textAnchor="middle" fontSize="15" fontWeight="700">Auftreten</text>
        <text x="130" y="238" textAnchor="middle" fontSize="14" fontWeight="700">Persönlichkeitsfaktoren</text><text x="130" y="258" textAnchor="middle" fontSize="14" fontWeight="700">Unterbewusstes</text>
        <path d="M300 56V232M294 64 300 54 306 64M294 224 300 234 306 224" fill="none" stroke="var(--mlx-ink)" strokeWidth="2" />
        <text x="356" y="42" textAnchor="end" fontSize="13" fontWeight="650">leicht zu ändern</text><text x="356" y="256" textAnchor="end" fontSize="13" fontWeight="650">kaum zu ändern</text>
      </svg>
    </Fig>
  );
}
