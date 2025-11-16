import './Header.css';
import { Link, NavLink } from 'react-router-dom';

function Header() {
  return (
    <header className="header">
      <nav className="header__nav container">
        <Link to="/" className="header__logo">
          🎄 Ялинковий Базар
        </Link>
        <div className="header__links">
          <NavLink to="/" end>Головна</NavLink>
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/about">Про нас</NavLink>
          <NavLink to="/contacts">Контакти</NavLink>
        </div>
        <Link to="/cart" className="header__cart">
          🛒
          <span className="header__cart-badge">0</span>
        </Link>
      </nav>
    </header>
  );
}
export default Header;