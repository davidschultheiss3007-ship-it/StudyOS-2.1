import './lesespuren.css'

export function Zielwandel() {
  const phasen = [
    ['Versorgung', 'Grundbedürfnisse, Sicherheit, Entfaltung'],
    ['Wachstum', 'Wohlstand, Luxus, Macht'],
    ['Qualität', 'Umwelt, Beschäftigung'],
    ['Globalisierung', 'Klima, Information, Wissen'],
  ]
  return (
    <ol className="qm-zielwandel" aria-label="Gesellschaftliche Ziele nach Phasen">
      {phasen.map(([phase, ziele]) => (
        <li key={phase}><b>{phase}</b>{ziele}</li>
      ))}
    </ol>
  )
}

export function Kostenvergleich() {
  return (
    <div className="qm-kostenvergleich">
      <p>Wie unterscheiden sich die Herstellkosten bei <strong>gleichem Marktanteil</strong>?</p>
      <table>
        <caption>Relative Herstellkosten nach relativer Qualität</caption>
        <thead><tr><th scope="col">Marktanteil</th>{['niedrig', 'mittel', 'hoch'].map(q => <th key={q} scope="col">{q}</th>)}</tr></thead>
        <tbody>
          {[
            ['bis 25 %', 104, 104, 104],
            ['25 bis 60 %', 102, 102, 103],
            ['über 60 %', 100, 100, 101],
          ].map(([anteil, ...werte]) => (
            <tr key={anteil}>
              <th scope="row">{anteil}</th>
              {werte.map((w, i) => <td key={i} style={{ '--intensitaet': (w - 99) * 4 + '%' }}>{w}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export function Fehlerkosten() {
  return (
    <figure className="qm-fehlerkosten">
      <figcaption>Kostenfaktor pro Fehler <small>PDF 41 · Folie 42</small></figcaption>
      <ol>
        {['0,1', '1', '10', '100', '1.000'].map((faktor, i) => (
          <li key={faktor}>
            <span>Stufe {i + 1}</span>
            <b>{faktor}</b>
            {i < 4 && <em>× 10</em>}
          </li>
        ))}
      </ol>
    </figure>
  )
}