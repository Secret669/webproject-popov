// Точка входу: зв'язує дані, сховище та інтерфейс
import { materials } from './data/materials.js';
import { Store } from './services/store.js';
import { renderList } from './ui/renderList.js';

const store = new Store(materials);
const container = document.querySelector('#catalog');

container.innerHTML = renderList(store.sortedByTitle());

console.log('Кількість матеріалів за категоріями:', store.countByCategory());
console.table(store.sortedByDate().map((m) => ({ id: m.id, title: m.title, isNew: m.isNew() })));
