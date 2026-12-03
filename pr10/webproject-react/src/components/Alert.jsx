// Блок alert: variant = success | error | warning | (порожньо — інформаційне)
export function Alert({ variant, children }) {
  const className = variant ? `alert alert--${variant}` : 'alert';
  const role = variant === 'error' ? 'alert' : 'status';
  return <div className={className} role={role}>{children}</div>;
}
