// Kompositionsbausteine für Wirtschaftsrecht 2, Kapitel 01 bis 06.
// Leitidee: Sachverhalt, Norm und Ergebnis stehen in einer sichtbaren Beziehung
// zueinander und nicht als Kartenstapel untereinander. Klassenpräfix v2-wr2.
import { ArrowRight, Check, Minus, X } from 'lucide-react';
import './wr2.css';

const NORM = /(§§?\s?\d+[a-z]?(?:\s(?:Abs\.|Satz|S\.|Nr\.|Alt\.)\s\d+)*(?:\s(?:HGB|BGB|GmbHG|InsO|MarkenG|UWG|GewO|AktG|HRV))?)/g;

/* Text mit hervorgehobenen Normbezügen */
export function R({ children }) {
  if (typeof children !== 'string') return children ?? null;
  return children.split(NORM).map((teil, i) => (i % 2 ? <span key={i} className="v2-wr2-n">{teil}</span> : teil));
}

function teile(eintrag) {
  if (typeof eintrag !== 'string') return [eintrag, null];
  const i = eintrag.indexOf(' · ');
  return i < 0 ? [eintrag, null] : [eintrag.slice(0, i), eintrag.slice(i + 3)];
}

/* Ergebnis mit Symbol und Wort, Bedeutung nie nur über Farbe */
export function U({ children, ton = 'neutral' }) {
  const Icon = ton === 'pos' ? Check : ton === 'neg' ? X : Minus;
  return <span className={`v2-wr2-u v2-wr2-u--${ton}`}><Icon aria-hidden="true" /><span>{children}</span></span>;
}

export function Bild({ titel, lede, quelle, note, className = '', children }) {
  return (
    <figure className={`v2-wr2 ${className}`}>
      {(titel || lede) && (
        <figcaption className="v2-wr2-kopf">
          {titel && <span className="v2-wr2-kopf__t"><R>{titel}</R></span>}
          {lede && <span className="v2-wr2-kopf__l"><R>{lede}</R></span>}
        </figcaption>
      )}
      {children}
      {note && <p className="v2-wr2-note"><R>{note}</R></p>}
      {quelle && <p className="v2-wr2-quelle">{quelle}</p>}
    </figure>
  );
}

/* Fallakte. form: protokoll (Randspalte), zeit (datierte Spur), szenen (Spalten).
   zeilen: [Randwort, Text, Zitat?]. Kinder (Übung) stehen neben der Akte. */
export function Fall({ station, folie, form = 'protokoll', zeilen = [], lage = 'neben', children }) {
  return (
    <div className={`v2-wr2 v2-wr2-fall v2-wr2-fall--${form} v2-wr2-fall--${children ? lage : 'allein'}`}>
      <div className="v2-wr2-fall__raster">
        <figure className="v2-wr2-fall__akte">
          <figcaption className="v2-wr2-fall__kopf">
            <strong>Sachverhalt</strong>
            {station && <span>Station {station}</span>}
            {folie && <span>{folie}</span>}
          </figcaption>
          <ol className="v2-wr2-fall__zeilen">
            {zeilen.map(([rand, text, zitat], i) => (
              <li key={i}>
                <span className="v2-wr2-fall__rand">{rand}</span>
                <span className="v2-wr2-fall__text">
                  {text && <R>{text}</R>}
                  {zitat && <span className="v2-wr2-fall__zitat">{zitat}</span>}
                </span>
              </li>
            ))}
          </ol>
        </figure>
        {children && <div className="v2-wr2-fall__frage">{children}</div>}
      </div>
    </div>
  );
}

/* Normtafel: Norm | Tatbestand als Satz mit Plus | Rechtsfolge */
export function Normen({ titel, quelle, normen = [] }) {
  return (
    <Bild className="v2-wr2-normen" titel={titel} quelle={quelle}>
      <ol className="v2-wr2-normen__liste">
        {normen.map(({ norm, tb = [], folge, plus = '+' }) => (
          <li key={norm} className="v2-wr2-normen__zeile">
            <strong className="v2-wr2-normen__norm">{norm}</strong>
            <ul className="v2-wr2-normen__tb">
              {tb.map((t, i) => {
                const [kopf, zusatz] = teile(t);
                return (
                  <li key={i}>
                    {i > 0 && <span className="v2-wr2-normen__plus">{plus}</span>}
                    <span><b><R>{kopf}</R></b>{zusatz && <span><R>{zusatz}</R></span>}</span>
                  </li>
                );
              })}
            </ul>
            <p className="v2-wr2-normen__folge"><ArrowRight aria-hidden="true" /><span><span className="v2-wr2-klein">Rechtsfolge</span><R>{folge}</R></span></p>
          </li>
        ))}
      </ol>
    </Bild>
  );
}

/* Subsumtionsnaht: links Gesetz, rechts Fall, dazwischen das Urteil je Merkmal */
export function Naht({ titel, lede, norm, koepfe = ['Das Gesetz verlangt', 'Der Fall liefert'], zeilen = [], folge, ton = 'pos', note, quelle }) {
  return (
    <Bild className="v2-wr2-naht" titel={titel} lede={lede} note={note} quelle={quelle}>
      <div className="v2-wr2-naht__koepfe" aria-hidden="true"><span>{koepfe[0]}{norm && <> · {norm}</>}</span><span>{koepfe[1]}</span></div>
      <ol className="v2-wr2-naht__zeilen">
        {zeilen.map(([merkmal, fall, urteil, t], i) => {
          const [kopf, zusatz] = teile(merkmal);
          return (
            <li key={i}>
              <span className="v2-wr2-naht__gesetz"><b><R>{kopf}</R></b>{zusatz && <span><R>{zusatz}</R></span>}</span>
              <span className="v2-wr2-naht__urteil"><U ton={t ?? 'pos'}>{urteil ?? 'erfüllt'}</U></span>
              <span className="v2-wr2-naht__fall"><R>{fall}</R></span>
            </li>
          );
        })}
      </ol>
      {folge && <p className={`v2-wr2-naht__folge v2-wr2-naht__folge--${ton}`}><ArrowRight aria-hidden="true" /><span><R>{folge}</R></span></p>}
    </Bild>
  );
}

/* Kette: Schritte auf einer Linie, optional mit Bruchstelle */
export function Kette({ titel, lede, schritte = [], fuegung = [], ende = true, bruch, ton = 'akzent', quelle, note }) {
  return (
    <Bild className="v2-wr2-kette" titel={titel} lede={lede} quelle={quelle} note={note}>
      <ol className="v2-wr2-kette__linie">
        {schritte.map((s, i) => {
          const [kopf, zusatz] = teile(s);
          const f = i > 0 ? (fuegung[i - 1] ?? '→') : null;
          const letzter = ende && i === schritte.length - 1;
          const zustand = bruch === undefined ? '' : i === bruch ? ' ist-bruch' : i > bruch && !letzter ? ' ist-entfallen' : '';
          return (
            <li key={i} className={`${letzter ? `ist-ende ist-ende--${ton}` : ''}${zustand}`}>
              {f && <span className="v2-wr2-kette__fuge" aria-label={f === '+' ? 'und' : 'daraus folgt'}>{f}</span>}
              <span className="v2-wr2-kette__text"><b><R>{kopf}</R></b>{zusatz && <span><R>{zusatz}</R></span>}</span>
            </li>
          );
        })}
      </ol>
    </Bild>
  );
}

/* Spruchreihe: großes Ergebnis, daneben Sachverhalt und Grund */
export function Spruch({ titel, zeilen = [], note, quelle, form = 'liste' }) {
  return (
    <Bild className={`v2-wr2-spruch v2-wr2-spruch--${form}`} titel={titel} note={note} quelle={quelle}>
      <ol className="v2-wr2-spruch__liste">
        {zeilen.map(([sache, grund, ergebnis, ton], i) => (
          <li key={i}>
            <span className={`v2-wr2-spruch__wort v2-wr2-t--${ton ?? 'neutral'}`}>{ergebnis}</span>
            <span className="v2-wr2-spruch__sache"><R>{sache}</R></span>
            <span className="v2-wr2-spruch__grund"><R>{grund}</R></span>
          </li>
        ))}
      </ol>
    </Bild>
  );
}

/* Grenzlinie: zwei Territorien mit einer Norm als Grenze */
export function Grenze({ titel, lede, grenze, links, rechts, note, quelle }) {
  const Seite = ({ s, ton }) => (
    <div className={`v2-wr2-grenze__seite v2-wr2-grenze__seite--${ton}`}>
      <p className="v2-wr2-grenze__kopf"><U ton={ton}>{s.kopf}</U></p>
      <ul>{s.punkte.map(([sache, grund], i) => <li key={i}><b><R>{sache}</R></b>{grund && <span><R>{grund}</R></span>}</li>)}</ul>
    </div>
  );
  return (
    <Bild className="v2-wr2-grenze" titel={titel} lede={lede} note={note} quelle={quelle}>
      <div className="v2-wr2-grenze__feld">
        {Seite({ s: links, ton: links.ton ?? 'pos' })}
        <p className="v2-wr2-grenze__linie"><span><R>{grenze}</R></span></p>
        {Seite({ s: rechts, ton: rechts.ton ?? 'neg' })}
      </div>
    </Bild>
  );
}

/* Gegenlesen: zwei Spalten entlang gemeinsamer Vergleichsachsen */
export function Gegen({ titel, lede, kopf, zeilen = [], fazit, note, quelle }) {
  return (
    <Bild className="v2-wr2-gegen" titel={titel} lede={lede} note={note} quelle={quelle}>
      <div className="v2-wr2-gegen__koepfe" aria-hidden="true">{kopf.map((k, i) => <strong key={i}>{k}</strong>)}</div>
      <dl className="v2-wr2-gegen__zeilen">
        {zeilen.map(([achse, a, b], i) => (
          <div key={i}>
            <dt>{achse}</dt>
            <dd data-kopf={kopf[0]}><R>{a}</R></dd>
            <dd data-kopf={kopf[1]}><R>{b}</R></dd>
          </div>
        ))}
      </dl>
      {fazit && <div className="v2-wr2-gegen__fazit">{fazit.map(([t, ton], i) => <p key={i} className={`v2-wr2-f--${ton}`}><span className="v2-wr2-klein">{kopf[i]}</span><R>{t}</R></p>)}</div>}
    </Bild>
  );
}

/* Zeitachse: maßstäbliche Spur mit nummerierten Marken, Texte darunter */
export function Achse({ titel, lede, von, bis, baender = [], punkte = [], note, quelle }) {
  const x = t => `${((t - von) / (bis - von)) * 100}%`;
  return (
    <Bild className="v2-wr2-achse" titel={titel} lede={lede} note={note} quelle={quelle}>
      {baender.length > 0 && (
        <ul className="v2-wr2-achse__baender">
          {baender.map((b, i) => (
            <li key={i}>
              <span><R>{b.text}</R></span>
              <span className="v2-wr2-achse__schiene" aria-hidden="true"><i className={`v2-wr2-b--${b.ton ?? 'akzent'}`} style={{ left: x(b.von), width: `${((b.bis - b.von) / (bis - von)) * 100}%` }} /></span>
            </li>
          ))}
        </ul>
      )}
      <div className="v2-wr2-achse__spur" aria-hidden="true">
        {punkte.map((p, i) => <i key={i} className={`v2-wr2-b--${p.ton ?? 'neutral'}`} style={{ left: x(p.t) }}>{i + 1}</i>)}
      </div>
      <ol className="v2-wr2-achse__punkte" style={{ '--n': Math.min(punkte.length, 4) }}>
        {punkte.map((p, i) => (
          <li key={i}>
            <span className={`v2-wr2-achse__nr v2-wr2-b--${p.ton ?? 'neutral'}`} aria-hidden="true">{i + 1}</span>
            <span><strong>{p.datum}</strong><b><R>{p.titel}</R></b>{p.text && <span><R>{p.text}</R></span>}</span>
          </li>
        ))}
      </ol>
    </Bild>
  );
}

/* Dreieck: drei Beteiligte und ihre Rechtsbeziehungen */
export function Dreieck({ titel, lede, oben, links, rechts, kanten, note, quelle }) {
  const Person = ({ p, ort }) => <div className={`v2-wr2-dreieck__p v2-wr2-dreieck__p--${ort}${p.stark ? ' ist-stark' : ''}`}><strong>{p.name}</strong><span><R>{p.rolle}</R></span></div>;
  const Kante = ({ k, ort }) => k && <p className={`v2-wr2-dreieck__k v2-wr2-dreieck__k--${ort}${k.ton ? ` v2-wr2-t--${k.ton}` : ''}`}><b>{k.weg}</b><span><R>{k.text}</R></span></p>;
  return (
    <Bild className="v2-wr2-dreieck" titel={titel} lede={lede} note={note} quelle={quelle}>
      <div className="v2-wr2-dreieck__feld">
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M50 12 L16 84 M50 12 L84 84 M16 84 L84 84" />
        </svg>
        {Kante({ k: kanten.links, ort: 'kl' })}
        {Person({ p: oben, ort: 'o' })}
        {Kante({ k: kanten.rechts, ort: 'kr' })}
        {Person({ p: links, ort: 'l' })}
        {Kante({ k: kanten.unten, ort: 'ku' })}
        {Person({ p: rechts, ort: 'r' })}
      </div>
    </Bild>
  );
}

/* Schluss einer Station. form: spalten, leit (erster Satz trägt), stufen */
export function Fazit({ saetze = [], pruefung = [], form = 'spalten' }) {
  return (
    <aside className={`v2-wr2 v2-wr2-fazit v2-wr2-fazit--${form}`} aria-label="Merksätze">
      <p className="v2-wr2-fazit__titel">Merksätze</p>
      <ol style={{ '--n': saetze.length }}>
        {saetze.map((s, i) => (
          <li key={i}>{pruefung.includes(i) && <span className="v2-wr2-fazit__kern">Prüfungskern</span>}<R>{s}</R></li>
        ))}
      </ol>
    </aside>
  );
}

/* Vergleichstafel, klappt schmal in beschriftete Blöcke */
export function Tafel({ titel, spalten, zeilen, quelle, note }) {
  return (
    <Bild className="v2-wr2-tafel" titel={titel} quelle={quelle} note={note}>
      <table>
        <thead><tr>{spalten.map((s, i) => <th key={i} scope="col">{s}</th>)}</tr></thead>
        <tbody>
          {zeilen.map((z, i) => (
            <tr key={i}>{z.map((c, j) => (j === 0 ? <th key={j} scope="row"><R>{c}</R></th> : <td key={j} data-kopf={spalten[j]}><span><R>{c}</R></span></td>))}</tr>
          ))}
        </tbody>
      </table>
    </Bild>
  );
}

const REF = /\s*\(([^()]*(?:\([^()]*\)[^()]*)*)\)\s*\.?\s*$/;

/* Rückblick als Normenregister: Norm links, Satz rechts, thematisch gegliedert */
export function Register({ titel, gruppen = [] }) {
  return (
    <Bild className="v2-wr2-register" titel={titel}>
      {gruppen.map(g => (
        <div key={g.thema} className="v2-wr2-register__gruppe">
          <p>{g.thema}</p>
          <ol>
            {g.saetze.map(roh => {
              const m = roh.match(/^(\d+)\.\s*(.*)$/s);
              const ref = m[2].match(REF);
              return (
                <li key={m[1]}>
                  <span className="v2-wr2-register__nr">{m[1]}</span>
                  <span className="v2-wr2-register__satz">{ref ? m[2].slice(0, ref.index) : m[2]}</span>
                  <span className="v2-wr2-register__norm">{ref?.[1]}</span>
                </li>
              );
            })}
          </ol>
        </div>
      ))}
    </Bild>
  );
}

/* Leitfrage der Vorlesung mit dem Normweg als beschrifteter Strecke */
export function Frage({ frage, weg = [], children }) {
  return (
    <div className="v2-wr2 v2-wr2-frage">
      <p className="v2-wr2-frage__satz">{frage}</p>
      <ol className="v2-wr2-frage__weg" aria-label="Normweg der Vorlesung">
        {weg.map(([norm, thema], i) => <li key={i}><strong>{norm}</strong>{thema && <span>{thema}</span>}</li>)}
      </ol>
      {children && <div className="v2-wr2-frage__text">{children}</div>}
    </div>
  );
}

/* Randbemerkung für Abweichung, Falle oder Quellenhinweis */
export function Rand({ wort, ton = 'info', children }) {
  return <aside className={`v2-wr2 v2-wr2-rand v2-wr2-rand--${ton}`}><strong>{wort}</strong><div>{children}</div></aside>;
}

export function Ausblick({ titel, punkte = [], vorbereitung }) {
  return (
    <div className="v2-wr2 v2-wr2-ausblick">
      <p className="v2-wr2-ausblick__titel">{titel}</p>
      <ul>{punkte.map((p, i) => <li key={i}><R>{p}</R></li>)}</ul>
      {vorbereitung && <p className="v2-wr2-ausblick__auftrag"><strong>Vorbereitung</strong><span><R>{vorbereitung}</R></span></p>}
    </div>
  );
}
