import React from 'react';
import './ItemCard.css';
import { Link } from 'react-router-dom';
import PrimaryButton from '../PrimaryButton/PrimaryButton';
import { useDispatch } from 'react-redux';
import { addToCart } from '../../store/actions';

function ItemCard({ variant }) {
  const { name, image, price_uah, height_cm, material, type } = variant;
  const chipClass = type === 'live' ? 'item-card__chip item-card__chip--live' : 'item-card__chip item-card__chip--artificial';
  const dispatch = useDispatch();
  const handleAdd = () => {
    dispatch(addToCart(variant));
  };

  return (
    <div className="item-card">
      <div className="item-card__image-wrapper">
        <img src={image} alt={name} className="item-card__image" />
        <span className={chipClass}>{type === 'live' ? 'Жива' : 'Штучна'}</span>
      </div>
      <div className="item-card__body">
        <h3 className="item-card__name">{name}</h3>
        <ul className="item-card__specs">
          <li><strong>Висота:</strong> {height_cm} см</li>
          <li><strong>Матеріал:</strong> {material}</li>
        </ul>
        <p className="item-card__price">{price_uah.toLocaleString('uk-UA')} грн</p>
        <div className="item-card__actions">
          <PrimaryButton variant="outline" onClick={handleAdd}>В кошик</PrimaryButton>
          <Link to={`/item/${variant.id}`} className="item-card__view-more">Детальніше →</Link>
        </div>
      </div>
    </div>
  );
}
export default ItemCard;
