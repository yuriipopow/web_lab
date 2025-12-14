import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import './Success.css';

function Success() {
  const loc = useLocation();
  const { orderId, values } = loc.state || {};

  return (
    <section className="success container">
      <div className="success__card">
        <h1>Дякуємо за замовлення!</h1>
        {orderId ? (
          <>
            <p>Ваш номер замовлення: <strong>{orderId}</strong></p>
            {values && (
              <div className="success__details">
                <h3>Контактні дані:</h3>
                <ul>
                  <li><strong>Імʼя:</strong> {values.firstName} {values.lastName}</li>
                  <li><strong>Email:</strong> {values.email}</li>
                  <li><strong>Телефон:</strong> {values.phone}</li>
                  <li><strong>Адреса:</strong> {values.address}</li>
                  <li><strong>Індекс:</strong> {values.postalCode}</li>
                </ul>
              </div>
            )}
            <p>Ми надішлемо вам листа з підтвердженням.</p>
            <Link to="/" className="btn btn--primary">Повернутися на головну</Link>
          </>
        ) : (
          <>
            <p>Схоже, ви потрапили сюди без замовлення.</p>
            <Link to="/catalog" className="btn btn--outline">Повернутись до каталогу</Link>
          </>
        )}
      </div>
    </section>
  );
}

export default Success;
