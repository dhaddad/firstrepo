import React from 'react';

function CartSidebar({ isOpen, onClose, cart, onUpdateQuantity, onRemoveItem, total, onCheckout }) {
  const MINIMUM_ORDER = 50;
  const canCheckout = total >= MINIMUM_ORDER;

  return (
    <>
      {isOpen && <div className="modal-overlay" onClick={onClose} />}
      <div className={`cart-sidebar ${isOpen ? 'open' : ''}`}>
        <div className="cart-header">
          <h2>Your Cart</h2>
          <button className="close-cart" onClick={onClose}>×</button>
        </div>

        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="cart-empty">
              <p>Your cart is empty</p>
              <p>Add some delicious Middle Eastern dishes!</p>
            </div>
          ) : (
            cart.map(item => (
              <div key={item.id} className="cart-item">
                <img src={item.image} alt={item.name} className="cart-item-image" />
                <div className="cart-item-info">
                  <h4>{item.name}</h4>
                  <div className="cart-item-price">${item.price.toFixed(2)} each</div>
                  <div className="cart-item-controls">
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity - 1)}>
                      −
                    </button>
                    <span>{item.quantity}</span>
                    <button onClick={() => onUpdateQuantity(item.id, item.quantity + 1)}>
                      +
                    </button>
                    <button
                      className="remove-item"
                      onClick={() => onRemoveItem(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="cart-footer">
            <div className="cart-subtotal">
              <span>Subtotal:</span>
              <span>${total.toFixed(2)}</span>
            </div>

            {!canCheckout && (
              <div className="minimum-order-warning">
                ⚠️ Minimum order is ${MINIMUM_ORDER.toFixed(2)}.
                Add ${(MINIMUM_ORDER - total).toFixed(2)} more to checkout.
              </div>
            )}

            <button
              className="checkout-btn"
              onClick={onCheckout}
              disabled={!canCheckout}
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
}

export default CartSidebar;
