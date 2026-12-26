// Heftfiguren zu QM-Systemen.
import { Fig, T, Box } from '@/components/learning/notebook/Zeichnen.jsx';

export function Prozessmodell({ title, l }) {
  return (
    <Fig title={title} w={764} h={312} max={960}
      note="Nach S. 178 · F. 198 und S. 313 · F. 365 (Modell nach ISO 9000:2005/9001:2008 im Skriptstand)."
      label="Prozessmodell: Forderungen der Kunden bzw. interessierten Parteien gehen als Eingabe in die Produktrealisierung, das Produkt geht an sie zurück. Innen ein Kreis aus Verantwortung der Leitung, Ressourcenmanagement, Produktrealisierung und Messung, Analyse, Verbesserung. Gestrichelt Informationswege.">
      {pfeil => (
        <>
          <rect x="4" y="30" width="126" height="272" rx="3" className="box" /><rect x="634" y="30" width="126" height="272" rx="3" className="box" />
          <T x={67} y={62} a="middle" c="t-b" t={l.parteien} /><T x={697} y={62} a="middle" c="t-b" t={l.parteien} />
          <T x={67} y={180} a="middle" t={l.forderungen} /><T x={697} y={150} a="middle" t={l.zufriedenheit} />
          <Box x={262} y={12} w={240} h={48} t={l.leitung} c="box-ton" tc="t-b" />
          <Box x={172} y={122} w={168} h={54} t={l.ressourcen} c="box-ton" tc="t-b" />
          <Box x={424} y={122} w={168} h={54} t={l.messung} c="box-ton" tc="t-b" />
          <Box x={262} y={244} w={240} h={52} t={l.realisierung} c="voll-ton" tc="t-b" />
          <path d="M260 44 C224 56 216 84 222 118" className="ln-ton dick" markerEnd={pfeil('ton')} />
          <path d="M222 178 C216 216 230 246 258 258" className="ln-ton dick" markerEnd={pfeil('ton')} />
          <path d="M504 258 C534 246 548 216 542 180" className="ln-ton dick" markerEnd={pfeil('ton')} />
          <path d="M542 120 C548 84 540 56 506 44" className="ln-ton dick" markerEnd={pfeil('ton')} />
          <T x={382} y={204} a="middle" c="t-b t-ton" t={l.mitte} />
          <path d="M132 284 H258" className="ln" markerEnd={pfeil('ink')} /><T x={192} y={276} a="middle" t={l.eingabe} />
          <path d="M504 284 H630" className="ln" markerEnd={pfeil('ink')} /><T x={572} y={276} a="middle" t={l.ergebnis} />
          <path d="M132 34 L257 26" className="ln strich" markerStart={pfeil('ink')} markerEnd={pfeil('ink')} />
          <path d="M632 149 H597" className="ln strich" markerEnd={pfeil('ink')} />
          <T x={194} y={18} a="middle" c="t-m" t="Information" />
        </>
      )}
    </Fig>
  );
}

export function DokuPyramide({ title, dach, ebenen }) {
  const k = y => (y - 34) * 0.98;
  const stufe = (a, b, c) => <path d={`M${300 - k(a)} ${a} H${300 + k(a)} L${300 + k(b)} ${b} H${300 - k(b)} Z`} className={c} />;
  return (
    <Fig title={title} w={604} h={320} max={760} note="Nach S. 316 · F. 368."
      label={`Dokumentationspyramide unter ${dach}: Spitze ${ebenen[0][0]}, Mitte ${ebenen[1][0]}, Basis ${ebenen[2][0]}. Nach unten steigt der Detaillierungsgrad, nach oben die Eignung zur externen Verteilung.`}>
      {pfeil => (
        <>
          <T x={300} y={18} a="middle" c="t-l t-b t-ton" t={dach} />
          {stufe(36, 126, 'voll-ton')}{stufe(132, 214, 'box-ton')}{stufe(220, 306, 'box')}
          {ebenen.map(([n, o], i) => (
            <T key={n} x={300} y={[100, 172, 260][i]} a="middle" t={[<tspan key="n" className="t-b">{n}</tspan>, o]} dy={17} />
          ))}
          <path d="M14 300 V40" className="ln" markerEnd={pfeil('ink')} /><T x={26} y={54} t={['extern', 'verteilbar']} />
          <path d="M590 40 V300" className="ln" markerEnd={pfeil('ink')} /><T x={578} y={54} a="end" t={['Detail', 'steigt']} />
        </>
      )}
    </Fig>
  );
}

// Zeilenumbruch an Wortgrenzen für schmale Kästchen.
function umbruch(text, max) {
  return text.split(' ').reduce((zeilen, wort) => {
    const letzte = zeilen[zeilen.length - 1];
    if (letzte && `${letzte} ${wort}`.length <= max) zeilen[zeilen.length - 1] = `${letzte} ${wort}`;
    else zeilen.push(wort);
    return zeilen;
  }, []);
}

export function Efqm({ title, befaehiger, ergebnisse, rueck }) {
  // Durchlauf wie im Original: 1 | 2–4 | 5 | 6–8 | 9
  const spalten = [
    { x: 6, w: 96, items: befaehiger.slice(0, 1), c: 'box-ton' },
    { x: 122, w: 152, items: befaehiger.slice(1, 4), c: 'box-ton' },
    { x: 294, w: 138, items: befaehiger.slice(4), c: 'box-ton' },
    { x: 452, w: 146, items: ergebnisse.slice(0, 3), c: 'box-blau' },
    { x: 618, w: 140, items: ergebnisse.slice(3), c: 'box-blau' },
  ];
  const oben = 46, h1 = 64, luecke = 12, ganz = 3 * h1 + 2 * luecke;
  const mitten = [0, 1, 2].map(i => oben + i * (h1 + luecke) + h1 / 2);
  const summe = items => items.reduce((s, i) => s + i.w, 0);
  const liste = items => items.map(b => `${b.n} ${b.t} ${b.w} %`).join(', ');
  return (
    <Fig title={title} w={764} h={316} max={960}
      note="Anordnung nach S. 325 · F. 378. Kästchengröße ohne Bedeutung, das Gewicht steht im Kästchen; die Summen 50 % sind eigene Rechnung."
      label={`EFQM-Modell 2014 als Durchlauf in fünf Spalten. Befähiger: ${liste(befaehiger)}. Ergebnisse: ${liste(ergebnisse)}. Rückpfeil von den Ergebnissen zu den Befähigern: ${rueck}.`}>
      <path d="M6 6 H416 L432 21 L416 36 H6 Z" className="voll-ton" />
      <T x={214} y={26} a="middle" c="t-l t-b" t={`Befähiger · ${summe(befaehiger)} %`} />
      <path d="M452 6 H742 L758 21 L742 36 H452 Z" className="box-blau" />
      <T x={600} y={26} a="middle" c="t-l t-b" t={`Ergebnisse · ${summe(ergebnisse)} %`} />
      {spalten.slice(0, -1).map((s, i) => mitten.map(y => <path key={`${i}-${y}`} d={`M${s.x + s.w} ${y} H${spalten[i + 1].x}`} className="ln" />))}
      {spalten.filter(s => s.items.length > 1).map(s => mitten.slice(0, -1).map(y => (
        <path key={`${s.x}-${y}`} d={`M${s.x + s.w / 2} ${y + h1 / 2} v${luecke}`} className="ln" />
      )))}
      {spalten.map(s => s.items.map((b, i) => {
        const h = s.items.length > 1 ? h1 : ganz;
        const zeilen = umbruch(`${b.n} ${b.t}`, 20);
        const y = oben + i * (h1 + luecke), start = y + h / 2 - zeilen.length * 7.5 + 4;
        return (
          <g key={b.n}>
            <rect x={s.x} y={y} width={s.w} height={h} rx="3" className={s.c} />
            <T x={s.x + s.w / 2} y={start} a="middle" t={zeilen} />
            <T x={s.x + s.w / 2} y={start + zeilen.length * 15 + 1} a="middle" c="t-b" t={`${b.w} %`} />
          </g>
        );
      }))}
      <path d="M758 276 H24 L6 292 L24 308 H758 Z" className="box-pur" />
      <T x={388} y={297} a="middle" c="t-b" t={rueck} />
    </Fig>
  );
}
