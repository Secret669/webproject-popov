// Отримання матеріалів: спершу чинний кеш, інакше — мережа
import { searchMaterials, DEFAULT_QUERY } from './api.js';
import { readCache, writeCache } from './cache.js';

export async function loadMaterials(query, { signal, force = false } = {}) {
  const key = (query.trim() || DEFAULT_QUERY).toLowerCase();

  if (!force) {
    const cached = readCache(key);
    if (cached) return { items: cached.data, fromCache: true, savedAt: cached.savedAt };
  }

  const materials = await searchMaterials(key, { signal });
  const items = materials.map((m) => m.toJSON());
  writeCache(key, items);
  return { items, fromCache: false, savedAt: Date.now() };
}
