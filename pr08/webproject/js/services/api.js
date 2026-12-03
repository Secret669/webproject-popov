// Модуль доступу до API. Жодних звернень до DOM.
// Публічне API: Open Library Search — https://openlibrary.org/dev/docs/api/search
import { Material } from '../models/Material.js';

const BASE_URL = 'https://openlibrary.org';
const FIELDS = 'key,title,subject,first_publish_year,edition_count,author_name';
export const DEFAULT_QUERY = 'web development';

// Помилка запиту з кодом стану (0 — мережа недоступна)
export class ApiError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

async function request(path, options = {}) {
  let response;
  try {
    response = await fetch(`${BASE_URL}${path}`, options);
  } catch (error) {
    if (error.name === 'AbortError') throw error; // скасування — не помилка мережі
    throw new ApiError('Network error', 0);
  }
  if (!response.ok) throw new ApiError(`HTTP ${response.status}: ${response.statusText}`, response.status);
  return response.json();
}

const CATEGORY_RULES = [
  ['JavaScript', /javascript|node\.js|react/i],
  ['PHP і MySQL', /\bphp\b|mysql|sql/i],
  ['HTML і CSS', /\bhtml\b|\bcss\b|cascading style/i],
  ['Вебдизайн', /web (site )?design|user interface|web sites,? design/i],
  ['Веброзробка', /web site development|web development|internet programming|world wide web/i],
];

function toCategory(subjects = [], title = '') {
  const text = [title, ...subjects].join(' | ');
  return CATEGORY_RULES.find(([, re]) => re.test(text))?.[0] ?? 'Без категорії';
}

// Перетворювач (адаптер): чужа структура → наша модель
export function toMaterial(raw) {
  const authors = raw?.author_name?.slice(0, 2).join(', ');
  const year = raw?.first_publish_year;
  return Material.fromObject({
    id: Number(raw?.key?.replace(/\D/g, '')) || 0,
    title: raw?.title ?? 'Без назви',
    category: toCategory(raw?.subject ?? [], raw?.title ?? ''),
    date: year ? `${year}-01-01` : null,
    downloads: raw?.edition_count ?? 0,
    description: authors ? `Автор: ${authors}` : 'Автор невідомий',
  });
}

// Пошук на сервері; signal дає змогу скасувати запит
export async function searchMaterials(query = DEFAULT_QUERY, { signal, limit = 24 } = {}) {
  const q = encodeURIComponent(query.trim() || DEFAULT_QUERY);
  const data = await request(`/search.json?q=${q}&fields=${FIELDS}&limit=${limit}`, { signal });
  return (data?.docs ?? []).map(toMaterial);
}
