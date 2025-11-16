import './Footer.css';

function Footer() {
  return (
    <footer className="footer">
      <div className="footer__container container">
        <div className="footer__column">
          <h4 className="footer__title">🎄 Ялинковий Базар</h4>
          <p>Приносимо свято у ваш дім з 2010 року.</p>
        </div>
        <div className="footer__column">
          <h4 className="footer__title">Навігація</h4>
          <a href="#/" className="footer__link">Доставка та оплата</a>
          <a href="#/" className="footer__link">Гарантія</a>
          <a href="#/" className="footer__link">Контакти</a>
        </div>
        <div className="footer__column">
          <h4 className="footer__title">Контакти</h4>
          <p>Email: info@yalynku.bazar.ua</p>
          <p>Телефон: +38 (099) 123-45-67</p>
        </div>
      </div>
      <div className="footer__copyright">
        <p>&copy; {new Date().getFullYear()} "Ялинковий Базар". Всі права захищено.</p>
      </div>
    </footer>
  );
}
export default Footer;
