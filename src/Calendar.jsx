import { useState } from 'react';
export const fmt = (d) => d.toLocaleDateString('en-GB', { weekday: 'short', day: '2-digit', month: 'short', year: 'numeric' });
export default function Calendar({ value, onChange }) {
  const today = new Date(); today.setHours(0, 0, 0, 0);
  const [m, setM] = useState(new Date(today.getFullYear(), today.getMonth(), 1));
  const move = (n) => setM(new Date(m.getFullYear(), m.getMonth() + n, 1));
  const days = new Date(m.getFullYear(), m.getMonth() + 1, 0).getDate();
  return (
    <div className="cal">
      <div className="d-flex justify-content-between align-items-center">
        <button type="button" className="btn" aria-label="Previous month" onClick={() => move(-1)}>‹</button>
        <b>{m.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })}</b>
        <button type="button" className="btn" aria-label="Next month" onClick={() => move(1)}>›</button>
      </div>
      <div className="grid">
        {['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'].map((d) => <small key={d}>{d}</small>)}
        {Array.from({ length: m.getDay() }, (_, i) => <span key={'x' + i} />)}
        {Array.from({ length: days }, (_, i) => {
          const d = new Date(m.getFullYear(), m.getMonth(), i + 1);
          return <button type="button" key={i} disabled={d < today} className={value && +d === +value ? 'on' : ''} onClick={() => onChange(d)}>{i + 1}</button>;
        })}
      </div>
    </div>
  );
}
