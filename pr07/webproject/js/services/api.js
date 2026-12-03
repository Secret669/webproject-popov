// Модуль доступу до API. Жодних звернень до DOM.
// Публічне API: Open Library Search — https://openlibrary.org/dev/docs/api/search
import { Material } from '../models/Material.js';

const BASE_URL = 'https://openlibrary.org';
const FIELDS = 'key,title,subject,first_publish_year,edition_count,author_name';
const DEFAULT_QUERY = 'web development';

async function request(path, options = {}) {
  const response = await fetch(`${BASE_URL}${path}`, options);
  if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
  return response.json();
}

// Категорії нашого каталогу, які шукаємо серед тем (subject) книги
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

// Перетворювач (адаптер): єдине місце, де чужа структура зіставляється з нашою моделлю
export function toMaterial(raw) {
  const authors = raw?.author_name?.slice(0, 2).join(', ');
  const year = raw?.first_publish_year;
  return Material.fromObject({
    id: Number(raw?.key?.replace(/\D/g, '')) || 0,      // '/works/OL15692545W' → 15692545
    title: raw?.title ?? 'Без назви',
    category: toCategory(raw?.subject ?? [], raw?.title ?? ''),
    date: year ? `${year}-01-01` : null,
    downloads: raw?.edition_count ?? 0,
    description: authors ? `Автор: ${authors}` : 'Автор невідомий',
  });
}

export async function getMaterials(query = DEFAULT_QUERY, limit = 24) {
  const params = new URLSearchParams({ q: query, fields: FIELDS, limit: String(limit) });
  const data = await request(`/search.json?${params}`);
  return (data?.docs ?? []).map(toMaterial);
}
