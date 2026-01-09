import React from 'react';

function ProductCatalog({ products, onProductClick }) {
  return (
    <div className="products-section">
      <h2>Our Menu</h2>
      <div className="products-grid">
        {products.map(product => (
          <div
            key={product.id}
            className="product-card"
            onClick={() => onProductClick(product)}
          >
            <img
              src={product.image}
              alt={product.name}
              className="product-image"
            />
            <div className="product-info">
              <div className="product-category">{product.category}</div>
              <h3>{product.name}</h3>
              <p className="product-description">{product.description}</p>
              <div className="product-price">${product.price.toFixed(2)}</div>
              <div className={`stock-info ${product.stock < 10 ? 'low-stock' : ''}`}>
                {product.stock > 0
                  ? `${product.stock} in stock`
                  : 'Out of stock'}
              </div>
              <button className="view-details-btn">
                View Details
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default ProductCatalog;
