export function Input({
  id,
  label,
  value,
  onChange,
  error = '',
  type = 'text',
  placeholder = '',
  required = false,
  className = '',
}) {
  return (
    <div className={`field ${className}`.trim()}>
      {label && (
        <label htmlFor={id} className="field-label">
          {label} {required && <span className="field-required">*</span>}
        </label>
      )}
      <input
        id={id}
        type={type}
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
