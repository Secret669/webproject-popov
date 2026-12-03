// Блок modal. Закриття: кнопка ×, клік по підкладці, клавіша Escape.
export function Modal({ title, onClose, children }) {
  const handleKeyDown = (event) => {
    if (event.key === 'Escape') onClose();
  };

  return (
    <div className="modal modal--open" role="dialog" aria-modal="true" aria-labelledby="modal-title" onKeyDown={handleKeyDown}>
      <div className="modal__overlay" onClick={onClose} />
      <div className="modal__window">
        <button className="modal__close" type="button" aria-label="Закрити" onClick={onClose} autoFocus>
          ×
        </button>
        <h2 className="modal__title" id="modal-title">{title}</h2>
        <div className="modal__body">{children}</div>
      </div>
    </div>
  );
}
