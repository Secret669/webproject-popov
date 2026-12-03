// Збереження стану фільтрів у вебсховищі (лише налаштування вигляду, жодних прав доступу)
const KEY = 'metodhub:filters';
export const DEFAULT_FILTERS = { query: '', category: null, sort: 'title' };

export function loadFilters() {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY));
    return { ...DEFAULT_FILTERS, ...saved };
  } catch {
    return { ...DEFAULT_FILTERS };
  }
}

export function saveFilters({ query, category, sort }) {
  try {
    localStorage.setItem(KEY, JSON.stringify({ query, category, sort }));
  } catch {
    /* сховище недоступне */
  }
}

export function clearFilters() {
  try {
    localStorage.removeItem(KEY);
  } catch {
    /* сховище недоступне */
  }
}
