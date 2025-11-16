import './ProductGrid.css';
import ProductCard from '../ProductCard/ProductCard';

// Приймає масив products через пропс, рендерить картки
function ProductGrid({ products = [] }) {
  return (
    <section className="product-grid-section container">
      <h2 className="product-grid-section__title">Наші Хіти Продажу</h2>
      <div className="product-grid">
        {products.map(product => (
          <ProductCard
            key={product.id}
            name={product.name}
            price={product.price}
            imageUrl={product.imageUrl}
            type={product.type}
          />
        ))}
      </div>
    </section>
  );
}
export default ProductGrid;