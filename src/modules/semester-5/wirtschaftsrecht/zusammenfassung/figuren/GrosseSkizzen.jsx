// Große Skizzen: mehr als acht Beschriftungen oder mehrere Teile. Das Prüfskript zählt sie mit vier Minuten.
import { Box, Fig, T } from '@/components/learning/notebook/Zeichnen.jsx';

// Statusprüfung in fester Reihenfolge (1.54–1.56). Jeder Fall endet in einem Ergebnis.
export function Statusbaum({ title, note }) {
  const fragen = [
    [['1 Handelsgesellschaft?', 'GmbH, AG, OHG, KG']],
    [['2 Gewerbe?', 'Merkmale: Station 3']],
    [['3 Land- oder', 'Forstwirtschaft?']],
    [['4 Kaufm. Einrichtung', 'erforderlich?']],
    [['5 Firma', 'eingetragen?']],
    [['6 Zurechenbarer Schein?', 'Dritter vertraut darauf']],
  ];
  const y = i => 8 + i * 72;
  return (
    <Fig title={title} note={note} w={640} h={492} max={760}
      label="Sechs Fragen nacheinander. Handelsgesellschaft: Formkaufmann § 6. Kein Gewerbe: weiter bei Frage 6. Land- oder Forstwirtschaft: mit Eintragung und erforderlicher kaufmännischer Einrichtung Kannkaufmann § 3 Absatz 2, ohne Eintragung weiter bei Frage 6. Einrichtung erforderlich: Istkaufmann § 1. Eingetragen: Kannkaufmann § 2, § 5 schneidet den Einwand ab. Rechtsschein: Scheinkaufmann gegenüber diesem Dritten. Sonst kein Kaufmann.">
      {p => (
        <>
          {fragen.map(([t], i) => (
            <g key={i}>
              <Box x={10} y={y(i)} w={190} h={46} t={t} kopf c="box-ton" />
              <path d={`M105 ${y(i) + 46} V${y(i) + 70}`} className="ln" markerEnd={p('ink')} />
              <T x={113} y={y(i) + 64} c="t-m" t={['nein', 'ja', 'nein', 'nein', 'nein', 'nein'][i]} />
              <path d={`M200 ${y(i) + 23} H256`} className="ln" markerEnd={p('ink')} />
              <T x={226} y={y(i) + 16} a="middle" c="t-m" t={i === 1 ? 'nein' : 'ja'} />
            </g>
          ))}
          <Box x={258} y={y(0)} w={180} h={46} t={['Formkaufmann', '§ 6']} kopf c="box-ok" />
          <Box x={258} y={y(1)} w={180} h={46} t={['weiter bei 6']} />
          <Box x={258} y={y(2)} w={150} h={46} t={['Firma eingetragen?', 'nein: weiter bei 6']} kopf c="box-ton" />
          <path d={`M408 ${y(2) + 23} H464`} className="ln" markerEnd={p('ink')} />
          <T x={434} y={y(2) + 16} a="middle" c="t-m" t="ja" />
          <Box x={466} y={y(2) - 8} w={168} h={62} t={['Kannkaufmann, § 3 Abs. 2', 'nur, wenn Einrichtung', 'erforderlich ist']} kopf c="box-ok" />
          <Box x={258} y={y(3)} w={180} h={46} t={['Istkaufmann', '§ 1']} kopf c="box-ok" />
          <Box x={258} y={y(4)} w={376} h={46} t={['Kannkaufmann, § 2', 'nach Schrumpfen: § 5 schneidet den Einwand ab']} kopf c="box-ok" />
          <Box x={258} y={y(5)} w={376} h={46} t={['Scheinkaufmann', 'nur gegenüber diesem Dritten, nur dieses Geschäft']} kopf c="box-warn" />
          <Box x={10} y={y(6)} w={190} h={46} t={['kein Kaufmann', 'BGB gilt']} kopf c="box-err" />
        </>
      )}
    </Fig>
  );
}
