import { useState } from 'react';
import { Field } from './Field.jsx';
import { Button } from './Button.jsx';
import { Alert } from './Alert.jsx';
import { validate } from '../utils/validate.js'; // модуль з ПР6 — без змін

const INITIAL = { name: '', email: '', group: '', topic: '', message: '' };

export function FeedbackForm() {
  // Значення полів потрібні лише формі — стан живе тут, а не в App
  const [form, setForm] = useState(INITIAL);
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (field) => (value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const { [field]: _removed, ...rest } = prev; // позначка зникає під час виправлення
      return rest;
    });
    setSent(false);
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);

    const firstInvalid = Object.keys(found)[0];
    if (firstInvalid) {
      event.currentTarget.elements[firstInvalid]?.focus();
      return; // введені дані залишаються
    }

    console.log('Дані форми:', form);
    setForm(INITIAL);
    setSent(true);
  };

  return (
    <section className="page__section" id="feedback" aria-labelledby="feedback-title">
      <h2 className="page__subtitle" id="feedback-title">Зворотний зв'язок</h2>
      <form className="form" noValidate onSubmit={handleSubmit}>
        <Field label="Ім'я *" name="name" value={form.name} error={errors.name} onChange={handleChange('name')} autoComplete="name" />
        <Field label="Пошта *" name="email" type="email" value={form.email} error={errors.email} onChange={handleChange('email')} autoComplete="email" />
        <Field label="Група (необов'язково)" name="group" value={form.group} error={errors.group} onChange={handleChange('group')} placeholder="5-ІПБ" />
        <Field label="Тема звернення *" name="topic" as="select" value={form.topic} error={errors.topic} onChange={handleChange('topic')}>
          <option value="">— оберіть —</option>
          <option value="material">Запит на новий матеріал</option>
          <option value="error">Помилка в матеріалі</option>
          <option value="access">Доступ до облікового запису</option>
          <option value="other">Інше</option>
        </Field>
        <Field label="Повідомлення *" name="message" as="textarea" rows={4} value={form.message} error={errors.message} onChange={handleChange('message')} />
        <div className="form__actions">
          <Button type="submit">Надіслати</Button>
        </div>
        {sent && <Alert variant="success">Повідомлення надіслано. Відповідь прийде на вказану пошту.</Alert>}
      </form>
    </section>
  );
}
