# Звіт до практичної роботи № 9

**Тема:** Створення проєкту React засобами Vite: структура застосунку, перші компоненти,
передавання властивостей
**Виконав(ла):** Попов Артем, група 5-ІПБ

**Мета:** створити проєкт React засобами Vite, перенести наявні модулі та стилі, оголосити
функціональні компоненти й передати їм властивості.

## Запуск

```bash
npm create vite@latest webproject-react -- --template react   # шаблон, далі очищено App.jsx/App.css
cd webproject-react
npm install
npm install --save-dev sass
npm run dev      # http://localhost:5173
npm run build    # збірка в dist/
```

Перевірено: `npm run build` — без помилок (41 модуль, JS 150 КБ / 49 КБ gzip, CSS 8,4 КБ).

## 1. Структура проєкту

| Тека / файл | Призначення |
|---|---|
| `index.html` | єдина HTML-сторінка, точка монтування `#root` |
| `vite.config.js` | налаштування Vite + плагін React |
| `public/` | статичні файли без обробки (favicon) |
| `src/main.jsx` | точка входу: підключає `styles/main.scss`, монтує `<App />` |
| `src/App.jsx` | кореневий компонент, збирає сторінку |
| `src/components/` | компоненти UI-кіту й сторінки (`Button`, `Card`, `Field`, `Alert`, `MaterialList`, `Header`, `Footer`) |
| `src/models/` | клас `Material` (з ПР5) |
| `src/services/` | `Store`, `api.js`, кеш (з ПР5–ПР8) |
| `src/utils/` | форматування, валідація, debounce, повідомлення про помилки (з ПР5–ПР8) |
| `src/data/` | масив-заглушка |
| `src/styles/` | SCSS з ПР3–ПР4 (структура партіалів без змін) |

## 2. Що перенесено, змінено, переписано

| Що | Доля | Чому |
|---|---|---|
| `models/Material.js` | без змін | не залежить від DOM |
| `utils/format.js`, `validate.js`, `debounce.js`, `errorMessage.js`, `persist.js` | без змін | чисті функції |
| `services/store.js`, `api.js`, `cache.js`, `materials.js` | без змін | працюють з даними, а не з інтерфейсом |
| `data/materials.js` | без змін | — |
| `scss/` → `src/styles/` | перенесено; з `main.scss` прибрано `pages/home` і `pages/ui-kit` | сторінок-вітрин у застосунку немає; компіляцію робить Vite |
| `utils/escape.js` | не перенесено | React сам екранує текст у `{…}` |
| `ui/renderCard.js`, `renderList.js`, `renderCategories.js`, `renderDetails.js`, `renderStatus.js` | **переписано** компонентами | генерація рядків не потрібна |
| `ui/modal.js`, `ui/formErrors.js`, делеговані обробники в `main.js` | будуть замінені на ПР10 | React керує подіями через `onClick`/`onChange` |

## 3. Компоненти `Button` і `Card`

```jsx
export function Button({ variant = 'primary', size, type = 'button', disabled = false, onClick, children, ...rest }) {
  const className = ['button', `button--${variant}`, size && `button--${size}`].filter(Boolean).join(' ');
  return (
    <button className={className} type={type} disabled={disabled} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
```

```jsx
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
        <Button size="small" onClick={(event) => onOpen?.(material, event.currentTarget)}>Детальніше</Button>
      </div>
    </article>
  );
}
```

## 4. Декомпозиція інтерфейсу

| Компонент | Властивості | Власний стан |
|---|---|---|
| `App` | — | ні |
| `Header`, `Footer` | — | ні |
| `MaterialList` | `items`, `onOpen` | ні |
| `Card` | `material`, `onOpen` | ні |
| `Button` | `variant`, `size`, `type`, `disabled`, `onClick`, `children` | ні |
| `Field` | `label`, `name`, `type`, `value`, `error`, `onChange`, `as`, `children` | ні |
| `Alert` | `variant`, `children` | ні |

## 5. Знімки екрана

![Рис. 1. Застосунок React, зібраний з компонентів](screenshots/react-app.png)

*Рис. 1. Застосунок React, зібраний з компонентів*

Дерево компонентів (React Developer Tools → Components):

```
App
├── Header
├── Alert (variant="warning")
├── MaterialList (items: Material[11], onOpen)
│   └── Card ×11 (material, onOpen)
│       └── Button (size="small", onClick)
└── Footer
```


## 6. Коміти

```
Створено проєкт React на Vite, підключено SCSS
Перенесено моделі, сервіси та службові модулі
Реалізовано базові компоненти UI-кіту
Зібрано сторінку каталогу з компонентів
```

## 7. Висновок

Прогноз справдився: модулі без звернень до DOM (`models/`, `services/`, `utils/`) перенесено без
жодної зміни; переписано лише теку `ui/` — функції, що будували рядки HTML. Класи UI-кіту
використано повторно без змін.

## Відповіді на контрольні питання

1. **`models/` і `utils/` без змін**, бо вони не звертаються до DOM і не залежать від способу
   побудови інтерфейсу — це звичайні модулі ES, які однаково працюють і у ванільному JS, і в React.
2. **`npm run dev`** запускає сервер розробки: віддає модулі браузеру «на льоту» (нативні ES-модулі),
   компілює JSX і SCSS за запитом, гаряче оновлення без перезавантаження. **`npm run build`** —
   разова збірка для продакшну: об'єднання й мінімізація, хеші в іменах файлів, результат у `dist/`.
3. **Велика літера**: JSX вважає `<card>` HTML-тегом, а `<Card>` — компонентом (викликом функції).
4. **`children`** — вміст між відкривним і закривним тегом: `<Button>Зберегти</Button>` →
   `children = 'Зберегти'`. Можна передати текст, елементи, інші компоненти.
5. **`variant` замість класу**: користувач компонента не знає про БЕМ-класи; допустимі значення
   задаються явно, а зміна іменування класів торкнеться лише `Button`.
6. **Індекс як `key`**: після сортування чи фільтрації той самий індекс отримає інший запис — React
   переплутає елементи (стан, фокус, анімації залишаться не на тій картці). `key` має бути
   стабільним — `item.id`.
7. **Властивості лише для читання**: дані належать батьківському компоненту; зміна `props`
   усередині дочірнього порушує односторонній потік даних і не спричиняє перемальовування.
   Щоб змінити дані, дочірній компонент викликає функцію, передану батьком.
