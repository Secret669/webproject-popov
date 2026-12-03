export function Skeleton({ count = 6 }) {
  return (
    <>
      <p className="visually-hidden" role="status">Завантаження матеріалів…</p>
      <div className="card-grid" aria-hidden="true">
        {Array.from({ length: count }, (_, i) => (
          // елементи-заглушки однакові й ніколи не переставляються — індекс як key тут безпечний
          <div className="card skeleton" key={i}>
            <div className="card__body">
              <span className="skeleton__line skeleton__line--short" />
              <span className="skeleton__line skeleton__line--title" />
              <span className="skeleton__line" />
              <span className="skeleton__line" />
            </div>
          </div>
        ))}
      </div>
    </>
  );
}
