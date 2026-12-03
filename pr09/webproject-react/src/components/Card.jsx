import { Button } from './Button.jsx';
import { formatDate, formatDownloads } from '../utils/format.js';

// Блок card. Отримує запис і функцію onOpen; власних даних не змінює.
export function Card({ material, onOpen }) {
  const { title, category, description, date, downloads } = material;
  const featured = material.isNew?.() ? ' card--featured' : '';

  return (
    <article className={`card${featured}`}>
      <div className="card__body">
        <span className="card__badge">{category}</span>
        <h3 className="card__title">{title}</h3>
        <p className="card__text">{description}</p>
      </div>
      <div className="card__footer">
        <span>{formatDate(date)} · {formatDownloads(downloads)}</span>
        <Button size="small" onClick={(event) => onOpen?.(material, event.currentTarget)} aria-haspopup="dialog">
          Детальніше
        </Button>
      </div>
    </article>
  );
}
