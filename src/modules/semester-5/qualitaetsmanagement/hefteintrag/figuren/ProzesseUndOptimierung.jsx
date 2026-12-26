// Heftfiguren zu Prozessen und Optimierung.
import { Fig, T, Box } from '@/components/learning/notebook/Zeichnen.jsx';
import { glocke, komma } from '@/components/learning/notebook/kurven.js';

export function Prozesskette({ title }) {
  return (
    <Fig title={title} w={720} h={114} max={940}
      label="Prozesskette: Lieferant, Grenze, Input, Tätigkeit, Output, Grenze, Kunde. Input und Output sind messbar, die Tätigkeit fügt Werte hinzu.">
      {pfeil => (
        <>
          <path d="M140 22 V108 M580 22 V108" className="ln strich" />
          <T x={140} y={15} a="middle" t="Grenze" /><T x={580} y={15} a="middle" t="Grenze" />
          <path d="M110 58 H166 M262 58 H294 M426 58 H456 M552 58 H606" className="ln" />
          {[166, 296, 456, 606].map(x => <path key={x} d={`M${x - 12} 58 H${x}`} className="ln" markerEnd={pfeil('ink')} />)}
          <Box x={2} y={36} w={108} h={44} t="Lieferant" tc="t-b" />
          <Box x={170} y={36} w={92} h={44} t="Input" tc="t-b" c="box-ton" />
          <Box x={300} y={28} w={126} h={60} t="Tätigkeit" tc="t-b" c="voll-ton" />
          <Box x={460} y={36} w={92} h={44} t="Output" tc="t-b" c="box-ton" />
          <Box x={610} y={36} w={108} h={44} t="Kunde" tc="t-b" />
          <T x={216} y={104} a="middle" t="messbar" />
          <T x={363} y={106} a="middle" t="fügt Werte hinzu" />
          <T x={506} y={104} a="middle" t="messbar" />
        </>
      )}
    </Fig>
  );
}

export function PdcaSdca({ title, pdca, sdca, pfeil: sprung }) {
  const cy = 142, r = 126;
  const rad = (cx, items, c, linie, pfeil) => {
    const pos = [[cx + 56, cy - 58], [cx + 56, cy + 46], [cx - 56, cy + 46], [cx - 56, cy - 58]];
    return (
      <g>
        <circle cx={cx} cy={cy} r={r} className={c} />
        <path d={`M${cx - r} ${cy} H${cx + r} M${cx} ${cy - r} V${cy + r}`} className="ln-hell" />
        {items.map(([k, t], i) => (
          <g key={k + i}>
            <T x={pos[i][0]} y={pos[i][1]} a="middle" c="t-xl t-b" t={k} />
            <T x={pos[i][0]} y={pos[i][1] + 22} a="middle" t={t.split(' · ').pop()} />
          </g>
        ))}
        <path d={`M${cx + 67} ${cy - 116} A134 134 0 0 1 ${cx + 126} ${cy - 46}`} className={linie} markerEnd={pfeil('ink')} />
        <path d={`M${cx - 67} ${cy + 116} A134 134 0 0 1 ${cx - 126} ${cy + 46}`} className={linie} markerEnd={pfeil('ink')} />
      </g>
    );
  };
  return (
    <Fig title={title} w={764} h={302} max={940}
      note="Nach S. 200 · F. 233. Drehsinn im Uhrzeigersinn, beginnend oben rechts."
      label="Zwei Kreise: PDCA mit Plan, Do, Check, Act geht zur Sicherung in den SDCA-Kreis mit Standardisieren, Do, Check, Act über.">
      {pfeil => (
        <>
          {rad(140, pdca, 'box-ton', 'ln', pfeil)}
          {rad(624, sdca, 'box-teal', 'ln', pfeil)}
          <path d="M288 142 H474" className="ln-ton dick" markerEnd={pfeil('ton')} />
          <T x={382} y={128} a="middle" c="t-l t-b" t={sprung} />
          <T x={140} y={294} a="middle" c="t-b" t="PDCA · verbessern" />
          <T x={624} y={294} a="middle" c="t-b" t="SDCA · sichern" />
        </>
      )}
    </Fig>
  );
}

export function SixSigma({ title }) {
  const X = z => 360 + z * 44;
  return (
    <Fig title={title} w={720} h={278} max={900}
      note="Glockenform und Grenzen maßstäblich in σ. Die Verschiebung um 1,5σ ist eine Modellannahme des Skripts."
      label="Normalverteilung um den Sollwert 0 mit Grenzen bei minus und plus 6 Sigma. Gestrichelt die um 1,5 Sigma verschobene Verteilung; zur näheren Grenze bleiben 4,5 Sigma, zur anderen 7,5 Sigma.">
      {pfeil => (
        <>
          <path d={`${glocke(X(-4), X(4), 209, 150, X(0), 44)}Z`} className="flaeche-blau" />
          <path d="M30 210 H700" className="ax" />
          {[-6, -3, 0, 1.5, 3, 6].map(z => (
            <g key={z}><path d={`M${X(z)} 210 v6`} className="ax" /><T x={X(z)} y={232} a="middle" t={z ? `${komma(z)}σ` : '0'} /></g>
          ))}
          <path d={`M${X(-6)} 212 V36 M${X(6)} 212 V36`} className="ln-err" />
          <T x={X(-6)} y={28} a="middle" c="t-b t-err" t="UG −6σ" />
          <T x={X(6)} y={28} a="middle" c="t-b t-err" t="OG +6σ" />
          <path d={glocke(X(-4), X(4), 209, 150, X(0), 44)} className="ln-blau" />
          <path d={glocke(X(-2.5), X(5.5), 209, 150, X(1.5), 44)} className="ln-pur strich" />
          <T x={318} y={84} a="end" c="t-b t-blau" t="kurzfristig um 0" />
          <T x={472} y={84} c="t-b t-pur" t="langfristig +1,5σ" />
          <T x={618} y={196} a="end" c="t-b t-pur" t="3,4 ppm" />
          <path d={`M${X(1.5)} 252 H${X(6) - 2}`} className="ln-pur" markerEnd={pfeil('pur')} />
          <path d={`M${X(1.5)} 252 H${X(-6) + 2}`} className="ln" markerEnd={pfeil('ink')} />
          <path d={`M${X(1.5)} 244 V260`} className="ln" />
          <T x={X(3.75)} y={272} a="middle" c="t-b t-pur" t="4,5σ" />
          <T x={X(-2.25)} y={272} a="middle" c="t-b" t="7,5σ" />
        </>
      )}
    </Fig>
  );
}

// anteile = [{ k, v, text }] in der Folge N, S, B, F
export function Leistungsband({ title, anteile }) {
  const art = { N: 'box-ok', S: 'box-blau', B: 'box-warn', F: 'box-err' };
  const vor = i => 6 + 7.08 * anteile.slice(0, i).reduce((s, a) => s + a.v, 0);
  const felder = anteile.map((a, i) => ({ ...a, x: vor(i), w: a.v * 7.08 }));
  const x = vor(anteile.length);
  return (
    <Fig title={title} w={720} h={126} max={940}
      note="Bandlängen maßstäblich zu den Minutenanteilen an 34.500 min."
      label={`Leistungsanteile des Abfüllprozesses: ${anteile.map(a => `${a.k} ${a.text}`).join(', ')}. N und S sind geplant und zu optimieren, B und F sind ungeplant und zu vermeiden.`}>
      {felder.map(f => (
        <g key={f.k}>
          <rect x={f.x} y="24" width={f.w - 2} height="50" className={art[f.k]} />
          <T x={f.x + f.w / 2 - 1} y={16} a="middle" c="t-b" t={f.k} />
          <T x={f.x + f.w / 2 - 1} y={54} a="middle" t={f.text} />
        </g>
      ))}
      <path d={`M6 80 V90 H${felder[2].x - 4} V80`} className="ln" />
      <path d={`M${felder[2].x} 80 V90 H${x - 2} V80`} className="ln-err" />
      <T x={felder[2].x / 2} y={110} a="middle" t="geplant → optimieren" />
      <T x={x - 2} y={110} a="end" c="t-b t-err" t="ungeplant → vermeiden" />
    </Fig>
  );
}

// Material- und Informationsfluss bei Schub (PPS) und Zug (Kanban).
export function SchubZug({ title }) {
  const stufen = ['Rohbearbeitung', 'Feinbearbeitung', 'Vormontage', 'Endmontage'];
  const X = i => 10 + i * 184;
  return (
    <Fig title={title} w={712} h={302} max={940}
      note="Vereinfacht nach S. 230–231 · F. 263–264. Rohmaterial, Zwischenpuffer, Fertiglager und Rückmeldungen nach oben sind weggelassen."
      label="Zwei Abläufe mit vier Stufen von Rohbearbeitung bis Endmontage. Klassische PPS: Die Zentrale gibt jeder Stufe vor, Material fließt nach rechts. Kanban: Die Zentrale gibt nur der Endmontage vor, jede Stufe meldet Bedarf nach links an die Vorstufe, Material fließt nach rechts.">
      {pfeil => [false, true].map(zug => {
        const y = zug ? 160 : 6;
        return (
          <g key={String(zug)}>
            <T x={10} y={y + 14} c="t-b" t={zug ? 'Kanban · Kundenauftrag zieht' : 'PPS · Plan schiebt'} />
            <Box x={zug ? 512 : 224} y={y} w={zug ? 190 : 478} h={26} t="zentrale Vorgabe" c="box-blau" />
            {stufen.map((s, i) => (
              <g key={s}>
                {!zug || i === 3 ? (
                  <path d={i === 0 ? `M224 ${y + 18} H190 V${y + 32} H74 V${y + 52}` : `M${X(i) + 64} ${y + 26} V${y + 52}`} className="ln-blau" markerEnd={pfeil('blau')} />
                ) : null}
                <Box x={X(i)} y={y + 57} w={128} h={40} t={s} c="box-ton" tc="t-b" />
                {i < 3 ? <path d={`M${X(i) + 128} ${y + 77} H${X(i + 1) - 4}`} className="ln-ok" markerEnd={pfeil('ok')} /> : null}
                {zug && i < 3 ? (
                  <path d={`M${X(i + 1) + 44} ${y + 97} V${y + 116} H${X(i) + 84} V${y + 102}`} className="ln-pur strich" markerEnd={pfeil('pur')} />
                ) : null}
              </g>
            ))}
            <T x={10} y={y + (zug ? 136 : 116)} t={zug ? 'Material → · Bedarfsmeldung ← (gestrichelt)' : 'Material → · Information kommt zentral von oben'} />
          </g>
        );
      })}
    </Fig>
  );
}
