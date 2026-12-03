const OPTIONS = [
  { value: 'title', label: 'За назвою' },
  { value: 'date', label: 'Спочатку новіші' },
  { value: 'popular', label: 'Найпопулярніші' },
];

export function SortSelect({ value, onChange }) {
  return (
    <div className="field">
      <label className="field__label" htmlFor="sort">Сортування</label>
      <select className="field__input" id="sort" value={value} onChange={(event) => onChange(event.target.value)}>
        {OPTIONS.map((option) => (
          <option key={option.value} value={option.value}>{option.label}</option>
        ))}
      </select>
    </div>
  );
}
