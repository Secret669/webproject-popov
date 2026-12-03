import { Header } from './components/Header.jsx';
import { Footer } from './components/Footer.jsx';
import { CatalogPage } from './components/CatalogPage.jsx';
import { FeedbackForm } from './components/FeedbackForm.jsx';

export default function App() {
  return (
    <>
      <Header />
      <main className="container page">
        <CatalogPage />
        <FeedbackForm />
      </main>
      <Footer />
    </>
  );
}
