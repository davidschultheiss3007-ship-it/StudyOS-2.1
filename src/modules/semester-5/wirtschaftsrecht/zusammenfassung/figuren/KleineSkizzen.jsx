// Kleine Skizzen: höchstens acht Beschriftungen. Das Prüfskript zählt sie mit zwei Minuten.
import { Box, Fig, T } from '@/components/learning/notebook/Zeichnen.jsx';

const Strich = ({ x, c = 'ln' }) => <path d={`M${x} 48 V64`} className={c} />;

// 1.21: Der Status wechselt mit der Eintragung, nicht mit dem Antrag.
export function Statuswechsel({ title }) {
  return (
    <Fig title={title} w={520} h={104} max={600}
      label="Zeitstrahl: Antrag am 3. Februar, Kauf am 10. Februar, Eintragung am 17. Februar. Bis zur Eintragung Kleingewerbe, danach Kaufmann.">
      {p => (
        <>
          <rect x={10} y={56} width={350} height={34} className="box" />
          <rect x={360} y={56} width={140} height={34} className="box-ok" />
          <path d="M10 56 H512" className="ln" markerEnd={p('ink')} />
          <Strich x={70} /><Strich x={210} /><Strich x={360} c="ln-ton dick" />
          <T x={70} y={26} a="middle" t={['3.2.', 'Antrag']} />
          <T x={210} y={26} a="middle" t={['10.2.', 'Kauf']} />
          <T x={360} y={26} a="middle" c="t-b" t={['17.2.', 'Eintrag']} />
          <T x={185} y={78} a="middle" t="Kleingewerbe" />
          <T x={430} y={78} a="middle" c="t-b" t="Kaufmann" />
        </>
      )}
    </Fig>
  );
}

// 2.22: § 15 Abs. 2, fünfzehn Tage ab Bekanntmachung.
export function Schonfrist({ title }) {
  return (
    <Fig title={title} w={520} h={104} max={600}
      label="Zeitstrahl: Bekanntmachung am 1. Juni, Kauf am 8. Juni innerhalb von 15 Tagen, hier ist der Entlastungsbeweis möglich. Kauf am 21. Juni danach, der Widerruf gilt gegen den Dritten.">
      {p => (
        <>
          <rect x={60} y={56} width={270} height={34} className="box-warn" />
          <rect x={330} y={56} width={170} height={34} className="box-err" />
          <path d="M10 56 H512" className="ln" markerEnd={p('ink')} />
          <Strich x={60} /><Strich x={186} /><Strich x={330} c="ln-ton dick" /><Strich x={420} />
          <T x={60} y={26} a="middle" t={['1.6.', 'bekannt']} />
          <T x={186} y={26} a="middle" t={['8.6.', 'Kauf']} />
          <T x={330} y={41} a="middle" c="t-b" t="Tag 15" />
          <T x={420} y={26} a="middle" t={['21.6.', 'Kauf']} />
          <T x={195} y={78} a="middle" t="Beweis möglich" />
          <T x={415} y={78} a="middle" t="gilt gegen Dritten" />
        </>
      )}
    </Fig>
  );
}

// 4.30: Filialprokura wirkt außen nur bei eigener Firma der Filiale.
export function Filialgabel({ title }) {
  return (
    <Fig title={title} w={520} h={150} max={600}
      label="Dana hat Filialprokura für Hamburg. Hamburg führt die Firma mit Zusatz: Die Büromiete in Hamburg bindet die GmbH, der Rechnerkauf für München nicht. Ohne Zusatz würden beide Geschäfte binden.">
      {p => (
        <>
          <Box x={10} y={38} w={92} h={34} t="Dana" c="box-ton" tc="t-b" />
          <path d="M102 50 L146 27" className="ln" markerEnd={p('ink')} />
          <path d="M102 60 L146 83" className="ln" markerEnd={p('ink')} />
          <Box x={148} y={8} w={166} h={36} t="Hamburg mit Zusatz" />
          <Box x={148} y={66} w={166} h={36} t="München" />
          <path d="M314 26 H356" className="ln" markerEnd={p('ink')} />
          <path d="M314 84 H356" className="ln" markerEnd={p('ink')} />
          <Box x={358} y={8} w={150} h={36} t="Büromiete ✓" c="box-ok" />
          <Box x={358} y={66} w={150} h={36} t="Rechner ✗" c="box-err" />
          <T x={328} y={134} a="middle" c="t-b" t="ohne Zusatz: beide ✓" />
        </>
      )}
    </Fig>
  );
}

// 7.38: Kapitalanteil des Kommanditisten, Haftsumme 50 T€.
export function Kapitalbalken({ title }) {
  const k = 2; // Höhe je T€
  const boden = 128;
  const Saeule = ({ x, von = 0, bis, c }) => <rect x={x} y={boden - bis * k} width={72} height={(bis - von) * k} className={c} />;
  return (
    <Fig title={title} w={520} h={156} max={600}
      label="Säulen in Tausend Euro. 50 eingezahlt, 30 Verlust, Kapitalanteil 20, Entnahme 15, Rest 5. In Höhe der Entnahme von 15 lebt die Haftung wieder auf.">
      {() => (
        <>
          <path d={`M10 ${boden} H500`} className="ln" />
          <Saeule x={20} bis={50} c="box-ok" />
          <Saeule x={120} von={20} bis={50} c="box-warn" />
          <Saeule x={220} bis={20} c="box" />
          <Saeule x={320} von={5} bis={20} c="box-err" />
          <Saeule x={420} bis={5} c="box" />
          <path d={`M92 ${boden - 100} H120 M192 ${boden - 40} H320 M392 ${boden - 10} H420`} className="ln strich" />
          <T x={56} y={boden - 46} a="middle" c="t-b" t="50 T€" />
          <T x={156} y={boden - 66} a="middle" c="t-b" t="−30" />
          <T x={256} y={boden - 16} a="middle" c="t-b" t="20" />
          <T x={356} y={boden - 21} a="middle" c="t-b" t="−15" />
          <T x={456} y={boden - 16} a="middle" c="t-b" t="5" />
          <T x={156} y={146} a="middle" t="Verlust" />
          <T x={356} y={146} a="middle" t="Entnahme" />
          <T x={356} y={boden - 48} a="middle" c="t-b t-err" t="Haftung 15" />
        </>
      )}
    </Fig>
  );
}

// 8.38: Auszahlung an Gesellschafter gegen freies Vermögen.
export function Auszahlungsbalken({ title }) {
  const k = 4; // Höhe je T€
  const boden = 136;
  return (
    <Fig title={title} w={520} h={150} max={600}
      label="Links 30 Tausend Euro Reinvermögen: 25 gebunden, 5 frei. Rechts 20 Tausend Euro Auszahlung: 5 erlaubt, 15 verboten.">
      {() => (
        <>
          <path d={`M10 ${boden} H500`} className="ln" />
          <rect x={30} y={boden - 25 * k} width={170} height={25 * k} className="box" />
          <rect x={30} y={boden - 30 * k} width={170} height={5 * k} className="box-ok" />
          <rect x={290} y={boden - 30 * k} width={170} height={5 * k} className="box-ok" />
          <rect x={290} y={boden - 25 * k} width={170} height={15 * k} className="box-err" />
          <path d={`M200 ${boden - 25 * k} H290`} className="ln strich" />
          <T x={115} y={boden - 48} a="middle" c="t-b" t={['25 T€ gebunden']} />
          <T x={115} y={boden - 106} a="middle" c="t-b" t="5 frei" />
          <T x={375} y={boden - 106} a="middle" c="t-b" t="5 erlaubt" />
          <T x={375} y={boden - 66} a="middle" c="t-b" t="15 verboten" />
          <T x={375} y={boden - 20} a="middle" t="Auszahlung 20" />
          <T x={115} y={boden - 20} a="middle" t="Reinvermögen 30" />
        </>
      )}
    </Fig>
  );
}
