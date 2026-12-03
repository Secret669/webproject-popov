// Блок field: підпис + поле + помилка. Стан помилки — модифікатор field--invalid.
export function Field({ label, name, type = 'text', value, error, onChange, as = 'input', children, ...rest }) {
  const id = `field-${name}`;
  const errorId = `${id}-error`;
  const Control = as; // 'input' | 'textarea' | 'select'

  return (
    <div className={`field${error ? ' field--invalid' : ''}`}>
      <label className="field__label" htmlFor={id}>{label}</label>
      <Control
        className="field__input"
        id={id}
        name={name}
        type={as === 'input' ? type : undefined}
        value={value}
        onChange={(event) => onChange?.(event.target.value)}
        aria-invalid={error ? 'true' : undefined}
        aria-describedby={errorId}
        {...rest}
      >
        {children}
      </Control>
      <p className="field__error" id={errorId}>{error}</p>
    </div>
  );
}
