// Точка входу: зв'язує дані з мережі, сховище та інтерфейс
import { getMaterials } from './services/api.js';
import { Store } from './services/store.js';
import { renderList } from './ui/renderList.js';
import { renderCategories } from './ui/renderCategories.js';
import { renderDetails } from './ui/renderDetails.js';
import { renderSkeleton, renderError } from './ui/renderStatus.js';
import { createModal } from './ui/modal.js';
import { showErrors, clearError, clearAllErrors } from './ui/formErrors.js';
import { validate } from './utils/validate.js';

let store = new Store([]);

const container = document.querySelector('#catalog');
const searchInput = document.querySelector('#search');
const categoriesEl = document.querySelector('#categories');
const modal = createModal(document.querySelector('#details-modal'));
const form = document.querySelector('#feedback-form');
const formStatus = document.querySelector('#form-status');

// ---- Стан: дані + фільтри ----
// status: 'idle' → 'loading' → 'success' | 'error'
let state = { status: 'idle', error: null, query: '', category: null };

function setState(patch) {
  state = { ...state, ...patch };
  render();
}

function render() {
  if (state.status === 'loading') {
    categoriesEl.innerHTML = '';
    container.innerHTML = renderSkeleton();
    return;
  }
  if (state.status === 'error') {
    categoriesEl.innerHTML = '';
    container.innerHTML = renderError(state.error);
    return;
  }
  // success: логіка пошуку й фільтра з ПР6 — без змін
  const list = store
    .search(state.query)
    .filter((m) => !state.category || m.category === state.category);
  container.innerHTML = renderList(store.sortedByTitle(list));
  categoriesEl.innerHTML = renderCategories(store.categories(), state.category);
}

async function load() {
  setState({ status: 'loading', error: null });
  try {
    const items = await getMaterials();
    store = new Store(items.map((m) => m.toJSON()));
    setState({ status: 'success' });
    console.log('Кількість матеріалів за категоріями:', store.countByCategory());
  } catch (error) {
    console.error(error);
    setState({ status: 'error', error });
  }
}

// ---- Живий пошук і фільтр ----
searchInput.addEventListener('input', () => setState({ query: searchInput.value }));

categoriesEl.addEventListener('click', (event) => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  setState({ category: button.dataset.category || null });
  categoriesEl.querySelector(`[data-category="${CSS.escape(button.dataset.category)}"]`)?.focus();
});

// ---- Делегований обробник каталогу ----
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
    showErrors(form, errors);
    return;
  }
  console.log('Дані форми:', data);
  form.reset();
  formStatus.innerHTML = '<div class="alert alert--success" role="status">Повідомлення надіслано. Відповідь прийде на вказану пошту.</div>';
});

form.addEventListener('input', (event) => {
  if (event.target.matches('.field__input')) clearError(event.target);
});

load();
