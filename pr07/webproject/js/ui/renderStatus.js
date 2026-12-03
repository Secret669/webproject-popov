import { escapeHtml } from '../utils/escape.js';

// Скелет карток на час завантаження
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

export function renderError(error) {
  return `
    <div class="alert alert--error" role="alert">
      <div>
        <strong>Не вдалося завантажити матеріали.</strong>
        <p>Перевірте підключення до мережі та спробуйте ще раз.</p>
        <p class="hero__note">Технічні подробиці: ${escapeHtml(error?.message ?? 'невідома помилка')}</p>
      </div>
    </div>`;
}
