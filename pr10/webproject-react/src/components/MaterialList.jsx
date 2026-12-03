import { Card } from './Card.jsx';
import { Alert } from './Alert.jsx';
import { Button } from './Button.jsx';
import { Skeleton } from './Skeleton.jsx';

// Умовний рендеринг раннім поверненням: завантаження → помилка → порожньо → перелік
export function MaterialList({ status = 'success', items, onOpen, onRetry }) {
  if (status === 'loading') {
    return <Skeleton count={6} />;
  }

  if (status === 'error') {
    return (
      <Alert variant="error">
        <div className="alert__content">
          <strong>Не вдалося завантажити матеріали. Перевірте підключення.</strong>
          <div><Button size="small" onClick={onRetry}>Спробувати ще раз</Button></div>
        </div>
      </Alert>
    );
  }

  if (items.length === 0) {
    return <Alert>За вашим запитом нічого не знайдено</Alert>;
  }

  return (
    <div className="card-grid">
      {items.map((item) => (
        <Card key={item.id} material={item} onOpen={onOpen} />
      ))}
    </div>
  );
}
