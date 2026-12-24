import { useId } from 'react';
import { ReadingWindow } from '@/components/learning/visuals/ReadingWindow.jsx';

/*
 * Lokale Lernvisualisierungen für Industrieökonomik.
 * Alle Farben laufen über tokens.css; jede Abbildung hat eine Textentsprechung
 * (desc bzw. sichtbarer Text). Quellnachbauten und eigene Darstellungen sind
 * in der Bildunterschrift ausdrücklich unterschieden.
 */

const ink = 'var(--color-text-primary)';
const inkSoft = 'var(--color-text-secondary)';
const muted = 'var(--color-text-muted)';
const accent = 'var(--color-accent)';
const teal = 'var(--color-module-teal)';
const orange = 'var(--color-module-orange)';
const purple = 'var(--color-module-purple)';
const pink = 'var(--color-module-pink)';

function Frame({ kicker, title, note, children, labelId }) {
  return (
    <figure className="ioek-frame my-4 min-w-0 overflow-hidden rounded-xl border border-border bg-card" style={{ boxShadow: 'var(--shadow-card)' }}>
      <figcaption id={labelId} className="flex flex-wrap items-baseline gap-x-3 gap-y-1 border-b border-border px-4 py-3">
        {kicker && <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.12em]" style={{ color: pink }}>{kicker}</span>}
        <span className="text-[0.9375rem] font-semibold tracking-[-0.01em] text-foreground">{title}</span>
      </figcaption>
      {children}
      {note && <p className="border-t border-border px-4 py-2 text-xs italic text-muted-foreground">{note}</p>}
    </figure>
  );
}

/* ---------- Formeltitel: ruhige Überzeile vor einer Formel ---------- */

export function FormelTitel({ children, quelle, nr }) {
  return (
    <div className="ioek-formeltitel mt-7 flex flex-wrap items-baseline gap-x-2 gap-y-0.5" style={{ lineHeight: 1.35, marginBottom: '-1rem' }}>
      {nr && <span className="text-[0.8125rem] font-semibold tabular-nums" style={{ color: pink }}>({nr})</span>}
      <span className="text-[0.9375rem] font-semibold tracking-[-0.01em]" style={{ color: ink }}>{children}</span>
      {quelle && (
        <span className="rounded-md px-1.5 py-px text-[0.75rem] font-medium tabular-nums" style={{ color: 'var(--color-on-accent-subtle)', background: 'var(--color-accent-subtle)' }}>{quelle}</span>
      )}
    </div>
  );
}

/* ---------- Leitfrage: die „Wichtig“-Zeile einer Folie als ruhiges Zitat ---------- */

export function Leitfrage({ label = 'Wichtig', folie, children }) {
  return (
    <blockquote className="my-5 flex gap-3 border-0 p-0" style={{ margin: '1.25rem 0', quotes: 'none' }}>
      <span aria-hidden="true" className="select-none text-4xl font-semibold leading-[0.8]" style={{ color: pink, opacity: 0.85 }}>„</span>
      <div className="min-w-0">
        <div className="mb-1 text-[0.6875rem] font-semibold uppercase tracking-[0.12em] text-muted-foreground">
          {label}{folie && <span className="ml-2 font-medium normal-case tracking-normal tabular-nums">Folie {folie}</span>}
        </div>
        <div className="text-[1.0625rem] font-medium leading-snug tracking-[-0.01em] text-foreground [&_p]:m-0">{children}</div>
      </div>
    </blockquote>
  );
}

/* ---------- Fallleiste: nummerierte Bereiche einer Reaktionsfunktion ---------- */

export function FallLeiste({ items = [] }) {
  return (
    <ol className="my-3 grid list-none gap-2 p-0 sm:grid-cols-3" style={{ margin: '0.75rem 0' }}>
      {items.map(item => (
        <li key={item.nr} className="flex gap-3 rounded-lg border border-border px-3 py-2.5" style={{ background: 'var(--learning-card-bg-soft)', margin: 0 }}>
          <span aria-hidden="true" className="text-lg font-semibold leading-none" style={{ color: item.tone ?? accent, fontVariantNumeric: 'tabular-nums' }}>{item.nr}</span>
          <span className="text-sm leading-snug" style={{ color: inkSoft }}>
            <span className="sr-only">Bereich {item.nr}: </span>
            {item.text}
          </span>
        </li>
      ))}
    </ol>
  );
}

/* ---------- Gamma-Skala: Richtung des Differenzierungsparameters ---------- */

export function GammaSkala({ caption, links, rechts, mitte, note }) {
  const end = (side, item) => (
    <div className={`min-w-0 max-w-[48%] ${side === 'r' ? 'text-right' : ''}`}>
      <div className="text-xs font-semibold tabular-nums" style={{ color: side === 'r' ? pink : teal }}>{item.gamma}</div>
      <div className="mt-0.5 text-sm font-semibold leading-snug text-foreground">{item.label}</div>
      <div className="text-xs leading-snug" style={{ color: inkSoft }}>{item.sub}</div>
    </div>
  );
  return (
    <Frame kicker="Eigene Darstellung" title={caption} note={note}>
      <div className="px-4 pb-4 pt-3">
        <div className="flex items-start justify-between gap-4">{end('l', links)}{end('r', rechts)}</div>
        <div className="relative mt-3 h-8" role="img" aria-label={`Skala von ${links.gamma} bis ${rechts.gamma}${mitte ? `, Markierung bei ${mitte.gamma}` : ''}`}>
          <div className="absolute inset-x-0 top-1/2 h-1.5 -translate-y-1/2 rounded-full" style={{ background: `linear-gradient(90deg, ${teal}, ${accent} 50%, ${pink})` }} />
          {[0, 50, 100].map(at => (
            <span key={at} className="absolute top-1/2 size-3.5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2" style={{ left: `${at}%`, background: 'var(--color-bg-card)', borderColor: at === 0 ? teal : at === 100 ? pink : accent }} />
          ))}
        </div>
        <div className="relative h-5 text-xs tabular-nums" style={{ color: inkSoft }}>
          <span className="absolute left-0">0</span>
          {mitte && <span className="absolute left-1/2 -translate-x-1/2 whitespace-nowrap">{mitte.gamma} · {mitte.label}</span>}
          <span className="absolute right-0">1</span>
        </div>
      </div>
    </Frame>
  );
}

/* ---------- Bertrand: Nachfrage nach dem Preisverhältnis (eigene Darstellung) ---------- */

export function NachfrageStrahl() {
  const zones = [
    { key: 'billiger', head: 'p₁ kleiner p₂', sub: 'Unternehmen 1 bedient die gesamte Nachfrage', share: 100, tone: accent },
    { key: 'gleich', head: 'p₁ = p₂', sub: 'Nachfrage wird hälftig geteilt', share: 50, tone: purple },
    { key: 'teurer', head: 'p₁ größer p₂ oder p₁ größer a', sub: 'Unternehmen 1 erhält keine Nachfrage', share: 0, tone: muted },
  ];
  return (
    <Frame kicker="Eigene Darstellung" title="Wie viel der Nachfrage erhält Unternehmen 1?" note="Verdichtung der Fallunterscheidung von Folie 201; die Balken zeigen Anteile an der zulässigen Nachfrage (a − p)/b, keine gedruckten Zahlenwerte.">
      <div className="grid gap-3 p-4 sm:grid-cols-3">
        {zones.map(z => (
          <div key={z.key} className="flex flex-col gap-2">
            <div className="text-sm font-semibold text-foreground">{z.head}</div>
            <div className="h-2.5 w-full overflow-hidden rounded-full" style={{ background: 'var(--color-bg-elevated)' }} role="img" aria-label={`Anteil an der Nachfrage: ${z.share} Prozent`}>
              <div className="h-full rounded-full" style={{ width: `${z.share}%`, background: z.tone }} />
            </div>
            <div className="flex items-baseline justify-between gap-2 text-xs" style={{ color: inkSoft }}>
              <span>{z.sub}</span>
              <span className="font-semibold tabular-nums" style={{ color: ink }}>{z.share} %</span>
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* ---------- Kursroute: Gliederung des Skripts und vorliegende Teile ---------- */

const route = [
  { part: 'I', title: 'Theorie der Industrieökonomik', chapters: [
    [1, 'Einführung', '1'], [2, 'Propädeutik', '1'], [3, 'Vollkommene Konkurrenz', '1–2'], [4, 'Monopol', '2–3'],
    [5, 'Preisdiskriminierung', '3'], [6, 'Monopolistische Konkurrenz', '4'], [7, 'Oligopol: Einführung', '4'],
    [8, 'Cournot', '5'], [9, 'Spieltheorie', '6'], [10, 'Produktdifferenzierung', '7'], [11, 'Stackelberg', '7'],
    [12, 'Preiskampf', '7–8'],
  ] },
  { part: 'II', title: 'Praktische Fragen', chapters: [
    [13, 'Produktwettbewerb und Marktzutritt', '9'], [14, 'Zweiseitige Märkte', '9 · a–d'], [15, 'Forschung und Entwicklung', null],
  ] },
  { part: 'III', title: 'Wettbewerbsbeschränkungen und -politik', chapters: [
    [16, 'Wettbewerbsbeschränkungen', null], [17, 'Wettbewerbspolitik', null],
  ] },
];

function teileVon(teil) {
  const [range] = teil.split('·');
  const [von, bis = von] = range.trim().split('–').map(Number);
  return Array.from({ length: bis - von + 1 }, (_, i) => von + i);
}

export function Kursroute({ current }) {
  return (
    <Frame kicker="Orientierung" title="Kursroute: 17 Kapitel, neun vorliegende Teile" note="Gliederung nach den Folien 2–5 aus Teil 1. Die Zuordnung zu den Teilen folgt den vorliegenden Topics dieses Moduls; Kapitel ohne Teilangabe sind angekündigt, aber noch nicht als Skript vorhanden.">
      <div className="grid gap-x-8 gap-y-5 p-4 md:grid-cols-2">
        {[route.slice(0, 1), route.slice(1)].map((column, c) => (
          <div key={c} className="grid content-start gap-5">
            {column.map(block => (
              <div key={block.part} role="group" aria-label={`${block.part}. ${block.title}`} className="min-w-0">
                <div className="mb-1.5 flex items-baseline gap-2 border-b border-border pb-1.5">
                  <span className="text-sm font-semibold tabular-nums" style={{ color: pink }}>{block.part}.</span>
                  <span className="text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-muted-foreground">{block.title}</span>
                </div>
                <ol className="m-0 grid list-none gap-0.5 p-0">
                  {block.chapters.map(([nr, name, teil]) => {
                    const isCurrent = Boolean(current && teil && teileVon(teil).includes(Number(current)));
                    return (
                      <li key={nr} className="m-0 flex items-baseline gap-2 rounded-md px-2 py-1" style={{ background: isCurrent ? 'var(--color-accent-subtle)' : 'transparent' }} aria-current={isCurrent ? 'step' : undefined}>
                        <span className="w-5 shrink-0 text-right text-xs font-semibold tabular-nums" style={{ color: teil ? inkSoft : muted }}>{nr}</span>
                        <span className="min-w-0 flex-1 text-sm leading-snug" style={{ color: teil ? ink : muted, fontWeight: isCurrent ? 600 : 400 }}>{name}</span>
                        {teil ? (
                          <span className="shrink-0 whitespace-nowrap rounded px-1.5 text-[0.6875rem] font-semibold tabular-nums" style={{ color: isCurrent ? 'var(--color-on-accent-subtle)' : inkSoft, background: isCurrent ? 'transparent' : 'var(--color-bg-elevated)' }}>Teil {teil}</span>
                        ) : (
                          <span className="shrink-0 text-[0.6875rem] italic text-muted-foreground">angekündigt</span>
                        )}
                      </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </div>
        ))}
      </div>
    </Frame>
  );
}

/* ---------- Produktlebenszyklus · Nachbau Folie 228 ---------- */

// Kurvenpunkte aus dem 300-dpi-Raster der Quellabbildung (Folie 228, PDF-Seite 5)
// spaltenweise abgetastet; Pixelkoordinaten, keine ökonomischen Messwerte.
const plc = {
  R: [[150, 661], [210, 654], [240, 641], [270, 623], [300, 602], [330, 579], [360, 551], [390, 511], [420, 468], [450, 424], [480, 387], [510, 360], [540, 338], [570, 319], [600, 306], [630, 292], [660, 283], [690, 276], [720, 272], [780, 270], [840, 271], [900, 278], [960, 290], [1020, 313], [1080, 344], [1130, 374]],
  q: [[150, 662], [210, 661], [240, 655], [270, 644], [300, 629], [330, 612], [360, 594], [390, 567], [420, 537], [450, 503], [480, 469], [510, 444], [540, 422], [570, 405], [600, 391], [630, 380], [660, 370], [720, 358], [780, 353], [840, 354], [900, 356], [960, 364], [1020, 379], [1080, 400], [1150, 434]],
  p: [[155, 376], [210, 376], [270, 379], [330, 388], [420, 403], [480, 418], [540, 440], [600, 464], [660, 479], [720, 485], [780, 488], [840, 485], [900, 484], [960, 492], [1020, 506], [1080, 521], [1125, 528]],
  n: [[955, 660], [1000, 648], [1050, 609], [1110, 550], [1170, 451], [1200, 393], [1228, 328]],
};

function smooth(points) {
  let d = `M ${points[0][0]} ${points[0][1]}`;
  for (let i = 0; i < points.length - 1; i++) {
    const p0 = points[i - 1] ?? points[i];
    const p1 = points[i];
    const p2 = points[i + 1];
    const p3 = points[i + 2] ?? p2;
    const c1 = [p1[0] + (p2[0] - p0[0]) / 6, p1[1] + (p2[1] - p0[1]) / 6];
    const c2 = [p2[0] - (p3[0] - p1[0]) / 6, p2[1] - (p3[1] - p1[1]) / 6];
    d += ` C ${c1[0].toFixed(1)} ${c1[1].toFixed(1)} ${c2[0].toFixed(1)} ${c2[1].toFixed(1)} ${p2[0]} ${p2[1]}`;
  }
  return d;
}

function chevron(x0, x1, y0, y1, first) {
  const m = (y0 + y1) / 2;
  const t = 16;
  return `${x0},${y0} ${x1},${y0} ${x1 + t},${m} ${x1},${y1} ${x0},${y1} ${first ? x0 : x0 + t},${m}`;
}

const banners = [
  { y0: 62, y1: 112, segs: [[195, 588, 'maximale Zahlungsbereitschaft a steigt'], [592, 1188, 'maximale Zahlungsbereitschaft a sinkt']], tone: accent },
  { y0: 120, y1: 180, segs: [[195, 772, 'Größe des Marktes 1/b steigt'], [776, 1188, 'Größe des Marktes 1/b geht zurück']], tone: teal },
  { y0: 188, y1: 244, segs: [[195, 424, 'Preiselastizität e fällt'], [428, 1188, 'Preiselastizität e steigt']], tone: orange },
];
const phases = [[148, 400, 'Einführung'], [400, 580, 'Wachstum'], [580, 770, 'Reife'], [770, 955, 'Sättigung'], [955, 1200, 'Rückgang']];

export function Produktlebenszyklus() {
  const uid = `plc-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <Frame labelId={`${uid}-t`} kicker="Folie 228 · Nachbau" title="Exkurs: Produktlebenszyklus" note="Quelle der Folie: Münter, 2021, S. 76. Schematischer Nachbau der gescannten Abbildung; Kurvenverläufe aus dem Quellraster abgetastet, Achsen ohne Skala wie im Original.">
      <ReadingWindow drawing className="overflow-x-auto p-4" role="region" aria-labelledby={`${uid}-t`} tabIndex={0}>
        <svg viewBox="0 0 1400 735" className="block h-auto w-full" style={{ minWidth: 640 }} role="img" aria-labelledby={`${uid}-t`} aria-describedby={`${uid}-d`}>
          <desc id={`${uid}-d`}>
            Zeitachse mit den Phasen Einführung, Wachstum, Reife, Sättigung und Rückgang. Drei Pfeilbänder: maximale Zahlungsbereitschaft a steigt bis etwa zum Ende der Wachstumsphase und sinkt danach; Größe des Marktes 1/b steigt bis etwa zum Ende der Reife und geht danach zurück; Preiselastizität e fällt in der Einführung und steigt ab der frühen Wachstumsphase. Erlöse R (durchgezogen) und Menge q (gestrichelt) steigen s-förmig, erreichen in Reife und Sättigung ihr Maximum und fallen im Rückgang. Der Preis p (gepunktet) startet hoch, sinkt bis zur Reife, verläuft in der Sättigung fast flach und sinkt im Rückgang weiter. Im Rückgang steigt die gepunktete Kurve eines Nachfolgeprodukts steil an.
          </desc>
          <defs>
            <marker id={`${uid}-arr`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill={ink} /></marker>
          </defs>
          {phases.slice(1).map(([x]) => <line key={x} x1={x} y1={58} x2={x} y2={712} stroke={muted} strokeWidth={1.5} strokeDasharray="2 7" />)}
          {banners.map(b => b.segs.map(([x0, x1, label], i) => (
            <g key={label}>
              <polygon points={chevron(x0, x1, b.y0, b.y1, i === 0)} fill={b.tone} fillOpacity={i === 0 ? 0.14 : 0.07} stroke={b.tone} strokeOpacity={0.55} strokeWidth={1.5} />
              <text x={(x0 + x1) / 2 + 8} y={(b.y0 + b.y1) / 2 + 9} textAnchor="middle" fontSize={25} fill={ink} fontWeight={500}>{label}</text>
            </g>
          )))}
          <line x1={148} y1={662} x2={1338} y2={662} stroke={ink} strokeWidth={2.5} markerEnd={`url(#${uid}-arr)`} />
          <line x1={148} y1={662} x2={148} y2={22} stroke={ink} strokeWidth={2.5} markerEnd={`url(#${uid}-arr)`} />
          {['Erlöse R,', 'Preise p,', 'Menge q'].map((t, i) => <text key={t} x={134} y={34 + i * 30} textAnchor="end" fontSize={23} fill={inkSoft}>{t}</text>)}
          <text x={1350} y={700} textAnchor="end" fontSize={24} fill={inkSoft}>Zeit</text>
          {phases.map(([a, b, name]) => <text key={name} x={(a + b) / 2} y={700} textAnchor="middle" fontSize={25} fontWeight={650} fill={ink}>{name}</text>)}
          <path d={smooth(plc.n)} fill="none" stroke={muted} strokeWidth={3} strokeDasharray="3 7" strokeLinecap="round" />
          <path d={smooth(plc.p)} fill="none" stroke={orange} strokeWidth={4} strokeDasharray="2 8" strokeLinecap="round" />
          <path d={smooth(plc.q)} fill="none" stroke={teal} strokeWidth={4} strokeDasharray="16 9" />
          <path d={smooth(plc.R)} fill="none" stroke={accent} strokeWidth={4.5} />
          <text x={1000} y={338} fontSize={28} fontWeight={650} fill={accent}>R</text>
          <text x={1000} y={412} fontSize={28} fontWeight={650} fill={teal}>q</text>
          <text x={1000} y={474} fontSize={28} fontWeight={650} fill={orange}>p</text>
          <text x={1236} y={398} fontSize={23} fill={inkSoft}>Nachfolge-</text>
          <text x={1236} y={426} fontSize={23} fill={inkSoft}>produkt</text>
        </svg>
      </ReadingWindow>
      <dl className="grid gap-x-6 gap-y-1 border-t border-border px-4 py-3 text-xs sm:grid-cols-4" style={{ color: inkSoft }}>
        {[['R', 'Erlöse · durchgezogen', accent], ['q', 'Menge · gestrichelt', teal], ['p', 'Preis · gepunktet', orange], ['—', 'Nachfolgeprodukt · fein gepunktet', muted]].map(([k, v, c]) => (
          <div key={v} className="flex items-baseline gap-2"><dt className="font-semibold" style={{ color: c }}>{k}</dt><dd className="m-0">{v}</dd></div>
        ))}
      </dl>
    </Frame>
  );
}

/* ---------- Vier Ausrichtungen der Preispolitik (Folien 226–230) ---------- */

const linsen = [
  { nr: 'i', name: 'Kosten\u00adorientiert', folie: '226', frage: 'Wie tief kann der Angebotspreis sinken, damit das Unternehmen noch überleben kann?', vwl: 'Grenzkosten bzw. Durchschnittskosten.', bwl: 'Selbstkosten (alle Kosten ohne Gewinnzuschlag).' },
  { nr: 'ii', name: 'Nachfrage\u00adorientiert', folie: '227', frage: 'Was gibt der Markt „her“?', vwl: 'Die Nachfrage-/Preis-Absatz-Funktion ist die entscheidende Größe.', bwl: 'Die Reaktion des Marktes auf verschiedene Preise wird getestet, um sich an den erfolgversprechendsten Preis heranzutasten. Preise verändern sich oft während des Produktlebenszyklus.' },
  { nr: 'iii', name: 'Wettbewerbs\u00adorientiert', folie: '229', frage: 'Ähnlich wie nachfrageorientiert („Was gibt der Markt her?“), Fokus aber auf dem Preissetzungsverhalten der Konkurrenz.', vwl: 'Gefahr eines ruinösen Wettbewerbs, zumindest verfehlt man Überschussgewinne (Bertrand-Modell). Das Modell der vollkommenen Konkurrenz verhindert Preissenkungen und Preiserhöhungen.', bwl: 'Ohne USP können Preise nicht willkürlich gesetzt werden.' },
  { nr: 'iv', name: 'Kunden\u00adorientiert', folie: '230', frage: 'Welche Kunden werden angesprochen und welchen Preis sind diese bereit zu zahlen? Spezifischer als nachfrageorientiert, da auf Kundengruppen gezielt wird.', vwl: 'Reservationspreis und die Möglichkeit zur Preisdiskriminierung; evtl. auch „monopolistischer Preissetzungsspielraum“.', bwl: 'Marktforschung. Die PAF kann man sich gut als Ergebnis einer Marktstudie vorstellen.' },
];

export function PreispolitikLinsen() {
  return (
    <Frame kicker="Übersicht · Folien 225–230" title="Vier Ausrichtungen, jeweils zwei Blickwinkel" note="Gegenüberstellung der Folieninhalte in Quellreihenfolge i–iv; Formulierungen sprachlich geglättet, Aussagen unverändert.">
      <div className="hidden grid-cols-[minmax(9rem,0.9fr)_1.3fr_1.2fr_1.2fr] gap-px border-b border-border px-4 pb-2 pt-3 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-muted-foreground md:grid">
        <span>Ausrichtung</span><span>Leitfrage („Wichtig“)</span><span>Volkswirtschaftlich</span><span>Betriebswirtschaftlich</span>
      </div>
      <ol className="m-0 list-none p-0">
        {linsen.map((l, i) => (
          <li key={l.nr} className="m-0 grid gap-x-4 gap-y-2 px-4 py-3.5 md:grid-cols-[minmax(9rem,0.9fr)_1.3fr_1.2fr_1.2fr]" style={{ borderTop: i ? '1px solid var(--color-border)' : 'none' }}>
            <div className="flex items-baseline gap-2">
              <span className="w-7 shrink-0 text-lg font-semibold italic leading-none" style={{ color: pink }}>{l.nr}</span>
              <span>
                <span className="block text-sm font-semibold text-foreground">{l.name}</span>
                <span className="text-[0.6875rem] tabular-nums text-muted-foreground">Folie {l.folie}</span>
              </span>
            </div>
            <p className="m-0 text-sm leading-snug text-foreground"><span className="mr-1 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-muted-foreground md:hidden">Leitfrage</span>{l.frage}</p>
            <p className="m-0 text-sm leading-snug" style={{ color: inkSoft }}><span className="mr-1 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] md:hidden" style={{ color: accent }}>VWL</span>{l.vwl}</p>
            <p className="m-0 text-sm leading-snug" style={{ color: inkSoft }}><span className="mr-1 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] md:hidden" style={{ color: teal }}>BWL</span>{l.bwl}</p>
          </li>
        ))}
      </ol>
    </Frame>
  );
}

/* ---------- Zweiseitiger Markt: Kreditkarten (eigene Darstellung, Folie 235) ---------- */

export function KreditkartenMarkt() {
  const uid = `kk-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const node = (x, w, label, sub, tone, sub2) => (
    <g>
      <rect x={x - w / 2} y={150} width={w} height={92} rx={16} fill={tone} fillOpacity={0.1} stroke={tone} strokeWidth={2} />
      <text x={x} y={sub2 ? 182 : 190} textAnchor="middle" fontSize={label.length > 12 ? 18 : 21} fontWeight={650} fill={ink}>{label}</text>
      <text x={x} y={sub2 ? 206 : 218} textAnchor="middle" fontSize={16} fill={inkSoft}>{sub}</text>
      {sub2 && <text x={x} y={226} textAnchor="middle" fontSize={14} fill={muted}>{sub2}</text>}
    </g>
  );
  return (
    <Frame labelId={`${uid}-t`} kicker="Eigene Darstellung nach Folie 235" title="Kreditkarten: zwei Gruppen, ein Intermediär">
      <ReadingWindow drawing className="overflow-x-auto p-4" role="region" aria-labelledby={`${uid}-t`} tabIndex={0}>
        <svg viewBox="0 0 760 390" className="mx-auto block h-auto w-full" style={{ minWidth: 520, maxWidth: 760 }} role="img" aria-labelledby={`${uid}-t`} aria-describedby={`${uid}-d`}>
          <desc id={`${uid}-d`}>Händler links, Kreditkartenunternehmen als Intermediär in der Mitte, Kunden rechts. Händler führen einen Teil des Preises an das Kreditkartenunternehmen ab. Oberer Bogen von den Kunden zu den Händlern: Je mehr Kunden die Karte haben, desto eher akzeptieren Händler sie. Unterer Bogen von den Händlern zu den Kunden: Je mehr Händler die Karte akzeptieren, desto mehr Kunden legen sie sich zu.</desc>
          <defs>
            {[['a', accent], ['teal', teal], ['m', muted]].map(([k, c]) => (
              <marker key={k} id={`${uid}-${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill={c} /></marker>
            ))}
          </defs>
          {node(120, 196, 'Händler', 'akzeptieren Karten', accent)}
          {node(380, 252, 'Kreditkartenunternehmen', 'Intermediär', pink, 'z. B. MasterCard, Visa')}
          {node(640, 196, 'Kunden', 'besitzen Karten', teal)}
          <line x1={220} y1={196} x2={250} y2={196} stroke={muted} strokeWidth={2} markerEnd={`url(#${uid}-m)`} />
          <path d="M 630 146 C 570 72, 190 72, 130 146" fill="none" stroke={teal} strokeWidth={2.5} markerEnd={`url(#${uid}-teal)`} />
          <text x={380} y={38} textAnchor="middle" fontSize={17} fill={ink}>Mehr Kunden mit der Karte</text>
          <text x={380} y={60} textAnchor="middle" fontSize={17} fill={inkSoft}>→ Händler akzeptieren sie eher</text>
          <path d="M 130 246 C 190 320, 570 320, 630 246" fill="none" stroke={accent} strokeWidth={2.5} markerEnd={`url(#${uid}-a)`} />
          <text x={380} y={346} textAnchor="middle" fontSize={17} fill={ink}>Mehr akzeptierende Händler</text>
          <text x={380} y={368} textAnchor="middle" fontSize={17} fill={inkSoft}>→ mehr Kunden legen sich die Karte zu</text>
          <text x={236} y={140} textAnchor="middle" fontSize={14} fill={muted}>führen Teil des Preises ab</text>
        </svg>
      </ReadingWindow>
      <p className="border-t border-border px-4 py-2.5 text-sm" style={{ color: inkSoft }}>
        <strong className="text-foreground">Fazit der Folie:</strong> Es gibt eine Interdependenz zwischen den Entscheidungen der Marktteilnehmer, die über die reine Preisentscheidung hinausgeht.
      </p>
    </Frame>
  );
}

/* ---------- Netzwerkeffekte: Systematik (Folien 236–239) ---------- */

function Glyph({ kind }) {
  // direkt: Schleife innerhalb einer Gruppe · indirekt: Pfeile zwischen zwei Gruppen
  return kind === 'direkt' ? (
    <svg viewBox="0 0 64 40" width="64" height="40" aria-hidden="true">
      <circle cx="20" cy="20" r="13" fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="1.6" />
      {[[14, 16], [24, 14], [20, 25]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="2.6" fill={accent} />)}
      <path d="M 36 12 C 52 6, 56 32, 37 28" fill="none" stroke={accent} strokeWidth="1.8" />
      <path d="M 37 28 l 5 -4 M 37 28 l 6 2" stroke={accent} strokeWidth="1.8" fill="none" />
    </svg>
  ) : (
    <svg viewBox="0 0 64 40" width="64" height="40" aria-hidden="true">
      <circle cx="12" cy="20" r="10" fill={accent} fillOpacity="0.14" stroke={accent} strokeWidth="1.6" />
      <circle cx="52" cy="20" r="10" fill={teal} fillOpacity="0.14" stroke={teal} strokeWidth="1.6" />
      <path d="M 23 15 L 41 15 m -4 -3 l 4 3 l -4 3" fill="none" stroke={inkSoft} strokeWidth="1.6" />
      <path d="M 41 25 L 23 25 m 4 -3 l -4 3 l 4 3" fill="none" stroke={inkSoft} strokeWidth="1.6" />
    </svg>
  );
}

function Kette({ steps, tone }) {
  return (
    <ol className="m-0 flex list-none flex-wrap items-center gap-1 p-0">
      {steps.map((s, i) => (
        <li key={s} className="m-0 flex items-center gap-1">
          {i > 0 && <span aria-hidden="true" style={{ color: muted }}>→</span>}
          <span className="rounded-md px-1.5 py-0.5 text-xs" style={{ background: `color-mix(in srgb, ${tone} 11%, transparent)`, color: ink }}>{s}</span>
        </li>
      ))}
    </ol>
  );
}

export function NetzwerkeffekteSystematik() {
  const pos = 'var(--color-success)';
  const neg = 'var(--color-error)';
  return (
    <Frame kicker="Eigene Darstellung nach Folien 236–239" title="Netzwerkeffekte: von der Unterscheidung bis zu den zwei Externalitäten" note="Beispiele und Kausalketten inhaltlich unverändert nach den Folien 237–239; die Anordnung als Systematik ist eine eigene Verdichtung.">
      <div className="grid gap-px md:grid-cols-2" style={{ background: 'var(--color-border)' }}>
        <div className="flex gap-3 p-4" style={{ background: 'var(--color-bg-card)' }}>
          <Glyph kind="direkt" />
          <div className="min-w-0">
            <div className="text-sm font-semibold text-foreground">a · Direkte Netzwerkeffekte</div>
            <p className="m-0 mt-1 text-sm leading-snug" style={{ color: inkSoft }}>Wirkung der Anzahl einer Nutzergruppe auf die Mitglieder <em>dieser</em> Gruppe – direkte Interaktion innerhalb eines Netzwerks.</p>
            <p className="m-0 mt-1.5 text-xs" style={{ color: muted }}>Beispiel: Social-Media-Plattform, Ziel möglichst große Reichweite.</p>
          </div>
        </div>
        <div className="flex gap-3 p-4" style={{ background: 'var(--color-bg-card)' }}>
          <Glyph kind="indirekt" />
          <div className="min-w-0">
            <div className="text-sm font-semibold text-foreground">b · Indirekte Netzwerkeffekte</div>
            <p className="m-0 mt-1 text-sm leading-snug" style={{ color: inkSoft }}>Zwischen zwei Netzwerken: Der Nutzen einer Gruppe steigt, wenn eine <em>andere</em> Gruppe das Netzwerk nutzt. Weil Neue sie nicht berücksichtigen: externe Effekte.</p>
            <p className="m-0 mt-1.5 text-xs" style={{ color: muted }}>Standardbeispiel: Windows – Anwender und Entwickler.</p>
          </div>
        </div>
      </div>
      <div className="border-t border-border px-4 pb-1 pt-3 text-[0.6875rem] font-semibold uppercase tracking-[0.08em] text-muted-foreground">Indirekte Netzwerkeffekte · zwei Externalitäten (Folie 239)</div>
      <div className="grid gap-4 p-4 pt-2 md:grid-cols-2">
        {[
          { name: 'Marktgrößenexternalität', what: 'die pure Anzahl der Mitglieder der einen Gruppe', plus: ['Mehr Unternehmen', 'höherer Wettbewerb', 'niedrigere Preise', 'gut für die Konsumenten'], minus: ['Mehr Kunden', 'Überfüllung', 'schlechter Ruf', 'schlecht für die Konsumenten'] },
          { name: 'Sortierungsexternalität', what: 'die Zusammensetzung der einen Gruppe', plusText: 'St. Moritz wird durch den Zuzug reicher Menschen aufgewertet (aus Sicht der zweiten Nutzergruppe).', minusText: 'Der Nutzen alteingesessener Einwohner der Altstadt sinkt durch den Zuzug wohlhabender Paare.' },
        ].map(e => (
          <div key={e.name} className="min-w-0 rounded-lg border border-border p-3" style={{ background: 'var(--learning-card-bg-soft)' }}>
            <div className="text-sm font-semibold text-foreground">{e.name}</div>
            <p className="m-0 mb-2.5 mt-0.5 text-xs" style={{ color: inkSoft }}>Wirkt (unbeabsichtigt) über {e.what}.</p>
            <div className="grid gap-2">
              <div className="flex gap-2"><span className="mt-0.5 shrink-0 rounded px-1.5 text-[0.6875rem] font-semibold" style={{ color: 'var(--color-on-success-subtle)', background: 'var(--color-success-subtle)' }}>positiv</span>{e.plus ? <Kette steps={e.plus} tone={pos} /> : <span className="text-xs" style={{ color: ink }}>{e.plusText}</span>}</div>
              <div className="flex gap-2"><span className="mt-0.5 shrink-0 rounded px-1.5 text-[0.6875rem] font-semibold" style={{ color: 'var(--color-on-error-subtle)', background: 'var(--color-error-subtle)' }}>negativ</span>{e.minus ? <Kette steps={e.minus} tone={neg} /> : <span className="text-xs" style={{ color: ink }}>{e.minusText}</span>}</div>
            </div>
          </div>
        ))}
      </div>
    </Frame>
  );
}
