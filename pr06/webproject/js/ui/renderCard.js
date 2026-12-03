import { formatDate, formatDownloads } from '../utils/format.js';
import { escapeHtml } from '../utils/escape.js';

// Повертає рядок розмітки картки з класами UI-кіту
export function renderCard(material) {
  const { id, title, category, date, downloads, description } = material;
  const featured = material.isNew?.() ? ' card--featured' : '';
  return `
    <article class="card${featured}">
      <div class="card__body">
        <span class="card__badge">${escapeHtml(category)}</span>
        <h3 class="card__title">${escapeHtml(title)}</h3>
        <p class="card__text">${escapeHtml(description)}</p>
      </div>
      <div class="card__footer">
        <span>${formatDate(date)} · ${formatDownloads(downloads)}</span>
        <button class="button button--primary button--small" type="button" data-action="open" data-id="${id}" aria-haspopup="dialog">
          Детальніше
        </button>
      </div>
    </article>`;
}
