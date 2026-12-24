import { ReadingGraphic } from '@/components/learning/visuals/ReadingWindow.jsx';
// Kapitel 1–3: eigene didaktische Visualisierungen (Data Science).
import { useState } from 'react';
import { LabFigure, Segmented, Readout } from './LabKit.jsx';
import { de } from './stat.js';

/* ------------------------------------------------------------------ */
/* Kapitel 1 · Vom beobachteten Unterschied zur Modellfrage             */
/* ------------------------------------------------------------------ */
const SIM = [
  ['−4,3', 30, true], ['−3,4', 250, true], ['−2,6', 620], ['−1,7', 1380], ['−0,9', 1910], ['0', 2370],
  ['0,9', 2020], ['1,7', 1380], ['2,6', 620], ['3,4', 210, true], ['4,3', 30, true],
];

export function ModelDenkweg() {
  const max = 2370;
  const bw = 26;
  const total = SIM.reduce((s, r) => s + r[1], 0);
  const tails = SIM.filter((r) => r[2]).reduce((s, r) => s + r[1], 0);
  return (
    <LabFigure
      title="Der Denkweg des Moduls in vier Schritten"
      tags={['quelle']}
      lead="Das Einstiegsbeispiel enthält schon die ganze Logik späterer Kapitel: Ein beobachteter Unterschied wird mit dem verglichen, was ein Modell ohne Unterschied zufällig hervorbringen würde."
      summary="Beobachtet: +3 Wörter. Unter „kein Unterschied“ erreichen nur 0,0474 der Simulationen mindestens 3 Wörter Differenz – eher selten, aber kein Beweis."
      source="Folien 16–20 · Kapitel 1. Histogramm: auf 10 gerundete Ablesewerte von Folie 18; der Randanteil daraus (Herleitung) liegt nahe an den gedruckten 0,0474."
    >
      <div className="dsl-routes" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(13rem, 1fr))' }}>
        <div className="dsl-route">
          <h4>1 · Beobachten</h4>
          <p style={{ margin: 0, fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>Koffein <b style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-primary)' }}>12,25</b> · Schlaf <b style={{ fontFamily: 'var(--font-mono)', color: 'var(--color-text-primary)' }}>15,25</b> Wörter im Mittel</p>
          <p style={{ margin: '0.5rem 0 0', fontFamily: 'var(--font-mono)', fontSize: 'var(--font-size-lg)', fontWeight: 650 }}>Δ = +3</p>
        </div>
        <div className="dsl-route">
          <h4>2 · Gegenmodell</h4>
          <p style={{ margin: 0, fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>Annahme: <b style={{ color: 'var(--color-text-primary)' }}>kein Unterschied</b> zwischen den Behandlungen. Simulationen zeigen, welche Differenzen trotzdem zufällig auftreten.</p>
        </div>
        <div className="dsl-route">
          <h4>3 · Anteil ablesen</h4>
          <ReadingGraphic className="dsl-svg" viewBox={`0 0 ${SIM.length * bw + 8} 92`} role="img" aria-label="Simulierte Mittelwertdifferenzen mit hervorgehobenen Rändern ab plus minus 3 Wörtern">
            {SIM.map(([k, v, tail], i) => (
              <rect key={k} x={4 + i * bw} y={74 - (v / max) * 66} width={bw - 3} height={(v / max) * 66} rx="2" fill={tail ? 'var(--color-module-orange)' : 'var(--color-module-blue)'} opacity={tail ? 1 : 0.45} />
            ))}
            <line className="dsl-axis" x1="2" x2={SIM.length * bw + 6} y1="74.5" y2="74.5" />
            <text x={4 + 5 * bw + bw / 2} y="88" textAnchor="middle" className="dsl-t-mono" style={{ fontSize: 10 }}>0</text>
            <text x={4 + 9 * bw + bw / 2} y="88" textAnchor="middle" className="dsl-t-mono" style={{ fontSize: 10 }}>+3</text>
            <text x={4 + 1 * bw + bw / 2} y="88" textAnchor="middle" className="dsl-t-mono" style={{ fontSize: 10 }}>−3</text>
          </ReadingGraphic>
          <p style={{ margin: '0.35rem 0 0', fontSize: 'var(--font-size-sm)' }}><b style={{ fontFamily: 'var(--font-mono)' }}>0,0474</b> <span style={{ color: 'var(--color-text-secondary)' }}>der Simulationen mit |Δ| ≥ 3 (gedruckt); abgelesen {tails} von {de(total, 0)} ≈ {de(tails / total, 3)}</span></p>
        </div>
        <div className="dsl-route">
          <h4>4 · Vorläufig einordnen</h4>
          <p style={{ margin: 0, fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>Unter der Annahme ohne Unterschied ist das Ergebnis <b style={{ color: 'var(--color-text-primary)' }}>eher ungewöhnlich</b>. Ein Beweis ist es nicht – Zufall bleibt möglich. In Kapitel 6 heißt diese Idee <b style={{ color: 'var(--color-text-primary)' }}>p-Wert</b>.</p>
        </div>
      </div>
    </LabFigure>
  );
}

/* ------------------------------------------------------------------ */
/* Kapitel 2 · Simpson-Paradoxon: Mechanismus sichtbar machen           */
/* ------------------------------------------------------------------ */
// R-Datensatz UCBAdmissions (Zugelassene / Bewerbungen); die Quoten im Kapitel sind daraus gerundet.
const UCB = [
  { d: 'A', m: [512, 825], f: [89, 108] },
  { d: 'B', m: [353, 560], f: [17, 25] },
  { d: 'C', m: [120, 325], f: [202, 593] },
  { d: 'D', m: [138, 417], f: [131, 375] },
  { d: 'E', m: [53, 191], f: [94, 393] },
  { d: 'F', m: [22, 373], f: [24, 341] },
];

export function SimpsonLens() {
  const [view, setView] = useState('dept');
  const W = 720;
  const L = 70;
  const R = 24;
  const x = (p) => L + (p / 100) * (W - L - R);
  const rowH = 40;
  const sumM = UCB.reduce((s, r) => [s[0] + r.m[0], s[1] + r.m[1]], [0, 0]);
  const sumF = UCB.reduce((s, r) => [s[0] + r.f[0], s[1] + r.f[1]], [0, 0]);
  const rate = (a) => (a[0] / a[1]) * 100;
  const rad = (n) => 3 + Math.sqrt(n) * 0.42;
  const lowF = UCB.filter((r) => rate([r.m[0] + r.f[0], r.m[1] + r.f[1]]) < 40).reduce((s, r) => s + r.f[1], 0);
  const lowM = UCB.filter((r) => rate([r.m[0] + r.f[0], r.m[1] + r.f[1]]) < 40).reduce((s, r) => s + r.m[1], 0);
  const rows = view === 'dept' ? UCB : [];
  const H = view === 'dept' ? 34 + rows.length * rowH + 70 : 150;
  const aggY = view === 'dept' ? 34 + rows.length * rowH + 30 : 70;
  return (
    <LabFigure
      title="Warum die Gesamtquote kippt: Wer bewirbt sich wo?"
      tags={['quelle', 'herleitung', 'interaktiv']}
      lead="Jeder Kreis ist eine Bewerbergruppe, Position = Zulassungsquote, Fläche = Zahl der Bewerbungen. Schalte zwischen Gesamtsicht und Departments um."
      summary={`Gesamt: Männer ${de(rate(sumM), 1)} %, Frauen ${de(rate(sumF), 1)} %. Je Department liegen Frauen in A, B, D und F vorn. ${de((lowF / sumF[1]) * 100, 0)} % der Frauen-, aber nur ${de((lowM / sumM[1]) * 100, 0)} % der Männerbewerbungen gingen an Departments mit Gesamtquote unter 40 %.`}
      source="R-Datensatz UCBAdmissions (sechs größte Departments, Grundlage der Mosaikplots auf Folien 50–51). Gesamtquoten und Bewerbungsanteile: Herleitung. Folie 49 nennt für alle Bewerbungen 44 % bzw. 35 %."
    >
      <div className="dsl-controls">
        <Segmented label="Sicht" options={[{ value: 'agg', label: 'Gesamt' }, { value: 'dept', label: 'Je Department' }]} value={view} onChange={setView} />
      </div>
      <ReadingGraphic className="dsl-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Zulassungsquoten nach Geschlecht und Department, Kreisfläche proportional zu Bewerbungen">
        {[0, 20, 40, 60, 80, 100].map((p) => (
          <g key={p}>
            <line className="dsl-grid" x1={x(p)} x2={x(p)} y1="22" y2={H - 26} />
            <text x={x(p)} y={H - 8} textAnchor="middle" className="dsl-t-mono" style={{ fontSize: 11 }}>{`${p} %`}</text>
          </g>
        ))}
        <text x={L} y="12" className="dsl-t-strong">Zulassungsquote →</text>
        {rows.map((r, i) => {
          const cy = 46 + i * rowH;
          const rm = rate(r.m);
          const rf = rate(r.f);
          return (
            <g key={r.d}>
              <text x="8" y={cy + 4} className="dsl-t-strong">{`Dept. ${r.d}`}</text>
              <line x1={x(Math.min(rm, rf))} x2={x(Math.max(rm, rf))} y1={cy} y2={cy} stroke="var(--learning-axis-line)" strokeWidth="2" />
              <circle cx={x(rm)} cy={cy} r={rad(r.m[1])} fill="var(--color-module-blue)" opacity="0.55" stroke="var(--color-module-blue)" />
              <circle cx={x(rf)} cy={cy} r={rad(r.f[1])} fill="var(--color-module-orange)" opacity="0.55" stroke="var(--color-module-orange)" />
              {rf > rm && <text x={x(rf) + rad(r.f[1]) + 6} y={cy + 4} style={{ fontSize: 11, fill: 'var(--color-module-orange)', fontWeight: 600 }}>F vorn</text>}
            </g>
          );
        })}
        <g>
          <text x="8" y={aggY + 4} className="dsl-t-strong">Gesamt</text>
          <line x1={x(rate(sumF))} x2={x(rate(sumM))} y1={aggY} y2={aggY} stroke="var(--color-text-primary)" strokeWidth="2" />
          <circle cx={x(rate(sumM))} cy={aggY} r="9" fill="var(--color-module-blue)" />
          <circle cx={x(rate(sumF))} cy={aggY} r="9" fill="var(--color-module-orange)" />
          <text x={x(rate(sumM))} y={aggY - 14} textAnchor="middle" className="dsl-t-mono dsl-t-strong">{`M ${de(rate(sumM), 1)} %`}</text>
          <text x={x(rate(sumF))} y={aggY - 14} textAnchor="middle" className="dsl-t-mono dsl-t-strong">{`F ${de(rate(sumF), 1)} %`}</text>
        </g>
      </ReadingGraphic>
      <Readout items={[
        { label: 'Bewerbungen Männer / Frauen', value: `${de(sumM[1], 0)} / ${de(sumF[1], 0)}` },
        { label: 'Frauenbewerbungen in Depts. mit Quote unter 40 %', value: `${de((lowF / sumF[1]) * 100, 1)} %` },
        { label: 'Männerbewerbungen in Depts. mit Quote unter 40 %', value: `${de((lowM / sumM[1]) * 100, 1)} %` },
        { label: 'Kovariable', value: 'Department', decision: true },
      ]} />
    </LabFigure>
  );
}

/* ------------------------------------------------------------------ */
/* Kapitel 3 · mosaic-Formel und dplyr-Pipeline                        */
/* ------------------------------------------------------------------ */
const PARTS = [
  { code: 'analysiere', role: 'Befehl', q: 'Was soll der Computer für mich tun?', tone: 'var(--color-accent)' },
  { code: '(', plain: true },
  { code: 'y', role: 'abhängige Variable', q: 'y-Achse', tone: 'var(--color-module-orange)' },
  { code: ' ~ ', role: 'wird modelliert von', tone: 'var(--color-text-muted)', op: true },
  { code: 'x', role: 'unabhängige Variable', q: 'x-Achse', tone: 'var(--color-module-purple)' },
  { code: ' | ', role: 'gruppiert nach', tone: 'var(--color-text-muted)', op: true },
  { code: 'z', role: 'Bedingung', q: 'Gruppierung', tone: 'var(--color-module-teal)' },
  { code: ', data = ', plain: true },
  { code: 'meine_daten', role: 'Datensatz', q: 'Was muss der Computer wissen?', tone: 'var(--color-module-green)' },
  { code: ')', plain: true },
];

export function FormulaAnatomy() {
  return (
    <LabFigure
      title="Ein Befehl für (fast) alles: die mosaic-Formel zerlegt"
      tags={['quelle']}
      lead="Gelesen: „y wird modelliert von x, gruppiert nach den Stufen von z“. Die Farben verbinden jeden Formelteil mit seiner Rolle – in der Analyse und in der Grafik."
      summary="Befehl = was getan werden soll; Formel und data = was der Computer dafür wissen muss. Tilde ~ unter macOS: opt + n, senkrechter Strich |: opt + 7."
      source="Folien 76–78 · Kapitel 3."
    >
      <div style={{ overflowX: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.9rem', fontFamily: 'var(--font-mono)', fontSize: 'clamp(0.95rem, 2.4vw, 1.35rem)', minWidth: 'max-content', padding: '0.5rem 0 0.25rem' }}>
          {PARTS.map((p, i) => (p.plain ? (
            <span key={i} style={{ padding: '0.35rem 0', color: 'var(--color-text-muted)', whiteSpace: 'pre' }}>{p.code}</span>
          ) : (
            <span key={i} style={{ display: 'grid', justifyItems: 'center', gap: 6 }}>
              <span style={{ whiteSpace: 'pre', padding: p.op ? '0.35rem 0' : '0.35rem 0.55rem', borderRadius: 8, fontWeight: 650, color: 'var(--color-text-primary)', background: p.op ? 'transparent' : `color-mix(in srgb, ${p.tone} 14%, transparent)`, boxShadow: p.op ? 'none' : `inset 0 -3px 0 ${p.tone}` }}>{p.code}</span>
              <span style={{ fontFamily: 'var(--font-family)', fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', textAlign: 'center', width: p.op ? '5.5rem' : '7.5rem', lineHeight: 1.3 }}>
                <b style={{ display: 'block', color: p.op ? 'var(--color-text-muted)' : 'var(--color-text-primary)' }}>{p.role}</b>
                {p.q}
              </span>
            </span>
          )))}
        </div>
      </div>
    </LabFigure>
  );
}

const PIPE = [
  { fn: 'Alcohol', what: 'Ausgangsdaten', shape: '411 Zeilen × 3 Spalten', note: 'country, year, alcohol', start: true },
  { fn: 'filter(year == 2008)', what: 'Zeilen auswählen', shape: 'nur Beobachtungen aus 2008', note: '3 Spalten bleiben' },
  { fn: 'select(country, alcohol)', what: 'Spalten auswählen', shape: '2 Spalten', note: 'year entfällt' },
  { fn: 'arrange(alcohol)', what: 'Zeilen sortieren', shape: 'aufsteigend', note: 'Afghanistan 0.03 zuerst' },
  { fn: 'mutate(rang = rank(alcohol))', what: 'Spalte erzeugen', shape: '+ Spalte rang', note: 'Rang 1 = geringster Konsum' },
];

export function PipeFlow() {
  return (
    <LabFigure
      title="%>% heißt „und dann …“: was jeder Schritt mit der Tabelle macht"
      tags={['quelle']}
      lead="Die Befehle der Folien 89–93 als Fließband. filter wirkt auf Zeilen, select auf Spalten, arrange auf die Reihenfolge, mutate fügt eine Variable hinzu. (Auf den Folien sind arrange und mutate getrennte Ketten ab Alcohol.2008.)"
      summary="Zeilen: filter · Spalten: select · Reihenfolge: arrange · neue Variable: mutate."
      source="Folien 88–93 · Kapitel 3. 411 Einträge mit 3 Spalten laut View(Alcohol), Folie 88."
    >
      <ol style={{ listStyle: 'none', margin: 0, padding: 0, display: 'grid', gap: 'var(--space-2)' }}>
        {PIPE.map((p, i) => (
          <li key={p.fn} className="dsl-pipe-row">
            <code style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', padding: '0.5rem 0.65rem', borderRadius: 8, background: p.start ? 'var(--color-bg-elevated)' : 'color-mix(in srgb, var(--color-module-orange) 12%, transparent)', color: 'var(--color-text-primary)', fontWeight: 600, overflowWrap: 'anywhere' }}>
              {i > 0 && <span style={{ color: 'var(--color-module-orange)' }}>%&gt;% </span>}{p.fn}
            </code>
            <span style={{ fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)', lineHeight: 1.4 }}>
              <b style={{ color: 'var(--color-text-primary)' }}>{p.what}</b> → {p.shape} <span style={{ color: 'var(--color-text-muted)' }}>· {p.note}</span>
            </span>
          </li>
        ))}
      </ol>
    </LabFigure>
  );
}
