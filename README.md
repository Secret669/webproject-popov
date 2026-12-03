# Практичні роботи 1–10 · Вебтехнології та вебдизайн

**Виконав:** Попов Артем, група 5-ІПБ

**Репозиторій:** https://github.com/Secret669/webproject-popov  
**GitHub Pages:** https://secret669.github.io/webproject-popov/pr08/webproject/catalog.html (каталог ПР08), https://secret669.github.io/webproject-popov/pr04/webproject/ui-kit.html (UI-кіт)

Наскрізний проєкт: **«Каталог методичних матеріалів»** (MetodHub) — React + PHP + MySQL.

Кожна тека `prNN/` — це стан проєкту після відповідної практичної роботи плюс `report.md`
(звіт з відповідями на контрольні питання). Місця, які треба заповнити власними даними
(ПІБ, група, посилання на GitHub, знімки екрана), позначено `‹…›`.

| № | Тема | Що всередині |
|---|------|--------------|
| 01 | Середовище розробки, Git та GitHub | `webproject/` (README, .gitignore, index.html, check.php), `git-commands.md` |
| 02 | ТЗ, карта сайту, ескіз БД | `docs/tz.md`, `docs/db-schema.dbml` |
| 03 | SCSS: партіали, змінні, міксини | `webproject/scss/…`, `package.json` |
| 04 | UI-кіт за БЕМ | `scss/components/*`, `ui-kit.html`, темна тема |
| 05 | Модулі ES, класи, колекції | `js/models`, `js/services/store.js`, `js/ui`, `catalog.html` |
| 06 | Делегування, форми, валідація | пошук/фільтр, модальне вікно, `utils/validate.js` |
| 07 | Fetch + публічне REST API | `services/api.js`, перетворювач, 3 стани |
| 08 | Debounce, AbortController, кеш, вебсховище | `utils/debounce.js`, `services/cache.js`, `utils/persist.js` |
| 09 | React + Vite, перші компоненти | `webproject-react/` |
| 10 | Стан, списки, умовний рендеринг | `webproject-react/` з `useState`, формою, модалкою |

## Як запустити

* ПР01–ПР08 (статичні сторінки з модулями ES) — лише через локальний сервер, не подвійним кліком:
  ```
  cd pr08/webproject
  npm install
  npm run css        # компіляція SCSS (у другому терміналі)
  npx serve .        # або Live Server у VS Code / XAMPP
  ```
* ПР09–ПР10:
  ```
  cd pr10/webproject-react
  npm install
  npm run dev
  ```

ПР07–ПР08 беруть дані з публічного API Open Library (`https://openlibrary.org/search.json`).
