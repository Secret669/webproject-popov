// Кероване поле: value — зі стану батька, onChange — повідомляє про намір змінити
export function SearchField({ value, onChange }) {
  return (
    <div className="field toolbar__search">
      <label className="field__label" htmlFor="search">Пошук за назвою або описом</label>
      <input
        className="field__input"
        id="search"
        type="search"
        placeholder="Наприклад: Git, SCSS, ПР6"
        autoComplete="off"
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
    </div>
  );
}
