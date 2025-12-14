import './Header.css';
import { Link, NavLink } from 'react-router-dom';
import { useSelector } from 'react-redux';

function Header() {
  const total = useSelector(state => {
    const items = state?.cart?.items || {};
    return Object.values(items).reduce((s, it) => s + (it.qty || 0), 0);
  });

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
          <span className="header__cart-badge">{total}</span>
        </Link>
      </nav>
    </header>
  );
}
export default Header;