// Сховище переліку матеріалів. Жоден метод не змінює вихідний масив.
import { Material } from '../models/Material.js';

export class Store {
  #items = [];

  constructor(items = []) {
    this.#items = items.map(Material.fromObject);
  }

  all() {
    return [...this.#items];
  }

  search(query = '') {
    return this.#items.filter((item) => item.matches(query));
  }

  byCategory(category) {
    if (!category) return this.all();
    return this.#items.filter((item) => item.category === category);
  }

  byId(id) {
    return this.#items.find((item) => item.id === Number(id)) ?? null;
  }

  sortedByTitle(list = this.#items) {
    return [...list].sort((a, b) => a.title.localeCompare(b.title, 'uk'));
  }

  sortedByDate(list = this.#items) {
    return [...list].sort((a, b) => new Date(b.date ?? 0) - new Date(a.date ?? 0));
  }

  sortedByPopularity(list = this.#items) {
    return [...list].sort((a, b) => b.downloads - a.downloads);
  }

  categories() {
    return [...new Set(this.#items.map((item) => item.category))].sort((a, b) => a.localeCompare(b, 'uk'));
  }

  countByCategory() {
    return this.#items.reduce((acc, item) => {
      acc[item.category] = (acc[item.category] ?? 0) + 1;
      return acc;
    }, {});
  }

  filter({ query = '', category = null, onlyNew = false } = {}) {
    return this.#items
      .filter((item) => item.matches(query))
      .filter((item) => !category || item.category === category)
      .filter((item) => !onlyNew || item.isNew());
  }
}
