// Модель сутності «матеріал». Жодних звернень до DOM.
const DAY_MS = 24 * 60 * 60 * 1000;

export class Material {
  #id;

  constructor({ id, title, category, date = null, downloads = 0, description = '' }) {
    this.#id = Number(id);
    this.title = String(title ?? '').trim();
    this.category = category ?? 'Без категорії';
    this.date = date;
    this.downloads = Number(downloads) || 0;
    this.description = description ?? '';
  }

  get id() {
    return this.#id;
  }

  // Чи відповідає матеріал пошуковому запиту (без урахування регістру)
  matches(query = '') {
    const q = query.trim().toLowerCase();
    if (!q) return true;
    return this.title.toLowerCase().includes(q) || this.description.toLowerCase().includes(q);
  }

  // Чи додано матеріал за останні days днів
  isNew(days = 30, now = new Date()) {
    if (!this.date) return false;
    return now - new Date(this.date) <= days * DAY_MS;
  }

  // Чи популярний матеріал
  isPopular(threshold = 100) {
    return this.downloads >= threshold;
  }

  static fromObject(obj) {
    if (obj?.type === 'practical') return new PracticalWork(obj);
    return new Material(obj);
  }

  toJSON() {
    return { id: this.#id, title: this.title, category: this.category, date: this.date, downloads: this.downloads, description: this.description };
  }
}

// Похідний клас: практична робота має номер, за яким її теж можна знайти
export class PracticalWork extends Material {
  constructor(obj) {
    super(obj);
    this.number = Number(obj.number) || null;
  }

  // Перевизначення: шукаємо і за номером («ПР5», «5»), і за назвою/описом
  matches(query = '') {
    const digits = query.replace(/\D/g, '');
    if (this.number && digits && Number(digits) === this.number) return true;
    return super.matches(query);
  }

  toJSON() {
    return { ...super.toJSON(), type: 'practical', number: this.number };
  }
}
