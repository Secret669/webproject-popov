import { Card } from './Card.jsx';
import { Alert } from './Alert.jsx';

export function MaterialList({ items, onOpen }) {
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
