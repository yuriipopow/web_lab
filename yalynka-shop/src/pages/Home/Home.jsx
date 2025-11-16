import React, { useState } from 'react';
import Hero from '../../components/Hero/Hero';
import ProductGrid from '../../components/ProductGrid/ProductGrid';
import { useProducts } from '../../context/ProductsContext';
import PrimaryButton from '../../components/PrimaryButton/PrimaryButton';

function Home() {
  const { products } = useProducts();
  const baseFeatured = products.slice(0,4).map(v => ({
    id: v.id,
    name: v.name,
    price: v.price_uah,
    imageUrl: v.image,
    type: v.type
  }));
  const extra = products.slice(4).map(v => ({
    id: v.id,
    name: v.name,
    price: v.price_uah,
    imageUrl: v.image,
    type: v.type
  }));
  const [showMore, setShowMore] = useState(false);

  const combined = showMore ? [...baseFeatured, ...extra] : baseFeatured;

  return (
    <>
      <Hero />
      <section className="container" style={{marginTop: '2rem'}}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', flexWrap:'wrap', gap:'1rem'}}>
          <h2 style={{margin:0}}>Наші Хіти Продажу</h2>
          <PrimaryButton onClick={() => setShowMore(m => !m)} variant={showMore ? 'outline' : 'primary'}>
            {showMore ? 'Згорнути' : 'Показати більше'}
          </PrimaryButton>
        </div>
      </section>
      <ProductGrid products={combined} />
      {showMore && (
        <section className="container" style={{marginTop:'2rem'}}>
          <h3>Додатковий контент</h3>
          <p>Тут можна розмістити промо-банери, опис переваг або святкові поради щодо вибору ідеальної ялинки. Використовуйте цей блок для залучення користувачів.</p>
          <p>"View more" реалізовано шляхом керування станом <code>showMore</code> з додатковими товарами та контентом.</p>
        </section>
      )}
    </>
  );
}
export default Home;
