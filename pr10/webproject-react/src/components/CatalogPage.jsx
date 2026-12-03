import { useRef, useState } from 'react';
import { SearchField } from './SearchField.jsx';
import { CategoryFilter } from './CategoryFilter.jsx';
import { SortSelect } from './SortSelect.jsx';
import { MaterialList } from './MaterialList.jsx';
import { MaterialDetails } from './MaterialDetails.jsx';
import { Modal } from './Modal.jsx';
import { StatusSwitcher } from './StatusSwitcher.jsx';
import { Store } from '../services/store.js';
import { materials } from '../data/materials.js';

const store = new Store(materials);
const categories = store.categories();

const SORTERS = {
  title: (list) => store.sortedByTitle(list),
  date: (list) => store.sortedByDate(list),
  popular: (list) => store.sortedByPopularity(list),
};

// Найближчий спільний предок поля пошуку, фільтра, переліку та модального вікна —
// тому весь стан каталогу живе тут.
export function CatalogPage() {
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState(null);
  const [sort, setSort] = useState('title');
  const [status, setStatus] = useState('success'); // 'loading' | 'success' | 'error'
  const [selected, setSelected] = useState(null);   // відкритий запис або null
  const triggerRef = useRef(null);

  // Похідні дані: обчислюються під час рендерингу, у стані не зберігаються
  const filtered = SORTERS[sort](
    store.search(query).filter((item) => !category || item.category === category),
  );

  const openDetails = (material, trigger) => {
    triggerRef.current = trigger;
    setSelected(material);
  };

  const closeDetails = () => {
    setSelected(null);
    triggerRef.current?.focus(); // фокус повертається на кнопку, з якої відкрито
  };

  return (
    <section className="catalog" aria-labelledby="catalog-title">
      <h1 className="page__title" id="catalog-title">Каталог методичних матеріалів</h1>

      <div className="toolbar">
        <div className="toolbar__row">
          <SearchField value={query} onChange={setQuery} />
          <SortSelect value={sort} onChange={setSort} />
        </div>
        <CategoryFilter categories={categories} value={category} onChange={setCategory} />
        {import.meta.env.DEV && <StatusSwitcher value={status} onChange={setStatus} />}
      </div>

      <MaterialList
        status={status}
        items={filtered}
        onOpen={openDetails}
        onRetry={() => setStatus('success')}
      />

      {selected && (
        <Modal title={selected.title} onClose={closeDetails}>
          <MaterialDetails material={selected} />
        </Modal>
      )}
    </section>
  );
}
