import { formatDate, formatDownloads } from '../utils/format.js';
import { escapeHtml } from '../utils/escape.js';

// Вміст модального вікна з даними матеріалу
export function renderDetails(material) {
  const number = material.number ? `<p><strong>Практична робота №${material.number}</strong></p>` : '';
  return `
    <span class="card__badge">${escapeHtml(material.category)}</span>
    ${number}
    <p>${escapeHtml(material.description)}</p>
    <p class="hero__note">Додано: ${formatDate(material.date)} · ${formatDownloads(material.downloads)}</p>`;
}
