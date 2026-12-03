// Показ і приховування помилок засобами UI-кіту (модифікатор field--invalid)
export function showErrors(form, errors) {
  Object.entries(errors).forEach(([name, text]) => {
    const input = form.elements[name];
    const field = input?.closest('.field');
    if (!field) return;
    field.classList.add('field--invalid');
    input.setAttribute('aria-invalid', 'true');
    field.querySelector('.field__error').textContent = text;
  });
  const first = Object.keys(errors)[0];
  form.elements[first]?.focus();
}

export function clearError(input) {
  const field = input.closest('.field');
  if (!field) return;
  field.classList.remove('field--invalid');
  input.removeAttribute('aria-invalid');
  field.querySelector('.field__error').textContent = '';
}

export function clearAllErrors(form) {
  form.querySelectorAll('.field--invalid .field__input').forEach(clearError);
}
