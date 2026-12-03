import React, { useId } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './web.css';

export function Button({ children, onPress, selected, label }) {
  return (
    <button
      type="button"
      className={`btn rounded-pill ${selected ? 'btn-primary' : 'btn-outline-primary'}`}
      onClick={onPress}
      aria-pressed={selected}
      aria-label={label}
    >
      {children}
    </button>
  );
}

export function Surface({ children, alert }) {
  return alert
    ? <div className="alert alert-warning guide-surface mb-0">{children}</div>
    : <div className="card card-body guide-surface">{children}</div>;
}

export function NumberField({ label, value, onChange }) {
  const id = useId();
  return (
    <div className="guide-field">
      <label className="form-label fw-semibold" htmlFor={id}>{label}</label>
      <input
        id={id}
        className="form-control"
        type="text"
        inputMode="decimal"
        value={value}
        onChange={event => onChange(event.target.value)}
      />
    </div>
  );
}

export function Table({ headers, rows }) {
  return (
    <div className="table-responsive guide-table" tabIndex={0} role="region" aria-label={headers.join(', ')}>
      <table className="table table-striped align-middle mb-0">
        <thead>
          <tr>{headers.map(header => <th scope="col" key={header}>{header}</th>)}</tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {row.map(({ text, span, detail }, cell) => cell === 0
                ? <th key={cell} scope="row" colSpan={span}>{text}</th>
                : <td key={cell} colSpan={span}>{detail ? <><strong>{text}</strong><br />{detail}</> : text}</td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
