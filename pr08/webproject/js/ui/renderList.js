import { renderCard } from './renderCard.js';

// Порожній результат — окремий стан (компонент alert), а не помилка
export function renderList(items) {
  if (items.length === 0) {
    return '<div class="alert" role="status">За вашим запитом нічого не знайдено</div>';
  }
  return `<div class="card-grid">${items.map(renderCard).join('')}</div>`;
}
