// Точка входу: пошук на сервері з затримкою й скасуванням, кеш, збереження фільтрів
import { loadMaterials } from './services/materials.js';
import { Store } from './services/store.js';
import { renderList } from './ui/renderList.js';
import { renderCategories } from './ui/renderCategories.js';
import { renderDetails } from './ui/renderDetails.js';
import { renderSkeleton, renderError } from './ui/renderStatus.js';
import { createModal } from './ui/modal.js';
import { showErrors, clearError, clearAllErrors } from './ui/formErrors.js';
import { validate } from './utils/validate.js';
import { debounce } from './utils/debounce.js';
import { getErrorMessage } from './utils/errorMessage.js';
import { loadFilters, saveFilters, clearFilters, DEFAULT_FILTERS } from './utils/persist.js';

let store = new Store([]);
let controller = null;
let requestCount = 0;

const container = document.querySelector('#catalog');
const searchInput = document.querySelector('#search');
const sortSelect = document.querySelector('#sort');
const categoriesEl = document.querySelector('#categories');
const infoEl = document.querySelector('#catalog-info');
const refreshBtn = document.querySelector('#refresh');
const resetBtn = document.querySelector('#reset-filters');
const modal = createModal(document.querySelector('#details-modal'));
const form = document.querySelector('#feedback-form');
const formStatus = document.querySelector('#form-status');

// ---- Стан ----
let state = { status: 'idle', error: null, fromCache: false, savedAt: null, ...loadFilters() };

function setState(patch) {
  state = { ...state, ...patch };
  saveFilters(state);
  render();
}

const SORTERS = {
  title: (list) => store.sortedByTitle(list),
  date: (list) => store.sortedByDate(list),
  popular: (list) => store.sortedByPopularity(list),
};

function render() {
  if (state.status === 'loading') {
    infoEl.textContent = '';
    container.innerHTML = renderSkeleton();
    return;
  }
  if (state.status === 'error') {
    infoEl.textContent = '';
    categoriesEl.innerHTML = '';
    container.innerHTML = renderError(getErrorMessage(state.error, navigator.onLine));
    return;
  }
  if (state.status !== 'success') return;

  const categories = store.categories();
  const category = categories.includes(state.category) ? state.category : null;
  const list = store.byCategory(category);
  const sorted = (SORTERS[state.sort] ?? SORTERS.title)(list);

  categoriesEl.innerHTML = renderCategories(categories, category);
  container.innerHTML = renderList(sorted);
  infoEl.textContent = `Знайдено: ${sorted.length}` +
    (state.fromCache ? ` · з кешу, збережено о ${new Date(state.savedAt).toLocaleTimeString('uk-UA')}` : ' · щойно з мережі');
}

// ---- Завантаження зі скасуванням попереднього запиту ----
async function load({ force = false } = {}) {
  controller?.abort();
  controller = new AbortController();
  const { signal } = controller;

  setState({ status: 'loading', error: null });
  try {
    const result = await loadMaterials(state.query, { signal, force });
    if (!result.fromCache) console.info(`Запит до мережі №${++requestCount}: «${state.query}»`);
    store = new Store(result.items);
    setState({ status: 'success', fromCache: result.fromCache, savedAt: result.savedAt });
  } catch (error) {
    if (error.name === 'AbortError') return; // скасування — штатна ситуація, не помилка
    console.error(error);
    setState({ status: 'error', error });
  }
}

const debouncedLoad = debounce(() => load(), 300);

// ---- Обробники ----
searchInput.addEventListener('input', () => {
  state = { ...state, query: searchInput.value };
  saveFilters(state);
  debouncedLoad();
});

sortSelect.addEventListener('change', () => setState({ sort: sortSelect.value }));

categoriesEl.addEventListener('click', (event) => {
  const button = event.target.closest('[data-category]');
  if (!button) return;
  setState({ category: button.dataset.category || null });
  categoriesEl.querySelector(`[data-category="${CSS.escape(button.dataset.category)}"]`)?.focus();
});

refreshBtn.addEventListener('click', () => load({ force: true }));

resetBtn.addEventListener('click', () => {
  clearFilters();
  state = { ...state, ...DEFAULT_FILTERS };
  applyFiltersToUi();
  load();
});

container.addEventListener('click', (event) => {
  const button = event.target.closest('[data-action]');
  if (!button) return;
  const { action, id } = button.dataset;
  if (action === 'open') openDetails(Number(id), button);
  if (action === 'retry') load({ force: true });
});

function openDetails(id, trigger) {
  const material = store.byId(id);
  if (!material) return;
  modal.open({ title: material.title, html: renderDetails(material) }, trigger);
}

// Повернення мережі — автоматичний повтор
window.addEventListener('online', () => {
  if (state.status === 'error') load({ force: true });
});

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

// ---- Відновлення стану фільтрів ----
function applyFiltersToUi() {
  searchInput.value = state.query;
  sortSelect.value = state.sort;
}

applyFiltersToUi();
load();
