import { renderCard } from './renderCard.js';

export function renderList(items) {
  if (items.length === 0) {
    return '<div class="alert" role="status">Нічого не знайдено</div>';
  }
  return `<div class="card-grid">${items.map(renderCard).join('')}</div>`;
}
