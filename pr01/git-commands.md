# Послідовність команд ПР01

```bash
# Завдання 1 — перевірка інструментів
node -v
npm -v
git --version
git config --global user.name "Попов Артем"
git config --global user.email "ваша@пошта"
git config --global init.defaultBranch main
git config --list

# Завдання 3 — репозиторій
mkdir webproject-popov && cd webproject-popov
git init
# створити README.md і .gitignore (див. теку webproject/)
git add .
git commit -m "Створено структуру проєкту та README"
git remote add origin https://github.com/Secret669/webproject-popov.git
git branch -M main
git push -u origin main

# Завдання 4 — гілка та злиття
git checkout -b feature/index-page
# додати index.html
git add index.html
git commit -m "Додано сторінку-заглушку застосунку"
# додати css/style.css і підключити його
git add css/style.css index.html
git commit -m "Додано стилі оформлення сторінки-заглушки"
git checkout main
git merge feature/index-page
git push
git log --oneline --graph --all

# Завдання 5 — GitHub Pages
# Settings → Pages → Source: Deploy from a branch → Branch: main / (root) → Save
# Адреса: https://Secret669.github.io/webproject-popov/
```

Очікуваний вигляд `git log --oneline --graph --all` (≥ 4 комітів):

```
* 3c1e9a2 (HEAD -> main, origin/main, feature/index-page) Додано стилі оформлення сторінки-заглушки
* 8b47d10 Додано сторінку-заглушку застосунку
* a91f5c3 Додано файл перевірки PHP
* 1d02e7f Створено структуру проєкту та README
```
