import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useProducts } from '../../context/ProductsContext';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton';
import './Item.css';
import Loader from '../../components/Loader/Loader';
import * as productsApi from '../../api/productsApi';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/actions';

function Item() {
  const { id } = useParams();
  const { products } = useProducts();
  const ctxProduct = products.find(p => p.id === id);

  const [product, setProduct] = useState(ctxProduct || null);
  const [loading, setLoading] = useState(!ctxProduct);

  useEffect(() => {
    let mounted = true;
    async function load() {
      setLoading(true);
      try {
        const data = await productsApi.getProductById(id);
        if (mounted) setProduct(data);
      } catch (err) {
        console.error('Failed to load product', err);
        if (mounted) setProduct(null);
      } finally {
        if (mounted) setLoading(false);
      }
    }
    // fetch if not present in context or to ensure freshest data
    if (!ctxProduct) {
      load();
    } else {
      // still attempt to fetch to ensure up-to-date (optional)
      // you can comment out the next line to avoid extra request
      load();
    }
    return () => { mounted = false; };
  }, [id, ctxProduct]);

  const dispatch = useDispatch();

  const handleAdd = () => {
    if (product) {
      dispatch(addToCart(product));
    }
  };

  if (loading) {
    return (
      <section className="item container" style={{display:'flex', justifyContent:'center'}}>
        <Loader size={64} />
      </section>
    );
  }

  if (!product) {
    return (
      <section className="item container">
        <h1>Товар не знайдено</h1>
        <p>Можливо, він був видалений або id невірний.</p>
        <Link to="/catalog">← Повернутися до каталогу</Link>
      </section>
    );
  }

  return (
    <section className="item container">
      <div className="item__layout">
        <div className="item__image-wrapper">
          <img src={product.image} alt={product.name} className="item__image" />
          <span className={`item__chip item__chip--${product.type}`}>{product.type === 'live' ? 'Жива' : 'Штучна'}</span>
        </div>
        <div className="item__details">
          <h1 className="item__title">{product.name}</h1>
          <ul className="item__specs">
            <li><strong>Висота:</strong> {product.height_cm} см</li>
            <li><strong>Матеріал:</strong> {product.material}</li>
            <li><strong>Тип:</strong> {product.type === 'live' ? 'Жива' : 'Штучна'}</li>
          </ul>
          <p className="item__price">{product.price_uah.toLocaleString('uk-UA')} грн</p>
          <PrimaryButton onClick={handleAdd}>Додати в кошик</PrimaryButton>
          <div className="item__actions">
            <Link to="/catalog" className="item__back">← До каталогу</Link>
            <Link to="/" className="item__back">На головну</Link>
          </div>
        </div>
      </div>
      <div className="item__extra">
        <h2>Опис</h2>
        <p>Ця ялинка створить казкову атмосферу у вашому домі. Висока якість матеріалів гарантує довговічність та реалістичний вигляд. Ідеально для прикрашання і створення святкового настрою.</p>
        <p>Догляд: зберігайте в сухому місці, уникайте тривалого впливу прямих сонячних променів для штучних моделей.</p>
      </div>
    </section>
  );
}

export default Item;
