// Правила клієнтської валідації форми зворотного зв'язку.
// Повертає об'єкт помилок: { ім'я_поля: 'текст повідомлення' }. Без DOM.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
// Специфічне для проєкту: шифр групи коледжу, напр. «5-ІПБ», «3-ІПЗ» (курс, дефіс, літери)
const GROUP_RE = /^\d{1,2}-[А-ЯІЇЄҐA-Z]{1,5}$/iu;
const TOPICS = ['material', 'error', 'access', 'other'];

export function validate({ name, email, group, topic, message } = {}) {
  const errors = {};

  if (!name?.trim()) errors.name = 'Вкажіть ім\'я';
  else if (name.trim().length < 2) errors.name = 'Ім\'я закоротке (мінімум 2 символи)';

  if (!email?.trim()) errors.email = 'Вкажіть адресу пошти';
  else if (!EMAIL_RE.test(email.trim())) errors.email = 'Некоректна адреса пошти, приклад: name@example.com';

  if (group?.trim() && !GROUP_RE.test(group.trim())) {
    errors.group = 'Шифр групи має вигляд «5-ІПБ»: номер курсу, дефіс, літери';
  }

  if (!TOPICS.includes(topic)) errors.topic = 'Оберіть тему звернення';

  const text = (message ?? '').trim();
  if (text.length < 10) errors.message = `Повідомлення закоротке (мінімум 10 символів, зараз ${text.length})`;
  else if (text.length > 1000) errors.message = 'Повідомлення задовге (максимум 1000 символів)';

  return errors;
}
