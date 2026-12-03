// Кеш відповідей у localStorage з міткою часу й строком придатності
const PREFIX = 'metodhub:cache:';
export const CACHE_TTL = 5 * 60 * 1000; // 5 хвилин

export function readCache(key, ttl = CACHE_TTL, now = Date.now()) {
  try {
    const raw = localStorage.getItem(PREFIX + key);
    if (!raw) return null;
    const entry = JSON.parse(raw);
    if (now - entry.savedAt > ttl) {
      localStorage.removeItem(PREFIX + key); // строк придатності сплив
      return null;
    }
    return entry; // { savedAt, data }
  } catch {
    return null; // пошкоджений запис або сховище недоступне
  }
}

export function writeCache(key, data) {
  try {
    localStorage.setItem(PREFIX + key, JSON.stringify({ savedAt: Date.now(), data }));
  } catch {
    // сховище переповнене або заборонене — працюємо без кешу
  }
}
