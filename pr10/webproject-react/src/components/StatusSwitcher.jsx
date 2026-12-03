// Лише в режимі розробки: ручне перемикання стану переліку для перевірки умовного рендерингу
const STATUSES = ['loading', 'success', 'error'];

export function StatusSwitcher({ value, onChange }) {
  return (
    <div className="toolbar__dev" role="group" aria-label="Демонстрація станів (dev)">
      <span className="hero__note">Стан переліку (dev):</span>
      {STATUSES.map((status) => (
        <button
          key={status}
          type="button"
          className={`nav__link${status === value ? ' nav__link--active' : ''}`}
          aria-pressed={status === value}
          onClick={() => onChange(status)}
        >
          {status}
        </button>
      ))}
    </div>
  );
}
