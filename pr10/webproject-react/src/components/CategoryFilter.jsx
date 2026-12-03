// Активний пункт позначається модифікатором nav__link--active з UI-кіту
export function CategoryFilter({ categories, value, onChange }) {
  const options = [{ key: '__all', value: null, label: 'Усі' }, ...categories.map((c) => ({ key: c, value: c, label: c }))];

  return (
    <nav className="nav" aria-label="Категорії">
      {options.map((option) => {
        const active = option.value === value;
        return (
          <button
            key={option.key}
            type="button"
            className={`nav__link${active ? ' nav__link--active' : ''}`}
            aria-pressed={active}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        );
      })}
    </nav>
  );
}
