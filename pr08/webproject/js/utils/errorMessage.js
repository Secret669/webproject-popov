// Повідомлення користувачеві за видом відмови. Без DOM: стан мережі передається параметром.
export function getErrorMessage(error, online = true) {
  if (!online || error?.status === 0) return 'Немає з\'єднання з мережею. Перевірте підключення.';
  if (error?.status === 404) return 'Дані не знайдено.';
  if (error?.status === 401) return 'Потрібно ввійти.';
  if (error?.status === 403) return 'Немає доступу.';
  if (error?.status >= 500) return 'Сервер тимчасово недоступний. Спробуйте пізніше.';
  return 'Не вдалося завантажити дані. Спробуйте ще раз.';
}
