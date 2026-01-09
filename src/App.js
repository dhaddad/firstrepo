import React, { useState } from 'react';
import './App.css';
import { products as initialProducts } from './data/products';
import ProductCatalog from './components/ProductCatalog';
import ProductDetail from './components/ProductDetail';
import CartSidebar from './components/CartSidebar';
import Checkout from './components/Checkout';
import OrderConfirmation from './components/OrderConfirmation';

function App() {
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [currentView, setCurrentView] = useState('catalog'); // catalog, checkout, confirmation
  const [orderDetails, setOrderDetails] = useState(null);

  const addToCart = (product, quantity) => {
    const existingItem = cart.find(item => item.id === product.id);

    if (existingItem) {
      setCart(cart.map(item =>
        item.id === product.id
          ? { ...item, quantity: item.quantity + quantity }
          : item
      ));
    } else {
      setCart([...cart, { ...product, quantity }]);
    }

    // Update stock
    setProducts(products.map(p =>
      p.id === product.id
        ? { ...p, stock: p.stock - quantity }
        : p
    ));
  };

  const updateCartQuantity = (productId, newQuantity) => {
    const cartItem = cart.find(item => item.id === productId);
    const product = products.find(p => p.id === productId);

    if (newQuantity === 0) {
      removeFromCart(productId);
      return;
    }

    const quantityDiff = newQuantity - cartItem.quantity;

    setCart(cart.map(item =>
      item.id === productId
        ? { ...item, quantity: newQuantity }
        : item
    ));

    // Update stock
    setProducts(products.map(p =>
      p.id === productId
        ? { ...p, stock: p.stock - quantityDiff }
        : p
    ));
  };

  const removeFromCart = (productId) => {
    const cartItem = cart.find(item => item.id === productId);

    // Restore stock
    setProducts(products.map(p =>
      p.id === productId
        ? { ...p, stock: p.stock + cartItem.quantity }
        : p
    ));

    setCart(cart.filter(item => item.id !== productId));
  };

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0);
  };

  const getCartCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0);
  };

  const handleCheckout = () => {
    setCurrentView('checkout');
    setIsCartOpen(false);
  };

  const handlePlaceOrder = (customerInfo) => {
    const order = {
      orderNumber: `ZC${Date.now()}`,
      items: cart,
      customerInfo,
      total: getCartTotal(),
      date: new Date().toLocaleDateString(),
      time: new Date().toLocaleTimeString()
    };

    setOrderDetails(order);
    setCart([]);
    setCurrentView('confirmation');
  };

  const handleContinueShopping = () => {
    setCurrentView('catalog');
    setOrderDetails(null);
  };

  return (
    <div className="App">
      <header className="header">
        <div className="header-content">
          <div className="logo-section">
            <div>
              <h1>Zeina's Catering</h1>
              <p>Authentic Frozen Middle Eastern Foods</p>
            </div>
          </div>
          <nav className="header-nav">
            {currentView !== 'catalog' && (
              <button className="btn-secondary" onClick={handleContinueShopping}>
                ← Back to Shop
              </button>
            )}
            <button className="cart-button" onClick={() => setIsCartOpen(true)}>
              🛒 Cart
              {getCartCount() > 0 && (
                <span className="cart-count">{getCartCount()}</span>
              )}
            </button>
          </nav>
        </div>
      </header>

      {currentView === 'catalog' && (
        <>
          <div className="hero">
            <h2>Fresh Frozen Middle Eastern Delicacies</h2>
            <p>
              Handcrafted traditional Lebanese and Syrian dishes, frozen at peak freshness.
              From our kitchen to your table.
            </p>
            <div className="delivery-info">
              <div className="info-badge">
                📍 <span>Local Delivery & Pickup in Atlanta</span>
              </div>
              <div className="info-badge">
                💰 <span>$50 Minimum Order</span>
              </div>
              <div className="info-badge">
                ❄️ <span>Keep Frozen Until Ready to Cook</span>
              </div>
            </div>
          </div>

          <main className="main-content">
            <ProductCatalog
              products={products}
              onProductClick={setSelectedProduct}
            />
          </main>
        </>
      )}

      {currentView === 'checkout' && (
        <Checkout
          cart={cart}
          total={getCartTotal()}
          onPlaceOrder={handlePlaceOrder}
          onBack={handleContinueShopping}
        />
      )}

      {currentView === 'confirmation' && (
        <OrderConfirmation
          orderDetails={orderDetails}
          onContinueShopping={handleContinueShopping}
        />
      )}

      {selectedProduct && (
        <ProductDetail
          product={selectedProduct}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={addToCart}
        />
      )}

      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cart={cart}
        onUpdateQuantity={updateCartQuantity}
        onRemoveItem={removeFromCart}
        total={getCartTotal()}
        onCheckout={handleCheckout}
      />

      <footer className="footer">
        <p>&copy; 2026 Zeina's Catering. All rights reserved.</p>
        <p>Atlanta, GA | <a href="mailto:info@zeinascatering.com">info@zeinascatering.com</a></p>
      </footer>
    </div>
  );
}

export default App;
