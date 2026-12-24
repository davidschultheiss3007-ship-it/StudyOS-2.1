import './kit.css';

// Kleine, inhaltsneutrale Bausteine für die Kapitel 01–08. Die eigentliche
// Komposition liegt je Abschnitt in k01.jsx … k08.jsx bzw. direkt im MDX.

const cx = (...names) => names.filter(Boolean).join(' ');

export function Beat({ t, tag, tone, className, children }) {
  return (
    <div className={cx('v2-ml1-beat', className)} data-tone={tone}>
      {tag && <span className="v2-ml1-tag">{tag}</span>}
      {t && <p className="v2-ml1-beat__t">{t}</p>}
      {children}
    </div>
  );
}

// kind: key (Kernsatz) | warn (Quellbefund, Grenze) | info (Randnotiz)
export function Note({ kind = 'info', title, children }) {
  return (
    <div className="v2-ml1-note" data-kind={kind} role="note">
      {title && <p className="v2-ml1-note__t">{title}</p>}
      <div className="v2-ml1-note__b">{children}</div>
    </div>
  );
}

// Tabelle, die auf schmalen Ansichten Zeile für Zeile lesbar umbricht.
// wide = Zahlenmatrix: bleibt Tabelle und rollt nur in ihrem eigenen Feld.
export function Tbl({ caption, head, rows, num = false, wide = false, strong = [], className }) {
  return (
    <div className={cx('v2-ml1-tblbox', wide && 'v2-ml1-tblbox--wide', className)} tabIndex={wide ? 0 : undefined} role={wide ? 'region' : undefined} aria-label={wide ? caption : undefined}>
      <table className="v2-ml1-tbl" data-num={num || undefined}>
        {caption && <caption>{caption}</caption>}
        <thead><tr>{head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} data-strong={strong.includes(i) || undefined}>
              {r.map((c, j) => (j === 0
                ? <th key={j} scope="row">{c}</th>
                : <td key={j} data-l={head[j]} data-empty={c === '' || undefined}>{c}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Gestapelte Anteile mit gedruckten Werten im Balken.
export function Stack({ title, series, rows, axis, source }) {
  return (
    <figure className="v2-ml1-stack">
      <figcaption><b>{title}</b>
        <span className="v2-ml1-stack__key">{series.map((s, i) => <span key={s} data-i={i}>{s}</span>)}</span>
      </figcaption>
      <ul>
        {rows.map(([name, ...v]) => (
          <li key={name}>
            <span className="v2-ml1-stack__n">{name}</span>
            <span className="v2-ml1-stack__bar">
              {v.map((x, i) => <span key={i} data-i={i} data-slim={x < 8 || undefined} style={{ width: `${x}%` }} title={`${series[i]}: ${x} %`}>{x}</span>)}
            </span>
          </li>
        ))}
      </ul>
      {axis && <p className="v2-ml1-src">{axis}</p>}
      {source && <p className="v2-ml1-src">Quelle: {source}</p>}
    </figure>
  );
}

// Rechenweg als Beleg: Operator, Position, Betrag.
export function Ledger({ title, rows, className }) {
  return (
    <div className={cx('v2-ml1-ledger', className)}>
      {title && <p className="v2-ml1-ledger__t">{title}</p>}
      <dl>
        {rows.map(([op, label, value], i) => (
          <div key={i} data-sum={op === '=' || undefined}>
            <span aria-hidden={!op}>{op}</span><dt>{label}</dt>{value !== undefined && <dd>{value}</dd>}
          </div>
        ))}
      </dl>
    </div>
  );
}

// Eingerückter Baum mit Rechenzeichen. node = {op, t, s, kids}
export function Tree({ node, root = true }) {
  const item = (
    <li>
      <span className="v2-ml1-tree__n">{node.op && <i>{node.op}</i>}<span><b>{node.t}</b>{node.s && <small>{node.s}</small>}</span></span>
      {node.kids && <ul>{node.kids.map((k, i) => <Tree key={i} node={k} root={false} />)}</ul>}
    </li>
  );
  return root ? <ul className="v2-ml1-tree">{item}</ul> : item;
}

export function Fig({ title, source, children, className }) {
  return (
    <figure className={cx('v2-ml1-fig', className)}>
      {title && <figcaption>{title}</figcaption>}
      {children}
      {source && <p className="v2-ml1-src">Quelle: {source}</p>}
    </figure>
  );
}
