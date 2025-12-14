import './ProductCard.css';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/actions';

function ProductCard({ name, price, imageUrl, type }) {
  // Динамічно міняємо клас для чіпа
  const chipClassName = type === 'live' 
    ? "product-card__chip product-card__chip--live" 
    : "product-card__chip product-card__chip--artificial";

  const dispatch = useDispatch();
  const handleAdd = () => {
    // product shape expected by reducer: include id, name, price_uah, image, type, etc.
    // here we have limited props; keep minimal product object
    const product = {
      id: name, // fallback id when not available (ProductGrid uses simplified objects) — you may replace this with real id if passed
      name,
      price_uah: price,
      image: imageUrl,
      type
    };
    dispatch(addToCart(product));
  };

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
        <button className="product-card__button" onClick={handleAdd}>
          Додати в кошик
        </button>
      </div>
    </div>
  );
}
export default ProductCard;