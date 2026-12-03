// Масив-заглушка. Поля відповідають сутності materials з ТЗ (docs/tz.md)
export const materials = [
  { id: 1, type: 'practical', number: 1, title: 'Розгортання середовища розробки. Git та GitHub', category: 'Практичні роботи', date: '2026-09-02', downloads: 124, description: 'Встановлення Node.js, Git, локального сервера; базовий цикл роботи з Git, гілки, GitHub Pages.' },
  { id: 2, title: 'Архітектура сучасних вебзастосунків', category: 'Лекції', date: '2026-09-01', downloads: 210, description: 'Клієнт-серверна модель, протокол HTTP, SPA та MPA, огляд стеку React + PHP + MySQL.' },
  { id: 3, title: 'Препроцесор SCSS: партіали, змінні, міксини', category: 'Лекції', date: '2026-09-15', downloads: 98, description: 'Синтаксис SCSS, модульна система @use, організація стилів за архітектурою 7-1.' },
  { id: 4, title: 'Методологія БЕМ і UI-кіт', category: 'Презентації', date: '2026-09-22', downloads: 76, description: 'Блоки, елементи, модифікатори; стани компонентів; доступність інтерфейсу.' },
  { id: 5, title: 'Модулі ES6, класи та методи колекцій', category: 'Лекції', date: '2026-10-06', downloads: 143, description: 'import/export, класи з приватними полями, map, filter, find, reduce.' },
  { id: 6, type: 'practical', number: 6, title: 'Делегування подій і валідація форм', category: 'Практичні роботи', date: '2026-10-13', downloads: 87, description: 'Один обробник на контейнері, FormData, клієнтська валідація з виведенням помилок.' },
  { id: 7, title: 'Fetch API та async/await', category: 'Презентації', date: '2026-10-27', downloads: 65, description: 'Запити до REST API, перевірка response.ok, три стани інтерфейсу.' },
  { id: 8, title: 'Чек-лист доступності вебсторінки', category: 'Довідники', date: '2026-11-10', downloads: 51, description: 'Контраст, фокус, підписи полів, навігація клавіатурою — що перевіряти перед здачею.' },
  { id: 9, title: 'Основи React: компоненти та властивості', category: 'Лекції', date: '2026-11-17', downloads: 39, description: 'JSX, функціональні компоненти, props, створення проєкту засобами Vite.' },
  { id: 10, title: 'Шпаргалка з команд Git', category: 'Довідники', date: '2026-11-24', downloads: 188, description: 'status, add, commit, push, pull, branch, merge, log — з прикладами.' },
  { id: 11, type: 'practical', number: 10, title: 'Стан компонента та хук useState', category: 'Практичні роботи', date: '2026-11-28', downloads: 12, description: 'Керовані поля, підняття стану, умовний рендеринг.' },
];
