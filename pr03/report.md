# Звіт до практичної роботи № 3

**Тема:** Рефакторинг стилів проєкту засобами SCSS: структура партіалів, змінні та міксини
**Виконав(ла):** Попов Артем, група 5-ІПБ

**Мета:** налаштувати компіляцію SCSS засобами npm, розкласти стилі на партіали, винести
повторювані значення у змінні, застосувати вкладеність і міксини, не змінивши вигляду сторінки.

## 1. Налаштування

```bash
npm init -y
npm install --save-dev sass
npm run css          # режим спостереження, expanded
npm run build:css    # стиснений файл без source map
```

`.gitignore` доповнено рядком `css/main.css.map`.

## 2. Структура SCSS

```
scss/
├── abstracts/  _variables.scss  _mixins.scss
├── base/       _reset.scss      _typography.scss
├── layout/     _container.scss  _header.scss  _footer.scss
├── components/ (заповниться на ПР4)
├── pages/      _home.scss
└── main.scss
```

## 3. `main.scss` і порядок підключення

```scss
@use 'abstracts/variables' as *;
@use 'abstracts/mixins' as *;
@use 'base/reset';
@use 'base/typography';
@use 'layout/container';
@use 'layout/header';
@use 'layout/footer';
@use 'pages/home';
```

Спочатку абстракції (не генерують CSS, але потрібні решті), потім скидання й базова типографіка
(найзагальніші правила), далі каркас сторінки, компоненти й нарешті правила конкретних сторінок —
пізніші, точніші правила перекривають загальні за каскадом.

## 4. Змінні

Див. `scss/abstracts/_variables.scss`: кольори (`$color-primary`, `$color-primary-dark`,
`$color-secondary`, `$color-text`, `$color-muted`, `$color-bg`, `$color-border`, `$color-on-primary`),
типографіка (`$font-base`, `$fs-*`, `$lh-base`), розміри (`$radius`, `$space`, `$shadow`,
`$transition`, `$container-width`, `$header-height`), точки адаптивності (`$bp-tablet`, `$bp-desktop`).

**Принцип іменування:** за призначенням, а не за виглядом — `$color-primary`, а не `$green`;
префікс групи (`color-`, `fs-`, `bp-`) — щоб автодоповнення показувало всі змінні групи.

Перевірка: заміна `$color-primary` на `#1d4ed8` перефарбувала шапку й заголовок, після чого
значення повернуто.

## 5. Міксини

```scss
@mixin respond-to($breakpoint) {
  @if $breakpoint == tablet {
    @media (min-width: $bp-tablet) { @content; }
  } @else if $breakpoint == desktop {
    @media (min-width: $bp-desktop) { @content; }
  } @else {
    @error 'Невідома точка адаптивності: #{$breakpoint}';
  }
}

@mixin text-truncate($lines: 1) { … }   // повний код — scss/abstracts/_mixins.scss
@mixin flex-center($direction: row) { … }
```

Застосування (медіазапит тепер поруч зі своїм правилом, а не в кінці файлу):

```scss
.hero__title — у pages/_home.scss
  &__title {
    font-size: $fs-xl;
    @include respond-to(tablet) { font-size: $fs-xxl; }
  }
```

## 6. «До» і «після»

Вихідний монолітний файл збережено як [`style-before.css`](style-before.css). Скомпільований
`css/main.css` містить ті самі правила з тими самими значеннями — вигляд сторінки не змінився
.

![Рис. 1. До рефакторингу — монолітний style-before.css](screenshots/before-css.png)

*Рис. 1. До рефакторингу — монолітний style-before.css*

![Рис. 2. Після рефакторингу — скомпільований з SCSS css/main.css (розбіжностей немає)](screenshots/after-scss.png)

*Рис. 2. Після рефакторингу — скомпільований з SCSS css/main.css (розбіжностей немає)*


## 7. SCSS ↔ CSS (блок `header`)

```scss
.header {
  background: $color-primary;
  &__nav {
    display: flex;
    gap: $space * 3;
    a {
      color: $color-on-primary;
      &:hover { color: $color-secondary; }
    }
  }
}
```

```css
.header { background: #2f6f4e; }
.header__nav { display: flex; gap: 24px; }
.header__nav a { color: #ffffff; }
.header__nav a:hover { color: #f0a202; }
```

Глибина вкладеності ≤ 3, селектори не довші, ніж у вихідному CSS.

## 8. Коміти

```
Налаштовано компіляцію SCSS та структуру партіалів
Винесено кольори, типографіку та розміри у змінні
Додано міксини адаптивності та вирівнювання
```

## 9. Висновок

Зміна фірмового кольору чи точки адаптивності тепер робиться в одному рядку `_variables.scss`;
стилі кожної частини сторінки лежать в окремому файлі, тож їх легко знайти; медіазапити записано
поруч із правилами, до яких вони належать.

## Відповіді на контрольні питання

1. **Підкреслення** (`_header.scss`) позначає партіал: Sass не компілює його в окремий CSS-файл,
   він лише підключається в інші файли.
2. **Порядок підключення** важливий, бо за однакової специфічності перемагає пізніше правило;
   крім того, змінні мають бути доступні до використання.
3. **`reset` після `components`** обнулить відступи й інші властивості компонентів
   (`* { margin: 0; padding: 0 }` та ін.), оформлення «злетить».
4. **`$color-primary`, а не `$green`**: після ребрендингу на синій змінна `$green` міститиме синій
   колір — назва бреше; назва за призначенням лишається правдивою.
5. **Вкладеність** додає селектори-предки: `.header .nav a` має вищу специфічність, ніж `.link`.
   Глибока вкладеність → довгі селектори → важко перекрити → `!important`. Тому ≤ 3 рівні й `&`.
6. **`@content`** вставляє блок правил, переданий під час `@include`, всередину медіазапиту.
   Без нього міксин міг би лише генерувати заздалегідь задані властивості.
7. **SCSS у репозиторії**, бо це вихідний код; CSS генерується з нього автоматично. Правки в
   згенерованому CSS загубляться після наступної компіляції.

**Самостійне опрацювання:** розмір `css/main.css` у режимі `expanded` — 1,07 КБ, у `compressed` —
0,83 КБ (1075 → 834 байти, −22 %).
