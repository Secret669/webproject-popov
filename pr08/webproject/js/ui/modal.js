// Керування компонентом modal: відкриття, три способи закриття, повернення фокусу
export function createModal(root) {
  const titleEl = root.querySelector('.modal__title');
  const bodyEl = root.querySelector('.modal__body');
  const closeBtn = root.querySelector('.modal__close');
  let returnFocusTo = null;

  function onKeydown(event) {
    if (event.key === 'Escape') close();
  }

  function open({ title, html }, trigger = document.activeElement) {
    returnFocusTo = trigger;
    titleEl.textContent = title;
    bodyEl.innerHTML = html;
    root.classList.add('modal--open');
    document.addEventListener('keydown', onKeydown);
    closeBtn.focus();
  }

  function close() {
    root.classList.remove('modal--open');
    document.removeEventListener('keydown', onKeydown);
    returnFocusTo?.focus();
  }

  // кнопка × і клік по підкладці — обидва мають атрибут data-close
  root.addEventListener('click', (event) => {
    if (event.target.closest('[data-close]')) close();
  });

  return { open, close };
}
