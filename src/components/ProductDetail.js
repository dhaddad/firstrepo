import React, { useState } from 'react';

function ProductDetail({ product, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  const handleAddToCart = () => {
    onAddToCart(product, quantity);
    onClose();
  };

  const incrementQuantity = () => {
    if (quantity < product.stock) {
      setQuantity(quantity + 1);
    }
  };

  const decrementQuantity = () => {
    if (quantity > 1) {
      setQuantity(quantity - 1);
    }
  };

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>×</button>
        <div className="product-detail">
          <div>
            <img
              src={product.image}
              alt={product.name}
              className="product-detail-image"
            />
          </div>
          <div className="product-detail-info">
            <div className="product-category">{product.category}</div>
            <h2>{product.name}</h2>
            <p className="product-description">{product.description}</p>
            <div className="product-price">${product.price.toFixed(2)}</div>

            <div className="detail-section">
              <h4>🥘 Ingredients</h4>
              <p>{product.ingredients}</p>
            </div>

            <div className="detail-section">
              <h4>❄️ Storage Instructions</h4>
              <p>{product.storage}</p>
            </div>

            <div className="detail-section">
              <div className={`stock-info ${product.stock < 10 ? 'low-stock' : ''}`}>
                {product.stock > 0
                  ? `${product.stock} available`
                  : 'Out of stock'}
              </div>
            </div>

            {product.stock > 0 && (
              <>
                <div className="quantity-selector">
                  <label>Quantity:</label>
                  <div className="quantity-controls">
                    <button
                      className="quantity-btn"
                      onClick={decrementQuantity}
                      disabled={quantity <= 1}
                    >
                      −
                    </button>
                    <span className="quantity-display">{quantity}</span>
                    <button
                      className="quantity-btn"
                      onClick={incrementQuantity}
                      disabled={quantity >= product.stock}
                    >
                      +
                    </button>
                  </div>
                </div>

                <button
                  className="add-to-cart-btn"
                  onClick={handleAddToCart}
                  disabled={product.stock === 0}
                >
                  Add to Cart - ${(product.price * quantity).toFixed(2)}
                </button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetail;
