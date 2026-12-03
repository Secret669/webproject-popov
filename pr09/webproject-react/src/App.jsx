import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { MaterialList } from './components/MaterialList.jsx';
import { Alert } from './components/Alert.jsx';
import { Store } from './services/store.js';
import { materials } from './data/materials.js';

// Дані поки що — з перенесеного масиву-заглушки через сховище Store
const store = new Store(materials);
const items = store.sortedByTitle();

export default function App() {
  const handleOpen = (material) => {
    console.log('Відкрито матеріал:', material.toJSON());
  };

  return (
    <>
      <Header />
      <main className="container page">
        <h1 className="page__title">Каталог методичних матеріалів</h1>
        <Alert variant="warning">Пошук, фільтри та модальне вікно буде додано на ПР10.</Alert>
        <MaterialList items={items} onOpen={handleOpen} />
      </main>
      <Footer />
    </>
  );
}
