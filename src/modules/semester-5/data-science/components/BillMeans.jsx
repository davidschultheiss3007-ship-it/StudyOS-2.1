// Source summary on slide 191. Both panels use the unrounded favstats values.
const means = [
  { group: 'Female', mean: 18.05690 },
  { group: 'Male', mean: 20.74408 },
];

function MeansPlot({ zoom }) {
  const ticks = zoom ? [17, 18, 19, 20, 21] : [0, 5, 10, 15, 20, 25];
  const y = value => 173 - 145 * (value - ticks[0]) / (ticks.at(-1) - ticks[0]);
  return (
    <div className="min-w-0">
      <h5 className="text-sm font-semibold">{zoom ? 'Folie 191 · Ausschnitt' : 'Zum Vergleich · ab null'}</h5>
      <svg viewBox="0 0 280 218" className="mx-auto block w-full max-w-sm" role="img"
        aria-label={`Rechnungshöhe nach Geschlecht, Skala ${ticks[0]} bis ${ticks.at(-1)} Dollar. Female 18,05690 und Male 20,74408 Dollar.`}>
        <g fill="currentColor" fontSize="13">
          <text x="40" y="15">total_bill ($)</text>
          <rect x="40" y="21" width="237" height="159" rx="3" fill="var(--color-bg-elevated)" />
          {ticks.map(tick => <g key={tick}>
            <line x1="40" x2="277" y1={y(tick)} y2={y(tick)} stroke="var(--color-border)" />
            <text x="32" y={y(tick) + 4} textAnchor="end">{tick}</text>
          </g>)}
          {means.map(({ group, mean }, i) => <g key={group} transform={`translate(${99 + i * 118} 0)`}>
            {zoom
              ? <circle cy={y(mean)} r="5" />
              : <rect x="-28" y={y(mean)} width="56" height={y(0) - y(mean)} fill="var(--color-module-blue)" />}
            <text y="195" textAnchor="middle">{group}</text>
          </g>)}
          <text x="158" y="214" textAnchor="middle">sex</text>
        </g>
      </svg>
    </div>
  );
}

export function BillMeans() {
  return (
    <figure className="my-3 rounded-xl border border-border p-3 sm:p-5">
      <figcaption className="mb-4 font-semibold">Mittlere Rechnungshöhe je Gruppe</figcaption>
      <div className="grid gap-5 md:grid-cols-2">
        <MeansPlot zoom />
        <MeansPlot zoom={false} />
      </div>
      <p className="mt-3 text-sm text-muted-foreground">Folie 191 · Mittelwerte aus favstats. Die Balken sind eine ergänzende Darstellung derselben Werte.</p>
    </figure>
  );
}
