// Блок button з UI-кіту: модифікатор БЕМ → значення variant
export function Button({ variant = 'primary', size, type = 'button', disabled = false, onClick, children, ...rest }) {
  const className = ['button', `button--${variant}`, size && `button--${size}`].filter(Boolean).join(' ');
  return (
    <button className={className} type={type} disabled={disabled} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
