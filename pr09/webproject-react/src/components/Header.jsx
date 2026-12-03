export function Header() {
  return (
    <header className="header">
      <div className="container header__inner">
        <a className="header__logo" href="/">MetodHub</a>
        <nav className="header__nav" aria-label="Головне меню">
          <a className="header__link" href="/">Каталог</a>
          <a className="header__link" href="#feedback">Зворотний зв'язок</a>
        </nav>
      </div>
    </header>
  );
}
