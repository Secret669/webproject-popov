import { escapeHtml } from '../utils/escape.js';

export function renderSkeleton(count = 6) {
  const card = `
    <div class="card skeleton" aria-hidden="true">
      <div class="card__body">
        <span class="skeleton__line skeleton__line--short"></span>
        <span class="skeleton__line skeleton__line--title"></span>
        <span class="skeleton__line"></span>
        <span class="skeleton__line"></span>
      </div>
    </div>`;
  return `<p class="visually-hidden" role="status">Завантаження матеріалів…</p>
    <div class="card-grid">${card.repeat(count)}</div>`;
}

// Стан помилки з кнопкою повтору (обробляється делегованим обробником)
export function renderError(message) {
  return `
    <div class="alert alert--error" role="alert">
      <div class="alert__content">
        <strong>${escapeHtml(message)}</strong>
        <div>
          <button class="button button--primary button--small" type="button" data-action="retry">
            Спробувати ще раз
          </button>
        </div>
      </div>
    </div>`;
}
