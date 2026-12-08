export function Textarea({
  id,
  label,
  value,
  onChange,
  error = '',
  rows = 6,
  placeholder = '',
  required = false,
}) {
  return (
    <div className="field">
      {label && (
        <label htmlFor={id} className="field-label">
          {label} {required && <span className="field-required">*</span>}
        </label>
      )}
      <textarea
        id={id}
        rows={rows}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className={`field-control ${error ? 'invalid' : ''}`.trim()}
        aria-invalid={Boolean(error)}
      />
      {error && (
        <p className="field-error" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}
