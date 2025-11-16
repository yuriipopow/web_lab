import './Hero.css';
function Hero() {
  return (
    <section className="hero">
      <div className="hero__overlay"></div>
      <div className="hero__content container">
        <h1 className="hero__title">Знайди свою ідеальну ялинку!</h1>
        <p className="hero__subtitle">Найкращі живі та штучні ялинки для твого свята.</p>
        <a href="#/" className="hero__button">
          Перейти до каталогу
        </a>
      </div>
    </section>
  );
}
export default Hero;