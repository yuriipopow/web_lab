import './Header.css';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { isAuthenticated, logoutUser, getUserEmail } from '../../utils/auth';
import { setCart } from '../../store/actions';

function Header() {
  const total = useSelector(state => {
    const items = state?.cart?.items || {};
    return Object.values(items).reduce((s, it) => s + (it.qty || 0), 0);
  });

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const authenticated = isAuthenticated();
  const email = authenticated ? getUserEmail() : null;

  const onSignOut = () => {
    logoutUser();
    // clear in-memory cart when user signs out
    try { dispatch(setCart({ items: {} })); } catch (e) {}
    navigate('/login', { replace: true });
  };

  return (
    <header className="header">
      <nav className="header__nav container">
        <Link to="/" className="header__logo">
          🎄 Ялинковий Базар
        </Link>

        <div className="header__links">
          {authenticated ? (
            <>
              <NavLink to="/" end>Головна</NavLink>
              <NavLink to="/catalog">Каталог</NavLink>
              <NavLink to="/about">Про нас</NavLink>
              <NavLink to="/contacts">Контакти</NavLink>
            </>
          ) : (
            <>
              <NavLink to="/login">Увійти</NavLink>
              <NavLink to="/register">Реєстрація</NavLink>
            </>
          )}
        </div>

        <div style={{display:'flex', alignItems:'center', gap:'.75rem'}}>
          {authenticated && <div style={{color:'#fff', fontSize:'.9rem'}}>Hi, {email}</div>}
          <Link to="/cart" className="header__cart" aria-label="cart">
            🛒
            <span className="header__cart-badge">{total}</span>
          </Link>
          {authenticated && (
            <button onClick={onSignOut} style={{marginLeft:8, background:'transparent', border:'1px solid rgba(255,255,255,.18)', color:'#fff', padding:'6px 10px', borderRadius:8, cursor:'pointer'}}>
              Sign out
            </button>
          )}
        </div>
      </nav>
    </header>
  );
}
export default Header;