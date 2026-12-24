import { ReadingGraphic } from '@/components/learning/visuals/ReadingWindow.jsx'
import { useState } from 'react'

const zahl = new Intl.NumberFormat('de-DE', { maximumFractionDigits: 2 })

// Folien 124–125. Bei diesen Parametern sind beide Reaktionsfunktionen symmetrisch.
export function CournotVersuch() {
  const optimum = 160 / 3
  const [rival, setRival] = useState(optimum)
  const own = 80 - rival / 2
  const reply = 80 - own / 2
  const point = [34 + rival * 2, 210 - own * 2]
  return (
    <div className="markt-test">
      <div className="min-w-0">
        <ReadingGraphic viewBox="0 0 390 260" role="img" aria-label="Beste Antwort von Unternehmen 1 auf die vorgegebene Menge von Unternehmen 2">
          <path d="M34 22V210H370" fill="none" stroke="currentColor"/>
          <path d="M34 50L354 210" stroke="var(--markt-ink)" strokeWidth="3" />
          <path d="M34 210L194 50" stroke="currentColor" strokeDasharray="4 5"/>
          <path d={`M34 ${point[1]}H${point[0]}V210`} fill="none" stroke="currentColor" strokeDasharray="3 4"/>
          <circle cx={point[0]} cy={point[1]} r="6" fill="var(--markt-ink)" />
          <g fill="currentColor" fontSize="14">
            <text x="6" y="25">x₁</text><text x="8" y="55">80</text>
            <text x="34" y="230">0</text><text x="354" y="230" textAnchor="middle">160</text>
            <text x="368" y="250">x₂</text><text x="198" y="44">gleiche Mengen</text>
            <text x="235" y="135" fill="var(--markt-ink)">Beste Antwort</text>
          </g>
        </ReadingGraphic>
      </div>
      <div>
        <strong>Wie viel bleibt für Unternehmen 1?</strong>
        <p>Mit a = 100, b = 0,5 und GK = 20 wird die Reaktionsfunktion zu x₁ = 80 − x₂ / 2.</p>
        <label>Menge x₂ des Konkurrenten
          <input type="range" min="0" max="160" step="any" value={rival} onChange={e => setRival(e.target.valueAsNumber)} />
        </label>
        <output>
          {zahl.format(rival)} → <b>{zahl.format(own)}</b> → {zahl.format(reply)}
        </output>
        <p>Vorgabe x₂ → optimale Menge x₁ → Antwort von Unternehmen 2. Im symmetrischen Gleichgewicht stimmen alle drei überein.</p>
        <button type="button" onClick={() => setRival(optimum)}>Gleichgewicht zeigen</button>
      </div>
    </div>
  )
}

const paths = [
  ['Erster Anbieter', 'P* > A', 'Die Höhe des Gewinnrechtecks ist die positive Differenz zwischen Preis und Durchschnittskosten.'],
  ['Markteintritt', 'P*neu − Aneu', 'Die individuelle Nachfrage sinkt. Menge, Preis und Durchschnittskosten am neuen Optimum erneut ablesen.'],
  ['Langfristig', 'P* = ATC', 'Die Höhe verschwindet. Auch bei positiver Menge bleibt kein Übergewinn.'],
]

export function GewinnSpur({ phase }) {
  return (
    <ol className="markt-spur">
      {paths.map(([title, formula, text], i) => (
        <li key={title} aria-current={phase === i ? 'step' : undefined}>
          {title}
          <b>{formula}</b>
          {phase === i && <span>{text}</span>}
        </li>
      ))}
    </ol>
  )
}

const cases = [
  ['3er und 5er BMW', 'Qualität', 'Unterschiedliche Qualitätsstufen einer Marke stehen für vertikale Differenzierung.'],
  ['Gummibärchen in verschiedenen Farben', 'Geschmack und Design', 'Bei gleicher Qualität unterscheiden sich die Varianten horizontal.'],
]

export function Varianten() {
  const [choice, setChoice] = useState(0)
  return <div className="markt-waage">
    {cases.map(([example, criterion, reason], i) => (
      <div key={example}>
        <button type="button" onClick={() => setChoice(i)} aria-pressed={i === choice}>{example}</button>
        <div><b>{criterion}</b>{reason}</div>
      </div>
    ))}
  </div>
}