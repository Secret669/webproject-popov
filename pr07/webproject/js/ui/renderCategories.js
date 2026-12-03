import { escapeHtml } from '../utils/escape.js';

// Кнопки категорій; активна позначається модифікатором UI-кіту та aria-pressed
export function renderCategories(categories, active = null) {
  const all = [{ value: '', label: 'Усі' }, ...categories.map((c) => ({ value: c, label: c }))];
  return all
    .map(({ value, label }) => {
      const isActive = (value || null) === active;
      return `<button class="nav__link${isActive ? ' nav__link--active' : ''}" type="button"
        data-category="${escapeHtml(value)}" aria-pressed="${isActive}">${escapeHtml(label)}</button>`;
    })
    .join('');
}
