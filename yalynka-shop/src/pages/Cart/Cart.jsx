import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { incrementQty, decrementQty, removeFromCart, clearCart } from '../../store/actions';
import { incrementItemHeight, decrementItemHeight, setItemHeight } from '../../store/actions';
import { Link } from 'react-router-dom';
import './Cart.css';

function Cart() {
  const itemsObj = useSelector(state => state.cart.items || {});
  const dispatch = useDispatch();

  // keep cartKey with each entry
  const items = Object.entries(itemsObj).map(([key, entry]) => ({ key, ...entry }));
  const total = items.reduce((s, it) => s + it.product.price_uah * it.qty, 0);

  if (items.length === 0) {
    return (
      <section className="cart container">
        <h1>Кошик порожній</h1>
        <p>Додайте товари щоб продовжити.</p>
        <Link to="/catalog">← Повернутися до каталогу</Link>
      </section>
    );
  }

  return (
    <section className="cart container">
      <h1>Ваш кошик</h1>
      <div className="cart__list">
        {items.map(entry => (
          <div className="cart__row" key={entry.key}>
            <img src={entry.product.image} alt={entry.product.name} className="cart__image" />
            <div className="cart__info">
              <h3>{entry.product.name}</h3>
              {entry.customHeight != null && (
                <div className="cart__height">
                  <label>Висота:</label>
                  <div className="cart__height-controls">
                    <button onClick={() => dispatch(decrementItemHeight(entry.key))}>−10</button>
                    <input
                      type="number"
                      value={entry.customHeight}
                      onChange={e => dispatch(setItemHeight(entry.key, e.target.value))}
                      style={{width:80, textAlign:'center'}}
                    />
                    <button onClick={() => dispatch(incrementItemHeight(entry.key))}>+10</button>
                  </div>
                </div>
              )}
              <div className="cart__meta">
                <span className="cart__price">{entry.product.price_uah.toLocaleString('uk-UA')} грн</span>
                <div className="cart__qty">
                  <button onClick={() => dispatch(decrementQty(entry.key))}>−</button>
                  <span>{entry.qty}</span>
                  <button onClick={() => dispatch(incrementQty(entry.key))}>+</button>
                </div>
              </div>
            </div>
            <div className="cart__actions">
              <button className="cart__remove" onClick={() => dispatch(removeFromCart(entry.key))}>Видалити</button>
              <Link to={`/item/${entry.product.id}`} className="item-link">Деталі</Link>
            </div>
          </div>
        ))}
      </div>
      <div className="cart__summary">
        <div>Всього: <strong>{total.toLocaleString('uk-UA')} грн</strong></div>
        <div className="cart__buttons">
          <button className="btn-clear" onClick={() => dispatch(clearCart())}>Очистити кошик</button>
          <Link to="/checkout" className="btn-checkout" style={{display:'inline-block', textDecoration:'none', color:'#fff', padding:'.7rem 1.2rem', borderRadius:8}}>Оформити замовлення</Link>
        </div>
      </div>
    </section>
  );
}

export default Cart;
