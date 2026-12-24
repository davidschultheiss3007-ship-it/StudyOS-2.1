// Kapitel 03 · Firmenrecht: Namen werden zerlegt, verglichen, korrigiert und übertragen.
import { ArrowDown, ArrowRight, Lock } from 'lucide-react';
import { Bild, R, U } from './Bausteine.jsx';
import './kap3.css';

/* Name aus farbig unterscheidbaren, beschrifteten Bestandteilen */
function Name({ teile }) {
  return <span className="v2-wr2-name">{teile.map(([t, art]) => <span key={t} className={`ist-${art}`}>{t}</span>)}</span>;
}

export function Namensanatomie() {
  return (
    <Bild className="v2-wr2-anatomie" titel="Vier Begriffe, ein Rechtsträger · Folie 7">
      <div className="v2-wr2-anatomie__firma">
        <p className="v2-wr2-anatomie__kern"><strong>Anna’s Webdesign Agentur</strong><span>Firmenkern</span></p>
        <p className="v2-wr2-anatomie__form"><strong>GmbH</strong><span>Rechtsformzusatz</span></p>
        <p className="v2-wr2-anatomie__was"><b>Firma</b> <R>Name des Rechtsträgers im Handelsverkehr (§ 17 Abs. 1). Mit ihm schließt die Möbelhaus Lindner GmbH den Vertrag.</R></p>
      </div>
      <dl>
        <div><dt>Unternehmen</dt><dd className="v2-wr2-anatomie__bsp">Die Agentur</dd><dd>Wirtschaftliche Einheit; kein Rechtssubjekt, kein Name</dd></div>
        <div><dt>Geschäftsbezeichnung, Marke</dt><dd className="v2-wr2-anatomie__bsp">A-Digital</dd><dd>Kennzeichen für Betrieb oder Leistungen</dd></div>
        <div><dt>Domain</dt><dd className="v2-wr2-anatomie__bsp">annadigital.de</dd><dd>Technische Adresse</dd></div>
      </dl>
    </Bild>
  );
}

const ENTWUERFE = [
  ['A', [['Anna Weber', 'person'], ['GmbH', 'form']], 'Personenfirma', 'Kern: Name einer Person', '„Ihr Name steht für Qualität.“'],
  ['B', [['Webdesign', 'sache'], ['GmbH', 'form']], 'Sachfirma', 'Kern: Unternehmensgegenstand', '„Jeder versteht sofort, was Sie tun.“'],
  ['C', [['Lumiwerk', 'fantasie'], ['GmbH', 'form']], 'Fantasiefirma', 'Kern: frei gebildetes Wort', 'Kunstwort aus Licht und Werkstatt'],
  ['D', [['Anna', 'person'], ['Digital Studio', 'sache'], ['GmbH', 'form']], 'Mischfirma', 'Kern: Kombination', '„persönlich und zugleich modern“'],
];

export function Namenswerkstatt() {
  return (
    <Bild className="v2-wr2-werkstatt" titel="Vier Vorschläge, vier Firmenarten · Folie 11">
      <ol>
        {ENTWUERFE.map(([nr, teile, art, kern, spruch]) => (
          <li key={nr}><span className="v2-wr2-werkstatt__nr">{nr}</span><Name teile={teile} /><p><strong>{art}</strong><span>{kern}</span></p><p className="v2-wr2-werkstatt__spruch">{spruch}</p></li>
        ))}
      </ol>
      <p className="v2-wr2-werkstatt__leg"><span className="ist-person">Person</span><span className="ist-sache">Sache</span><span className="ist-fantasie">Fantasie</span><span className="ist-form">Rechtsformzusatz</span></p>
    </Bild>
  );
}

const TESTS = [
  [[['Webdesign', 'sache'], ['GmbH', 'form']], 'Aussprechbar', false, 'Reiner Branchenbegriff; Tausende Webdesigner', 'Nein'],
  [[['WDS', 'fantasie'], ['GmbH', 'form']], 'Aussprechbare Buchstabenfolge', true, 'Kein Branchenbegriff', 'Ja'],
  [[['Weber', 'person'], ['Webdesign', 'sache'], ['GmbH', 'form']], 'Aussprechbar', true, 'Branchenbegriff mit individualisierendem Personennamen', 'Ja'],
];

export function Namenstest() {
  return (
    <Bild className="v2-wr2-ntest" titel="Annas Vorschläge · Folie 15: zwei Prüfungen nach § 18 Abs. 1" quelle="Vorlesung 3 · Folie 15 · Struktur gemäß Quelle">
      <ol>
        {TESTS.map(([teile, eignung, ok, grund, erg]) => (
          <li key={grund}>
            <Name teile={teile} />
            <p><small>Kennzeichnungseignung: als Name tauglich, aussprechbar</small><U ton="pos">{eignung}</U></p>
            <p><small>Unterscheidungskraft: individualisiert den Kaufmann</small><U ton={ok ? 'pos' : 'neg'}>{grund}</U></p>
            <p className={`v2-wr2-ntest__erg v2-wr2-t--${ok ? 'pos' : 'neg'}`}><small>Ergebnis § 18 Abs. 1</small>{erg}</p>
          </li>
        ))}
      </ol>
    </Bild>
  );
}

const ANGABEN = [
  ['International', 'Auslandstätigkeit', 'Ein Auslandskunde: Hotel in Salzburg'],
  ['Group', 'Unternehmensverbund', '8 Mitarbeiter, ein Münchner Büro, keine Tochtergesellschaft/Beteiligung'],
];

export function Behauptung() {
  return (
    <Bild className="v2-wr2-behaupt" titel="Firmenwahrheit · Folie 19: Zwei Wörter versprechen mehr, als da ist">
      <p className="v2-wr2-behaupt__name" aria-label="Anna International Group GmbH"><span>Anna</span><mark>International</mark><mark>Group</mark><span>GmbH</span></p>
      <ol>
        {ANGABEN.map(([wort, erwartung, lage]) => (
          <li key={wort}><strong>„{wort}“</strong><p className="v2-wr2-behaupt__soll"><small>Erwartung</small>{erwartung}</p><ArrowDown aria-hidden="true" /><p className="v2-wr2-behaupt__ist"><small>Wirklichkeit</small>{lage}</p></li>
        ))}
      </ol>
    </Bild>
  );
}

const KORREKTUREN = [
  { vorher: ['Anna Digital Studio', null, ''], grund: '§ 4 S. 1 GmbHG: Zusatz GmbH zwingend', lage: 'Logo ohne Zusatz; darf als Marke verbleiben', nachher: ['Anna Digital Studio', 'GmbH', ''] },
  { vorher: ['Weber Immobilien', null, 'KG'], grund: '§ 19 Abs. 2: keine natürliche Person haftet persönlich; Beschränkung kennzeichnen', lage: 'einzige Komplementärin ist eine GmbH', nachher: ['Weber Immobilien', 'GmbH & Co.', 'KG'] },
];

export function Namenskorrektur() {
  return (
    <Bild className="v2-wr2-korrektur" titel="Zwei Fälle der Rechtsformklarheit: Was fehlt im Namen?" quelle="Vorlesung 3 · Folie 23 · Struktur gemäß Quelle">
      <ol>
        {KORREKTUREN.map(k => (
          <li key={k.grund}>
            <p className="v2-wr2-korrektur__vor"><small>Vorschlag</small><strong>{k.vorher[0]} {k.vorher[2]}</strong><span>{k.lage}</span></p>
            <p className="v2-wr2-korrektur__norm"><R>{k.grund}</R><ArrowRight aria-hidden="true" /></p>
            <p className="v2-wr2-korrektur__nach"><small>Eintragungsfähig</small><strong>{k.nachher[0]} <ins>{k.nachher[1]}</ins> {k.nachher[2]}</strong></p>
          </li>
        ))}
      </ol>
    </Bild>
  );
}

export function Ortsschutz() {
  return (
    <Bild className="v2-wr2-ort" titel="Die zwei Ebenen des Namensschutzes · Folie 27" lede="§ 30 HGB wirkt nur innerhalb eines Ortes. Das Kennzeichenrecht (§§ 5, 15 MarkenG) umspannt das ganze Land.">
      <div className="v2-wr2-ort__land">
        <p className="v2-wr2-ort__landname"><b>Bundesweit</b> Kennzeichenschutz: zusätzliche Recherche nötig</p>
        <div className="v2-wr2-ort__stadt v2-wr2-ort__stadt--m">
          <p><strong>München</strong><span>Amtsgericht München, § 30 Abs. 1</span></p>
          <ul>
            <li><small>bereits eingetragen</small><b>Anna Digital Studio<mark>s</mark> GmbH</b></li>
            <li><small>Vorschlag 1</small><b>Anna Digital Studio GmbH</b><span>Nur Plural-s; Gesamteindruck nicht deutlich verschieden</span><U ton="neg">Abgelehnt; Priorität der früheren Eintragung</U></li>
            <li><small>Vorschlag 2</small><b>Weber Digital Studio GmbH</b><span>Am Sitz keine ähnliche Firma; gleiche Firma nur in Hamburg</span><U ton="pos">§ 30 erfüllt, aber Kennzeichenrecherche nötig</U></li>
          </ul>
        </div>
        <div className="v2-wr2-ort__stadt">
          <p><strong>Hamburg</strong><span>anderer Ort, eigener Schutzbereich</span></p>
          <ul><li><small>bereits eingetragen</small><b>Weber Digital Studio GmbH</b><span>Fotostudio des Fotografen Lars Weber, fremde Gesellschaft</span></li></ul>
        </div>
      </div>
    </Bild>
  );
}

export function Firmeneinheit() {
  return (
    <Bild className="v2-wr2-einheit" titel="Firmeneinheit und Zweigniederlassung" lede="Firmeneinheit: ein Rechtsträger, eine Firma; GmbH genau eine, Einzelkaufmann je getrenntem Unternehmen eine." quelle="Vorlesung 3 · Folie 31 · Struktur gemäß Quelle">
      <div className="v2-wr2-einheit__stamm"><strong>Annas GmbH</strong><span>ein Rechtsträger, eine Haftungsmasse</span><b>Weber Digital Studio GmbH</b></div>
      <div className="v2-wr2-einheit__aeste">
        <div>
          <p className="v2-wr2-einheit__wunsch"><small>Wunsch für das Hosting</small><strong>Zweite Firma Weber Hosting GmbH für dieselbe GmbH</strong></p>
          <U ton="neg">Nein: täuscht über Zahl der Haftungsmassen</U>
          <p><b>Möglich</b> Geschäftsbereich Weber Hosting ohne Zusatz oder Tochtergesellschaft</p>
        </div>
        <div>
          <p className="v2-wr2-einheit__wunsch"><small>Wunsch für Norddeutschland</small><strong>Hamburg: räumlich getrennt, dauerhaft, eigene Leitung</strong></p>
          <U ton="pos">Anmeldung beim Gericht des Sitzes (§ 13 HGB)</U>
          <p><b>Aber</b> Gleiche Firma in Hamburg eingetragen: Unterscheidender Zusatz (§ 30 Abs. 3)</p>
          <p className="v2-wr2-einheit__name">„Weber Digital Studio GmbH<ins>, Zweigniederlassung Hamburg – Hosting</ins>“</p>
        </div>
      </div>
    </Bild>
  );
}

const PFLICHT = [
  ['Rechtsform / Firma', 'Weber Digital Studio GmbH', 'keine Rechtsform, nur Logo „Weber Digital Studio“'],
  ['Sitz', 'München', 'kein Sitz'],
  ['Registergericht', 'Amtsgericht München', 'kein Registergericht'],
  ['HRB-Nummer', 'HRB 123456', 'keine HRB-Nummer'],
  ['Alle Geschäftsführer', 'Geschäftsführerin Anna Weber', 'keine Geschäftsführerin'],
];

export function Briefkopf() {
  return (
    <Bild className="v2-wr2-brief" titel="Geschäftsbrief / E-Mail · Folie 35: Jonas’ Vordruck neben dem Muster der Quelle">
      <div className="v2-wr2-brief__paar">
        <div className="v2-wr2-brief__blatt">
          <p className="v2-wr2-brief__logo">Weber Digital Studio</p>
          <p className="v2-wr2-brief__zeile">Angebot an die Café Sommer GmbH</p>
          <ul>{PFLICHT.map(([f, , fehlt]) => <li key={f}><U ton="neg">{fehlt}</U></li>)}</ul>
          <p className="v2-wr2-brief__fuss">unten nur: Mobilnummer von Jonas</p>
        </div>
        <div className="v2-wr2-brief__blatt v2-wr2-brief__blatt--soll">
          <p className="v2-wr2-brief__logo">Weber Digital Studio GmbH</p>
          <p className="v2-wr2-brief__zeile">Pflichtangaben nach § 35a GmbHG</p>
          <dl>{PFLICHT.map(([f, muster]) => <div key={f}><dt>{f}</dt><dd>{muster}</dd></div>)}</dl>
        </div>
      </div>
    </Bild>
  );
}

export function Leeruebertragung() {
  return (
    <Bild className="v2-wr2-leer" titel="Verbot der Leerübertragung: Der Name lässt sich nicht ablösen" quelle="Vorlesung 3 · Folie 39 · Struktur gemäß Quelle">
      <div className="v2-wr2-leer__feld">
        <div className="v2-wr2-leer__firma"><small>PixelCraft e.K., Oliver Brandt</small><p className="v2-wr2-leer__name"><Lock aria-hidden="true" />„PixelCraft“</p><ul><li>Kunden</li><li>Mitarbeiter</li><li>Betrieb</li></ul></div>
        <div className="v2-wr2-leer__wege">
          <p><b>Nur der Name für 30.000 €; Kunden, Mitarbeiter und Betrieb bleiben</b><R>§ 23: Firma nicht ohne Handelsgeschäft veräußerbar</R><U ton="neg">Kauf der Firma allein unmöglich</U></p>
          <p><b>Name mit dem ganzen Unternehmen</b><span>Anna will ganzes Unternehmen</span><U ton="pos">Weg der Station 10</U></p>
          <p><b>Nur ein Kennzeichen</b><R>Marke kaufen (§ 27 MarkenG) oder lizenzieren (§ 30 MarkenG)</R><U ton="neutral">Marke, aber keine Firma</U></p>
        </div>
      </div>
    </Bild>
  );
}

export function Firmenuebergang() {
  return (
    <Bild className="v2-wr2-uebergang" titel="PixelCraft wechselt den Inhaber und den Zusatz" quelle="Vorlesung 3 · Folie 43 · Struktur gemäß Quelle">
      <p className="v2-wr2-uebergang__mutter"><strong>Weber Digital Studio GmbH</strong><span>Mutter, behält Firma</span></p>
      <div className="v2-wr2-uebergang__reihe">
        <p><small>bis zur Übernahme</small><strong>PixelCraft <del>e.K.</del></strong><span>Oliver Brandt, bisheriger Inhaber</span></p>
        <p className="v2-wr2-uebergang__akt"><b>Kaufvertrag 1. Juni</b><b>Übernahme 1. Juli</b><span>Einwilligung in § 3 des Vertrags</span><ArrowRight aria-hidden="true" /></p>
        <p className="v2-wr2-uebergang__ziel"><small>Tochter, bisher Weber Beteiligungs GmbH</small><strong>PixelCraft <ins>GmbH</ins></strong><span>Rechtsformzusatz e.K. wird GmbH; jeder Rechtsträger eine Firma</span></p>
      </div>
    </Bild>
  );
}

const HAFTENDE = [
  ['PixelCraft GmbH', 'schuldet ServerPark 25.000 €', 'haftet', 'neg', 'Haftung des Erwerbers (§ 25 Abs. 1). § 8: Altverbindlichkeiten beim Verkäufer; weder eingetragen noch ServerPark mitgeteilt'],
  ['Oliver Brandt', 'daneben: Gesamtschuld; Nachhaftung § 26', 'haftet', 'neg', 'Intern Erstattung durch Oliver (§ 426 BGB, § 8 Kaufvertrag)'],
  ['Weber Digital Studio GmbH', 'Mutter', 'keine Haftung', 'pos', '§ 13 Abs. 2 GmbHG'],
  ['Anna', 'persönlich', 'keine Haftung', 'pos', '§ 13 Abs. 2 GmbHG'],
];

export function Altschuld() {
  return (
    <Bild className="v2-wr2-schuld" titel="Alter Name und alte Rechnung: Bei wem kann ServerPark anklopfen?" quelle="Vorlesung 3 · Folie 48 · Struktur gemäß Quelle">
      <p className="v2-wr2-schuld__glaeubiger"><strong>ServerPark GmbH</strong><span>25.000 €, Serverleistungen Januar bis Mai, fällig am 15. Juni</span></p>
      <ol>
        {HAFTENDE.map(([wer, rolle, urteil, ton, grund]) => (
          <li key={wer} className={ton === 'neg' ? 'ist-offen' : 'ist-zu'}><strong>{wer}</strong><span><R>{rolle}</R></span><b className="v2-wr2-schuld__urteil">{urteil}</b><p><R>{grund}</R></p></li>
        ))}
      </ol>
    </Bild>
  );
}

const EINTRAEGE = [
  { nr: '1', tag: '14.02.2024', felder: [
    ['Firma / Sitz / Gegenstand', 'Atlas Rechenzentrum Verwaltungs GmbH', 'Firma überholt durch Nr. 2', '; München, Leopoldstraße 200, 80807 München; Betrieb von Rechenzentren, Hosting- und Clouddienste'],
    ['Stammkapital', null, null, '25.000,00 EUR'],
    ['Vertretung / Geschäftsführer', 'Geschäftsführer: Sven Kurz, München, *05.08.1981', 'überholt durch Nr. 4', ' Ein Geschäftsführer vertritt allein; mehrere Geschäftsführer vertreten zu zweit gemeinsam.'],
    ['Prokura', null, null, '–'],
    ['Rechtsform / Sonstige Rechtsverhältnisse', null, null, 'GmbH; Gesellschaftsvertrag vom 02.02.2024'],
  ] },
  { nr: '2', tag: '04.05.2026', felder: [
    ['Firma / Sitz / Gegenstand', null, null, 'Firma geändert: NorthCloud Systems GmbH'],
    ['Prokura', 'Einzelprokura: Tobias Maier, Freising, *11.03.1988', 'überholt durch Nr. 3', ''],
    ['Rechtsform / Sonstige Rechtsverhältnisse', null, null, 'Gesellschafterversammlung vom 15.04.2026: § 1 (Firma) geändert. Handelsgeschäft NorthCloud Systems e.K. (Martin Lorenz, AG München HRA 98765) erworben und unter bisheriger Firma fortgeführt.'],
    ['Stammkapital, Vertretung / Geschäftsführer', null, null, '–'],
  ] },
  { nr: '3', tag: '25.09.2026', felder: [
    ['Prokura', null, null, 'Erloschen: Prokura Tobias Maier'],
    ['Alle übrigen Spalten', null, null, '–'],
  ] },
  { nr: '4', tag: '06.10.2026', felder: [
    ['Vertretung / Geschäftsführer', null, null, 'Sven Kurz nicht mehr Geschäftsführer; Dr. Lena Hartmann, Hamburg, *12.11.1979, zur Geschäftsführerin bestellt'],
    ['Alle übrigen Spalten', null, null, '–'],
  ] },
];

export function Registerauszug() {
  return (
    <Bild className="v2-wr2-auszug" titel="Fiktiver chronologischer Registerauszug · Folie 51" lede="Von oben nach unten lesen. Durchgestrichen ist, was eine spätere Eintragung überholt hat (eigene Lesehilfe).">
      <div className="v2-wr2-auszug__blatt">
        <p className="v2-wr2-auszug__kopf"><strong>AG München · Abteilung B</strong><strong>HRB 287415</strong><span>Abruf 03.11.2026</span></p>
        <ol>
          {EINTRAEGE.map(e => (
            <li key={e.nr}>
              <p className="v2-wr2-auszug__nr"><strong>{e.nr}</strong><span>{e.tag}</span></p>
              <dl>
                {e.felder.map(([feld, alt, hinweis, text]) => (
                  <div key={feld}><dt>{feld}</dt><dd>{alt && <><del>{alt}</del> <small>{hinweis}</small></>}{text}</dd></div>
                ))}
              </dl>
            </li>
          ))}
        </ol>
      </div>
    </Bild>
  );
}
