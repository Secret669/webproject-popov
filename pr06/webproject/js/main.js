// Точка входу: зв'язує дані, сховище та інтерфейс
import { materials } from './data/materials.js';
import { Store } from './services/store.js';
import { renderList } from './ui/renderList.js';
import { renderCategories } from './ui/renderCategories.js';
import { renderDetails } from './ui/renderDetails.js';
import { createModal } from './ui/modal.js';
import { showErrors, clearError, clearAllErrors } from './ui/formErrors.js';
import { validate } from './utils/validate.js';

const store = new Store(materials);

const container = document.querySelector('#catalog');
const searchInput = document.querySelector('#search');
const categoriesEl = document.querySelector('#categories');
const modal = createModal(document.querySelector('#details-modal'));
const form = document.querySelector('#feedback-form');
const formStatus = document.querySelector('#form-status');

// ---- Стан інтерфейсу (оновлюється незмінно) ----
let state = { query: '', category: null };

function setState(patch) {
  state = { ...state, ...patch };
  update();
}

function update() {
  const list = store
    .search(state.query)
    .filter((m) => !state.category || m.category === state.category);
  container.innerHTML = renderList(store.sortedByTitle(list));
  categoriesEl.innerHTML = renderCategories(store.categories(), state.category);
}

// ---- Живий пошук і фільтр ----
searchInput.addEventListener('input', () => setState({ query: searchInput.value }));

categoriesEl.addEventListener('click', (event) => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  setState({ category: button.dataset.category || null });
  categoriesEl.querySelector(`[data-category="${CSS.escape(button.dataset.category)}"]`)?.focus();
});

// ---- Делегований обробник каталогу: один на контейнері ----
container.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const { action, id } = button.dataset;
  if (action === 'open') openDetails(Number(id), button);
});

function openDetails(id, trigger) {
  const material = store.byId(id);
  if (!material) return;
  modal.open({ title: material.title, html: renderDetails(material) }, trigger);
}

// ---- Форма зворотного зв'язку ----
form.addEventListener('submit', (event) => {
  event.preventDefault();
  formStatus.innerHTML = '';
  clearAllErrors(form);

  const data = Object.fromEntries(new FormData(form));
  const errors = validate(data);

  if (Object.keys(errors).length > 0) {
    showErrors(form, errors); // введені дані залишаються в полях
    return;
  }

  console.log('Дані форми:', data);
  form.reset();
  formStatus.innerHTML = '<div class="alert alert--success" role="status">Повідомлення надіслано. Відповідь прийде на вказану пошту.</div>';
});

// Позначка помилки зникає, щойно користувач почав виправляти поле
form.addEventListener('input', (event) => {
  if (event.target.matches('.field__input')) clearError(event.target);
});

update();
console.log('Кількість матеріалів за категоріями:', store.countByCategory());

/*
 * Експеримент із завдання 2 (для звіту): обробник на кожній кнопці окремо.
 * Після будь-якого перемальовування (зміна фільтра) кнопки створюються заново через innerHTML,
 * а нові елементи обробників не мають — клік більше нічого не робить.
 *
 * container.querySelectorAll('[data-action="open"]').forEach((btn) =>
 *   btn.addEventListener('click', () => openDetails(Number(btn.dataset.id), btn)));
 */
