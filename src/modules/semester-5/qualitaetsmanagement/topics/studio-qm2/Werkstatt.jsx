import './werkstatt.css';

export function Werkstatt({ label, title, children }) {
  return (
    <div className="v2-qm2-werk">
      <header><span>{label}</span><h4>{title}</h4></header>
      <div>{children}</div>
    </div>
  );
}
