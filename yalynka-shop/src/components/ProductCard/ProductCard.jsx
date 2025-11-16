import './ProductCard.css';
function ProductCard({ name, price, imageUrl, type }) {
  // Динамічно міняємо клас для чіпа
  const chipClassName = type === 'live' 
    ? "product-card__chip product-card__chip--live" 
    : "product-card__chip product-card__chip--artificial";

  return (
    <div className="product-card">
      <img src={imageUrl} alt={name} className="product-card__image" />
      <div className="product-card__content">
        <div className="product-card__header">
          <h3 className="product-card__name">{name}</h3>
          <span className={chipClassName}>
            {type === 'live' ? 'Жива' : 'Штучна'}
          </span>
        </div>
        <p className="product-card__price">{price} грн</p>
        <button className="product-card__button">
          Додати в кошик
        </button>
      </div>
    </div>
  );
}
export default ProductCard;